-- Lotería Guanaca · esquema inicial
-- Tablas, RLS (solo lectura para el cliente), funciones RPC y Realtime.

-- ========== Tablas ==========

create table public.rooms (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  host_id uuid not null,
  status text not null default 'waiting' check (status in ('waiting', 'playing', 'finished')),
  round int not null default 0,
  draw_index int not null default 0,
  last_draw_at timestamptz,
  winner_player_id uuid,
  winning_line int[],
  created_at timestamptz not null default now()
);

create table public.players (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms (id) on delete cascade,
  user_id uuid,
  nickname text not null,
  is_bot boolean not null default false,
  blocked_until_draw int not null default 0,
  joined_at timestamptz not null default now(),
  unique (room_id, user_id)
);
create unique index players_room_nickname_key on public.players (room_id, lower(nickname));

alter table public.rooms
  add constraint rooms_winner_player_fk
  foreign key (winner_player_id) references public.players (id) on delete set null;

create table public.room_decks (
  room_id uuid primary key references public.rooms (id) on delete cascade,
  round int not null,
  deck int[] not null
);

create table public.boards (
  room_id uuid not null references public.rooms (id) on delete cascade,
  round int not null,
  player_id uuid not null references public.players (id) on delete cascade,
  cards int[] not null,
  sig int[] not null,
  primary key (room_id, round, player_id),
  unique (room_id, round, sig)
);

create table public.called_cards (
  room_id uuid not null references public.rooms (id) on delete cascade,
  round int not null,
  position int not null,
  card_id int not null,
  called_at timestamptz not null default now(),
  primary key (room_id, round, position)
);

-- ========== Helpers (usados por RLS) ==========

create function public.is_room_member(p_room_id uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.players
    where room_id = p_room_id and user_id = (select auth.uid())
  );
$$;

create function public.is_my_player(p_player_id uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.players
    where id = p_player_id and user_id = (select auth.uid())
  );
$$;

create function public.room_is_finished(p_room_id uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.rooms where id = p_room_id and status = 'finished');
$$;

-- Devuelve las 3 posiciones (0-8) de la primera línea completa, o null.
create function public.find_line(p_cards int[], p_called int[]) returns int[]
language plpgsql immutable set search_path = '' as $$
declare
  v_lines int[] := array[0,1,2, 3,4,5, 6,7,8, 0,3,6, 1,4,7, 2,5,8, 0,4,8, 2,4,6];
  i int; a int; b int; c int;
begin
  for i in 0..7 loop
    a := v_lines[i * 3 + 1]; b := v_lines[i * 3 + 2]; c := v_lines[i * 3 + 3];
    if p_cards[a + 1] = any (p_called)
       and p_cards[b + 1] = any (p_called)
       and p_cards[c + 1] = any (p_called) then
      return array[a, b, c];
    end if;
  end loop;
  return null;
end;
$$;

-- ========== RLS: solo SELECT para el cliente ==========

alter table public.rooms enable row level security;
alter table public.players enable row level security;
alter table public.room_decks enable row level security;
alter table public.boards enable row level security;
alter table public.called_cards enable row level security;

create policy "members read rooms" on public.rooms
  for select to authenticated using (public.is_room_member(id));

create policy "members read players" on public.players
  for select to authenticated using (public.is_room_member(room_id));

create policy "members read called cards" on public.called_cards
  for select to authenticated using (public.is_room_member(room_id));

create policy "read own board, or all when finished" on public.boards
  for select to authenticated using (
    public.is_room_member(room_id)
    and (public.is_my_player(player_id) or public.room_is_finished(room_id))
  );

revoke all on public.rooms, public.players, public.room_decks, public.boards, public.called_cards
  from anon, authenticated;
grant select on public.rooms, public.players, public.boards, public.called_cards to authenticated;

-- ========== RPC ==========

create function public.create_room(p_nickname text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_nick text := btrim(coalesce(p_nickname, ''));
  v_alphabet constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  v_code text;
  v_room_id uuid;
  i int;
begin
  if v_uid is null then raise exception 'NOT_AUTHENTICATED'; end if;
  if char_length(v_nick) not between 1 and 20 then raise exception 'BAD_NICKNAME'; end if;

  for attempt in 1..10 loop
    v_code := '';
    for i in 1..4 loop
      v_code := v_code || substr(v_alphabet, 1 + floor(random() * 31)::int, 1);
    end loop;
    begin
      insert into public.rooms (code, host_id) values (v_code, v_uid) returning id into v_room_id;
      exit;
    exception when unique_violation then
      v_room_id := null;
    end;
  end loop;
  if v_room_id is null then raise exception 'CODE_GENERATION_FAILED'; end if;

  insert into public.players (room_id, user_id, nickname) values (v_room_id, v_uid, v_nick);
  return v_code;
end;
$$;

create function public.join_room(p_code text, p_nickname text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_nick text := btrim(coalesce(p_nickname, ''));
  v_room public.rooms;
begin
  if v_uid is null then raise exception 'NOT_AUTHENTICATED'; end if;

  select * into v_room from public.rooms where code = upper(btrim(coalesce(p_code, ''))) for update;
  if not found then raise exception 'ROOM_NOT_FOUND'; end if;

  if exists (select 1 from public.players where room_id = v_room.id and user_id = v_uid) then
    return v_room.id;
  end if;

  if char_length(v_nick) not between 1 and 20 then raise exception 'BAD_NICKNAME'; end if;
  if (select count(*) from public.players where room_id = v_room.id) >= 10 then
    raise exception 'ROOM_FULL';
  end if;

  begin
    insert into public.players (room_id, user_id, nickname) values (v_room.id, v_uid, v_nick);
  exception when unique_violation then
    raise exception 'NICKNAME_TAKEN';
  end;
  return v_room.id;
end;
$$;

create function public.start_round(p_room_id uuid, p_with_bot boolean default false) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_room public.rooms;
  v_player record;
  v_cards int[];
begin
  select * into v_room from public.rooms where id = p_room_id for update;
  if not found then raise exception 'ROOM_NOT_FOUND'; end if;
  if v_room.host_id is distinct from v_uid then raise exception 'NOT_HOST'; end if;
  if v_room.status = 'playing' then raise exception 'BAD_STATE'; end if;

  if p_with_bot and not exists (select 1 from public.players where room_id = p_room_id and is_bot) then
    insert into public.players (room_id, nickname, is_bot) values (p_room_id, 'Cipitío (bot)', true);
  end if;

  update public.rooms set
    status = 'playing',
    round = round + 1,
    draw_index = 0,
    last_draw_at = now() - interval '4 seconds',
    winner_player_id = null,
    winning_line = null
  where id = p_room_id
  returning * into v_room;

  update public.players set blocked_until_draw = 0 where room_id = p_room_id;

  insert into public.room_decks (room_id, round, deck)
  values (p_room_id, v_room.round, (select array_agg(g order by random()) from generate_series(1, 24) g))
  on conflict (room_id) do update set round = excluded.round, deck = excluded.deck;

  for v_player in select id from public.players where room_id = p_room_id loop
    loop
      select array_agg(c order by r) into v_cards
      from (select g as c, random() as r from generate_series(1, 24) g order by r limit 9) s;
      begin
        insert into public.boards (room_id, round, player_id, cards, sig)
        values (
          p_room_id, v_room.round, v_player.id, v_cards,
          (select array_agg(x order by x) from unnest(v_cards) x)
        );
        exit;
      exception when unique_violation then
        null;
      end;
    end loop;
  end loop;
end;
$$;

create function public.draw_card(p_room_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_room public.rooms;
  v_called int[];
  v_bot record;
  v_line int[];
begin
  select * into v_room from public.rooms where id = p_room_id for update;
  if not found then raise exception 'ROOM_NOT_FOUND'; end if;
  if v_room.host_id is distinct from auth.uid() then raise exception 'NOT_HOST'; end if;
  if v_room.status <> 'playing' then return; end if;
  if now() - v_room.last_draw_at < interval '3.5 seconds' then return; end if;

  select coalesce(array_agg(card_id), '{}') into v_called
  from public.called_cards where room_id = p_room_id and round = v_room.round;

  for v_bot in
    select p.id, b.cards from public.players p
    join public.boards b on b.player_id = p.id and b.room_id = p.room_id and b.round = v_room.round
    where p.room_id = p_room_id and p.is_bot
  loop
    v_line := public.find_line(v_bot.cards, v_called);
    if v_line is not null then
      update public.rooms set status = 'finished', winner_player_id = v_bot.id, winning_line = v_line
      where id = p_room_id;
      return;
    end if;
  end loop;

  if v_room.draw_index >= 24 then
    if now() - v_room.last_draw_at >= interval '30 seconds' then
      update public.rooms set status = 'finished' where id = p_room_id;
    end if;
    return;
  end if;

  insert into public.called_cards (room_id, round, position, card_id)
  select p_room_id, v_room.round, v_room.draw_index + 1, d.deck[v_room.draw_index + 1]
  from public.room_decks d where d.room_id = p_room_id;

  update public.rooms set draw_index = draw_index + 1, last_draw_at = now() where id = p_room_id;
end;
$$;

create function public.claim_loteria(p_room_id uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_room public.rooms;
  v_player public.players;
  v_cards int[];
  v_called int[];
  v_line int[];
begin
  select * into v_room from public.rooms where id = p_room_id for update;
  if not found then raise exception 'ROOM_NOT_FOUND'; end if;

  select * into v_player from public.players
  where room_id = p_room_id and user_id = auth.uid() and not is_bot;
  if not found then raise exception 'NOT_MEMBER'; end if;

  if v_room.status <> 'playing' then return jsonb_build_object('result', 'too_late'); end if;
  if v_room.draw_index >= 24 and now() - v_room.last_draw_at >= interval '30 seconds' then
    update public.rooms set status = 'finished' where id = p_room_id;
    return jsonb_build_object('result', 'too_late');
  end if;

  select cards into v_cards from public.boards
  where room_id = p_room_id and round = v_room.round and player_id = v_player.id;
  if not found then return jsonb_build_object('result', 'no_board'); end if;

  if v_room.draw_index < v_player.blocked_until_draw then
    return jsonb_build_object('result', 'cooldown', 'blocked_until_draw', v_player.blocked_until_draw);
  end if;

  select coalesce(array_agg(card_id), '{}') into v_called
  from public.called_cards where room_id = p_room_id and round = v_room.round;

  v_line := public.find_line(v_cards, v_called);
  if v_line is not null then
    update public.rooms set status = 'finished', winner_player_id = v_player.id, winning_line = v_line
    where id = p_room_id;
    return jsonb_build_object('result', 'win', 'line', to_jsonb(v_line));
  end if;

  update public.players set blocked_until_draw = v_room.draw_index + 2 where id = v_player.id;
  return jsonb_build_object('result', 'invalid', 'blocked_until_draw', v_room.draw_index + 2);
end;
$$;

-- ========== Permisos de funciones ==========

revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function
  public.is_room_member(uuid),
  public.is_my_player(uuid),
  public.room_is_finished(uuid),
  public.create_room(text),
  public.join_room(text, text),
  public.start_round(uuid, boolean),
  public.draw_card(uuid),
  public.claim_loteria(uuid)
to authenticated;

-- ========== Realtime ==========

alter publication supabase_realtime add table public.rooms, public.players, public.called_cards;
