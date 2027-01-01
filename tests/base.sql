-- État de la base avant les migrations du dépôt, reconstitué d'après la structure réelle
-- (lue le 31 décembre 2026). Sert seulement aux tests ; à ne jamais exécuter sur la vraie base.
create role anon; create role authenticated; create role service_role bypassrls;
create schema auth; create schema storage; create schema extensions; create schema net;
create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb default '{}');
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
create function extensions.gen_random_bytes(n int) returns bytea language sql as $$ select decode(repeat('ab', n), 'hex') $$;
create function net.http_post(url text, headers jsonb, body jsonb) returns bigint language sql as $$ select 1::bigint $$;
create publication supabase_realtime;
grant usage on schema auth, storage, public to anon, authenticated;
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
insert into storage.buckets values ('audios','audios',false,5242880,null), ('fichiers','fichiers',false,5242880,null), ('medias','medias',false,26214400,null);
create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text);
create function storage.foldername(name text) returns text[] language sql immutable as $$ select (string_to_array(name, '/'))[1:array_length(string_to_array(name, '/'), 1) - 1] $$;
create function storage.filename(name text) returns text language sql immutable as $$ select (string_to_array(name, '/'))[array_length(string_to_array(name, '/'), 1)] $$;
alter table storage.objects enable row level security;
grant select, insert, delete on storage.objects to authenticated;

create table public.profiles (id uuid primary key references auth.users on delete cascade, username text not null unique, full_name text,
  niveau text check (niveau in ('Seconde','Première','Terminale')), serie text check (serie in ('Scientifique','Littéraire')), created_at timestamptz default now());
create table public.admins (user_id uuid primary key references auth.users on delete cascade);
create table public.groups (id uuid primary key default gen_random_uuid(), name text not null check (char_length(name) between 2 and 60), description text check (char_length(description) <= 500),
  type text not null default 'public' constraint groups_type_check check (type in ('public','prive')), created_by uuid not null default auth.uid() references public.profiles, created_at timestamptz default now());
create table public.group_members (group_id uuid references public.groups on delete cascade, user_id uuid references public.profiles on delete cascade,
  role text not null default 'member' check (role in ('admin','member')), joined_at timestamptz default now(), primary key (group_id, user_id));
create table public.messages (id uuid primary key default gen_random_uuid(), group_id uuid not null references public.groups on delete cascade, user_id uuid not null default auth.uid() references public.profiles,
  kind text not null check (kind in ('texte','audio','fichier')), body text check (char_length(body) <= 2000), audio_path text, duration_seconds int check (duration_seconds between 1 and 120),
  created_at timestamptz default now(), file_path text, file_name text, file_type text, file_size int);
create table public.reports (id uuid primary key default gen_random_uuid(), message_id uuid not null references public.messages on delete cascade, reporter_id uuid not null default auth.uid() references public.profiles,
  reason text check (char_length(reason) <= 500), created_at timestamptz default now());
create table public.posts (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, auteur text, title text not null check (char_length(title) between 3 and 120),
  body text check (char_length(body) <= 1000), matiere text, niveau text, serie text, image_path text, created_at timestamptz default now(), kind text not null default 'texte' check (kind in ('texte','photo','video','audio')), media_path text);
create table public.post_comments (id uuid primary key default gen_random_uuid(), post_id uuid not null references public.posts on delete cascade, user_id uuid not null default auth.uid() references auth.users on delete cascade, auteur text, body text not null, created_at timestamptz default now());
create table public.post_likes (post_id uuid references public.posts on delete cascade, user_id uuid default auth.uid() references auth.users on delete cascade, created_at timestamptz default now(), primary key (post_id, user_id));
create table public.post_saves (like public.post_likes including all);
create table public.post_views (like public.post_likes including all);
create table public.post_reports (id uuid primary key default gen_random_uuid(), post_id uuid not null references public.posts on delete cascade, user_id uuid not null default auth.uid() references auth.users on delete cascade, reason text, created_at timestamptz default now());
create table public.follows (follower_id uuid default auth.uid() references auth.users on delete cascade, followed_id uuid references auth.users on delete cascade, created_at timestamptz default now(), primary key (follower_id, followed_id), check (follower_id <> followed_id));
create table public.blocks (blocker_id uuid default auth.uid() references public.profiles on delete cascade, blocked_id uuid references public.profiles on delete cascade, created_at timestamptz default now(), primary key (blocker_id, blocked_id));
create table public.notifications (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade, actor_id uuid references auth.users on delete set null, kind text not null, post_id uuid references public.posts on delete cascade, texte text not null, lu boolean not null default false, created_at timestamptz default now());
create table public.presence (user_id uuid primary key default auth.uid() references auth.users on delete cascade, vu_le timestamptz not null default now(), visible boolean not null default false);
create table public.teacher_profiles (user_id uuid primary key references public.profiles on delete cascade, ecole text, matieres text, statut text not null default 'en_attente', demande_le timestamptz default now(), valide_le timestamptz);

create function public.is_admin() returns boolean language sql stable security definer set search_path to 'public' as $$ select exists(select 1 from public.admins where user_id = auth.uid()) $$;
create function public.is_admin(g uuid) returns boolean language sql stable security definer set search_path to 'public' as $$ select exists (select 1 from public.group_members where group_id = g and user_id = auth.uid() and role = 'admin') $$;
create function public.is_member(g uuid) returns boolean language sql stable security definer set search_path to 'public' as $$ select exists (select 1 from public.group_members where group_id = g and user_id = auth.uid()) $$;
create function public.traiter_signalement_message(p_report uuid, p_supprimer boolean) returns void language plpgsql security definer set search_path to 'public' as $$
declare mid uuid;
begin
  if not public.is_admin() then raise exception 'Réservé aux administrateurs.'; end if;
  select message_id into mid from public.reports where id = p_report;
  if p_supprimer and mid is not null then delete from public.messages where id = mid;
  else delete from public.reports where id = p_report; end if;
end $$;
-- Remplacées par les migrations.
create function public.add_creator_as_admin() returns trigger language plpgsql as $$ begin return new; end $$;
create function public.handle_new_user() returns trigger language plpgsql as $$ begin return new; end $$;
create function public.notif_follow() returns trigger language plpgsql as $$ begin return new; end $$;
create function public.notif_like() returns trigger language plpgsql as $$ begin return new; end $$;
create function public.poser_auteur_post() returns trigger language plpgsql as $$ begin return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
create trigger on_group_created after insert on public.groups for each row execute function public.add_creator_as_admin();
create trigger trg_notif_follow after insert on public.follows for each row execute function public.notif_follow();
create trigger trg_notif_like after insert on public.post_likes for each row execute function public.notif_like();
create trigger trg_poser_auteur_post before insert on public.posts for each row execute function public.poser_auteur_post();

do $$ declare t text; begin
  foreach t in array array['profiles','admins','groups','group_members','messages','reports','posts','post_comments','post_likes','post_saves','post_views','post_reports','follows','blocks','notifications','presence','teacher_profiles'] loop
    execute format('alter table public.%I enable row level security', t); end loop; end $$;
create policy "admin se voit" on public.admins for select to authenticated using (user_id = auth.uid());
create policy blocages_supprimer on public.blocks for delete to authenticated using (blocker_id = auth.uid());
create policy blocages_creer on public.blocks for insert to authenticated with check (blocker_id = auth.uid());
create policy blocages_lire on public.blocks for select to authenticated using (blocker_id = auth.uid());
create policy "ne plus suivre" on public.follows for delete to authenticated using (follower_id = auth.uid());
create policy suivre on public.follows for insert to authenticated with check (follower_id = auth.uid());
create policy "voir follows" on public.follows for select to authenticated using (true);
create policy membres_quitter on public.group_members for delete to authenticated using (user_id = auth.uid() or public.is_admin(group_id));
create policy membres_rejoindre on public.group_members for insert to authenticated with check (user_id = auth.uid());
create policy membres_lire on public.group_members for select to authenticated using (public.is_member(group_id) or user_id = auth.uid());
create policy groupes_supprimer on public.groups for delete to authenticated using (public.is_admin(id));
create policy groupes_creer on public.groups for insert to authenticated with check (created_by = auth.uid());
create policy groupes_lire on public.groups for select to authenticated using (type = 'public' or public.is_member(id) or created_by = auth.uid());
create policy messages_supprimer on public.messages for delete to authenticated using (user_id = auth.uid() or public.is_admin(group_id));
create policy messages_envoyer on public.messages for insert to authenticated with check (user_id = auth.uid() and public.is_member(group_id));
create policy messages_lire on public.messages for select to authenticated using (public.is_member(group_id));
create policy "voir ses notifications" on public.notifications for select to authenticated using (user_id = auth.uid());
create policy commenter on public.post_comments for insert to authenticated with check (user_id = auth.uid());
create policy "voir commentaires" on public.post_comments for select to authenticated using (true);
create policy "supprimer post" on public.posts for delete to authenticated using (user_id = auth.uid() or public.is_admin());
create policy "creer post" on public.posts for insert to authenticated with check (user_id = auth.uid());
create policy "voir posts" on public.posts for select to authenticated using (true);
create policy "admin efface signalements" on public.post_reports for delete to authenticated using (public.is_admin());
create policy "signaler post" on public.post_reports for insert to authenticated with check (user_id = auth.uid());
create policy "admin voit signalements" on public.post_reports for select to authenticated using (public.is_admin());
create policy profils_lire on public.profiles for select to authenticated using (true);
create policy signalements_creer on public.reports for insert to authenticated with check (reporter_id = auth.uid() and exists (select 1 from public.messages m where m.id = message_id and public.is_member(m.group_id)));
create policy signalements_lire_admin on public.reports for select to authenticated using (false);
create policy audios_supprimer on storage.objects for delete to authenticated using (bucket_id = 'audios' and storage.filename(name) like auth.uid()::text || '-%');
create policy fichiers_supprimer on storage.objects for delete to authenticated using (bucket_id = 'fichiers' and storage.filename(name) like auth.uid()::text || '-%');
create policy "medias admin supprime" on storage.objects for delete to authenticated using (bucket_id = 'medias' and public.is_admin());
create policy "medias supprimer" on storage.objects for delete to authenticated using (bucket_id = 'medias' and (storage.foldername(name))[1] = auth.uid()::text);
create policy audios_envoyer on storage.objects for insert to authenticated with check (bucket_id = 'audios' and public.is_member(((storage.foldername(name))[1])::uuid));
create policy fichiers_envoyer on storage.objects for insert to authenticated with check (bucket_id = 'fichiers' and public.is_member(((storage.foldername(name))[1])::uuid) and storage.filename(name) like auth.uid()::text || '-%');
create policy "medias ajouter" on storage.objects for insert to authenticated with check (bucket_id = 'medias' and (storage.foldername(name))[1] = auth.uid()::text);
create policy audios_ecouter on storage.objects for select to authenticated using (bucket_id = 'audios' and public.is_member(((storage.foldername(name))[1])::uuid));
create policy fichiers_lire on storage.objects for select to authenticated using (bucket_id = 'fichiers' and public.is_member(((storage.foldername(name))[1])::uuid));
create policy "medias lire" on storage.objects for select to authenticated using (bucket_id = 'medias');
