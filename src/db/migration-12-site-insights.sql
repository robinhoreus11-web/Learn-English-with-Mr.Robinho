-- Migration 12 — clearer statistics for the admin page (December 2026)
-- Adds: a third kind of event, 'done' (a story or a book heard to the end), and one read-only function for the
-- admin, admin_site_insights (visitor journey, each story/book, first page, time on site, latest visitors).
-- No table is dropped and no row is deleted. Same privacy rules as migration 10: no names, e-mails or IP addresses.

alter table public.site_events drop constraint if exists site_events_kind_check;
alter table public.site_events add constraint site_events_kind_check check (kind in ('view','play','done'));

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
  if p_vid is null or p_kind is null or p_kind not in ('view','play','done') or v_path is null then
    return 0;
  end if;

  -- the same story counts once per device every 10 minutes (listening and finishing alike)
  if p_kind in ('play','done') and v_item is not null and exists (
       select 1 from site_events
        where vid = p_vid and kind = p_kind and item = v_item and at > now() - interval '10 minutes') then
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

  if random() < 0.002 then
    delete from site_events   where at < now() - interval '400 days';
    delete from site_daily    where day < current_date - 400;
    delete from site_visitors where last_seen < now() - interval '400 days';
  end if;
  return 1;
end $$;

-- the admin page's second panel; p_days = the same period as the lists (1 = today in the admin's time zone)
create or replace function public.admin_site_insights(p_tz text default 'UTC', p_days int default 7)
returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  v_tz    text := case when exists (select 1 from pg_timezone_names where name = p_tz) then p_tz else 'UTC' end;
  v_days  int  := greatest(1, least(coalesce(p_days, 7), 90));
  v_t0    timestamptz;
  v_since timestamptz;
begin
  if not is_admin() then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  v_t0 := timezone(v_tz, date_trunc('day', timezone(v_tz, now())));
  v_since := case when v_days = 1 then v_t0 else now() - make_interval(0, 0, 0, v_days) end;

  return (
    with ev as (
      select e.at, e.vid, e.kind, e.item, e.title, e.ref,
             case when e.path ~ '^/(beta)?#home$' then regexp_replace(e.path, '#home$', '') else e.path end as sec
        from site_events e
       where e.at >= v_since
    ),
    who as (select distinct vid from ev),
    stay as (
      select extract(epoch from least(v.last_seen - v.first_seen, interval '3 hours'))::int as s
        from site_visitors v
       where v.first_seen >= v_since and v.days = 1
    ),
    items as (
      select item,
             (array_agg(title order by at desc) filter (where title is not null))[1] as title,
             count(distinct vid) filter (where kind = 'view') as opened,
             count(distinct vid) filter (where kind = 'play') as played,
             count(distinct vid) filter (where kind = 'done') as finished
        from ev where item is not null
       group by item
    ),
    firsts as (
      select distinct on (e.vid) e.vid, e.sec, e.item, e.title
        from ev e join site_visitors v on v.vid = e.vid
       where v.first_seen >= v_since
       order by e.vid, e.at
    ),
    recent as (
      select v.vid, v.first_seen, v.last_seen, v.days, v.lang, v.device, v.ref, v.tz
        from site_visitors v
       where v.last_seen >= v_since and exists (select 1 from ev where ev.vid = v.vid)
       order by v.last_seen desc
       limit 25
    )
    select jsonb_build_object(
      'funnel', jsonb_build_object(
          'visitors', (select count(*) from who),
          'explored', (select count(distinct vid) from ev
                        where kind = 'view' and sec not in ('/', '/beta', '/#admin', '/beta#admin')),
          'opened',   (select count(distinct vid) from ev where kind = 'view' and item is not null),
          'played',   (select count(distinct vid) from ev where kind = 'play'),
          'finished', (select count(distinct vid) from ev where kind = 'done'),
          'returned', (select count(*) from site_visitors v join who on who.vid = v.vid where v.days > 1)),
      'stay', jsonb_build_object(
          'n',      (select count(*) from stay),
          'median', (select percentile_cont(0.5) within group (order by s) from stay),
          'avg',    (select round(avg(s)) from stay),
          'over1m', (select count(*) from stay where s >= 60),
          'over5m', (select count(*) from stay where s >= 300)),
      'items', coalesce((select jsonb_agg(jsonb_build_object('item', i.item, 'title', i.title, 'opened', i.opened,
                                                             'played', i.played, 'finished', i.finished)
                                          order by i.opened desc, i.played desc, i.item)
                           from (select * from items order by opened desc, played desc, item limit 40) i), '[]'::jsonb),
      'landings', coalesce((select jsonb_agg(jsonb_build_object('sec', x.sec, 'item', x.item, 'title', x.title, 'people', x.n)
                                             order by x.n desc, x.sec)
                              from (select sec, item, (array_agg(title) filter (where title is not null))[1] as title,
                                           count(*) as n
                                      from firsts group by sec, item order by 4 desc limit 12) x), '[]'::jsonb),
      'sections', coalesce((select jsonb_agg(jsonb_build_object('path', x.sec, 'views', x.views, 'people', x.people)
                                             order by x.people desc, x.views desc, x.sec)
                              from (select sec, count(*) as views, count(distinct vid) as people
                                      from ev where kind = 'view' group by sec order by 3 desc, 2 desc limit 15) x), '[]'::jsonb),
      'recent', coalesce((select jsonb_agg(jsonb_build_object(
                    'id', left(r.vid::text, 4), 'first', r.first_seen, 'last', r.last_seen, 'days', r.days,
                    'lang', r.lang, 'device', r.device, 'ref', r.ref, 'tz', r.tz,
                    'steps', coalesce((select jsonb_agg(jsonb_build_object('k', s.kind, 'p', s.sec, 'i', s.item, 't', s.title, 'at', s.at)
                                                        order by s.at)
                                         from (select * from ev where ev.vid = r.vid order by ev.at limit 16) s), '[]'::jsonb))
                  order by r.last_seen desc)
                  from recent r), '[]'::jsonb)
    )
  );
end $$;

revoke execute on function public.site_track(uuid, text, text, text, text, text, text, text, text) from public;
grant execute on function public.site_track(uuid, text, text, text, text, text, text, text, text) to anon, authenticated;
revoke execute on function public.admin_site_insights(text, int) from public, anon;
grant execute on function public.admin_site_insights(text, int) to authenticated;

notify pgrst, 'reload schema';
