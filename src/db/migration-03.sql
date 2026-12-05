-- 03: fair points — a daily ceiling per student, so points cannot be farmed with made-up codes.
-- Adds only; no data is removed.
create index if not exists points_log_user_day on public.points_log (user_id, created_at);

create or replace function public.award_points(p_reason text, p_ref text default '')
returns int language plpgsql security definer set search_path = public as $$
declare v int; uid uuid := auth.uid(); today date := (now() at time zone 'Asia/Dubai')::date; last date;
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
  select last_active into last from profiles where id = uid;
  update profiles set points = points + v,
    streak = case when last = today then streak when last = today - 1 then streak + 1 else 1 end,
    last_active = today
  where id = uid;
  return v;
end $$;
