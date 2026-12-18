-- Parlons Études — messages privés entre amis + suppression de compte
--
-- 1. MESSAGES PRIVÉS
--    Une conversation privée est un groupe de type 'direct' à exactement deux membres.
--    Elle réutilise tout le chat existant (texte, vocaux, fichiers, temps réel, signalement).
--    Règles de sécurité (élèves mineurs) :
--      - on ne peut OUVRIR une conversation qu'avec un ami : les deux se suivent mutuellement ;
--      - impossible si l'un a bloqué l'autre, et un blocage arrête aussi les messages ensuite ;
--      - une conversation privée ne peut être créée que par la fonction ouvrir_discussion
--        (jamais à la main), n'a pas d'administrateur et ne peut pas changer de type ;
--      - les signalements de messages deviennent lisibles par les modérateurs du site
--        (les conversations privées n'ont pas d'administrateur de groupe).
--
-- 2. SUPPRESSION DE COMPTE (exigée par Google Play)
--    supprimer_mon_compte() supprime le compte de l'élève connecté et tout ce qui en dépend.
--    Les fichiers (photos, vocaux, PDF) sont effacés par l'appli juste avant, avec les droits
--    de l'élève, car Supabase interdit d'effacer des fichiers depuis SQL.
--    Les groupes que l'élève a créés ne disparaissent pas pour les autres : ils sont transmis
--    au membre le plus ancien (supprimés seulement s'il n'y a plus personne).

-- ---------- 1. Messages privés ----------

alter table public.groups drop constraint if exists groups_type_check;
alter table public.groups add constraint groups_type_check check (type in ('public', 'prive', 'direct'));

alter table public.groups add column if not exists paire text;
alter table public.groups drop constraint if exists groups_paire_direct;
alter table public.groups add constraint groups_paire_direct check ((type = 'direct') = (paire is not null));
create unique index if not exists groups_paire_unique on public.groups (paire) where paire is not null;

-- Personne ne crée de conversation privée à la main.
drop policy if exists groupes_creer on public.groups;
create policy groupes_creer on public.groups for insert to authenticated
  with check (created_by = (select auth.uid()) and type in ('public', 'prive'));

-- Un groupe ne devient jamais privé (ni l'inverse) et sa paire ne change pas.
create or replace function public.proteger_type_groupe()
returns trigger language plpgsql set search_path = public as $$
begin
  if (new.type is distinct from old.type and (old.type = 'direct' or new.type = 'direct'))
     or new.paire is distinct from old.paire then
    raise exception 'Ce type de groupe ne peut pas être modifié.';
  end if;
  return new;
end $$;
drop trigger if exists trg_proteger_type_groupe on public.groups;
create trigger trg_proteger_type_groupe before update on public.groups
  for each row execute function public.proteger_type_groupe();

-- Le créateur d'un groupe en devient admin, sauf pour une conversation privée.
create or replace function public.add_creator_as_admin()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.type <> 'direct' then
    insert into public.group_members (group_id, user_id, role) values (new.id, new.created_by, 'admin');
  end if;
  return new;
end $$;

create or replace function public.sont_amis(a uuid, b uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.follows where follower_id = a and followed_id = b)
     and exists (select 1 from public.follows where follower_id = b and followed_id = a)
$$;

create or replace function public.est_bloque(a uuid, b uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.blocks
                 where (blocker_id = a and blocked_id = b) or (blocker_id = b and blocked_id = a))
$$;

-- Ouvre (ou retrouve) la conversation privée avec un ami ; renvoie l'id du groupe.
create or replace function public.ouvrir_discussion(p_ami uuid)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  moi uuid := auth.uid();
  cle text;
  g uuid;
begin
  if moi is null then raise exception 'Connecte-toi pour écrire à un ami.'; end if;
  if p_ami is null or p_ami = moi or not exists (select 1 from public.profiles where id = p_ami) then
    raise exception 'Cette conversation est impossible.';
  end if;
  if public.est_bloque(moi, p_ami) then
    raise exception 'Cette conversation est impossible.';
  end if;
  cle := least(moi::text, p_ami::text) || ':' || greatest(moi::text, p_ami::text);
  select id into g from public.groups where paire = cle and type = 'direct';
  if g is null then
    if not public.sont_amis(moi, p_ami) then
      raise exception 'Pour discuter en privé, suivez-vous l''un l''autre.';
    end if;
    insert into public.groups (name, type, created_by, paire)
    values ('Discussion privée', 'direct', moi, cle) returning id into g;
  end if;
  insert into public.group_members (group_id, user_id, role)
  values (g, moi, 'member'), (g, p_ami, 'member')
  on conflict (group_id, user_id) do nothing;
  return g;
end $$;

-- Dans une conversation privée : pas de message si l'autre est parti ou si l'un a bloqué l'autre.
create or replace function public.verifier_message_prive()
returns trigger language plpgsql security definer set search_path = public as $$
declare autre uuid;
begin
  if exists (select 1 from public.groups where id = new.group_id and type = 'direct') then
    select user_id into autre from public.group_members
    where group_id = new.group_id and user_id <> new.user_id limit 1;
    if autre is null then
      raise exception 'Cette conversation est fermée.';
    end if;
    if public.est_bloque(new.user_id, autre) then
      raise exception 'Tu ne peux pas envoyer de message à cet élève.';
    end if;
  end if;
  return new;
end $$;
drop trigger if exists trg_message_prive on public.messages;
create trigger trg_message_prive before insert on public.messages
  for each row execute function public.verifier_message_prive();

-- Les modérateurs du site voient tous les signalements de messages.
drop policy if exists signalements_lire_moderateurs on public.reports;
create policy signalements_lire_moderateurs on public.reports for select to authenticated
  using ((select public.is_admin()));

-- ---------- 2. Suppression de compte ----------

create or replace function public.supprimer_mon_compte()
returns void language plpgsql security definer set search_path = public, auth as $$
declare
  moi uuid := auth.uid();
  r record;
  heritier uuid;
begin
  if moi is null then raise exception 'Connecte-toi pour supprimer ton compte.'; end if;

  -- Groupes créés par l'élève, ou dont il est le seul admin : transmis, ou supprimés si vides.
  for r in
    select g.id, g.type from public.groups g
    where g.created_by = moi
       or exists (select 1 from public.group_members m
                  where m.group_id = g.id and m.user_id = moi and m.role = 'admin'
                    and not exists (select 1 from public.group_members o
                                    where o.group_id = g.id and o.user_id <> moi and o.role = 'admin'))
  loop
    heritier := null;
    select user_id into heritier from public.group_members
    where group_id = r.id and user_id <> moi
    order by (role = 'admin') desc, joined_at
    limit 1;
    if heritier is null then
      delete from public.groups where id = r.id;
    else
      update public.groups set created_by = heritier where id = r.id and created_by = moi;
      if r.type <> 'direct' then
        update public.group_members set role = 'admin' where group_id = r.id and user_id = heritier;
      end if;
    end if;
  end loop;

  delete from public.reports where reporter_id = moi;
  delete from public.messages where user_id = moi;
  -- Le reste (profil, publications, commentaires, j'aime, abonnements, notifications,
  -- présence, statut de professeur, adhésions aux groupes) part en cascade.
  delete from auth.users where id = moi;
end $$;

-- ---------- Droits ----------

revoke execute on function public.ouvrir_discussion(uuid) from public, anon;
grant execute on function public.ouvrir_discussion(uuid) to authenticated;
revoke execute on function public.supprimer_mon_compte() from public, anon;
grant execute on function public.supprimer_mon_compte() to authenticated;
revoke execute on function public.sont_amis(uuid, uuid) from public, anon;
grant execute on function public.sont_amis(uuid, uuid) to authenticated;
revoke execute on function public.est_bloque(uuid, uuid) from public, anon, authenticated;
revoke execute on function public.proteger_type_groupe() from public, anon, authenticated;
revoke execute on function public.verifier_message_prive() from public, anon, authenticated;
