-- Zaino in Spalla: duelli tra due giocatori della stessa squadra (10 domande uguali, vince chi ne indovina di più; a parità il più veloce).
-- Da eseguire dopo schema.sql. Idempotente.

create table if not exists duels(
  id bigserial primary key,
  squad_id uuid not null references squads(id) on delete cascade,
  a uuid not null references players(id) on delete cascade,
  b uuid not null references players(id) on delete cascade,
  theme int not null check (theme between 0 and 20),
  seed int not null,
  created_at timestamptz not null default now(),
  a_correct int, a_ms int, a_done timestamptz,
  b_started timestamptz, b_correct int, b_ms int, b_done timestamptz
);
create index if not exists duels_a on duels(a);
create index if not exists duels_b on duels(b);
alter table duels enable row level security;
revoke all on duels from anon, authenticated;

create or replace function _duel_winner(d duels) returns uuid
language sql immutable as $$
  select case when d.a_done is null or d.b_done is null then null
    when d.a_correct > d.b_correct or (d.a_correct = d.b_correct and d.a_ms < d.b_ms) then d.a
    when d.b_correct > d.a_correct or (d.b_correct = d.a_correct and d.b_ms < d.a_ms) then d.b
    else null end $$;

create or replace function create_duel(p_id uuid, p_token uuid, p_squad uuid, p_to uuid, p_theme int) returns json
language plpgsql security definer set search_path = public as $$
declare d duels;
begin
  perform _me(p_id, p_token);
  if p_to = p_id then raise exception 'DATI_NON_VALIDI'; end if;
  if (select count(*) from members where squad_id = p_squad and player_id in (p_id, p_to)) <> 2 then raise exception 'NON_SEI_NELLA_SQUADRA'; end if;
  if (select count(*) from duels where a = p_id and created_at > now() - interval '1 day') >= 15 then raise exception 'TROPPI_DUELLI'; end if;
  insert into duels(squad_id, a, b, theme, seed) values (p_squad, p_id, p_to, p_theme, floor(random() * 2000000000)::int) returning * into d;
  return json_build_object('id', d.id, 'seed', d.seed, 'theme', d.theme);
end $$;

create or replace function start_duel(p_id uuid, p_token uuid, p_duel bigint) returns json
language plpgsql security definer set search_path = public as $$
declare d duels;
begin
  perform _me(p_id, p_token);
  select * into d from duels where id = p_duel and b = p_id and a_done is not null;
  if not found then raise exception 'DUELLO_NON_VALIDO'; end if;
  if d.b_started is not null then raise exception 'GIA_GIOCATO'; end if;
  update duels set b_started = now() where id = d.id;
  return json_build_object('id', d.id, 'seed', d.seed, 'theme', d.theme);
end $$;

create or replace function finish_duel(p_id uuid, p_token uuid, p_duel bigint, p_correct int, p_total int, p_ms int) returns json
language plpgsql security definer set search_path = public as $$
declare d duels; w uuid;
begin
  perform _me(p_id, p_token);
  if p_total <> 10 or p_correct < 0 or p_correct > p_total or p_ms < p_total * 700 then raise exception 'DATI_NON_VALIDI'; end if;
  select * into d from duels where id = p_duel;
  if not found then raise exception 'DUELLO_NON_VALIDO'; end if;
  if d.a = p_id and d.a_done is null and now() - d.created_at < interval '2 hours' then
    update duels set a_correct = p_correct, a_ms = p_ms, a_done = now() where id = d.id returning * into d;
  elsif d.b = p_id and d.b_done is null and d.b_started is not null and now() - d.b_started < interval '2 hours' then
    update duels set b_correct = p_correct, b_ms = p_ms, b_done = now() where id = d.id returning * into d;
  else raise exception 'DUELLO_NON_VALIDO'; end if;
  w := _duel_winner(d);
  return json_build_object('id', d.id, 'done', d.a_done is not null and d.b_done is not null,
    'winner', case when d.a_done is null or d.b_done is null then null when w is null then 'pari' when w = p_id then 'io' else 'altro' end);
end $$;

create or replace function my_duels(p_id uuid, p_token uuid) returns json
language plpgsql security definer set search_path = public as $$
begin
  perform _me(p_id, p_token);
  return coalesce((select json_agg(x order by x.sort desc) from (
    select d.id, d.theme, d.created_at as sort,
      (d.a = p_id) as mine,
      o.nick as nick, o.avatar as avatar,
      case
        when d.a_done is not null and d.b_done is not null then 'finito'
        when d.a = p_id then 'attesa'
        when d.b_started is not null then 'scaduto'
        else 'tocca'
      end as stato,
      case when d.a = p_id then d.a_correct else d.b_correct end as my_correct,
      case when d.a = p_id then d.a_ms else d.b_ms end as my_ms,
      case when d.a_done is not null and d.b_done is not null then (case when d.a = p_id then d.b_correct else d.a_correct end) end as his_correct,
      case when d.a_done is not null and d.b_done is not null then (case when d.a = p_id then d.b_ms else d.a_ms end) end as his_ms,
      case when _duel_winner(d) is null then null when _duel_winner(d) = p_id then 'io' else 'altro' end as winner
    from duels d join players o on o.id = case when d.a = p_id then d.b else d.a end
    where (d.a = p_id or d.b = p_id) and d.a_done is not null and d.created_at > now() - interval '21 days'
    order by d.created_at desc limit 30) x), '[]'::json);
end $$;

-- classifica di squadra con le vittorie nei duelli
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
  pts as (select x.player_id, sum(x.points) filter (where x.week = w) wk, sum(x.points) tot from xp x join mem using (player_id) group by x.player_id),
  dw as (select _duel_winner(d) as player_id, count(*) c from duels d where d.squad_id = p_squad and _duel_winner(d) is not null group by 1)
  select json_build_object(
    'squad', json_build_object('id', s.id, 'name', s.name, 'code', s.code, 'owner', s.owner = p_id),
    'week', w,
    'champion', (select json_build_object('nick', p.nick, 'avatar', p.avatar, 'week', l.week, 'correct', l.correct, 'total', l.total, 'ms', l.ms)
                 from lastw l join players p on p.id = l.player_id),
    'members', coalesce((select json_agg(json_build_object(
        'id', p.id, 'nick', p.nick, 'avatar', p.avatar, 'me', p.id = p_id, 'owner', p.id = s.owner,
        'week_xp', coalesce(pt.wk, 0), 'total_xp', coalesce(pt.tot, 0), 'crowns', coalesce(c.c, 0), 'duels', coalesce(dw.c, 0),
        'w_correct', r.correct, 'w_total', r.total, 'w_ms', r.ms))
      from mem m join players p on p.id = m.player_id
      left join pts pt on pt.player_id = p.id
      left join crowns c on c.player_id = p.id
      left join dw on dw.player_id = p.id
      left join ranked r on r.player_id = p.id and r.week = w), '[]'::json)
  ) into res;
  return res;
end $$;

revoke execute on function _duel_winner(duels) from public, anon, authenticated;
revoke execute on function create_duel(uuid, uuid, uuid, uuid, int), start_duel(uuid, uuid, bigint),
  finish_duel(uuid, uuid, bigint, int, int, int), my_duels(uuid, uuid) from public;
grant execute on function create_duel(uuid, uuid, uuid, uuid, int), start_duel(uuid, uuid, bigint),
  finish_duel(uuid, uuid, bigint, int, int, int), my_duels(uuid, uuid), squad_board(uuid, uuid, uuid) to anon;

notify pgrst, 'reload schema';
