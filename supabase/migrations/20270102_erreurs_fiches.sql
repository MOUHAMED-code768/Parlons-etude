-- Erreurs signalées dans les fiches et les quiz, avec ou sans compte.
-- Anonyme : ni compte, ni nom, ni adresse IP. Personne n'accède à la table directement.
create table if not exists public.erreurs_fiches (
  id uuid primary key default gen_random_uuid(),
  page text not null check (page ~ '^[a-z0-9-]{3,80}$'),
  question smallint check (question between 0 and 20), -- vide : la leçon ; 0 : l'exercice ; sinon le numéro dans le quiz
  motif text not null check (motif in ('reponse', 'faute', 'pas_clair', 'affichage', 'autre')),
  message text check (char_length(message) <= 300),
  cree_le timestamptz not null default now()
);
create index if not exists erreurs_fiches_cree_le on public.erreurs_fiches (cree_le);
alter table public.erreurs_fiches enable row level security;
revoke all on public.erreurs_fiches from public, anon, authenticated;

-- Plafonds : sans compte, c'est ce qui empêche de remplir la base.
create or replace function public.signaler_erreur(p_page text, p_question int, p_motif text, p_message text)
returns void language plpgsql security definer set search_path to 'public' as $$
begin
  perform pg_advisory_xact_lock(hashtext('erreurs_fiches'));
  if (select count(*) from public.erreurs_fiches where page = p_page and cree_le > now() - interval '1 hour') >= 20
    or (select count(*) from public.erreurs_fiches where cree_le > now() - interval '1 day') >= 200
    or (select count(*) from public.erreurs_fiches) >= 1000
  then raise exception 'TROP_DE_SIGNALEMENTS'; end if;
  insert into public.erreurs_fiches (page, question, motif, message)
  values (p_page, p_question, p_motif, nullif(btrim(p_message), ''));
end $$;

create or replace function public.erreurs_a_traiter()
returns table (id uuid, page text, question smallint, motif text, message text, cree_le timestamptz)
language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not coalesce(public.is_admin(), false) then raise exception 'Réservé à la modération.'; end if;
  return query select e.id, e.page, e.question, e.motif, e.message, e.cree_le
    from public.erreurs_fiches e order by e.cree_le desc limit 200;
end $$;

-- Réglée ou sans objet : le signalement est effacé.
create or replace function public.classer_erreur(p_erreur uuid)
returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if not coalesce(public.is_admin(), false) then raise exception 'Réservé à la modération.'; end if;
  delete from public.erreurs_fiches where id = p_erreur;
end $$;

revoke execute on function public.signaler_erreur(text, int, text, text), public.erreurs_a_traiter(), public.classer_erreur(uuid) from public, anon, authenticated;
grant execute on function public.signaler_erreur(text, int, text, text) to anon, authenticated;
grant execute on function public.erreurs_a_traiter(), public.classer_erreur(uuid) to authenticated;
