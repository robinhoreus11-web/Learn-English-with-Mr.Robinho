-- Migration 10 — free, private site statistics for the admin page (December 2026)
-- Adds only: two new tables and four functions. No existing table or row is changed.
--
-- What is stored: a random number per browser (made on the visitor's device), the page, the story or lesson
-- that was listened to, its title, the interface language and the device type (phone, tablet, computer).
-- Not stored: names, e-mail addresses, IP addresses or anything typed by the visitor.
--
-- Visitors cannot read or change these tables. They can only call site_track and site_ping, which check
-- every value and have daily limits, so the free database stays small even if someone abuses them.
-- Only the admin (profiles.role = 'admin') can read the numbers, through admin_site_stats.

create table if not exists public.site_visitors (
  vid         uuid primary key,
  first_seen  timestamptz not null default now(),
  last_seen   timestamptz not null default now(),
  last_path   text,
  lang        text,
  device      text,
  ref         text,
  days        int  not null default 1,
  last_day    date not null default current_date
);
create index if not exists site_visitors_last_seen_idx  on public.site_visitors (last_seen desc);
create index if not exists site_visitors_first_seen_idx on public.site_visitors (first_seen desc);

create table if not exists public.site_events (
  id      bigint generated always as identity primary key,
  at      timestamptz not null default now(),
  vid     uuid not null,
  kind    text not null check (kind in ('view','play')),
  path    text not null,
  item    text,
  title   text,
  lang    text,
  device  text,
  ref     text
);
create index if not exists site_events_at_idx      on public.site_events (at desc);
create index if not exists site_events_vid_at_idx  on public.site_events (vid, at desc);
create index if not exists site_events_kind_at_idx on public.site_events (kind, at desc);

-- per-day counter: a cheap global limit
create table if not exists public.site_daily (
  day     date primary key,
  events  int not null default 0
);

alter table public.site_visitors enable row level security;
alter table public.site_events   enable row level security;
alter table public.site_daily    enable row level security;
-- no policies on purpose: nobody reads or writes these tables directly, only through the functions below
revoke all on public.site_visitors, public.site_events, public.site_daily from public, anon, authenticated;

-- text from the browser: no control characters, limited length, empty -> null
create or replace function public.site_clean(p text, n int) returns text
language sql immutable set search_path = public as $$
  select nullif(btrim(left(regexp_replace(coalesce(p, ''), '[[:cntrl:]]', '', 'g'), n)), '')
$$;

-- one page view or one listen (a listen = at least 8 seconds of a story, episode, lesson…)
create or replace function public.site_track(
  p_vid uuid, p_kind text, p_path text,
  p_item text default null, p_title text default null,
  p_lang text default null, p_device text default null, p_ref text default null)
returns int
language plpgsql security definer set search_path = public as $$
declare
  v_path  text := site_clean(p_path, 120);
  v_item  text := site_clean(p_item, 160);
  v_title text := site_clean(p_title, 160);
  v_lang  text := case when p_lang in ('ar','en','bn','hi') then p_lang end;
  v_dev   text := case when p_device in ('m','t','d') then p_device end;
  v_ref   text := lower(site_clean(regexp_replace(coalesce(p_ref, ''), '[^A-Za-z0-9._-]', '', 'g'), 60));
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

  insert into site_visitors as v (vid, last_path, lang, device, ref)
  values (p_vid, v_path, v_lang, v_dev, v_ref)
  on conflict (vid) do update set
    last_seen = now(),
    last_path = excluded.last_path,
    lang      = coalesce(excluded.lang, v.lang),
    device    = coalesce(excluded.device, v.device),
    ref       = coalesce(v.ref, excluded.ref),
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

-- "I am still here": keeps a visitor in "online now" while the page stays open
create or replace function public.site_ping(p_vid uuid, p_path text default null)
returns int
language plpgsql security definer set search_path = public as $$
begin
  if p_vid is null then return 0; end if;
  update site_visitors
     set last_seen = now(),
         last_path = coalesce(site_clean(p_path, 120), last_path)
   where vid = p_vid and last_seen < now() - interval '20 seconds';
  return 1;
end $$;

-- everything the admin page shows; p_tz = the admin's time zone, p_days = period for the top lists
create or replace function public.admin_site_stats(p_tz text default 'UTC', p_days int default 7)
returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  v_tz    text := case when exists (select 1 from pg_timezone_names where name = p_tz) then p_tz else 'UTC' end;
  v_days  int  := greatest(1, least(coalesce(p_days, 7), 90));
  v_t0    timestamptz;               -- midnight today in the admin's time zone
  v_since timestamptz;               -- start of the chosen period
  v_live  timestamptz := now() - interval '150 seconds';
begin
  if not is_admin() then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  v_t0 := timezone(v_tz, date_trunc('day', timezone(v_tz, now())));
  v_since := case when v_days = 1 then v_t0 else now() - make_interval(0, 0, 0, v_days) end;

  return jsonb_build_object(
    'now', now(), 'tz', v_tz, 'days', v_days,
    'online', (select count(*) from site_visitors where last_seen > v_live),
    'online_pages', coalesce((select jsonb_agg(jsonb_build_object('path', x.path, 'n', x.n) order by x.n desc, x.path)
        from (select coalesce(last_path, '?') as path, count(*) as n from site_visitors
               where last_seen > v_live group by 1 order by 2 desc limit 12) x), '[]'::jsonb),
    'visitors_today', (select count(distinct vid) from site_events where at >= v_t0),
    'visitors_7d',    (select count(distinct vid) from site_events where at >= now() - interval '7 days'),
    'visitors_30d',   (select count(distinct vid) from site_events where at >= now() - interval '30 days'),
    'visitors_all',   (select count(*) from site_visitors),
    'new_today',      (select count(*) from site_visitors where first_seen >= v_t0),
    'returning_7d',   (select count(*) from site_visitors where last_seen >= now() - interval '7 days' and days > 1),
    'views_today',    (select count(*) from site_events where kind = 'view' and at >= v_t0),
    'views_7d',       (select count(*) from site_events where kind = 'view' and at >= now() - interval '7 days'),
    'plays_today',    (select count(*) from site_events where kind = 'play' and at >= v_t0),
    'plays_7d',       (select count(*) from site_events where kind = 'play' and at >= now() - interval '7 days'),
    'since_first',    (select min(first_seen) from site_visitors),
    'daily', coalesce((select jsonb_agg(jsonb_build_object('d', g.d, 'v', coalesce(e.v, 0), 'pv', coalesce(e.pv, 0),
                                                           'pl', coalesce(e.pl, 0), 'nw', coalesce(n.nw, 0)) order by g.d)
        from (select (timezone(v_tz, now())::date - k) as d from generate_series(0, 29) as s(k)) g
        left join (select timezone(v_tz, at)::date as d, count(distinct vid) as v,
                          count(*) filter (where kind = 'view') as pv, count(*) filter (where kind = 'play') as pl
                     from site_events where at >= now() - interval '31 days' group by 1) e on e.d = g.d
        left join (select timezone(v_tz, first_seen)::date as d, count(*) as nw
                     from site_visitors where first_seen >= now() - interval '31 days' group by 1) n on n.d = g.d), '[]'::jsonb),
    'top_played', coalesce((select jsonb_agg(jsonb_build_object('item', x.item, 'title', x.title, 'path', x.path,
                                                               'plays', x.plays, 'people', x.people) order by x.plays desc, x.people desc, x.item)
        from (select item,
                     (array_agg(title order by at desc) filter (where title is not null))[1] as title,
                     (array_agg(path order by at desc))[1] as path,
                     count(*) as plays, count(distinct vid) as people
                from site_events where kind = 'play' and at >= v_since and item is not null
               group by item order by 4 desc, 5 desc limit 20) x), '[]'::jsonb),
    'top_viewed', coalesce((select jsonb_agg(jsonb_build_object('item', x.item, 'title', x.title, 'path', x.path,
                                                               'views', x.views, 'people', x.people) order by x.people desc, x.views desc, x.item)
        from (select item,
                     (array_agg(title order by at desc) filter (where title is not null))[1] as title,
                     (array_agg(path order by at desc))[1] as path,
                     count(*) as views, count(distinct vid) as people
                from site_events where kind = 'view' and at >= v_since and item is not null
               group by item order by 5 desc, 4 desc limit 20) x), '[]'::jsonb),
    'top_pages', coalesce((select jsonb_agg(jsonb_build_object('path', x.path, 'views', x.views, 'people', x.people) order by x.people desc, x.views desc, x.path)
        from (select path, count(*) as views, count(distinct vid) as people
                from site_events where kind = 'view' and at >= v_since
               group by path order by 3 desc, 2 desc limit 15) x), '[]'::jsonb),
    'refs', coalesce((select jsonb_agg(jsonb_build_object('ref', x.ref, 'people', x.people) order by x.people desc, x.ref)
        from (select ref, count(distinct vid) as people
                from site_events where kind = 'view' and at >= v_since and ref is not null
               group by 1 order by 2 desc limit 10) x), '[]'::jsonb),
    'langs', coalesce((select jsonb_agg(jsonb_build_object('k', x.k, 'people', x.people) order by x.people desc, x.k)
        from (select coalesce(lang, '?') as k, count(distinct vid) as people
                from site_events where at >= v_since group by 1) x), '[]'::jsonb),
    'devices', coalesce((select jsonb_agg(jsonb_build_object('k', x.k, 'people', x.people) order by x.people desc, x.k)
        from (select coalesce(device, '?') as k, count(distinct vid) as people
                from site_events where at >= v_since group by 1) x), '[]'::jsonb),
    'hours', coalesce((select jsonb_agg(jsonb_build_object('h', hh.h, 'n', coalesce(x.n, 0)) order by hh.h)
        from generate_series(0, 23) as hh(h)
        left join (select extract(hour from timezone(v_tz, at))::int as h, count(distinct vid) as n
                     from site_events where at >= now() - interval '7 days' group by 1) x on x.h = hh.h), '[]'::jsonb)
  );
end $$;

revoke execute on function public.site_clean(text, int) from public, anon, authenticated;
revoke execute on function public.site_track(uuid, text, text, text, text, text, text, text) from public;
revoke execute on function public.site_ping(uuid, text) from public;
revoke execute on function public.admin_site_stats(text, int) from public, anon;
grant execute on function public.site_track(uuid, text, text, text, text, text, text, text) to anon, authenticated;
grant execute on function public.site_ping(uuid, text) to anon, authenticated;
grant execute on function public.admin_site_stats(text, int) to authenticated;

notify pgrst, 'reload schema';
