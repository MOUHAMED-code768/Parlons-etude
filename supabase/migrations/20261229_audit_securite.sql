-- Audit du 29 décembre 2026 : un élève connecté peut appeler la base directement,
-- sans passer par le site. Ces règles valent donc même si l'écran est contourné.

-- 1. Droits au plus juste. Les règles RLS restent en place par-dessus.
revoke all on all tables in schema public from anon;
grant select on public.groups to anon; -- /api/ping (réveil quotidien) ; RLS ne lui rend aucune ligne
revoke insert, update, delete, truncate, references, trigger on all tables in schema public from authenticated;
alter default privileges in schema public revoke all on tables from anon;
alter default privileges in schema public revoke truncate, references, trigger on tables from authenticated;

-- Colonnes que le site remplit. Les dates, identifiants et statuts sont posés par la base :
-- avant, une date truquée suffisait à contourner les limites anti-spam.
grant insert (title, body, matiere, niveau, serie, auteur, kind, media_path) on public.posts to authenticated;
grant insert (post_id, body, auteur) on public.post_comments to authenticated;
grant insert (post_id) on public.post_likes, public.post_saves, public.post_views to authenticated;
grant insert (post_id, reason) on public.post_reports to authenticated;
grant insert (message_id, reason) on public.reports to authenticated;
grant insert (followed_id) on public.follows to authenticated;
grant insert (blocker_id, blocked_id) on public.blocks to authenticated;
grant insert (name, description, type) on public.groups to authenticated;
grant insert (group_id, user_id, role) on public.group_members to authenticated;
grant insert (group_id, kind, body, audio_path, duration_seconds, file_path, file_name, file_type, file_size) on public.messages to authenticated;
grant insert (user_id, ecole, matieres) on public.teacher_profiles to authenticated;
grant insert (user_id, vu_le, visible), update (user_id, vu_le, visible) on public.presence to authenticated;
grant update (lu) on public.notifications to authenticated;
grant update (statut, valide_le) on public.teacher_profiles to authenticated; -- RLS : administrateur seulement
grant delete on public.posts, public.post_comments, public.post_likes, public.post_saves, public.post_reports,
  public.follows, public.blocks, public.groups, public.group_members, public.messages,
  public.notifications, public.teacher_profiles to authenticated;

-- 2. Pseudos : le contrôle n'existait que dans le formulaire.
create unique index profiles_username_sans_casse on public.profiles (lower(username));

create or replace function public.username_reserve(p_nom text) returns boolean
language sql immutable set search_path to 'public' as $$
  select regexp_replace(lower(p_nom), '[^a-z0-9]', '', 'g') ~ '^(admin|administrateur|moderateur|moderation|support|equipe|parlonsetudes?)[0-9]*$'
$$;
revoke execute on function public.username_reserve(text) from public, anon, authenticated;

create or replace function public.username_libre(p_nom text) returns boolean
language sql stable security definer set search_path to 'public' as $$
  select not public.username_reserve(p_nom)
     and not exists (select 1 from public.profiles where lower(username) = lower(trim(p_nom)))
$$;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path to 'public' as $$
declare pseudo text := trim(coalesce(new.raw_user_meta_data->>'username', 'eleve_' || substr(new.id::text, 1, 8)));
begin
  if pseudo !~ '^[A-Za-z0-9._-]{3,20}$' or public.username_reserve(pseudo) then
    raise exception 'Nom d''utilisateur refusé.';
  end if;
  insert into public.profiles (id, username, full_name, niveau, serie)
  values (new.id, pseudo, left(trim(new.raw_user_meta_data->>'full_name'), 80),
          new.raw_user_meta_data->>'niveau', new.raw_user_meta_data->>'serie');
  return new;
end $$;

-- 3. Le blocage vaut aussi pour les commentaires, les j'aime et les abonnements.
create or replace function public.refuser_si_bloque() returns trigger
language plpgsql security definer set search_path to 'public' as $$
declare moi uuid; autre uuid;
begin
  if tg_table_name = 'follows' then
    moi := new.follower_id; autre := new.followed_id;
  else
    moi := new.user_id;
    select user_id into autre from public.posts where id = new.post_id;
  end if;
  if public.est_bloque(moi, autre) then raise exception 'Action impossible avec cet élève.'; end if;
  return new;
end $$;
revoke execute on function public.refuser_si_bloque() from public, anon, authenticated;
create trigger trg_bloque_commentaire before insert on public.post_comments for each row execute function public.refuser_si_bloque();
create trigger trg_bloque_like before insert on public.post_likes for each row execute function public.refuser_si_bloque();
create trigger trg_bloque_follow before insert on public.follows for each row execute function public.refuser_si_bloque();

-- 4. Suivre / ne plus suivre en boucle envoyait une notification à chaque fois.
create or replace function public.notif_follow() returns trigger
language plpgsql security definer set search_path to 'public' as $$
declare nom text;
begin
  if exists (select 1 from public.notifications where user_id = new.followed_id and actor_id = new.follower_id
             and kind = 'follow' and created_at > now() - interval '24 hours') then return new; end if;
  select username into nom from public.profiles where id = new.follower_id;
  insert into public.notifications(user_id, actor_id, kind, texte)
  values (new.followed_id, new.follower_id, 'follow', coalesce('@' || nom, 'Un élève') || ' te suit maintenant');
  return new;
end $$;

create or replace function public.notif_like() returns trigger
language plpgsql security definer set search_path to 'public' as $$
declare p public.posts%rowtype; nom text;
begin
  select * into p from public.posts where id = new.post_id;
  if p.id is null or p.user_id = new.user_id then return new; end if;
  if exists (select 1 from public.notifications where user_id = p.user_id and actor_id = new.user_id
             and kind = 'like' and post_id = p.id and created_at > now() - interval '24 hours') then return new; end if;
  select username into nom from public.profiles where id = new.user_id;
  insert into public.notifications(user_id, actor_id, kind, post_id, texte)
  values (p.user_id, new.user_id, 'like', p.id, coalesce('@' || nom, 'Un élève') || ' a aimé « ' || left(p.title, 40) || ' »');
  return new;
end $$;

-- 5. Signalements : un seul par élève et par contenu (deux suffisaient à enterrer une publication),
-- et le chef d'un groupe ne voit plus qui l'a signalé. Seule la modération les lit.
create unique index post_reports_un_par_eleve on public.post_reports (post_id, user_id);
create unique index reports_un_par_eleve on public.reports (message_id, reporter_id);
alter table public.post_reports add constraint post_reports_reason_check check (char_length(reason) <= 500);
drop policy "signalements_lire_admin" on public.reports;

create or replace function public.limiter_signalements_messages() returns trigger
language plpgsql security definer set search_path to 'public' as $$
begin
  if (select count(*) from public.reports where reporter_id = new.reporter_id and created_at > now() - interval '1 hour') >= 10 then
    raise exception 'Trop de signalements en peu de temps.';
  end if;
  return new;
end $$;
revoke execute on function public.limiter_signalements_messages() from public, anon, authenticated;
create trigger trg_limiter_signalements_messages before insert on public.reports for each row execute function public.limiter_signalements_messages();

-- 6. Une publication ne peut désigner qu'un fichier de son auteur. Sinon, faire retirer
-- la publication par la modération effaçait le fichier d'un autre élève.
create or replace function public.poser_auteur_post() returns trigger
language plpgsql security definer set search_path to 'public' as $$
begin
  if auth.uid() is not null and new.media_path is not null and split_part(new.media_path, '/', 1) <> new.user_id::text then
    raise exception 'Fichier invalide.';
  end if;
  select username, niveau, serie into new.auteur, new.niveau, new.serie from public.profiles where id = new.user_id;
  return new;
end $$;
alter table public.posts add constraint posts_matiere_check check (char_length(matiere) <= 40);

-- 7. Groupes : on n'ajoute que des élèves qui nous suivent et que l'on suit, et pas plus de 10 groupes par jour.
alter policy "membres_rejoindre" on public.group_members with check (
  role = 'member' and (
    (public.is_admin(group_id) and public.sont_amis((select auth.uid()), user_id))
    or (user_id = (select auth.uid()) and exists (
      select 1 from public.groups g where g.id = group_members.group_id and g.type = 'public'))
  )
);
create or replace function public.limiter_groupes() returns trigger
language plpgsql security definer set search_path to 'public' as $$
begin
  if new.type <> 'direct' and (select count(*) from public.groups
      where created_by = new.created_by and type <> 'direct' and created_at > now() - interval '24 hours') >= 10 then
    raise exception 'Tu as créé beaucoup de groupes aujourd''hui. Réessaie demain.';
  end if;
  return new;
end $$;
revoke execute on function public.limiter_groupes() from public, anon, authenticated;
create trigger trg_limiter_groupes before insert on public.groups for each row execute function public.limiter_groupes();

-- 8. Vocaux : le fichier doit porter l'identifiant de son auteur, comme les autres fichiers.
alter policy "audios_envoyer" on storage.objects with check (
  bucket_id = 'audios' and public.is_member(((storage.foldername(name))[1])::uuid)
  and storage.filename(name) like (auth.uid())::text || '-%'
);

-- 9. Vitesse (conseils de Supabase).
alter policy "blocages_lire" on public.blocks using (blocker_id = (select auth.uid()));
alter policy "blocages_creer" on public.blocks with check (blocker_id = (select auth.uid()));
alter policy "blocages_supprimer" on public.blocks using (blocker_id = (select auth.uid()));
create index groups_demande_de_idx on public.groups (demande_de);
