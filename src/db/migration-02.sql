-- Migration 02 (phase B): likes, member profiles, announcements, upgrade requests, brand settings
-- Safe to run once in the Supabase SQL editor. Every statement only adds; nothing existing is removed.

-- ===== member profile: short bio + emoji avatar =====
alter table public.profiles add column if not exists bio text not null default '' check (length(bio) <= 300);
alter table public.profiles add column if not exists avatar text not null default '' check (length(avatar) <= 16);

-- public member directory (no emails, no plan details)
create or replace function public.members_list()
returns table (id uuid, name text, avatar text, role text, level text, points int, streak int, bio text, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select p.id, p.name, p.avatar, p.role, p.level, p.points, p.streak, p.bio, p.created_at
  from profiles p where auth.uid() is not null order by p.points desc limit 500;
$$;

-- names for posts now include the emoji avatar
drop function if exists public.member_names(uuid[]);
create function public.member_names(ids uuid[])
returns table (id uuid, name text, avatar_url text, role text, avatar text)
language sql stable security definer set search_path = public as $$
  select id, name, avatar_url, role, avatar from profiles where id = any(ids) and auth.uid() is not null;
$$;

-- ===== likes =====
create table if not exists public.post_likes (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);
alter table public.post_likes enable row level security;
drop policy if exists "members read likes" on public.post_likes;
create policy "members read likes" on public.post_likes for select using (auth.uid() is not null);
drop policy if exists "own likes" on public.post_likes;
create policy "own likes" on public.post_likes for insert with check (user_id = auth.uid());
drop policy if exists "remove own likes" on public.post_likes;
create policy "remove own likes" on public.post_likes for delete using (user_id = auth.uid());

-- ===== announcements (written by staff, read by everyone) =====
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  body text not null check (length(body) between 1 and 1000),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.announcements enable row level security;
drop policy if exists "everyone reads announcements" on public.announcements;
create policy "everyone reads announcements" on public.announcements for select using (true);
drop policy if exists "staff write announcements" on public.announcements;
create policy "staff write announcements" on public.announcements for all using (is_staff()) with check (is_staff());

-- ===== upgrade requests (student asks for Pro; admin approves) =====
create table if not exists public.upgrade_requests (
  user_id uuid primary key references auth.users(id) on delete cascade,
  note text check (length(note) <= 500),
  status text not null default 'pending' check (status in ('pending','done','declined')),
  created_at timestamptz not null default now()
);
alter table public.upgrade_requests enable row level security;
drop policy if exists "own request" on public.upgrade_requests;
create policy "own request" on public.upgrade_requests for select using (user_id = auth.uid() or is_staff());
drop policy if exists "make own request" on public.upgrade_requests;
create policy "make own request" on public.upgrade_requests for insert with check (user_id = auth.uid() and status = 'pending');
drop policy if exists "staff handle requests" on public.upgrade_requests;
create policy "staff handle requests" on public.upgrade_requests for update using (is_admin()) with check (is_admin());
drop policy if exists "remove request" on public.upgrade_requests;
create policy "remove request" on public.upgrade_requests for delete using (user_id = auth.uid() or is_admin());

create or replace function public.admin_requests()
returns table (user_id uuid, name text, email text, note text, status text, created_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_staff() then raise exception 'not allowed'; end if;
  return query select r.user_id, p.name, u.email::text, r.note, r.status, r.created_at
    from upgrade_requests r join profiles p on p.id = r.user_id join auth.users u on u.id = r.user_id
    order by r.created_at desc;
end $$;

-- ===== brand settings (logo text and colours) =====
create table if not exists public.app_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.app_settings enable row level security;
drop policy if exists "everyone reads settings" on public.app_settings;
create policy "everyone reads settings" on public.app_settings for select using (true);
drop policy if exists "admin writes settings" on public.app_settings;
create policy "admin writes settings" on public.app_settings for all using (is_admin()) with check (is_admin());

-- ===== API access =====
grant select on public.announcements, public.app_settings to anon, authenticated;
grant insert, update, delete on public.announcements, public.app_settings to authenticated;
grant select, insert, delete on public.post_likes to authenticated;
grant select, insert, update, delete on public.upgrade_requests to authenticated;
revoke execute on function public.members_list(), public.member_names(uuid[]), public.admin_requests() from public, anon;
grant execute on function public.members_list(), public.member_names(uuid[]), public.admin_requests() to authenticated;
-- keep-alive target for the daily ping
grant execute on function public.ping() to anon;
