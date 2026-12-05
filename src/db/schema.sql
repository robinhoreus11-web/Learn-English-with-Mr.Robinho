-- Mr. Robinho Academy — database v1
-- Every table has Row Level Security. Students read and write only their own data.
-- Roles: student (default), teacher, admin. Points and plans change only through safe server functions.

-- ========== helpers ==========
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default '',
  avatar_url text,
  role text not null default 'student' check (role in ('student','teacher','admin')),
  level text default 'A2',
  goal text,
  daily_minutes int default 20 check (daily_minutes between 5 and 120),
  plan text not null default 'free' check (plan in ('free','pro')),
  pro_until timestamptz,
  points int not null default 0,
  streak int not null default 0,
  last_active date,
  created_at timestamptz not null default now()
);

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role in ('teacher','admin'));
$$;
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'admin');
$$;

-- new sign-up -> profile. The owner's email becomes admin only once it is confirmed.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, name, role)
  values (new.id,
          left(coalesce(new.raw_user_meta_data->>'name', split_part(new.email,'@',1)), 60),
          case when lower(new.email) = 'robinhoreus11@gmail.com' and new.email_confirmed_at is not null then 'admin' else 'student' end);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.handle_user_confirmed() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if lower(new.email) = 'robinhoreus11@gmail.com' and new.email_confirmed_at is not null and old.email_confirmed_at is null then
    perform set_config('app.trusted', '1', true);
    update profiles set role = 'admin' where id = new.id;
  end if;
  return new;
end $$;
create trigger on_auth_user_confirmed after update of email_confirmed_at on auth.users
  for each row execute function public.handle_user_confirmed();

-- students may edit their own name/goal/level/minutes, never role, plan, points or streak
create or replace function public.protect_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(current_setting('app.trusted', true), '') <> '1' and not is_admin()
     and coalesce(auth.role(), '') <> 'service_role' then
    new.role := old.role; new.plan := old.plan; new.pro_until := old.pro_until;
    new.points := old.points; new.streak := old.streak; new.last_active := old.last_active;
  end if;
  return new;
end $$;
create trigger protect_profile before update on public.profiles
  for each row execute function public.protect_profile();

alter table public.profiles enable row level security;
create policy "own profile read" on public.profiles for select using (id = auth.uid() or is_staff());
create policy "own profile update" on public.profiles for update using (id = auth.uid() or is_admin());

-- ========== lessons (content) ==========
create table public.lessons (
  code text primary key,               -- e.g. B1.3.2
  track text not null default 'core',  -- core | hotel | ielts
  level text not null,
  unit int not null default 0,
  ord int not null default 0,
  title text not null,
  free boolean not null default false,
  published boolean not null default false,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id)
);
alter table public.lessons enable row level security;
create policy "published lessons for everyone" on public.lessons for select using (published or is_staff());
create policy "staff write lessons" on public.lessons for all using (is_staff()) with check (is_staff());

-- ========== progress ==========
create table public.progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_code text not null,
  score int,
  done_at timestamptz not null default now(),
  primary key (user_id, lesson_code)
);
alter table public.progress enable row level security;
create policy "own progress" on public.progress for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "staff read progress" on public.progress for select using (is_staff());

-- ========== private words & stories ==========
create table public.words (
  user_id uuid not null references auth.users(id) on delete cascade,
  word text not null,
  data jsonb not null default '{}'::jsonb,
  step int not null default 0,          -- spaced review step: 1d, 3d, 7d, 30d
  next_review date not null default current_date + 1,
  created_at timestamptz not null default now(),
  primary key (user_id, word)
);
alter table public.words enable row level security;
create policy "own words" on public.words for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create table public.stories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text, body text not null, feedback jsonb,
  created_at timestamptz not null default now()
);
alter table public.stories enable row level security;
create policy "own stories" on public.stories for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ========== points (only through award_points) ==========
create table public.points_log (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  pts int not null,
  reason text not null,
  ref text not null default '',
  created_at timestamptz not null default now(),
  unique (user_id, reason, ref)
);
alter table public.points_log enable row level security;
create policy "own points read" on public.points_log for select using (user_id = auth.uid() or is_staff());

create or replace function public.award_points(p_reason text, p_ref text default '')
returns int language plpgsql security definer set search_path = public as $$
declare v int; uid uuid := auth.uid(); today date := (now() at time zone 'Asia/Dubai')::date; last date;
begin
  if uid is null then raise exception 'not signed in'; end if;
  v := case p_reason
    when 'lesson' then 10 when 'reading' then 8 when 'listening' then 5 when 'story' then 5
    when 'speaking' then 8 when 'exercises' then 5 when 'word' then 1 when 'unit_test' then 15
    when 'level_test' then 20 when 'placement' then 10 when 'post' then 5 when 'comment' then 2
    else 0 end;
  if v = 0 then raise exception 'unknown reason'; end if;
  if p_reason = 'word' and (select count(*) from points_log where user_id = uid and reason = 'word') >= 100 then return 0; end if;
  perform set_config('app.trusted', '1', true);
  insert into points_log (user_id, pts, reason, ref) values (uid, v, p_reason, coalesce(p_ref,''))
    on conflict do nothing;
  if not found then return 0; end if;
  select last_active into last from profiles where id = uid;
  update profiles set points = points + v,
    streak = case when last = today then streak when last = today - 1 then streak + 1 else 1 end,
    last_active = today
  where id = uid;
  return v;
end $$;

create or replace function public.weekly_leaderboard()
returns table (name text, avatar_url text, pts bigint)
language sql stable security definer set search_path = public as $$
  select p.name, p.avatar_url, sum(l.pts) as pts
  from points_log l join profiles p on p.id = l.user_id
  where l.created_at >= date_trunc('week', now() at time zone 'Asia/Dubai') at time zone 'Asia/Dubai'
  group by p.id order by pts desc limit 50;
$$;

-- ========== community ==========
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (length(body) between 1 and 4000),
  pinned boolean not null default false,
  created_at timestamptz not null default now()
);
create table public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);
alter table public.posts enable row level security;
alter table public.comments enable row level security;
create policy "members read posts" on public.posts for select using (auth.uid() is not null);
create policy "write own posts" on public.posts for insert with check (user_id = auth.uid());
create policy "edit own posts" on public.posts for update using (user_id = auth.uid() or is_staff());
create policy "delete own posts" on public.posts for delete using (user_id = auth.uid() or is_staff());
create policy "members read comments" on public.comments for select using (auth.uid() is not null);
create policy "write own comments" on public.comments for insert with check (user_id = auth.uid());
create policy "delete own comments" on public.comments for delete using (user_id = auth.uid() or is_staff());

-- public names for posts/comments without exposing other profile fields
create or replace function public.member_names(ids uuid[])
returns table (id uuid, name text, avatar_url text, role text)
language sql stable security definer set search_path = public as $$
  select id, name, avatar_url, role from profiles where id = any(ids);
$$;

-- ========== events ==========
create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null, description text,
  starts_at timestamptz not null, minutes int not null default 60,
  link text, created_at timestamptz not null default now()
);
create table public.event_rsvps (
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  primary key (event_id, user_id)
);
alter table public.events enable row level security;
alter table public.event_rsvps enable row level security;
create policy "everyone reads events" on public.events for select using (true);
create policy "staff write events" on public.events for all using (is_staff()) with check (is_staff());
create policy "own rsvp" on public.event_rsvps for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "staff read rsvps" on public.event_rsvps for select using (is_staff());

-- ========== certificates (verifiable by id) ==========
create table public.certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  level text not null,
  score int,
  issued_at timestamptz not null default now(),
  unique (user_id, level)
);
alter table public.certificates enable row level security;
create policy "own certificates" on public.certificates for select using (user_id = auth.uid() or is_staff());

create or replace function public.verify_certificate(cert uuid)
returns table (name text, level text, issued_at timestamptz)
language sql stable security definer set search_path = public as $$
  select p.name, c.level, c.issued_at from certificates c join profiles p on p.id = c.user_id where c.id = cert;
$$;

-- certificates: for now only staff issue them (the level exams will be graded on the server later)
create or replace function public.issue_certificate(p_user uuid, p_level text, p_score int)
returns uuid language plpgsql security definer set search_path = public as $$
declare cid uuid;
begin
  if not is_staff() then raise exception 'not allowed'; end if;
  if p_level not in ('A1','A2','B1','B2','C1','C2') then raise exception 'bad level'; end if;
  insert into certificates (user_id, level, score) values (p_user, p_level, p_score)
    on conflict (user_id, level) do update set score = greatest(certificates.score, excluded.score)
    returning id into cid;
  return cid;
end $$;

-- ========== admin ==========
create or replace function public.admin_overview()
returns json language plpgsql stable security definer set search_path = public as $$
begin
  if not is_staff() then raise exception 'not allowed'; end if;
  return json_build_object(
    'students', (select count(*) from profiles),
    'active_today', (select count(*) from profiles where last_active = (now() at time zone 'Asia/Dubai')::date),
    'active_week', (select count(distinct user_id) from points_log where created_at > now() - interval '7 days'),
    'pro', (select count(*) from profiles where plan = 'pro'),
    'lessons_done', (select count(*) from progress),
    'by_level', (select json_object_agg(level, n) from (select level, count(*) n from profiles group by level) t)
  );
end $$;

create or replace function public.admin_students()
returns table (id uuid, name text, email text, level text, plan text, points int, streak int, last_active date, lessons bigint, created_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_staff() then raise exception 'not allowed'; end if;
  return query select p.id, p.name, u.email::text, p.level, p.plan, p.points, p.streak, p.last_active,
    (select count(*) from progress g where g.user_id = p.id), p.created_at
    from profiles p join auth.users u on u.id = p.id order by p.created_at desc;
end $$;

create or replace function public.admin_set_plan(p_user uuid, p_plan text, p_until timestamptz default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not allowed'; end if;
  if p_plan not in ('free','pro') then raise exception 'bad plan'; end if;
  update profiles set plan = p_plan, pro_until = p_until where id = p_user;
end $$;

create or replace function public.admin_set_role(p_user uuid, p_role text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not allowed'; end if;
  if p_user = auth.uid() then raise exception 'cannot change your own role'; end if;
  update profiles set role = p_role where id = p_user;
end $$;

-- ========== API access (tables are not exposed automatically) ==========
grant usage on schema public to anon, authenticated;
grant select on public.lessons, public.events to anon, authenticated;
grant select, insert, update, delete on public.lessons, public.events to authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.progress, public.words, public.stories,
  public.posts, public.comments, public.event_rsvps to authenticated;
grant select on public.points_log, public.certificates to authenticated;
revoke execute on all functions in schema public from public, anon;
grant execute on function public.award_points(text,text), public.weekly_leaderboard(), public.member_names(uuid[]),
  public.issue_certificate(uuid,text,int), public.admin_overview(), public.admin_students(),
  public.admin_set_plan(uuid,text,timestamptz), public.admin_set_role(uuid,text),
  public.is_staff(), public.is_admin() to authenticated;
grant execute on function public.verify_certificate(uuid) to anon, authenticated;
grant execute on function public.is_staff(), public.is_admin() to anon;

-- keep-alive ping target (called daily by the Cloudflare worker)
create or replace function public.ping() returns int language sql stable as $$ select 1 $$;
grant execute on function public.ping() to anon;
