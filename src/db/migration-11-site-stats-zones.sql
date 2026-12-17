-- Migration 11 — visitors' countries, worked out from the time zone of their device (no IP address needed)
-- Adds one column and replaces two functions from migration 10. No data is deleted.

alter table public.site_visitors add column if not exists tz text;

-- the old signature had no time zone; nothing calls it yet, so it is replaced cleanly
drop function if exists public.site_track(uuid, text, text, text, text, text, text, text);

create or replace function public.site_track(
  p_vid uuid, p_kind text, p_path text,
  p_item text default null, p_title text default null,
  p_lang text default null, p_device text default null, p_ref text default null,
  p_tz text default null)
returns int
language plpgsql security definer set search_path = public as $$
declare
  v_path  text := site_clean(p_path, 120);
  v_item  text := site_clean(p_item, 160);
  v_title text := site_clean(p_title, 160);
  v_lang  text := case when p_lang in ('ar','en','bn','hi') then p_lang end;
  v_dev   text := case when p_device in ('m','t','d') then p_device end;
  v_ref   text := lower(site_clean(regexp_replace(coalesce(p_ref, ''), '[^A-Za-z0-9._-]', '', 'g'), 60));
  v_tz    text := site_clean(regexp_replace(coalesce(p_tz, ''), '[^A-Za-z0-9_/+-]', '', 'g'), 40);
  v_new   boolean;
  v_count int;
begin
  if p_vid is null or p_kind is null or p_kind not in ('view','play') or v_path is null then
    return 0;
  end if;

  -- the same story counts once per device every 10 minutes
  if p_kind = 'play' and v_item is not null and exists (
       select 1 from site_events
        where vid = p_vid and kind = 'play' and item = v_item and at > now() - interval '10 minutes') then
    return 0;
  end if;

  -- limits: 400 events per device per day, 3000 new devices per day, 30000 events per day in total
  if (select count(*) from (select 1 from site_events
        where vid = p_vid and at > now() - interval '1 day' limit 400) x) >= 400 then
    return 0;
  end if;
  v_new := not exists (select 1 from site_visitors where vid = p_vid);
  if v_new and (select count(*) from (select 1 from site_visitors
        where first_seen > now() - interval '1 day' limit 3000) x) >= 3000 then
    return 0;
  end if;
  insert into site_daily as d (day, events) values (current_date, 1)
    on conflict (day) do update set events = d.events + 1
    returning events into v_count;
  if v_count > 30000 then
    return 0;
  end if;

  insert into site_visitors as v (vid, last_path, lang, device, ref, tz)
  values (p_vid, v_path, v_lang, v_dev, v_ref, v_tz)
  on conflict (vid) do update set
    last_seen = now(),
    last_path = excluded.last_path,
    lang      = coalesce(excluded.lang, v.lang),
    device    = coalesce(excluded.device, v.device),
    ref       = coalesce(v.ref, excluded.ref),
    tz        = coalesce(excluded.tz, v.tz),
    days      = v.days + case when v.last_day < current_date then 1 else 0 end,
    last_day  = current_date;

  insert into site_events (vid, kind, path, item, title, lang, device, ref)
  values (p_vid, p_kind, v_path, v_item, v_title, v_lang, v_dev, v_ref);

  -- now and then, forget very old rows so the free database never fills up
  if random() < 0.002 then
    delete from site_events   where at < now() - interval '400 days';
    delete from site_daily    where day < current_date - 400;
    delete from site_visitors where last_seen < now() - interval '400 days';
  end if;
  return 1;
end $$;

revoke execute on function public.site_track(uuid, text, text, text, text, text, text, text, text) from public;
grant execute on function public.site_track(uuid, text, text, text, text, text, text, text, text) to anon, authenticated;

-- the admin's numbers, now with time zones (the page turns them into country names)
create or replace function public.admin_site_zones(p_days int default 7)
returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  v_days int := greatest(1, least(coalesce(p_days, 7), 90));
begin
  if not is_admin() then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  return coalesce((select jsonb_agg(jsonb_build_object('tz', x.tz, 'people', x.people) order by x.people desc, x.tz)
    from (select coalesce(tz, '?') as tz, count(*) as people from site_visitors
           where last_seen >= now() - make_interval(0, 0, 0, v_days)
           group by 1 order by 2 desc limit 15) x), '[]'::jsonb);
end $$;

revoke execute on function public.admin_site_zones(int) from public, anon;
grant execute on function public.admin_site_zones(int) to authenticated;

notify pgrst, 'reload schema';
