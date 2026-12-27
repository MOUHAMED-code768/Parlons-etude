-- Parlons Études — appels audio et vidéo entre amis
--
-- Le son et l'image passent directement d'un téléphone à l'autre (WebRTC, chiffré) : rien n'est
-- enregistré. La base sert à faire sonner l'autre et à échanger les informations de connexion.
-- Règles de sécurité (élèves mineurs) :
--   - appel possible seulement entre amis (ils se suivent l'un l'autre), sans blocage,
--     et dans une conversation privée déjà acceptée ;
--   - toutes les écritures passent par les fonctions ci-dessous ; seuls les deux élèves lisent ;
--   - anti-harcèlement : 3 appels sans réponse au même élève en 10 minutes, 30 appels par heure ;
--   - les informations de connexion (dont les adresses IP) sont effacées à la fin de l'appel,
--     l'historique au bout de 30 jours.

create table if not exists public.appels (
  id uuid primary key default gen_random_uuid(),
  groupe_id uuid not null references public.groups(id) on delete cascade,
  de uuid not null references auth.users(id) on delete cascade,
  vers uuid not null references auth.users(id) on delete cascade,
  video boolean not null default false,
  statut text not null default 'sonne' check (statut in ('sonne', 'en_cours', 'refuse', 'manque', 'termine')),
  cree_le timestamptz not null default now(),
  vu_le timestamptz not null default now(),
  fini_le timestamptz,
  check (de <> vers)
);
create index if not exists appels_de on public.appels (de, cree_le desc);
create index if not exists appels_vers on public.appels (vers, cree_le desc);
create index if not exists appels_groupe on public.appels (groupe_id);

create table if not exists public.appels_signaux (
  id bigint generated always as identity primary key,
  appel_id uuid not null references public.appels(id) on delete cascade,
  auteur uuid not null references auth.users(id) on delete cascade,
  donnees jsonb not null,
  cree_le timestamptz not null default now()
);
create index if not exists appels_signaux_appel on public.appels_signaux (appel_id, id);
create index if not exists appels_signaux_auteur on public.appels_signaux (auteur);

alter table public.appels enable row level security;
alter table public.appels_signaux enable row level security;
revoke all on public.appels, public.appels_signaux from anon, authenticated;
grant select on public.appels, public.appels_signaux to authenticated;

drop policy if exists appels_lire on public.appels;
create policy appels_lire on public.appels for select to authenticated
  using ((select auth.uid()) in (de, vers));
drop policy if exists appels_signaux_lire on public.appels_signaux;
create policy appels_signaux_lire on public.appels_signaux for select to authenticated
  using (exists (select 1 from public.appels a where a.id = appel_id and (select auth.uid()) in (a.de, a.vers)));

alter table public.notifications drop constraint if exists notifications_kind_check;
alter table public.notifications add constraint notifications_kind_check
  check (kind in ('like', 'comment', 'follow', 'message', 'appel'));

-- Fait sonner un ami. Renvoie l'id de l'appel.
create or replace function public.lancer_appel(p_ami uuid, p_video boolean)
returns uuid language plpgsql security definer set search_path = public as $$
declare moi uuid := auth.uid(); g uuid; cle text; a uuid;
begin
  if moi is null then raise exception 'Connecte-toi pour appeler.'; end if;
  if p_ami is null or p_ami = moi or public.est_bloque(moi, p_ami) then
    raise exception 'Cet appel est impossible.';
  end if;
  if not public.sont_amis(moi, p_ami) then
    raise exception 'Pour vous appeler, suivez-vous l''un l''autre.';
  end if;
  cle := least(moi::text, p_ami::text) || ':' || greatest(moi::text, p_ami::text);
  select id into g from public.groups where paire = cle and type = 'direct' and demande_de is null;
  if g is null then raise exception 'Commencez d''abord une discussion privée.'; end if;

  -- Un seul lancement à la fois par élève (toujours verrouillés dans le même ordre).
  perform pg_advisory_xact_lock(hashtextextended('appel:' || least(moi::text, p_ami::text), 0));
  perform pg_advisory_xact_lock(hashtextextended('appel:' || greatest(moi::text, p_ami::text), 0));

  delete from public.appels where moi in (de, vers) and cree_le < now() - interval '30 days';
  -- Appels restés ouverts (téléphone éteint, onglet fermé).
  update public.appels set statut = case statut when 'sonne' then 'manque' else 'termine' end, fini_le = now()
  where (de in (moi, p_ami) or vers in (moi, p_ami))
    and ((statut = 'sonne' and cree_le < now() - interval '50 seconds')
      or (statut = 'en_cours' and vu_le < now() - interval '60 seconds'));

  if exists (select 1 from public.appels where statut in ('sonne', 'en_cours') and moi in (de, vers)) then
    raise exception 'Tu es déjà en appel.';
  end if;
  if exists (select 1 from public.appels where statut in ('sonne', 'en_cours') and p_ami in (de, vers)) then
    raise exception 'Cet élève est déjà en appel. Réessaie plus tard.';
  end if;
  if (select count(*) from public.appels where de = moi and vers = p_ami
        and statut in ('manque', 'refuse') and cree_le > now() - interval '10 minutes') >= 3 then
    raise exception 'Pas de réponse pour l''instant. Envoie un message ou réessaie plus tard.';
  end if;
  if (select count(*) from public.appels where de = moi and cree_le > now() - interval '1 hour') >= 30 then
    raise exception 'Tu as passé beaucoup d''appels. Réessaie dans une heure.';
  end if;

  insert into public.appels (groupe_id, de, vers, video)
  values (g, moi, p_ami, coalesce(p_video, false)) returning id into a;
  return a;
end $$;

-- L'élève appelé décroche (un seul appareil peut décrocher).
create or replace function public.decrocher_appel(p_appel uuid)
returns void language plpgsql security definer set search_path = public as $$
declare a public.appels;
begin
  update public.appels set statut = 'en_cours', vu_le = now()
  where id = p_appel and vers = auth.uid() and statut = 'sonne' and cree_le > now() - interval '50 seconds'
  returning * into a;
  if a.id is null then raise exception 'Cet appel est terminé.'; end if;
  if public.est_bloque(a.de, a.vers) then raise exception 'Cet appel est impossible.'; end if;
end $$;

-- Raccrocher, refuser ou annuler, selon l'état de l'appel et la personne.
create or replace function public.terminer_appel(p_appel uuid)
returns void language plpgsql security definer set search_path = public as $$
declare moi uuid := auth.uid(); a public.appels; nom text;
begin
  select * into a from public.appels where id = p_appel and moi in (de, vers) for update;
  if a.id is null or a.statut not in ('sonne', 'en_cours') then return; end if;
  update public.appels set fini_le = now(),
    statut = case when a.statut = 'en_cours' then 'termine' when moi = a.de then 'manque' else 'refuse' end
  where id = a.id;
  delete from public.appels_signaux where appel_id = a.id;
  if a.statut = 'sonne' and moi = a.de and not public.est_bloque(a.de, a.vers)
     and not exists (select 1 from public.notifications
                     where user_id = a.vers and actor_id = a.de and kind = 'appel' and not lu) then
    select username into nom from public.profiles where id = a.de;
    insert into public.notifications (user_id, actor_id, kind, texte)
    values (a.vers, a.de, 'appel', '📞 Appel manqué de ' || coalesce('@' || nom, 'un élève'));
  end if;
end $$;

-- Échange des informations de connexion pendant l'appel.
create or replace function public.envoyer_signal(p_appel uuid, p_donnees jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare moi uuid := auth.uid();
begin
  if p_donnees is null or octet_length(p_donnees::text) > 60000 then raise exception 'Signal invalide.'; end if;
  if not exists (select 1 from public.appels where id = p_appel and moi in (de, vers)
                   and statut = 'en_cours' and not public.est_bloque(de, vers)) then
    raise exception 'Cet appel est terminé.';
  end if;
  if (select count(*) from public.appels_signaux where appel_id = p_appel and auteur = moi) >= 300 then
    raise exception 'Trop de signaux.';
  end if;
  insert into public.appels_signaux (appel_id, auteur, donnees) values (p_appel, moi, p_donnees);
end $$;

-- « Je suis toujours là » : évite qu'un appel interrompu bloque les suivants.
create or replace function public.maintenir_appel(p_appel uuid)
returns void language sql security definer set search_path = public as $$
  update public.appels set vu_le = now()
  where id = p_appel and auth.uid() in (de, vers) and statut = 'en_cours'
$$;

-- Bloquer quelqu'un coupe tout de suite l'appel en cours avec lui.
create or replace function public.couper_appel_bloque()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  with finis as (
    update public.appels set statut = 'termine', fini_le = now()
    where statut in ('sonne', 'en_cours')
      and ((de = new.blocker_id and vers = new.blocked_id) or (de = new.blocked_id and vers = new.blocker_id))
    returning id)
  delete from public.appels_signaux where appel_id in (select id from finis);
  return new;
end $$;
drop trigger if exists trg_couper_appel_bloque on public.blocks;
create trigger trg_couper_appel_bloque after insert on public.blocks
  for each row execute function public.couper_appel_bloque();

revoke execute on function public.lancer_appel(uuid, boolean), public.decrocher_appel(uuid), public.terminer_appel(uuid),
  public.envoyer_signal(uuid, jsonb), public.maintenir_appel(uuid) from public, anon;
grant execute on function public.lancer_appel(uuid, boolean), public.decrocher_appel(uuid), public.terminer_appel(uuid),
  public.envoyer_signal(uuid, jsonb), public.maintenir_appel(uuid) to authenticated;
revoke execute on function public.couper_appel_bloque() from public, anon, authenticated;

do $$ begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'appels') then
    alter publication supabase_realtime add table public.appels;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'appels_signaux') then
    alter publication supabase_realtime add table public.appels_signaux;
  end if;
end $$;
