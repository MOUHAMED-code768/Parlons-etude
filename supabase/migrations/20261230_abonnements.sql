-- Accès payant aux fiches de Terminale. L'élève paie avec Wave, envoie son numéro de transaction,
-- et un administrateur vérifie dans Wave Business avant d'activer. Rien ne s'active tout seul.

create table public.abonnements (
  user_id uuid primary key references auth.users(id) on delete cascade,
  fin timestamptz not null
);
create table public.paiements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  reference text not null check (reference ~ '^[A-Z0-9_-]{6,40}$'),
  montant integer not null default 500,
  jours integer not null default 30,
  statut text not null default 'en_attente' check (statut in ('en_attente', 'valide', 'refuse')),
  cree_le timestamptz not null default now(),
  traite_le timestamptz,
  traite_par uuid references auth.users(id) on delete set null
);
create index paiements_user_idx on public.paiements (user_id, cree_le desc);
create index paiements_traite_par_idx on public.paiements (traite_par);
-- Un même paiement ne sert qu'une fois, et un élève n'a qu'une demande en cours.
create unique index paiements_reference_unique on public.paiements (reference) where statut <> 'refuse';
create unique index paiements_un_en_attente on public.paiements (user_id) where statut = 'en_attente';

alter table public.abonnements enable row level security;
alter table public.paiements enable row level security;
revoke all on public.abonnements, public.paiements from anon, authenticated;
grant select on public.abonnements, public.paiements to authenticated; -- toute écriture passe par les fonctions
create policy "abonnement_lire" on public.abonnements for select to authenticated using (user_id = (select auth.uid()));
create policy "paiements_lire" on public.paiements for select to authenticated using (user_id = (select auth.uid()));

alter table public.notifications drop constraint notifications_kind_check;
alter table public.notifications add constraint notifications_kind_check
  check (kind in ('like', 'comment', 'follow', 'message', 'appel', 'abonnement'));
drop trigger trg_push_notification on public.notifications;
create trigger trg_push_notification after insert on public.notifications for each row
  when (new.kind in ('message', 'appel', 'comment', 'follow', 'abonnement')) execute function public.declencher_push();

create function public.acces_terminale() returns boolean
language sql stable security definer set search_path to 'public' as $$
  select public.is_admin() or exists (select 1 from public.abonnements where user_id = auth.uid() and fin > now())
$$;

create function public.demander_activation(p_reference text) returns void
language plpgsql security definer set search_path to 'public' as $$
declare moi uuid := auth.uid(); ref text := upper(regexp_replace(coalesce(p_reference, ''), '\s', '', 'g')); nom text;
begin
  if moi is null then raise exception 'Connecte-toi.'; end if;
  if ref !~ '^[A-Z0-9_-]{6,40}$' then raise exception 'Ce numéro de transaction n''est pas valide. Recopie-le depuis ton reçu Wave.'; end if;
  if exists (select 1 from public.paiements where user_id = moi and statut = 'en_attente') then
    raise exception 'Tu as déjà une demande en cours de vérification.';
  end if;
  if (select count(*) from public.paiements where user_id = moi and cree_le > now() - interval '24 hours') >= 5 then
    raise exception 'Trop de demandes aujourd''hui. Réessaie demain.';
  end if;
  if exists (select 1 from public.paiements where reference = ref and statut <> 'refuse') then
    raise exception 'Ce numéro de transaction a déjà été utilisé.';
  end if;
  insert into public.paiements (user_id, reference) values (moi, ref);
  select username into nom from public.profiles where id = moi;
  insert into public.notifications (user_id, kind, texte)
  select user_id, 'abonnement', coalesce('@' || nom, 'Un élève') || ' a envoyé un paiement à vérifier (Moi, puis Modération).' from public.admins;
end $$;

create function public.demandes_paiement() returns table (id uuid, username text, full_name text, reference text, montant integer, jours integer, cree_le timestamptz)
language sql stable security definer set search_path to 'public' as $$
  select x.id, p.username, p.full_name, x.reference, x.montant, x.jours, x.cree_le
  from public.paiements x left join public.profiles p on p.id = x.user_id
  where public.is_admin() and x.statut = 'en_attente' order by x.cree_le
$$;

create function public.traiter_paiement(p_paiement uuid, p_valider boolean) returns void
language plpgsql security definer set search_path to 'public' as $$
declare x public.paiements%rowtype; f timestamptz;
begin
  if not public.is_admin() then raise exception 'Réservé aux administrateurs.'; end if;
  if p_valider is null then raise exception 'Choix manquant.'; end if;
  update public.paiements set statut = case when p_valider then 'valide' else 'refuse' end, traite_le = now(), traite_par = auth.uid()
  where id = p_paiement and statut = 'en_attente' returning * into x;
  if x.id is null then raise exception 'Cette demande est déjà traitée.'; end if;
  if p_valider then
    insert into public.abonnements as a (user_id, fin) values (x.user_id, now() + make_interval(days => x.jours))
    on conflict (user_id) do update set fin = greatest(a.fin, now()) + make_interval(days => x.jours)
    returning fin into f;
  end if;
  insert into public.notifications (user_id, kind, texte) values (x.user_id, 'abonnement',
    case when p_valider then 'Ton accès aux fiches de Terminale est actif jusqu''au ' || to_char(f, 'DD/MM/YYYY') || '.'
         else 'Nous n''avons pas retrouvé ton paiement. Vérifie le numéro de transaction et renvoie-le.' end);
end $$;

revoke execute on function public.acces_terminale(), public.demander_activation(text), public.demandes_paiement(), public.traiter_paiement(uuid, boolean) from public, anon;
grant execute on function public.acces_terminale(), public.demander_activation(text), public.demandes_paiement(), public.traiter_paiement(uuid, boolean) to authenticated;
