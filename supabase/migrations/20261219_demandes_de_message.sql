-- Parlons Études — demandes de message
--
-- Tout élève peut écrire à n'importe quel élève.
--   - Amis (ils se suivent l'un l'autre) : la conversation est ouverte tout de suite, comme avant.
--   - Sinon : la conversation commence comme une DEMANDE (groups.demande_de = l'expéditeur).
--     L'expéditeur peut envoyer UN seul message, en texte seulement (pas de photo, vocal ni fichier).
--     Le destinataire voit la demande et choisit : Accepter, Refuser (tout est effacé) ou Bloquer.
--     Tant qu'il n'a pas accepté, il ne peut pas répondre (il doit d'abord accepter).
--   - Anti-spam : 15 nouvelles demandes maximum par élève et par 24 h.
--   - Notifications : nouvelle demande, demande acceptée, nouveau message privé (une seule non lue
--     à la fois par expéditeur, pour ne pas inonder la cloche).

alter table public.groups add column if not exists demande_de uuid references auth.users(id) on delete set null;
alter table public.groups drop constraint if exists groups_demande_direct;
alter table public.groups add constraint groups_demande_direct check (demande_de is null or type = 'direct');

alter table public.notifications drop constraint if exists notifications_kind_check;
alter table public.notifications add constraint notifications_kind_check
  check (kind in ('like', 'comment', 'follow', 'message'));

-- Ouvre (ou retrouve) la conversation privée ; crée une demande si les deux ne sont pas amis.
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
    if not amis and (select count(*) from public.groups
                     where demande_de = moi and created_at > now() - interval '24 hours') >= 15 then
      raise exception 'Tu as envoyé beaucoup de demandes aujourd''hui. Réessaie demain.';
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

-- Le destinataire accepte la demande.
create or replace function public.accepter_demande(p_groupe uuid)
returns void language plpgsql security definer set search_path = public as $$
declare moi uuid := auth.uid(); de uuid; nom text;
begin
  select demande_de into de from public.groups where id = p_groupe and type = 'direct';
  if de is null or de = moi
     or not exists (select 1 from public.group_members where group_id = p_groupe and user_id = moi) then
    raise exception 'Aucune demande à accepter.';
  end if;
  update public.groups set demande_de = null where id = p_groupe;
  select username into nom from public.profiles where id = moi;
  insert into public.notifications (user_id, actor_id, kind, texte)
  values (de, moi, 'message', coalesce('@' || nom, 'Un élève') || ' a accepté ta demande de message');
end $$;

-- Le destinataire refuse : la conversation et son message sont effacés.
create or replace function public.refuser_demande(p_groupe uuid)
returns void language plpgsql security definer set search_path = public as $$
declare moi uuid := auth.uid(); de uuid;
begin
  select demande_de into de from public.groups where id = p_groupe and type = 'direct';
  if de is null or de = moi
     or not exists (select 1 from public.group_members where group_id = p_groupe and user_id = moi) then
    raise exception 'Aucune demande à refuser.';
  end if;
  delete from public.groups where id = p_groupe;
end $$;

-- Règles d'envoi dans une conversation privée.
create or replace function public.verifier_message_prive()
returns trigger language plpgsql security definer set search_path = public as $$
declare autre uuid; de uuid; prive boolean;
begin
  select type = 'direct', demande_de into prive, de from public.groups where id = new.group_id;
  if not coalesce(prive, false) then return new; end if;
  select user_id into autre from public.group_members
  where group_id = new.group_id and user_id <> new.user_id limit 1;
  if autre is null then
    raise exception 'Cette conversation est fermée.';
  end if;
  if public.est_bloque(new.user_id, autre) then
    raise exception 'Tu ne peux pas envoyer de message à cet élève.';
  end if;
  if de is not null then
    if new.user_id <> de then
      raise exception 'Accepte d''abord la demande pour répondre.';
    end if;
    if new.kind <> 'texte' then
      raise exception 'Le premier message d''une demande doit être un texte.';
    end if;
    if exists (select 1 from public.messages where group_id = new.group_id and user_id = new.user_id) then
      raise exception 'Attends que ta demande soit acceptée pour envoyer d''autres messages.';
    end if;
  end if;
  return new;
end $$;

-- Notification au destinataire : nouvelle demande, ou nouveau message (une seule non lue par expéditeur).
create or replace function public.notif_message_prive()
returns trigger language plpgsql security definer set search_path = public as $$
declare autre uuid; de uuid; nom text;
begin
  select demande_de into de from public.groups where id = new.group_id and type = 'direct';
  if not found then return new; end if;
  select user_id into autre from public.group_members
  where group_id = new.group_id and user_id <> new.user_id limit 1;
  if autre is null then return new; end if;
  if exists (select 1 from public.notifications
             where user_id = autre and actor_id = new.user_id and kind = 'message' and not lu) then
    return new;
  end if;
  select username into nom from public.profiles where id = new.user_id;
  insert into public.notifications (user_id, actor_id, kind, texte)
  values (autre, new.user_id, 'message', coalesce('@' || nom, 'Un élève') ||
          case when de is not null then ' veut t''envoyer un message (voir Discussions)'
               else ' t''a envoyé un message privé' end);
  return new;
end $$;
drop trigger if exists trg_notif_message_prive on public.messages;
create trigger trg_notif_message_prive after insert on public.messages
  for each row execute function public.notif_message_prive();

revoke execute on function public.accepter_demande(uuid) from public, anon;
grant execute on function public.accepter_demande(uuid) to authenticated;
revoke execute on function public.refuser_demande(uuid) from public, anon;
grant execute on function public.refuser_demande(uuid) to authenticated;
revoke execute on function public.notif_message_prive() from public, anon, authenticated;
revoke execute on function public.verifier_message_prive() from public, anon, authenticated;
