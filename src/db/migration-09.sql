-- migration-09 (v19 growth): teams for hotel managers and teachers ("فصول المديرين").
-- Run once in Supabase → SQL Editor. Only adds; no existing data is changed. Safe to run again.
-- How it works:
--   * Any signed-in member can make up to 5 teams. Each team gets a 6-character join code.
--   * A student joins with the code (or a link/QR poster). Joining is their choice, and they can leave at any time.
--   * The team owner sees only learning progress of members: name, level, points, streak, last active day,
--     lessons finished (all time and in the last 7 days) and certificates. Never email, plan or anything else.
--   * All reads and writes go through the functions below; the tables have no direct access for the app.

create table if not exists public.teams (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references public.profiles(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 60),
  code text not null unique check (code ~ '^[A-Z2-9]{6}$'),
  created_at timestamptz not null default now()
);
create table if not exists public.team_members (
  team_id uuid not null references public.teams(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (team_id, user_id)
);
create index if not exists team_members_user on public.team_members(user_id);
alter table public.teams enable row level security;
alter table public.team_members enable row level security;
-- no policies on purpose: the app uses the functions below only

create or replace function public.create_team(p_name text) returns json
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); c text; t teams; n int := 0;
  abc constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  if me is null then raise exception 'not signed in'; end if;
  p_name := btrim(coalesce(p_name, ''));
  if char_length(p_name) < 2 or char_length(p_name) > 60 then raise exception 'bad name'; end if;
  if (select count(*) from teams where owner = me) >= 5 then raise exception 'team limit'; end if;
  loop
    c := '';
    for i in 1..6 loop c := c || substr(abc, 1 + floor(random() * length(abc))::int, 1); end loop;
    exit when not exists (select 1 from teams where code = c);
    n := n + 1; if n > 20 then raise exception 'try again'; end if;
  end loop;
  insert into teams (owner, name, code) values (me, p_name, c) returning * into t;
  return json_build_object('id', t.id, 'name', t.name, 'code', t.code);
end $$;

create or replace function public.join_team(p_code text) returns json
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); t teams;
begin
  if me is null then raise exception 'not signed in'; end if;
  select * into t from teams where code = upper(btrim(coalesce(p_code, '')));
  if t.id is null then raise exception 'team not found'; end if;
  if (select count(*) from team_members where user_id = me) >= 10 then raise exception 'too many teams'; end if;
  if (select count(*) from team_members where team_id = t.id) >= 300 then raise exception 'team full'; end if;
  insert into team_members (team_id, user_id) values (t.id, me) on conflict do nothing;
  return json_build_object('id', t.id, 'name', t.name,
    'owner', (select name from profiles where id = t.owner));
end $$;

create or replace function public.leave_team(p_team uuid) returns void
language sql security definer set search_path = public as $$
  delete from team_members where team_id = p_team and user_id = auth.uid();
$$;

create or replace function public.delete_team(p_team uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from teams where id = p_team and (owner = auth.uid() or is_admin())) then raise exception 'not allowed'; end if;
  delete from teams where id = p_team;
end $$;

create or replace function public.remove_team_member(p_team uuid, p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from teams where id = p_team and (owner = auth.uid() or is_admin())) then raise exception 'not allowed'; end if;
  delete from team_members where team_id = p_team and user_id = p_user;
end $$;

create or replace function public.my_teams() returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'owned', coalesce((select json_agg(json_build_object('id', t.id, 'name', t.name, 'code', t.code,
                'members', (select count(*) from team_members m where m.team_id = t.id)) order by t.created_at)
              from teams t where t.owner = auth.uid()), '[]'::json),
    'joined', coalesce((select json_agg(json_build_object('id', t.id, 'name', t.name,
                'owner', (select name from profiles where id = t.owner)) order by m.joined_at)
              from team_members m join teams t on t.id = m.team_id where m.user_id = auth.uid()), '[]'::json));
$$;

create or replace function public.team_report(p_team uuid) returns json
language plpgsql stable security definer set search_path = public as $$
declare t teams;
begin
  select * into t from teams where id = p_team;
  if t.id is null or not (t.owner = auth.uid() or is_admin()) then raise exception 'not allowed'; end if;
  return json_build_object('id', t.id, 'name', t.name, 'code', t.code, 'members', coalesce((
    select json_agg(r order by r.week desc, r.points desc) from (
      select p.id, p.name, p.level, p.points, p.streak, p.last_active, m.joined_at,
        (select count(*) from progress g where g.user_id = p.id and g.lesson_code ~ '^[ABC][12]\.[0-9]+\.[0-9]+$') as lessons,
        (select count(*) from progress g where g.user_id = p.id and g.done_at > now() - interval '7 days'
           and (g.lesson_code ~ '^[ABC][12]\.[0-9]+\.[0-9]+$' or g.lesson_code ~ '^tp:[a-z]+:d[0-9]+$')) as week,
        (select count(*) from certificates c where c.user_id = p.id) as certs
      from team_members m join profiles p on p.id = m.user_id where m.team_id = t.id) r), '[]'::json));
end $$;

revoke all on function public.create_team(text) from public, anon;
revoke all on function public.join_team(text) from public, anon;
revoke all on function public.leave_team(uuid) from public, anon;
revoke all on function public.delete_team(uuid) from public, anon;
revoke all on function public.remove_team_member(uuid, uuid) from public, anon;
revoke all on function public.my_teams() from public, anon;
revoke all on function public.team_report(uuid) from public, anon;
grant execute on function public.create_team(text) to authenticated;
grant execute on function public.join_team(text) to authenticated;
grant execute on function public.leave_team(uuid) to authenticated;
grant execute on function public.delete_team(uuid) to authenticated;
grant execute on function public.remove_team_member(uuid, uuid) to authenticated;
grant execute on function public.my_teams() to authenticated;
grant execute on function public.team_report(uuid) to authenticated;
