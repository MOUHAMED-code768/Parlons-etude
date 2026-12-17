-- Parlons Études — algorithme du fil, version 2
-- Nouvelle fonction fil_v2 ; l'ancienne fil_pour_toi est conservée telle quelle
-- (le site déjà en ligne continue de fonctionner pendant la transition).
--
-- Vues : 'pour-toi' (recommandé), 'suivis' (chronologique, comptes suivis),
--        'sons' (audios recommandés), 'gardes' (enregistrés, du plus récent).
--
-- Score « Pour toi » = QUALITÉ × PERTINENCE × FRAÎCHEUR × NOUVEAUTÉ_POUR_MOI × DIVERSITÉ
--   QUALITÉ     : interactions pondérées (j'aime 1, commentaire 3, enregistrement 4)
--                 + taux d'engagement lissé (interactions / vues), pour qu'une
--                 bonne publication peu vue puisse percer face à une publication
--                 très vue mais peu appréciée.
--   PERTINENCE  : même niveau, même série, auteur suivi, auteur avec qui l'élève
--                 interagit, matières que l'élève aime (90 derniers jours),
--                 professeur vérifié.
--   FRAÎCHEUR   : décroissance douce (demi-vie 3 jours) avec un plancher de 25 % :
--                 un contenu de cours reste utile plusieurs semaines.
--   DÉCOUVERTE  : coup de pouce aux publications de moins de 12 h encore peu vues,
--                 pour que les nouveaux élèves soient vus.
--   DÉJÀ VU     : une publication déjà vue descend fortement (le fil se renouvelle).
--   SIGNALÉ     : une publication signalée par 2 élèves ou plus descend.
--   DIVERSITÉ   : la 2e publication d'un même auteur compte ×0,6, la 3e ×0,36, etc.
--   Les élèves bloqués (dans un sens ou dans l'autre) sont exclus partout.

create or replace function public.fil_v2(
  p_vue text default 'pour-toi',
  p_limite integer default 15,
  p_decalage integer default 0
)
returns table(
  id uuid, user_id uuid, auteur text, title text, body text, matiere text,
  niveau text, serie text, kind text, media_path text, created_at timestamptz,
  nb_likes bigint, aime boolean, nb_comments bigint, sauve boolean, nb_vues bigint,
  auteur_prof boolean, score double precision, raison text
)
language sql
stable
security definer
set search_path = public
as $$
with
moi as (
  select (select auth.uid()) as uid
),
mon_profil as (
  select pr.niveau, pr.serie from profiles pr, moi where pr.id = moi.uid
),
bloques as (
  select b.blocked_id as u from blocks b, moi where b.blocker_id = moi.uid
  union
  select b.blocker_id from blocks b, moi where b.blocked_id = moi.uid
),
suivis as (
  select f.followed_id as u from follows f, moi where f.follower_id = moi.uid
),
-- Ce que l'élève a aimé / commenté / enregistré ces 90 derniers jours
mes_interactions as (
  select l.post_id, 1.0 as poids from post_likes l, moi
    where l.user_id = moi.uid and l.created_at > now() - interval '90 days'
  union all
  select c.post_id, 2.0 from post_comments c, moi
    where c.user_id = moi.uid and c.created_at > now() - interval '90 days'
  union all
  select s.post_id, 3.0 from post_saves s, moi
    where s.user_id = moi.uid and s.created_at > now() - interval '90 days'
),
affinite_matiere as (
  select p.matiere, sum(i.poids) / greatest((select sum(poids) from mes_interactions), 1) as part
  from mes_interactions i join posts p on p.id = i.post_id
  group by p.matiere
),
affinite_auteur as (
  select p.user_id as u, sum(i.poids) as poids
  from mes_interactions i join posts p on p.id = i.post_id, moi
  where p.user_id <> moi.uid
  group by p.user_id
),
candidats as (
  select p.*
  from posts p, moi
  where moi.uid is not null
    and not exists (select 1 from bloques b where b.u = p.user_id)
    and case coalesce(p_vue, 'pour-toi')
      when 'suivis' then p.user_id in (select u from suivis)
      when 'sons'   then p.kind = 'audio'
      when 'gardes' then exists (select 1 from post_saves s where s.post_id = p.id and s.user_id = moi.uid)
      else true
    end
  order by p.created_at desc
  limit 1000
),
mesures as (
  select c.*,
    (select count(*) from post_likes l where l.post_id = c.id) as n_likes,
    (select count(*) from post_comments k where k.post_id = c.id) as n_coms,
    (select count(*) from post_saves s where s.post_id = c.id) as n_saves,
    (select count(*) from post_views v where v.post_id = c.id) as n_vues,
    (select count(*) from post_reports r where r.post_id = c.id) as n_signal,
    exists (select 1 from post_likes l, moi where l.post_id = c.id and l.user_id = moi.uid) as j_aime,
    exists (select 1 from post_saves s, moi where s.post_id = c.id and s.user_id = moi.uid) as j_ai_garde,
    exists (select 1 from post_views v, moi where v.post_id = c.id and v.user_id = moi.uid) as deja_vu,
    exists (select 1 from teacher_profiles t where t.user_id = c.user_id and t.statut = 'valide') as est_prof,
    c.user_id in (select u from suivis) as est_suivi,
    coalesce((select a.poids from affinite_auteur a where a.u = c.user_id), 0) as aff_auteur,
    coalesce((select a.part from affinite_matiere a where a.matiere = c.matiere), 0) as aff_matiere,
    extract(epoch from (now() - c.created_at)) / 3600.0 as age_h,
    c.user_id = (select uid from moi) as est_moi,
    (select ss.created_at from post_saves ss, moi where ss.post_id = c.id and ss.user_id = moi.uid) as garde_le
  from candidats c
),
notes as (
  select m.*,
    (
      -- QUALITÉ
      (1 + ln(1 + m.n_likes + 3 * m.n_coms + 4 * m.n_saves)
         + 2 * (m.n_likes + 3 * m.n_coms + 4 * m.n_saves + 1)::float / (m.n_vues + 5))
      -- PERTINENCE
      * (1
         + case when m.niveau = (select niveau from mon_profil) then 0.6 else 0 end
         + case when m.serie  = (select serie  from mon_profil) then 0.3 else 0 end
         + case when m.est_suivi then 0.8 else 0 end
         + least(m.aff_auteur / 5.0, 0.6)
         + 1.2 * m.aff_matiere
         + case when m.est_prof then 0.4 else 0 end)
      -- FRAÎCHEUR (demi-vie 72 h, plancher 25 %)
      * (0.25 + 0.75 * power(0.5, m.age_h / 72.0))
      -- DÉCOUVERTE : récent et encore peu vu
      * case when m.age_h < 12 and m.n_vues < 20 then 1.5 else 1 end
      -- DÉJÀ VU / SIGNALÉ
      * case when m.deja_vu then 0.35 else 1 end
      * case when m.n_signal >= 2 then 0.4 else 1 end
      -- Sa propre publication toute récente reste visible en haut
      * case when m.est_moi and m.age_h < 0.5 then 3 when m.est_moi then 0.5 else 1 end
    ) as score_base
  from mesures m
),
diversifie as (
  select n.*,
    n.score_base * power(0.6, row_number() over (partition by n.user_id order by n.score_base desc) - 1) as score_final
  from notes n
)
select d.id, d.user_id, d.auteur, d.title, d.body, d.matiere, d.niveau, d.serie,
  d.kind, d.media_path, d.created_at,
  d.n_likes, d.j_aime, d.n_coms, d.j_ai_garde, d.n_vues, d.est_prof,
  d.score_final,
  case
    when d.est_moi then 'Ta publication'
    when d.est_suivi then 'Tu suis @' || d.auteur
    when d.est_prof then 'Professeur vérifié'
    when d.aff_matiere >= 0.3 then 'Tu aimes ' || d.matiere
    when d.age_h < 12 and d.n_vues < 20 then 'Nouveau'
    when d.n_likes + 3 * d.n_coms + 4 * d.n_saves >= 10 then 'Populaire'
    when d.niveau = (select niveau from mon_profil) then 'Élèves de ' || d.niveau
    else null
  end
from diversifie d
order by
  case when p_vue = 'gardes' then extract(epoch from d.garde_le) end desc nulls last,
  case when p_vue = 'suivis' then extract(epoch from d.created_at) end desc nulls last,
  d.score_final desc,
  d.created_at desc
limit greatest(least(coalesce(p_limite, 15), 50), 1)
offset greatest(coalesce(p_decalage, 0), 0);
$$;

revoke all on function public.fil_v2(text, integer, integer) from public, anon;
grant execute on function public.fil_v2(text, integer, integer) to authenticated;
