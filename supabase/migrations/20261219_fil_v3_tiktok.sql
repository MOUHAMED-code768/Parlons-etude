-- Parlons Études — fil « Pour toi » v3, inspiré de TikTok
--
-- Signaux appris en continu (par élève, par publication) dans post_signaux :
--   - temps passé sur la publication (duree_ms), écoute / lecture jusqu'au bout (fini) ;
--   - « passé » : moins de 1,2 s sans aller au bout = signal négatif ;
--   - « Pas intéressé » : signal très négatif, la publication ne revient plus.
-- Ajoutés aux j'aime, commentaires et enregistrements, ils construisent :
--   1. le profil d'intérêts de l'élève (matières, auteurs) ;
--   2. un filtrage collaboratif : ce qu'aiment les élèves qui aiment les mêmes choses que lui ;
--   3. la qualité globale de chaque publication (taux d'engagement, temps de lecture, taux de passage) ;
--   4. un test pour chaque nouvelle publication (petit public d'abord, puis plus si elle plaît) ;
--   5. presque jamais de déjà-vu, de la diversité (auteur, matière) et un peu de découverte aléatoire.

create table if not exists public.post_signaux (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  vues int not null default 0,
  duree_ms int not null default 0,
  fini boolean not null default false,
  pas_interesse boolean not null default false,
  maj timestamptz not null default now(),
  primary key (post_id, user_id)
);
create index if not exists post_signaux_user_idx on public.post_signaux (user_id, maj desc);
alter table public.post_signaux enable row level security;
drop policy if exists signaux_lire on public.post_signaux;
create policy signaux_lire on public.post_signaux for select to authenticated
  using (user_id = (select auth.uid()));
-- Pas d'écriture directe : uniquement via les fonctions ci-dessous.

-- Enregistre un passage sur une publication (appelé quand elle quitte l'écran).
create or replace function public.signal_vue(p_post uuid, p_duree_ms int, p_fini boolean default false)
returns void language plpgsql security definer set search_path = public as $$
declare moi uuid := auth.uid();
begin
  if moi is null or p_post is null then return; end if;
  insert into public.post_signaux (post_id, user_id, vues, duree_ms, fini)
  values (p_post, moi, 1, least(greatest(coalesce(p_duree_ms, 0), 0), 120000), coalesce(p_fini, false))
  on conflict (post_id, user_id) do update set
    vues = least(post_signaux.vues + 1, 1000),
    duree_ms = least(post_signaux.duree_ms + least(greatest(coalesce(p_duree_ms, 0), 0), 120000), 3600000),
    fini = post_signaux.fini or coalesce(p_fini, false),
    maj = now();
exception when foreign_key_violation then return; -- publication supprimée entre-temps
end $$;

-- « Pas intéressé » (ou annulation avec p_valeur = false).
create or replace function public.pas_interesse(p_post uuid, p_valeur boolean default true)
returns void language plpgsql security definer set search_path = public as $$
declare moi uuid := auth.uid();
begin
  if moi is null or p_post is null then raise exception 'Connecte-toi.'; end if;
  insert into public.post_signaux (post_id, user_id, pas_interesse)
  values (p_post, moi, coalesce(p_valeur, true))
  on conflict (post_id, user_id) do update set pas_interesse = coalesce(p_valeur, true), maj = now();
end $$;

create or replace function public.fil_v3(p_vue text default 'pour-toi', p_limite int default 15, p_exclure uuid[] default '{}')
returns table(id uuid, user_id uuid, auteur text, title text, body text, matiere text, niveau text, serie text,
              kind text, media_path text, created_at timestamptz, nb_likes bigint, aime boolean, nb_comments bigint,
              sauve boolean, nb_vues bigint, auteur_prof boolean, score double precision, raison text)
language sql volatile security definer set search_path = public as $$
with
moi as (select (select auth.uid()) as uid),
mon_profil as (select pr.niveau, pr.serie from profiles pr, moi where pr.id = moi.uid),
bloques as (
  select b.blocked_id as u from blocks b, moi where b.blocker_id = moi.uid
  union select b.blocker_id from blocks b, moi where b.blocked_id = moi.uid
),
suivis as (select f.followed_id as u from follows f, moi where f.follower_id = moi.uid),

-- Ce que l'élève a montré qu'il aime (ou pas), sur 60 jours.
mes_signaux as (
  select s.post_id, s.duree_ms, s.fini, s.pas_interesse, s.vues, p.kind,
         -- temps « attendu » pour lire la publication
         (case when p.kind in ('audio', 'video') then 15000
               when p.kind = 'photo' then 4500
               else 2500 + 35 * least(length(coalesce(p.title, '') || coalesce(p.body, '')), 600) end)::float as attendu
  from post_signaux s join posts p on p.id = s.post_id, moi
  where s.user_id = moi.uid and s.maj > now() - interval '60 days'
),
mes_interactions as (
  select l.post_id, 1.0::float as poids from post_likes l, moi where l.user_id = moi.uid and l.created_at > now() - interval '60 days'
  union all
  select c.post_id, 2.0 from post_comments c, moi where c.user_id = moi.uid and c.created_at > now() - interval '60 days'
  union all
  select s.post_id, 3.0 from post_saves s, moi where s.user_id = moi.uid and s.created_at > now() - interval '60 days'
  union all
  select m.post_id,
    case when m.pas_interesse then -4.0
         when m.fini then 1.5
         when m.duree_ms < 1200 then -0.5
         else least(m.duree_ms / m.attendu, 2.0) * 0.8 end
  from mes_signaux m
),
affinite_matiere as (
  select p.matiere, sum(i.poids) / greatest((select sum(abs(poids)) from mes_interactions), 1) as part
  from mes_interactions i join posts p on p.id = i.post_id group by p.matiere
),
affinite_auteur as (
  select p.user_id as u, sum(i.poids) as poids
  from mes_interactions i join posts p on p.id = i.post_id, moi
  where p.user_id <> moi.uid group by p.user_id
),
-- Filtrage collaboratif : élèves qui ont aimé les mêmes publications que moi.
mes_positifs as (select post_id from mes_interactions group by post_id having sum(poids) >= 1),
semblables as (
  select x.user_id as u, count(*)::float as sim
  from (
    select l.user_id, l.post_id from post_likes l
    union select s.user_id, s.post_id from post_saves s
    union select g.user_id, g.post_id from post_signaux g where g.fini or g.duree_ms >= 8000
  ) x, moi
  where x.post_id in (select post_id from mes_positifs) and x.user_id <> moi.uid
  group by x.user_id order by count(*) desc limit 40
),
reco_collab as (
  select y.post_id, sum(sb.sim) as force
  from (select l.user_id, l.post_id from post_likes l union select s.user_id, s.post_id from post_saves s) y
  join semblables sb on sb.u = y.user_id
  group by y.post_id
),
max_collab as (select greatest(max(force), 1) as m from reco_collab),

candidats as (
  select p.* from posts p, moi
  where moi.uid is not null
    and not (p.id = any(coalesce(p_exclure, '{}')))
    and not exists (select 1 from bloques b where b.u = p.user_id)
    and not exists (select 1 from post_signaux g where g.post_id = p.id and g.user_id = moi.uid and g.pas_interesse and coalesce(p_vue, 'pour-toi') <> 'gardes')
    and case coalesce(p_vue, 'pour-toi')
      when 'suivis' then p.user_id in (select u from suivis)
      when 'sons'   then p.kind = 'audio'
      when 'gardes' then exists (select 1 from post_saves s where s.post_id = p.id and s.user_id = moi.uid)
      else true end
  order by p.created_at desc
  limit 1500
),
mesures as (
  select c.*,
    (select count(*) from post_likes l where l.post_id = c.id) as n_likes,
    (select count(*) from post_comments k where k.post_id = c.id) as n_coms,
    (select count(*) from post_saves s where s.post_id = c.id) as n_saves,
    (select count(*) from post_views v where v.post_id = c.id) as n_vues,
    (select count(*) from post_reports r where r.post_id = c.id) as n_signal,
    q.n_sig, q.n_fini, q.n_passe, q.n_pasint, q.lecture,
    exists (select 1 from post_likes l, moi where l.post_id = c.id and l.user_id = moi.uid) as j_aime,
    exists (select 1 from post_saves s, moi where s.post_id = c.id and s.user_id = moi.uid) as j_ai_garde,
    (exists (select 1 from post_views v, moi where v.post_id = c.id and v.user_id = moi.uid)
      or exists (select 1 from post_signaux g, moi where g.post_id = c.id and g.user_id = moi.uid and g.vues > 0)) as deja_vu,
    exists (select 1 from teacher_profiles t where t.user_id = c.user_id and t.statut = 'valide') as est_prof,
    c.user_id in (select u from suivis) as est_suivi,
    coalesce((select a.poids from affinite_auteur a where a.u = c.user_id), 0) as aff_auteur,
    coalesce((select a.part from affinite_matiere a where a.matiere = c.matiere), 0) as aff_matiere,
    coalesce((select r.force from reco_collab r where r.post_id = c.id), 0) / (select m from max_collab) as collab,
    extract(epoch from (now() - c.created_at)) / 3600.0 as age_h,
    c.user_id = (select uid from moi) as est_moi,
    (select ss.created_at from post_saves ss, moi where ss.post_id = c.id and ss.user_id = moi.uid) as garde_le
  from candidats c
  left join lateral (
    select count(*) as n_sig,
           count(*) filter (where g.fini) as n_fini,
           count(*) filter (where not g.fini and g.duree_ms < 1200 and g.vues > 0) as n_passe,
           count(*) filter (where g.pas_interesse) as n_pasint,
           coalesce(avg(least(g.duree_ms / 1000.0, 60)) filter (where g.vues > 0), 0) as lecture
    from post_signaux g where g.post_id = c.id
  ) q on true
),
notes as (
  select m.*,
    -- Qualité globale (lissée pour les publications peu vues)
    ( 1
      + ln(1 + m.n_likes + 3 * m.n_coms + 4 * m.n_saves)
      + 2.5 * (m.n_likes + 3 * m.n_coms + 4 * m.n_saves + 1)::float / (m.n_vues + 5)
      + 1.5 * (m.n_fini + 1)::float / (m.n_sig + 3)
      + least(m.lecture / 20.0, 1)
      - 1.5 * m.n_passe::float / (m.n_sig + 3)
      - 3.0 * m.n_pasint::float / (m.n_sig + 3)
    ) as qualite,
    -- Pertinence pour cet élève
    ( 1
      + case when m.niveau = (select niveau from mon_profil) then 0.5 else 0 end
      + case when m.serie  = (select serie  from mon_profil) then 0.25 else 0 end
      + case when m.est_suivi then 0.7 else 0 end
      + greatest(least(m.aff_auteur / 5.0, 0.8), -0.6)
      + greatest(1.6 * m.aff_matiere, -0.7)
      + 1.2 * m.collab
      + case when m.est_prof then 0.3 else 0 end
    ) as pertinence
  from mesures m
),
scores as (
  select n.*,
    greatest(n.qualite, 0.2) * greatest(n.pertinence, 0.15)
      * (0.3 + 0.7 * power(0.5, n.age_h / 96.0))                          -- fraîcheur
      * case when n.age_h < 48 and n.n_vues < 30 then 1.6 else 1 end      -- test des nouvelles publications
      * case when n.deja_vu then 0.06 else 1 end                          -- presque jamais de déjà-vu
      * case when n.n_signal >= 2 then 0.4 else 1 end
      * case when n.est_moi and n.age_h < 0.5 then 3 when n.est_moi then 0.3 else 1 end
      * (0.8 + 0.4 * random())                                            -- découverte : un peu de hasard
      as score_base
  from notes n
),
diversifie as (
  select s.*,
    s.score_base
      * power(0.5, row_number() over (partition by s.user_id order by s.score_base desc) - 1)
      * power(0.8, row_number() over (partition by s.matiere order by s.score_base desc) - 1)
      as score_final
  from scores s
)
select d.id, d.user_id, d.auteur, d.title, d.body, d.matiere, d.niveau, d.serie,
  d.kind, d.media_path, d.created_at, d.n_likes, d.j_aime, d.n_coms, d.j_ai_garde, d.n_vues, d.est_prof,
  d.score_final,
  case
    when d.est_moi then 'Ta publication'
    when d.est_suivi then 'Tu suis @' || d.auteur
    when d.collab >= 0.3 then 'Aimé par des élèves comme toi'
    when d.est_prof then 'Professeur vérifié'
    when d.aff_matiere >= 0.25 then 'Tu aimes ' || d.matiere
    when d.age_h < 48 and d.n_vues < 30 then 'Nouveau'
    when d.n_likes + 3 * d.n_coms + 4 * d.n_saves >= 10 then 'Populaire'
    when d.niveau = (select niveau from mon_profil) then 'Élèves de ' || d.niveau
    else 'À découvrir'
  end
from diversifie d
order by
  case when p_vue = 'gardes' then extract(epoch from d.garde_le) end desc nulls last,
  case when p_vue = 'suivis' then extract(epoch from d.created_at) end desc nulls last,
  d.score_final desc,
  d.created_at desc
limit greatest(least(coalesce(p_limite, 15), 50), 1);
$$;

revoke execute on function public.signal_vue(uuid, int, boolean) from public, anon;
grant execute on function public.signal_vue(uuid, int, boolean) to authenticated;
revoke execute on function public.pas_interesse(uuid, boolean) from public, anon;
grant execute on function public.pas_interesse(uuid, boolean) to authenticated;
revoke execute on function public.fil_v3(text, int, uuid[]) from public, anon;
grant execute on function public.fil_v3(text, int, uuid[]) to authenticated;
