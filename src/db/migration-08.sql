-- migration-08 (v19 growth): "bring a friend" referrals, counted on the server.
-- Run once in Supabase → SQL Editor, after migration-07. Safe to run again.
-- How it works:
--   * Every student's invite code is the first 8 characters of their id (shown in "My account").
--   * A new account (less than 7 days old) that opened an invite link calls set_referrer(code) once.
--   * After the new student finishes a first real lesson, claim_referral() gives 50 points to both, once.
--   * An inviter is rewarded for at most 30 friends, and nobody can invite themselves.

alter table public.profiles add column if not exists referred_by uuid references public.profiles(id) on delete set null;
alter table public.profiles add column if not exists referral_rewarded boolean not null default false;
create index if not exists profiles_referred_by on public.profiles(referred_by);

-- students cannot set these two fields themselves
create or replace function public.protect_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(current_setting('app.trusted', true), '') <> '1' and not is_admin()
     and coalesce(auth.role(), '') <> 'service_role' then
    new.role := old.role; new.plan := old.plan; new.pro_until := old.pro_until;
    new.points := old.points; new.streak := old.streak; new.last_active := old.last_active;
    new.streak_freeze_week := old.streak_freeze_week;
    new.referred_by := old.referred_by; new.referral_rewarded := old.referral_rewarded;
  end if;
  return new;
end $$;

create or replace function public.set_referrer(p_code text) returns boolean
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); inviter uuid; born timestamptz; n int;
begin
  if me is null then raise exception 'not signed in'; end if;
  if p_code is null or p_code !~ '^[0-9a-f]{8}$' then return false; end if;
  select created_at into born from profiles where id = me;
  if born is null or born < now() - interval '7 days' then return false; end if;
  select id into inviter from profiles where left(id::text, 8) = p_code and id <> me limit 1;
  if inviter is null then return false; end if;
  perform set_config('app.trusted', '1', true);
  update profiles set referred_by = inviter where id = me and referred_by is null;
  get diagnostics n = row_count;
  perform set_config('app.trusted', '', true);
  return n > 0;
end $$;

create or replace function public.claim_referral() returns int
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); inviter uuid; done boolean; already int;
begin
  if me is null then raise exception 'not signed in'; end if;
  select referred_by, referral_rewarded into inviter, done from profiles where id = me for update;
  if inviter is null or done then return 0; end if;
  if not exists (select 1 from progress where user_id = me and (lesson_code ~ '^[ABC][12]\.[0-9]+\.[0-9]+$' or lesson_code ~ '^tp:[a-z]+:d[0-9]+$')) then return 0; end if;
  select count(*) into already from profiles where referred_by = inviter and referral_rewarded;
  perform set_config('app.trusted', '1', true);
  update profiles set referral_rewarded = true, points = points + 50 where id = me;
  if already < 30 then update profiles set points = points + 50 where id = inviter; end if;
  perform set_config('app.trusted', '', true);
  return 50;
end $$;

create or replace function public.my_referrals() returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('joined', count(*), 'rewarded', count(*) filter (where referral_rewarded))
  from profiles where referred_by = auth.uid();
$$;

revoke all on function public.set_referrer(text) from public, anon;
revoke all on function public.claim_referral() from public, anon;
revoke all on function public.my_referrals() from public, anon;
grant execute on function public.set_referrer(text) to authenticated;
grant execute on function public.claim_referral() to authenticated;
grant execute on function public.my_referrals() to authenticated;
