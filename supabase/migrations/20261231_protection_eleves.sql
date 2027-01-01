-- Parlons Études — protection des élèves (31 décembre 2026)
--
-- 1. DEMANDES DE MESSAGE
--    Avant : refuser une demande l'effaçait, donc l'expéditeur pouvait recommencer aussitôt et
--    la demande ne comptait plus dans la limite de 15 par jour. Supprimer son message permettait
--    aussi d'en envoyer un autre. Le journal ci-dessous garde la trace des demandes.
--    Une demande refusée (ou effacée) ne peut pas être renvoyée au même élève avant 30 jours,
--    sauf si les deux deviennent amis ou si c'est l'autre qui écrit.
-- 2. MODÉRATION
--    Un contenu signalé reste visible par l'équipe jusqu'à son traitement, même si son auteur l'efface.
--    L'équipe peut ouvrir le vocal ou le fichier d'un message signalé (et seulement celui-là),
--    et suspendre un compte : l'élève peut encore lire et supprimer son compte, mais plus publier,
--    commenter, écrire, appeler, suivre, créer un groupe ni changer son profil.
--
-- Le script peut être relancé sans risque.

begin;

-- ---------- 1. Demandes de message ----------

create table if not exists public.demandes_journal (
  de uuid not null references auth.users(id) on delete cascade,
  vers uuid not null references auth.users(id) on delete cascade,
  cree_le timestamptz not null default now(),
  envoye_le timestamptz,
  accepte_le timestamptz,
  primary key (de, vers)
);
create index if not exists demandes_journal_vers on public.demandes_journal (vers);
alter table public.demandes_journal enable row level security;
revoke all on public.demandes_journal from anon, authenticated;

-- Demandes déjà en attente.
insert into public.demandes_journal (de, vers, cree_le, envoye_le)
select g.demande_de, gm.user_id, g.created_at,
       (select min(m.created_at) from public.messages m where m.group_id = g.id and m.user_id = g.demande_de)
from public.groups g join public.group_members gm on gm.group_id = g.id and gm.user_id <> g.demande_de
where g.type = 'direct' and g.demande_de is not null
on conflict do nothing;

create or replace function public.ouvrir_discussion(p_ami uuid)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  moi uuid := auth.uid();
  cle text;
  g uuid;
  amis boolean;
begin
  if moi is null then raise exception 'Connecte-toi pour écrire à un élève.'; end if;
  if p_ami is null or p_ami = moi or not exists (select 1 from public.profiles where id = p_ami) then
    raise exception 'Cette conversation est impossible.';
  end if;
  if public.est_bloque(moi, p_ami) then
    raise exception 'Cette conversation est impossible.';
  end if;
  cle := least(moi::text, p_ami::text) || ':' || greatest(moi::text, p_ami::text);
  select id into g from public.groups where paire = cle and type = 'direct';
  if g is null then
    amis := public.sont_amis(moi, p_ami);
    if not amis then
      -- Une demande à la fois par élève, pour que la limite tienne même avec des envois simultanés.
      perform pg_advisory_xact_lock(hashtextextended('demande:' || moi::text, 0));
      if exists (select 1 from public.demandes_journal where de = moi and vers = p_ami
                 and accepte_le is null and cree_le > now() - interval '30 days') then
        raise exception 'Tu as déjà envoyé une demande à cet élève. Tu pourras lui écrire si vous vous suivez l''un l''autre.';
      end if;
      if (select count(*) from public.demandes_journal
          where de = moi and cree_le > now() - interval '24 hours') >= 15 then
        raise exception 'Tu as envoyé beaucoup de demandes aujourd''hui. Réessaie demain.';
      end if;
      insert into public.demandes_journal (de, vers) values (moi, p_ami)
      on conflict (de, vers) do update set cree_le = now(), envoye_le = null, accepte_le = null;
    end if;
    insert into public.groups (name, type, created_by, paire, demande_de)
    values ('Discussion privée', 'direct', moi, cle, case when amis then null else moi end)
    returning id into g;
  end if;
  insert into public.group_members (group_id, user_id, role)
  values (g, moi, 'member'), (g, p_ami, 'member')
  on conflict (group_id, user_id) do nothing;
  return g;
end $$;

create or replace function public.accepter_demande(p_groupe uuid)
returns void language plpgsql security definer set search_path = public as $$
declare moi uuid := auth.uid(); expediteur uuid; nom text;
begin
  select demande_de into expediteur from public.groups where id = p_groupe and type = 'direct';
  if expediteur is null or expediteur = moi
     or not exists (select 1 from public.group_members where group_id = p_groupe and user_id = moi) then
    raise exception 'Aucune demande à accepter.';
  end if;
  update public.groups set demande_de = null where id = p_groupe;
  update public.demandes_journal set accepte_le = now() where de = expediteur and vers = moi;
  select username into nom from public.profiles where id = moi;
  insert into public.notifications (user_id, actor_id, kind, texte)
  values (expediteur, moi, 'message', coalesce('@' || nom, 'Un élève') || ' a accepté ta demande de message');
end $$;

create or replace function public.verifier_message_prive()
returns trigger language plpgsql security definer set search_path = public as $$
declare autre uuid; expediteur uuid; prive boolean;
begin
  select type = 'direct', demande_de into prive, expediteur from public.groups where id = new.group_id;
  if not coalesce(prive, false) then return new; end if;
  select user_id into autre from public.group_members
  where group_id = new.group_id and user_id <> new.user_id limit 1;
  if autre is null then
    raise exception 'Cette conversation est fermée.';
  end if;
  if public.est_bloque(new.user_id, autre) then
    raise exception 'Tu ne peux pas envoyer de message à cet élève.';
  end if;
  if expediteur is not null then
    if new.user_id <> expediteur then
      raise exception 'Accepte d''abord la demande pour répondre.';
    end if;
    if new.kind <> 'texte' then
      raise exception 'Le premier message d''une demande doit être un texte.';
    end if;
    -- Le journal retient l'envoi : supprimer son message n'en donne pas un second.
    update public.demandes_journal set envoye_le = now()
    where de = expediteur and vers = autre and envoye_le is null;
    if not found then
      raise exception 'Attends que ta demande soit acceptée pour envoyer d''autres messages.';
    end if;
  end if;
  return new;
end $$;

-- ---------- 2. Modération ----------

-- Copie d'un contenu signalé, gardée jusqu'au traitement par la modération. Avant, l'auteur
-- pouvait effacer son message ou sa publication : le signalement disparaissait avec.
create table if not exists public.preuves (
  id uuid primary key default gen_random_uuid(),
  genre text not null check (genre in ('message', 'post')),
  source_id uuid not null,
  auteur_id uuid references auth.users(id) on delete set null,
  auteur text,
  kind text,
  texte text,
  seau text,
  chemin text,
  type_fichier text,
  duree integer,
  motif text,
  cree_le timestamptz not null default now(),
  supprime_le timestamptz,
  unique (genre, source_id)
);
create index if not exists preuves_fichier on public.preuves (seau, chemin);
create index if not exists preuves_auteur on public.preuves (auteur_id);
alter table public.preuves enable row level security;
revoke all on public.preuves from anon, authenticated;

-- Un fichier n'est retenu que s'il appartient bien à l'auteur : sinon, signaler un message qui
-- désigne le fichier d'un autre élève permettrait de le faire effacer.
create or replace function public.copier_preuve(p_genre text, p_source uuid, p_motif text)
returns void language sql security definer set search_path = public as $$
  insert into public.preuves (genre, source_id, auteur_id, auteur, kind, texte, seau, chemin, type_fichier, duree, motif)
  select 'message', m.id, m.user_id, p.username, m.kind, coalesce(m.body, m.file_name),
         case when f.ok then case m.kind when 'audio' then 'audios' else 'fichiers' end end,
         case when f.ok then f.chemin end, m.file_type, m.duration_seconds, p_motif
  from public.messages m
  left join public.profiles p on p.id = m.user_id
  cross join lateral (select case m.kind when 'audio' then m.audio_path when 'fichier' then m.file_path end as chemin) c
  cross join lateral (select c.chemin, coalesce(starts_with(c.chemin, m.group_id::text || '/' || m.user_id::text || '-'), false) as ok) f
  where p_genre = 'message' and m.id = p_source
  union all
  select 'post', o.id, o.user_id, o.auteur, o.kind, concat_ws(' — ', o.title, o.body),
         case when split_part(o.media_path, '/', 1) = o.user_id::text then 'medias' end,
         case when split_part(o.media_path, '/', 1) = o.user_id::text then o.media_path end, null, null, p_motif
  from public.posts o
  where p_genre = 'post' and o.id = p_source
  on conflict (genre, source_id) do nothing
$$;

create or replace function public.preuve_au_signalement()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_table_name = 'reports' then
    perform public.copier_preuve('message', new.message_id, new.reason);
  else
    perform public.copier_preuve('post', new.post_id, new.reason);
  end if;
  return new;
end $$;
drop trigger if exists trg_preuve on public.reports;
create trigger trg_preuve after insert on public.reports for each row execute function public.preuve_au_signalement();
drop trigger if exists trg_preuve on public.post_reports;
create trigger trg_preuve after insert on public.post_reports for each row execute function public.preuve_au_signalement();

-- Contenu effacé : par la modération, la copie part aussi ; par quelqu'un d'autre, elle reste à traiter.
create or replace function public.preuve_contenu_efface()
returns trigger language plpgsql security definer set search_path = public as $$
declare g text := case tg_table_name when 'messages' then 'message' else 'post' end;
begin
  if coalesce(public.is_admin(), false) and old.user_id is distinct from auth.uid() then
    delete from public.preuves where genre = g and source_id = old.id;
  else
    update public.preuves set supprime_le = now() where genre = g and source_id = old.id and supprime_le is null;
  end if;
  return old;
end $$;
drop trigger if exists trg_preuve_efface on public.messages;
create trigger trg_preuve_efface after delete on public.messages for each row execute function public.preuve_contenu_efface();
drop trigger if exists trg_preuve_efface on public.posts;
create trigger trg_preuve_efface after delete on public.posts for each row execute function public.preuve_contenu_efface();

-- Dernier signalement classé alors que le contenu existe toujours : la copie ne sert plus.
create or replace function public.preuve_signalement_classe()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_table_name = 'reports' then
    if exists (select 1 from public.messages where id = old.message_id)
       and not exists (select 1 from public.reports where message_id = old.message_id) then
      delete from public.preuves where genre = 'message' and source_id = old.message_id;
    end if;
  elsif exists (select 1 from public.posts where id = old.post_id)
       and not exists (select 1 from public.post_reports where post_id = old.post_id) then
    delete from public.preuves where genre = 'post' and source_id = old.post_id;
  end if;
  return old;
end $$;
drop trigger if exists trg_preuve_classee on public.reports;
create trigger trg_preuve_classee after delete on public.reports for each row execute function public.preuve_signalement_classe();
drop trigger if exists trg_preuve_classee on public.post_reports;
create trigger trg_preuve_classee after delete on public.post_reports for each row execute function public.preuve_signalement_classe();

-- Signalements déjà en attente.
select public.copier_preuve('message', message_id, reason) from public.reports;
select public.copier_preuve('post', post_id, reason) from public.post_reports;

-- Auteur et pièce jointe d'un message signalé.
create or replace function public.detail_signalement_message(p_report uuid)
returns table (auteur_id uuid, seau text, chemin text, type_fichier text, duree integer)
language plpgsql stable security definer set search_path = public as $$
begin
  if not coalesce(public.is_admin(), false) then raise exception 'Réservé à la modération.'; end if;
  return query
    select v.auteur_id, v.seau, v.chemin, v.type_fichier, v.duree
    from public.reports r join public.preuves v on v.genre = 'message' and v.source_id = r.message_id
    where r.id = p_report;
end $$;

-- Contenus signalés puis effacés avant d'avoir été traités.
create or replace function public.preuves_a_traiter()
returns table (id uuid, genre text, auteur_id uuid, auteur text, kind text, texte text, seau text, chemin text,
               type_fichier text, motif text, supprime_le timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not coalesce(public.is_admin(), false) then raise exception 'Réservé à la modération.'; end if;
  return query
    select v.id, v.genre, v.auteur_id, v.auteur, v.kind, v.texte, v.seau, v.chemin, v.type_fichier, v.motif, v.supprime_le
    from public.preuves v where v.supprime_le is not null order by v.supprime_le desc limit 100;
end $$;

create or replace function public.classer_preuve(p_preuve uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not coalesce(public.is_admin(), false) then raise exception 'Réservé à la modération.'; end if;
  delete from public.preuves where id = p_preuve and supprime_le is not null;
end $$;

-- Fichiers : tant qu'un contenu signalé n'est pas traité, seul un modérateur peut effacer son fichier.
create or replace function public.fichier_retenu(p_seau text, p_chemin text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.preuves where seau = p_seau and chemin = p_chemin)
$$;

drop policy if exists "moderation_lire_signales" on storage.objects;
create policy "moderation_lire_signales" on storage.objects for select to authenticated
  using (bucket_id in ('audios', 'fichiers') and (select public.is_admin()) and public.fichier_retenu(bucket_id, name));
drop policy if exists "moderation_effacer_signales" on storage.objects;
create policy "moderation_effacer_signales" on storage.objects for delete to authenticated
  using (bucket_id in ('audios', 'fichiers') and (select public.is_admin()) and public.fichier_retenu(bucket_id, name));

alter policy "audios_supprimer" on storage.objects using (
  bucket_id = 'audios' and storage.filename(name) like (auth.uid())::text || '-%' and not public.fichier_retenu(bucket_id, name));
alter policy "fichiers_supprimer" on storage.objects using (
  bucket_id = 'fichiers' and storage.filename(name) like (auth.uid())::text || '-%' and not public.fichier_retenu(bucket_id, name));
alter policy "medias supprimer" on storage.objects using (
  bucket_id = 'medias' and (storage.foldername(name))[1] = (select auth.uid())::text and not public.fichier_retenu(bucket_id, name));

create table if not exists public.suspensions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  jusqu_au timestamptz not null,
  motif text check (char_length(motif) <= 500),
  par uuid references auth.users(id) on delete set null,
  cree_le timestamptz not null default now()
);
create index if not exists suspensions_par on public.suspensions (par);
alter table public.suspensions enable row level security;
revoke all on public.suspensions from anon, authenticated;

-- Suspend un compte pour p_jours jours ; 0 lève la suspension.
create or replace function public.suspendre_eleve(p_eleve uuid, p_jours integer, p_motif text default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not coalesce(public.is_admin(), false) then raise exception 'Réservé à la modération.'; end if;
  if p_eleve is null or p_eleve = auth.uid() then raise exception 'Ce compte ne peut pas être suspendu.'; end if;
  if p_jours is null or p_jours not between 0 and 365 then raise exception 'Durée invalide.'; end if;
  if p_jours = 0 then
    delete from public.suspensions where user_id = p_eleve;
    return;
  end if;
  insert into public.suspensions (user_id, jusqu_au, motif, par)
  values (p_eleve, now() + make_interval(days => p_jours), left(p_motif, 500), auth.uid())
  on conflict (user_id) do update
    set jusqu_au = excluded.jusqu_au, motif = excluded.motif, par = excluded.par, cree_le = now();
end $$;

create or replace function public.suspensions_en_cours()
returns table (user_id uuid, username text, jusqu_au timestamptz, motif text)
language plpgsql stable security definer set search_path = public as $$
begin
  if not coalesce(public.is_admin(), false) then raise exception 'Réservé à la modération.'; end if;
  return query
    select s.user_id, p.username::text, s.jusqu_au, s.motif
    from public.suspensions s join public.profiles p on p.id = s.user_id
    where s.jusqu_au > now() order by s.jusqu_au;
end $$;

create or replace function public.refuser_si_suspendu()
returns trigger language plpgsql security definer set search_path = public as $$
declare fin timestamptz;
begin
  select jusqu_au into fin from public.suspensions where user_id = auth.uid() and jusqu_au > now();
  if fin is not null then
    raise exception 'Ton compte est suspendu jusqu''au %.', to_char(fin at time zone 'Africa/Dakar', 'DD/MM/YYYY');
  end if;
  return new;
end $$;

do $$
declare t text;
begin
  foreach t in array array['posts', 'post_comments', 'messages', 'groups', 'follows', 'appels'] loop
    execute format('drop trigger if exists trg_a_suspendu on public.%I', t);
    execute format('create trigger trg_a_suspendu before insert on public.%I for each row execute function public.refuser_si_suspendu()', t);
  end loop;
end $$;
drop trigger if exists trg_a_suspendu on public.profiles;
create trigger trg_a_suspendu before update on public.profiles
  for each row execute function public.refuser_si_suspendu();

-- ---------- Droits ----------

revoke execute on function public.copier_preuve(text, uuid, text), public.preuve_au_signalement(),
  public.preuve_contenu_efface(), public.preuve_signalement_classe(), public.refuser_si_suspendu(), public.verifier_message_prive() from public, anon, authenticated;
revoke execute on function public.ouvrir_discussion(uuid), public.accepter_demande(uuid),
  public.detail_signalement_message(uuid), public.fichier_retenu(text, text), public.preuves_a_traiter(), public.classer_preuve(uuid),
  public.suspendre_eleve(uuid, integer, text), public.suspensions_en_cours() from public, anon;
grant execute on function public.ouvrir_discussion(uuid), public.accepter_demande(uuid),
  public.detail_signalement_message(uuid), public.fichier_retenu(text, text), public.preuves_a_traiter(), public.classer_preuve(uuid),
  public.suspendre_eleve(uuid, integer, text), public.suspensions_en_cours() to authenticated;

commit;
