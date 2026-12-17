-- Parlons Études — photos de profil et profils modifiables
-- À exécuter une fois dans Supabase : Dashboard → SQL Editor → New query → coller → Run.
-- Le script peut être relancé sans risque (idempotent).

-- 1. Nouvelles colonnes du profil
alter table public.profiles
  add column if not exists avatar_path text,
  add column if not exists bio text;

do $$ begin
  alter table public.profiles add constraint profiles_bio_longueur check (bio is null or char_length(bio) <= 160);
exception when duplicate_object then null; end $$;

-- La politique « profils_modifier » permet déjà à un élève de modifier sa propre
-- ligne : on garantit au niveau de la table que la photo est dans SON dossier.
do $$ begin
  alter table public.profiles add constraint profiles_avatar_dossier check (avatar_path is null or split_part(avatar_path, '/', 1) = id::text);
exception when duplicate_object then null; end $$;

-- 2. Modification du profil : uniquement via cette fonction, qui ne touche
--    que les champs autorisés et uniquement la ligne de l'élève connecté.
--    (Pas de politique UPDATE large sur profiles : un élève ne peut pas
--    modifier d'autres colonnes, comme un éventuel rôle.)
create or replace function public.maj_profil(
  p_full_name text,
  p_niveau text,
  p_serie text,
  p_bio text,
  p_avatar_path text
) returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'Connexion requise';
  end if;
  if char_length(trim(coalesce(p_full_name, ''))) not between 2 and 80 then
    raise exception 'Nom invalide';
  end if;
  if p_niveau not in ('Seconde', 'Première', 'Terminale') then
    raise exception 'Niveau invalide';
  end if;
  if p_serie not in ('Scientifique', 'Littéraire') then
    raise exception 'Série invalide';
  end if;
  if p_avatar_path is not null and split_part(p_avatar_path, '/', 1) <> auth.uid()::text then
    raise exception 'Photo invalide';
  end if;

  update public.profiles set
    full_name   = trim(p_full_name),
    niveau      = p_niveau,
    serie       = p_serie,
    bio         = nullif(left(trim(coalesce(p_bio, '')), 160), ''),
    avatar_path = p_avatar_path
  where id = auth.uid();
end;
$$;

revoke all on function public.maj_profil(text, text, text, text, text) from public, anon;
grant execute on function public.maj_profil(text, text, text, text, text) to authenticated;

-- 3. Stockage des photos : bucket privé, 1 Mo max, images seulement.
--    Lecture : élèves connectés uniquement (pas d'accès public sur Internet).
--    Écriture : chacun seulement dans son dossier <user_id>/...
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', false, 1048576, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "avatars_lecture" on storage.objects;
create policy "avatars_lecture" on storage.objects for select to authenticated
  using (bucket_id = 'avatars');

drop policy if exists "avatars_ajout" on storage.objects;
create policy "avatars_ajout" on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "avatars_suppression" on storage.objects;
create policy "avatars_suppression" on storage.objects for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
