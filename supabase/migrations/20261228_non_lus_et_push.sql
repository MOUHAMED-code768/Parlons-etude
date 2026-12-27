-- Parlons Études — messages non lus et notifications push
--
-- 1. NON LUS : la table lectures retient jusqu'où chaque élève a lu chaque discussion.
-- 2. PUSH : chaque appareil qui accepte les notifications est enregistré dans push_abonnements.
--    Un appel, ou une notification utile (message, appel manqué, commentaire, abonné), déclenche
--    la fonction serveur « pousser » (supabase/functions/pousser). Le contenu des messages
--    n'est jamais envoyé. Une panne des notifications ne bloque jamais un message ni un appel.

create extension if not exists pg_net;

-- ---------- 1. Non lus ----------

create table if not exists public.lectures (
  user_id uuid not null references auth.users(id) on delete cascade,
  group_id uuid not null references public.groups(id) on delete cascade,
  lu_le timestamptz not null default now(),
  primary key (user_id, group_id)
);
create index if not exists lectures_groupe on public.lectures (group_id);
create index if not exists messages_groupe_date on public.messages (group_id, created_at desc);
alter table public.lectures enable row level security;
revoke all on public.lectures from anon, authenticated;

-- Départ à zéro : les anciens messages ne sont pas comptés comme non lus.
insert into public.lectures (user_id, group_id)
select gm.user_id, gm.group_id from public.group_members gm join auth.users u on u.id = gm.user_id
on conflict do nothing;

create or replace function public.non_lus()
returns table (group_id uuid, nb integer, dernier timestamptz)
language sql stable security definer set search_path = public as $$
  select gm.group_id,
    (select count(*)::int from (
       select 1 from public.messages m
       where m.group_id = gm.group_id and m.user_id <> gm.user_id
         and m.created_at > coalesce(l.lu_le, gm.joined_at) limit 100) x),
    (select max(m.created_at) from public.messages m where m.group_id = gm.group_id)
  from public.group_members gm
  left join public.lectures l on l.group_id = gm.group_id and l.user_id = gm.user_id
  where gm.user_id = auth.uid()
$$;

-- Discussion lue ; ses notifications de message et d'appel manqué le sont aussi.
create or replace function public.marquer_lu(p_groupe uuid)
returns void language plpgsql security definer set search_path = public as $$
declare moi uuid := auth.uid();
begin
  if not exists (select 1 from public.group_members where group_id = p_groupe and user_id = moi) then return; end if;
  insert into public.lectures (user_id, group_id, lu_le) values (moi, p_groupe, now())
  on conflict (user_id, group_id) do update set lu_le = now();
  update public.notifications n set lu = true
  from public.group_members gm join public.groups g on g.id = gm.group_id
  where g.id = p_groupe and g.type = 'direct' and gm.user_id <> moi
    and n.user_id = moi and n.actor_id = gm.user_id and n.kind in ('message', 'appel') and not n.lu;
end $$;

-- ---------- 2. Push ----------

create table if not exists public.push_abonnements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  cree_le timestamptz not null default now()
);
create index if not exists push_abonnements_user on public.push_abonnements (user_id, cree_le desc);
alter table public.push_abonnements enable row level security;
revoke all on public.push_abonnements from anon, authenticated;
grant select, delete on public.push_abonnements to service_role;

-- Réglages privés : une seule ligne, lisible par le serveur seulement.
-- Les clés sont créées par la fonction « pousser » elle-même : personne n'a à les copier.
create table if not exists public.push_config (
  id boolean primary key default true check (id),
  secret text not null default encode(extensions.gen_random_bytes(32), 'hex'),
  cle_publique text,
  cle_privee text
);
insert into public.push_config default values on conflict do nothing;
alter table public.push_config enable row level security;
revoke all on public.push_config from anon, authenticated;
grant select, update on public.push_config to service_role;

create or replace function public.cle_push()
returns text language sql stable security definer set search_path = public as $$
  select cle_publique from public.push_config
$$;

create or replace function public.abonner_push(p_endpoint text, p_p256dh text, p_auth text)
returns void language plpgsql security definer set search_path = public as $$
declare moi uuid := auth.uid();
begin
  if moi is null then raise exception 'Connecte-toi pour activer les notifications.'; end if;
  -- Seulement les services de notification des navigateurs.
  if p_endpoint is null or length(p_endpoint) > 1000 or length(coalesce(p_p256dh, '')) not between 40 and 200
     or length(coalesce(p_auth, '')) not between 10 and 100
     or p_endpoint !~ '^https://([a-z0-9-]+\.)*(googleapis\.com|push\.apple\.com|push\.services\.mozilla\.com|notify\.windows\.com)/' then
    raise exception 'Ce navigateur ne permet pas les notifications.';
  end if;
  insert into public.push_abonnements (user_id, endpoint, p256dh, auth) values (moi, p_endpoint, p_p256dh, p_auth)
  on conflict (endpoint) do update set user_id = moi, p256dh = excluded.p256dh, auth = excluded.auth, cree_le = now();
  -- 5 appareils au plus : les plus anciens sont oubliés.
  delete from public.push_abonnements where user_id = moi and id not in (
    select id from public.push_abonnements where user_id = moi order by cree_le desc limit 5);
end $$;

create or replace function public.desabonner_push(p_endpoint text)
returns void language sql security definer set search_path = public as $$
  delete from public.push_abonnements where endpoint = p_endpoint and user_id = auth.uid()
$$;

create or replace function public.declencher_push()
returns trigger language plpgsql security definer set search_path = public as $$
declare dest uuid; cle text;
begin
  dest := case when tg_table_name = 'appels' then (to_jsonb(new) ->> 'vers')::uuid else (to_jsonb(new) ->> 'user_id')::uuid end;
  if exists (select 1 from public.push_abonnements where user_id = dest) then
    select secret into cle from public.push_config;
    perform net.http_post(
      url := 'https://shtrygqhuyopbzhamgqv.supabase.co/functions/v1/pousser',
      headers := jsonb_build_object('content-type', 'application/json', 'x-secret', cle),
      body := jsonb_build_object('type', tg_table_name, 'id', new.id));
  end if;
  return new;
exception when others then
  raise warning 'push: %', sqlerrm;
  return new;
end $$;
drop trigger if exists trg_push_appel on public.appels;
create trigger trg_push_appel after insert on public.appels
  for each row execute function public.declencher_push();
drop trigger if exists trg_push_notification on public.notifications;
create trigger trg_push_notification after insert on public.notifications
  for each row when (new.kind in ('message', 'appel', 'comment', 'follow'))
  execute function public.declencher_push();

revoke execute on function public.non_lus(), public.marquer_lu(uuid), public.cle_push(),
  public.abonner_push(text, text, text), public.desabonner_push(text) from public, anon;
grant execute on function public.non_lus(), public.marquer_lu(uuid), public.cle_push(),
  public.abonner_push(text, text, text), public.desabonner_push(text) to authenticated;
revoke execute on function public.declencher_push() from public, anon, authenticated;
