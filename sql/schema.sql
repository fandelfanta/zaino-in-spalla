-- Zaino in Spalla: profili, squadre, punti e sfida della settimana.
-- Si può rieseguire senza danni (idempotente). Incollalo in Supabase > SQL Editor > Run.
-- Nessun accesso diretto alle tabelle: il gioco usa solo le funzioni qui sotto.

create extension if not exists pgcrypto;

create table if not exists players(
  id uuid primary key default gen_random_uuid(),
  token uuid not null default gen_random_uuid(),
  nick text not null check (char_length(nick) between 2 and 16),
  avatar text not null check (char_length(avatar) between 1 and 16),
  created_at timestamptz not null default now(),
  last_seen timestamptz not null default now()
);

create table if not exists squads(
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null check (char_length(name) between 2 and 24),
  owner uuid references players(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists members(
  squad_id uuid not null references squads(id) on delete cascade,
  player_id uuid not null references players(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key(squad_id, player_id)
);

create table if not exists xp(
  id bigserial primary key,
  player_id uuid not null references players(id) on delete cascade,
  week text not null,
  points int not null check (points between 0 and 500),
  mode text,
  created_at timestamptz not null default now()
);
create index if not exists xp_player_week on xp(player_id, week);

create table if not exists weekly(
  id bigserial primary key,
  player_id uuid not null references players(id) on delete cascade,
  week text not null,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  correct int not null default 0,
  total int not null default 0,
  ms int
);
create index if not exists weekly_player_week on weekly(player_id, week);

alter table players enable row level security;
alter table squads  enable row level security;
alter table members enable row level security;
alter table xp      enable row level security;
alter table weekly  enable row level security;
revoke all on players, squads, members, xp, weekly from anon, authenticated;

-- ---------- funzioni di servizio (non esposte) ----------
create or replace function _week(t timestamptz default now()) returns text
language sql stable as $$ select to_char(t at time zone 'Europe/Rome', 'IYYY-"W"IW') $$;

create or replace function _me(p_id uuid, p_token uuid) returns uuid
language plpgsql security definer set search_path = public as $$
begin
  update players set last_seen = now() where id = p_id and token = p_token;
  if not found then raise exception 'PROFILO_NON_VALIDO'; end if;
  return p_id;
end $$;

-- ---------- profilo ----------
create or replace function register(p_nick text, p_avatar text) returns json
language plpgsql security definer set search_path = public as $$
declare r players;
begin
  insert into players(nick, avatar) values (btrim(p_nick), btrim(p_avatar)) returning * into r;
  return json_build_object('id', r.id, 'token', r.token, 'nick', r.nick, 'avatar', r.avatar);
end $$;

create or replace function update_profile(p_id uuid, p_token uuid, p_nick text, p_avatar text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform _me(p_id, p_token);
  update players set nick = btrim(p_nick), avatar = btrim(p_avatar) where id = p_id;
end $$;

create or replace function delete_player(p_id uuid, p_token uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform _me(p_id, p_token);
  delete from players where id = p_id;
  delete from squads s where not exists (select 1 from members m where m.squad_id = s.id);
end $$;

-- ---------- squadre ----------
create or replace function create_squad(p_id uuid, p_token uuid, p_name text) returns json
language plpgsql security definer set search_path = public as $$
declare c text; s squads; abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int;
begin
  perform _me(p_id, p_token);
  if (select count(*) from squads where owner = p_id) >= 5 then raise exception 'TROPPE_SQUADRE'; end if;
  loop
    c := '';
    for i in 1..6 loop c := c || substr(abc, 1 + floor(random() * length(abc))::int, 1); end loop;
    exit when not exists (select 1 from squads where code = c);
  end loop;
  insert into squads(code, name, owner) values (c, btrim(p_name), p_id) returning * into s;
  insert into members(squad_id, player_id) values (s.id, p_id);
  return json_build_object('id', s.id, 'code', s.code, 'name', s.name);
end $$;

create or replace function join_squad(p_id uuid, p_token uuid, p_code text) returns json
language plpgsql security definer set search_path = public as $$
declare s squads;
begin
  perform _me(p_id, p_token);
  select * into s from squads where code = upper(btrim(p_code));
  if not found then raise exception 'CODICE_SBAGLIATO'; end if;
  if not exists (select 1 from members where squad_id = s.id and player_id = p_id) then
    if (select count(*) from members where squad_id = s.id) >= 40 then raise exception 'SQUADRA_PIENA'; end if;
    insert into members(squad_id, player_id) values (s.id, p_id);
  end if;
  return json_build_object('id', s.id, 'code', s.code, 'name', s.name);
end $$;

create or replace function leave_squad(p_id uuid, p_token uuid, p_squad uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform _me(p_id, p_token);
  delete from members where squad_id = p_squad and player_id = p_id;
  delete from squads s where s.id = p_squad and not exists (select 1 from members m where m.squad_id = s.id);
end $$;

create or replace function kick_member(p_id uuid, p_token uuid, p_squad uuid, p_player uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform _me(p_id, p_token);
  if not exists (select 1 from squads where id = p_squad and owner = p_id) then raise exception 'NON_SEI_IL_CAPO'; end if;
  delete from members where squad_id = p_squad and player_id = p_player and p_player <> p_id;
end $$;

create or replace function my_squads(p_id uuid, p_token uuid) returns json
language plpgsql security definer set search_path = public as $$
begin
  perform _me(p_id, p_token);
  return coalesce((
    select json_agg(json_build_object('id', s.id, 'code', s.code, 'name', s.name, 'owner', s.owner = p_id,
      'count', (select count(*) from members x where x.squad_id = s.id)) order by m.joined_at)
    from members m join squads s on s.id = m.squad_id where m.player_id = p_id), '[]'::json);
end $$;

-- ---------- punti di gioco ----------
create or replace function add_xp(p_id uuid, p_token uuid, p_points int, p_mode text) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  perform _me(p_id, p_token);
  if p_points is null or p_points <= 0 then return false; end if;
  if exists (select 1 from xp where player_id = p_id and created_at > now() - interval '15 seconds') then return false; end if;
  insert into xp(player_id, week, points, mode) values (p_id, _week(), least(p_points, 400), left(p_mode, 30));
  return true;
end $$;

-- ---------- sfida della settimana (12 domande, 3 tentativi, conta il migliore) ----------
create or replace function weekly_status(p_id uuid, p_token uuid) returns json
language plpgsql security definer set search_path = public as $$
declare w text := _week(); b weekly;
begin
  perform _me(p_id, p_token);
  select * into b from weekly where player_id = p_id and week = w and finished_at is not null
    order by correct desc, ms asc limit 1;
  return json_build_object('week', w, 'max', 3,
    'used', (select count(*) from weekly where player_id = p_id and week = w),
    'best', case when b.id is null then null else json_build_object('correct', b.correct, 'total', b.total, 'ms', b.ms) end,
    'ends', (date_trunc('week', now() at time zone 'Europe/Rome') + interval '7 days') at time zone 'Europe/Rome');
end $$;

create or replace function start_weekly(p_id uuid, p_token uuid) returns json
language plpgsql security definer set search_path = public as $$
declare w text := _week(); n int; a bigint;
begin
  perform _me(p_id, p_token);
  select count(*) into n from weekly where player_id = p_id and week = w;
  if n >= 3 then raise exception 'TENTATIVI_FINITI'; end if;
  insert into weekly(player_id, week) values (p_id, w) returning id into a;
  return json_build_object('attempt', a, 'week', w, 'used', n + 1);
end $$;

create or replace function finish_weekly(p_id uuid, p_token uuid, p_attempt bigint, p_correct int, p_total int, p_ms int) returns json
language plpgsql security definer set search_path = public as $$
declare a weekly;
begin
  perform _me(p_id, p_token);
  select * into a from weekly where id = p_attempt and player_id = p_id;
  if not found or a.finished_at is not null then raise exception 'TENTATIVO_NON_VALIDO'; end if;
  if p_total <> 12 or p_correct < 0 or p_correct > p_total then raise exception 'DATI_NON_VALIDI'; end if;
  if p_ms < p_total * 700 or now() - a.started_at > interval '2 hours' then raise exception 'TEMPO_NON_VALIDO'; end if;
  update weekly set finished_at = now(), correct = p_correct, total = p_total, ms = p_ms where id = a.id;
  return weekly_status(p_id, p_token);
end $$;

-- ---------- classifica di una squadra ----------
create or replace function squad_board(p_id uuid, p_token uuid, p_squad uuid) returns json
language plpgsql security definer set search_path = public as $$
declare w text := _week(); s squads; res json;
begin
  perform _me(p_id, p_token);
  if not exists (select 1 from members where squad_id = p_squad and player_id = p_id) then raise exception 'NON_SEI_NELLA_SQUADRA'; end if;
  select * into s from squads where id = p_squad;
  with mem as (select player_id from members where squad_id = p_squad),
  best as (
    select distinct on (wk.player_id, wk.week) wk.player_id, wk.week, wk.correct, wk.total, wk.ms
    from weekly wk join mem using (player_id)
    where wk.finished_at is not null
    order by wk.player_id, wk.week, wk.correct desc, wk.ms asc),
  ranked as (select b.*, row_number() over (partition by week order by correct desc, ms asc) rn from best b),
  crowns as (select player_id, count(*) c from ranked where rn = 1 and week < w and correct > 0 group by player_id),
  lastw as (select * from ranked where rn = 1 and week < w and correct > 0 order by week desc limit 1),
  pts as (select x.player_id, sum(x.points) filter (where x.week = w) wk, sum(x.points) tot from xp x join mem using (player_id) group by x.player_id)
  select json_build_object(
    'squad', json_build_object('id', s.id, 'name', s.name, 'code', s.code, 'owner', s.owner = p_id),
    'week', w,
    'champion', (select json_build_object('nick', p.nick, 'avatar', p.avatar, 'week', l.week, 'correct', l.correct, 'total', l.total, 'ms', l.ms)
                 from lastw l join players p on p.id = l.player_id),
    'members', coalesce((select json_agg(json_build_object(
        'id', p.id, 'nick', p.nick, 'avatar', p.avatar, 'me', p.id = p_id, 'owner', p.id = s.owner,
        'week_xp', coalesce(pt.wk, 0), 'total_xp', coalesce(pt.tot, 0), 'crowns', coalesce(c.c, 0),
        'w_correct', r.correct, 'w_total', r.total, 'w_ms', r.ms))
      from mem m join players p on p.id = m.player_id
      left join pts pt on pt.player_id = p.id
      left join crowns c on c.player_id = p.id
      left join ranked r on r.player_id = p.id and r.week = w), '[]'::json)
  ) into res;
  return res;
end $$;

-- ---------- tiene sveglio il progetto gratuito ----------
create or replace function ping() returns int
language sql security definer set search_path = public as $$ select count(*)::int from players $$;

-- ---------- permessi: solo queste funzioni, solo in lettura/scrittura controllata ----------
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function register(text, text), update_profile(uuid, uuid, text, text), delete_player(uuid, uuid),
  create_squad(uuid, uuid, text), join_squad(uuid, uuid, text), leave_squad(uuid, uuid, uuid),
  kick_member(uuid, uuid, uuid, uuid), my_squads(uuid, uuid), add_xp(uuid, uuid, int, text),
  weekly_status(uuid, uuid), start_weekly(uuid, uuid), finish_weekly(uuid, uuid, bigint, int, int, int),
  squad_board(uuid, uuid, uuid), ping()
  to anon;

notify pgrst, 'reload schema';
