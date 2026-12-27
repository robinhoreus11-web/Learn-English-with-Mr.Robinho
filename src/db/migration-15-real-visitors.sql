-- Migration 15 (27 Dec 2026): tell people apart from automatic visits and from the owner's own visits.
-- Nothing is deleted. Each visitor gets a mark in site_visitors.who:
--   null    a person (counted)
--   'bot'   an automatic visit: Facebook's or Google's link checker (by network or browser name)
--   'quiet' probably automatic: a computer, or a data-centre time zone, that never moved, touched or typed.
--           The mark goes away by itself at the first real touch (site_ping with p_human).
--   'owner' the owner's own devices and tests
-- The visitor's address is only compared with the checkers' networks while the visit is being saved; it is never stored.

alter table public.site_visitors add column if not exists who text check (who in ('bot','quiet','owner'));
alter table public.site_visitors add column if not exists who_by text;
alter table public.site_visitors add column if not exists human boolean not null default false;

-- 'start' = a sound or a video began; 'play' = it was heard for 8 seconds or more
alter table public.site_events drop constraint if exists site_events_kind_check;
alter table public.site_events add constraint site_events_kind_check check (kind in ('view','start','play','done'));

create or replace function public.site_auto_visit() returns text
language plpgsql stable set search_path to 'public' as $$
declare
  h  jsonb;
  ua text;
  ip inet;
begin
  begin
    h := nullif(current_setting('request.headers', true), '')::jsonb;
  exception when others then return null;
  end;
  if h is null then return null; end if;
  ua := regexp_replace(lower(coalesce(h->>'user-agent', '')), 'cubot', '', 'g');   -- CUBOT is a phone brand
  if ua ~ '(bot|crawl|spider|facebookexternalhit|facebookcatalog|meta-external|headless|lighthouse|google-safety|googleother|linkpreview)' then
    return 'ua';
  end if;
  begin
    ip := trim(split_part(coalesce(h->>'cf-connecting-ip', h->>'x-forwarded-for', ''), ',', 1))::inet;
  exception when others then return null;
  end;
  if ip <<= any (array['31.13.24.0/21','31.13.64.0/18','45.64.40.0/22','57.141.0.0/16','57.144.0.0/14','66.220.144.0/20',
      '69.63.176.0/20','69.171.224.0/19','74.119.76.0/22','102.132.96.0/20','103.4.96.0/22','129.134.0.0/16','157.240.0.0/16',
      '163.70.128.0/17','173.252.64.0/18','179.60.192.0/22','185.60.216.0/22','185.89.216.0/22','204.15.20.0/22',
      '2620:0:1c00::/40','2a03:2880::/32','2401:db00::/32',                                   -- Meta
      '66.249.64.0/19','66.102.0.0/20','192.178.0.0/15','74.125.0.0/16','64.233.160.0/19','2001:4860::/32'  -- Google
    ]::inet[]) then
    return 'ip';
  end if;
  return null;
end $$;
revoke all on function public.site_auto_visit() from public, anon, authenticated;

create or replace function public.site_track(p_vid uuid, p_kind text, p_path text, p_item text default null, p_title text default null,
  p_lang text default null, p_device text default null, p_ref text default null, p_tz text default null)
returns integer language plpgsql security definer set search_path to 'public' as $$
declare
  v_path  text := site_clean(p_path, 120);
  v_item  text := site_clean(p_item, 160);
  v_title text := site_clean(p_title, 160);
  v_lang  text := case when p_lang in ('ar','en','bn','hi') then p_lang end;
  v_dev   text := case when p_device in ('m','t','d') then p_device end;
  v_ref   text := lower(site_clean(regexp_replace(coalesce(p_ref, ''), '[^A-Za-z0-9._-]', '', 'g'), 60));
  v_tz    text := site_clean(regexp_replace(coalesce(p_tz, ''), '[^A-Za-z0-9_/+-]', '', 'g'), 40);
  v_auto  text;
  v_who   text;
  v_new   boolean;
  v_count int;
begin
  if p_vid is null or p_kind is null or p_kind not in ('view','start','play','done') or v_path is null then
    return 0;
  end if;

  -- the same story counts once per device every 10 minutes (starting, listening and finishing alike)
  if p_kind in ('start','play','done') and v_item is not null and exists (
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

  v_auto := site_auto_visit();
  if v_auto is not null then
    v_who := 'bot';
  elsif v_dev = 'd' then
    v_who := 'quiet'; v_auto := 'desk';
  elsif v_tz is null or v_tz in ('America/Los_Angeles','UTC','Etc/UTC') then
    v_who := 'quiet'; v_auto := 'tz';
  end if;

  insert into site_visitors as v (vid, last_path, lang, device, ref, tz, who, who_by)
  values (p_vid, v_path, v_lang, v_dev, v_ref, v_tz, v_who, v_auto)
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

-- site_ping gains p_human: the visitor really touched, scrolled, moved the mouse or typed
drop function if exists public.site_ping(uuid, text);
create or replace function public.site_ping(p_vid uuid, p_path text default null, p_human boolean default false)
returns integer language plpgsql security definer set search_path to 'public' as $$
begin
  if p_vid is null then return 0; end if;
  if p_human then
    update site_visitors
       set human  = true,
           who_by = case when who = 'quiet' then null else who_by end,
           who    = case when who = 'quiet' then null else who end
     where vid = p_vid and not human;
    return 1;
  end if;
  update site_visitors
     set last_seen = now(), last_path = coalesce(site_clean(p_path, 120), last_path)
   where vid = p_vid and last_seen < now() - interval '20 seconds';
  return 1;
end $$;
revoke all on function public.site_ping(uuid, text, boolean) from public;
grant execute on function public.site_ping(uuid, text, boolean) to anon, authenticated;

-- the owner's device: its visits are kept but marked, not deleted
create or replace function public.admin_forget_visitor(p_vid uuid)
returns integer language plpgsql security definer set search_path to 'public' as $$
declare n integer := 0;
begin
  if not is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  update site_visitors set who = 'owner', who_by = 'admin' where vid = p_vid and who is distinct from 'owner';
  get diagnostics n = row_count;
  return n;
end $$;

-- the admin corrects a mark by hand: 'owner', 'bot', or null for a person
create or replace function public.admin_mark_visitor(p_vid uuid, p_who text default null)
returns integer language plpgsql security definer set search_path to 'public' as $$
declare n integer := 0;
begin
  if not is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  if p_who is not null and p_who not in ('owner','bot') then return 0; end if;
  update site_visitors set who = p_who, who_by = 'admin' where vid = p_vid;
  get diagnostics n = row_count;
  return n;
end $$;
revoke all on function public.admin_mark_visitor(uuid, text) from public, anon;
grant execute on function public.admin_mark_visitor(uuid, text) to authenticated;

-- everything the admin page shows, in one answer. «Active» = touched the page, opened a second page,
-- started a sound, or kept the page on screen for more than 20 seconds.
create or replace function public.admin_site_report(p_tz text default 'UTC', p_days integer default 7)
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare
  v_tz    text := case when exists (select 1 from pg_timezone_names where name = p_tz) then p_tz else 'UTC' end;
  v_days  int  := greatest(1, least(coalesce(p_days, 7), 400));
  v_t0    timestamptz;
  v_since timestamptz;
begin
  if not is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  v_t0 := timezone(v_tz, date_trunc('day', timezone(v_tz, now())));
  v_since := case when v_days = 1 then v_t0 else v_t0 - make_interval(days => v_days - 1) end;
  return (
  with allv as (
    select v.*, x.last_at, x.pages, x.sounds, x.heard,
           (v.human or x.pages > 1 or x.sounds > 0 or v.last_seen - x.last_at > interval '20 seconds') as active
      from site_visitors v
      join (select vid, max(at) as last_at, count(distinct coalesce(item, path)) as pages,
                   count(*) filter (where kind in ('start','play','done')) as sounds,
                   count(*) filter (where kind in ('play','done')) as heard
              from site_events group by vid) x on x.vid = v.vid
  ),
  ppl as (select * from allv where who is null),
  evr as (select e.id, e.at, e.vid, e.kind, e.item, e.title, e.ref, p.active,
                 case when e.path ~ '^/(beta)?#home$' then regexp_replace(e.path, '#home$', '') else e.path end as sec
            from site_events e join ppl p on p.vid = e.vid),
  ev as (select * from evr where at >= v_since),
  who as (select p.* from ppl p where exists (select 1 from ev where ev.vid = p.vid)),
  items as (
    select item, (array_agg(title order by at desc) filter (where title is not null))[1] as title,
           count(distinct vid) filter (where kind = 'view') as opened,
           count(distinct vid) filter (where kind in ('start','play','done')) as started,
           count(distinct vid) filter (where kind in ('play','done')) as heard,
           count(distinct vid) filter (where kind = 'done') as finished
      from ev where item is not null group by item),
  recent as (
    (select 'active' as grp, a.* from allv a where who is null and active and last_seen >= v_since order by last_seen desc limit 30)
    union all
    (select 'opened', a.* from allv a where who is null and not active and last_seen >= v_since order by last_seen desc limit 20)
    union all
    (select 'out', a.* from allv a where who is not null and last_seen >= v_since order by last_seen desc limit 40))
  select jsonb_build_object(
    'since', (select min(first_seen) from site_visitors),
    'online', (select count(*) from ppl where last_seen > now() - interval '150 seconds'),
    'online_pages', coalesce((select jsonb_agg(jsonb_build_object('path', o.path, 'n', o.n) order by o.n desc)
        from (select coalesce(last_path, '?') as path, count(*) as n from ppl
               where last_seen > now() - interval '150 seconds' group by 1 order by 2 desc limit 5) o), '[]'::jsonb),
    'today', (select jsonb_build_object('people', count(distinct vid), 'active', count(distinct vid) filter (where active)) from evr where at >= v_t0),
    'all',   (select jsonb_build_object('people', count(*), 'active', count(*) filter (where active)) from ppl),
    'period', (select jsonb_build_object('people', count(*), 'active', count(*) filter (where active),
        'more',     count(*) filter (where pages > 1),
        'opened',   (select count(distinct vid) from ev where item is not null),
        'started',  (select count(distinct vid) from ev where kind in ('start','play','done')),
        'heard',    (select count(distinct vid) from ev where kind in ('play','done')),
        'finished', (select count(distinct vid) from ev where kind = 'done'),
        'returned', count(*) filter (where days > 1)) from who),
    'out', (select jsonb_build_object('bot', count(*) filter (where a.who = 'bot'), 'quiet', count(*) filter (where a.who = 'quiet'),
        'owner', count(*) filter (where a.who = 'owner')) from allv a
        where a.who is not null and exists (select 1 from site_events e where e.vid = a.vid and e.at >= v_since)),
    'daily', (select jsonb_agg(jsonb_build_object('d', g.d, 'v', coalesce(x.v, 0), 'a', coalesce(x.a, 0), 'l', coalesce(x.l, 0)) order by g.d)
        from (select timezone(v_tz, now())::date - k as d from generate_series(0, 29) as s(k)) g
        left join (select timezone(v_tz, at)::date as d, count(distinct vid) as v,
                          count(distinct vid) filter (where active) as a,
                          count(distinct vid) filter (where kind in ('start','play','done')) as l
                     from evr group by 1) x on x.d = g.d),
    'items', coalesce((select jsonb_agg(to_jsonb(i) order by i.heard desc, i.started desc, i.opened desc, i.item)
        from (select * from items order by heard desc, started desc, opened desc, item limit 30) i), '[]'::jsonb),
    'sections', coalesce((select jsonb_agg(to_jsonb(s) order by s.people desc, s.path)
        from (select sec as path, count(distinct vid) as people from ev where kind = 'view'
               group by sec order by 2 desc, 1 limit 12) s), '[]'::jsonb),
    'refs', coalesce((select jsonb_agg(to_jsonb(r) order by r.people desc, r.ref)
        from (select coalesce(w.ref, 'direct') as ref, count(*) as people, count(*) filter (where active) as active,
                     count(*) filter (where sounds > 0) as sound
                from who w group by 1 order by 2 desc, 1 limit 20) r), '[]'::jsonb),
    'zones', coalesce((select jsonb_agg(to_jsonb(z)) from (select coalesce(tz, '?') as tz, count(*) as people from who group by 1) z), '[]'::jsonb),
    'langs', coalesce((select jsonb_agg(to_jsonb(l) order by l.people desc) from (select coalesce(lang, '?') as k, count(*) as people from who group by 1) l), '[]'::jsonb),
    'devices', coalesce((select jsonb_agg(to_jsonb(d) order by d.people desc) from (select coalesce(device, '?') as k, count(*) as people from who group by 1) d), '[]'::jsonb),
    'recent', coalesce((select jsonb_agg(jsonb_build_object('vid', r.vid, 'grp', r.grp, 'who', r.who, 'first', r.first_seen, 'last', r.last_seen,
        'at', r.last_at, 'days', r.days, 'lang', r.lang, 'device', r.device, 'ref', r.ref, 'tz', r.tz,
        'steps', (select jsonb_agg(jsonb_build_object('k', s.kind, 'p', s.path, 'i', s.item, 't', s.title) order by s.at)
                    from (select * from site_events e where e.vid = r.vid order by e.at desc limit 16) s)) order by r.last_seen desc)
        from recent r), '[]'::jsonb)));
end $$;
revoke all on function public.admin_site_report(text, integer) from public, anon;
grant execute on function public.admin_site_report(text, integer) to authenticated;

-- mark what was saved before this migration (kept, reversible: set who back to null).
-- Visitors after 27 Dec 2026, and marks corrected by hand, are never touched by these lines.
update public.site_visitors set who = 'bot', who_by = 'hist'
 where who is null and who_by is null and first_seen < '2026-12-27 06:00+04' and tz = 'America/Los_Angeles';
update public.site_visitors set who = 'bot', who_by = 'hist'      -- the same upload opened twice in one second
 where who is null and who_by is null and first_seen < '2026-12-27 06:00+04' and tz = 'Asia/Muscat' and device = 'd' and ref like 'yt-%' and last_seen - first_seen < interval '1 second';
update public.site_visitors set who = 'owner', who_by = 'hist'    -- the owner's devices and our own tests while building
 where who is null and who_by is null and first_seen < '2026-12-27 06:00+04' and tz in ('Asia/Muscat', 'Asia/Dubai', 'UTC');
update public.site_visitors set who = 'quiet', who_by = 'hist'
 where who is null and who_by is null and first_seen < '2026-12-27 06:00+04' and device = 'd' and last_seen - first_seen < interval '1 second';
