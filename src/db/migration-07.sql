-- 07: streak freeze (v19). One missed day a week no longer breaks the streak.
-- Adds one column and replaces award_points with the same rules plus the freeze. No data is removed.
alter table public.profiles add column if not exists streak_freeze_week date;

create or replace function public.award_points(p_reason text, p_ref text default '')
returns int language plpgsql security definer set search_path = public as $$
declare v int; uid uuid := auth.uid(); today date := (now() at time zone 'Asia/Dubai')::date; last date; fz date;
  day_start timestamptz := (today::timestamp at time zone 'Asia/Dubai');
  day_pts int; day_same int;
begin
  if uid is null then raise exception 'not signed in'; end if;
  v := case p_reason
    when 'lesson' then 10 when 'reading' then 8 when 'listening' then 5 when 'story' then 5
    when 'speaking' then 8 when 'exercises' then 5 when 'word' then 1 when 'unit_test' then 15
    when 'level_test' then 20 when 'placement' then 10 when 'post' then 5 when 'comment' then 2
    else 0 end;
  if v = 0 then raise exception 'unknown reason'; end if;
  if length(coalesce(p_ref,'')) > 80 then return 0; end if;
  if p_reason = 'word' and (select count(*) from points_log where user_id = uid and reason = 'word') >= 100 then return 0; end if;
  if p_reason = 'placement' and exists (select 1 from points_log where user_id = uid and reason = 'placement') then return 0; end if;
  -- daily ceilings: 250 points a day in total, and a sensible count for each kind of activity
  select coalesce(sum(pts),0) into day_pts from points_log where user_id = uid and created_at >= day_start;
  if day_pts + v > 250 then return 0; end if;
  select count(*) into day_same from points_log where user_id = uid and reason = p_reason and created_at >= day_start;
  if day_same >= (case p_reason when 'level_test' then 2 when 'unit_test' then 4 when 'post' then 5 when 'comment' then 15 else 40 end) then return 0; end if;
  perform set_config('app.trusted', '1', true);
  insert into points_log (user_id, pts, reason, ref) values (uid, v, p_reason, coalesce(p_ref,''))
    on conflict do nothing;
  if not found then return 0; end if;
  select last_active, streak_freeze_week into last, fz from profiles where id = uid;
  -- streak freeze: one missed day per week keeps the streak (the freeze is used up for that week)
  update profiles set points = points + v,
    streak = case when last = today then streak
                  when last = today - 1 then streak + 1
                  when last = today - 2 and (fz is null or fz < date_trunc('week', today)::date) then streak + 1
                  else 1 end,
    streak_freeze_week = case when last = today - 2 and (fz is null or fz < date_trunc('week', today)::date) then date_trunc('week', today)::date else fz end,
    last_active = today
  where id = uid;
  return v;
end $$;

-- students cannot change their own freeze date
create or replace function public.protect_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(current_setting('app.trusted', true), '') <> '1' and not is_admin()
     and coalesce(auth.role(), '') <> 'service_role' then
    new.role := old.role; new.plan := old.plan; new.pro_until := old.pro_until;
    new.points := old.points; new.streak := old.streak; new.last_active := old.last_active;
    new.streak_freeze_week := old.streak_freeze_week;
  end if;
  return new;
end $$;
