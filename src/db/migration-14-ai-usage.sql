-- migration-14: how much AI the site uses, for the admin page. Applied 19 December 2026 with the owner's approval.
-- Counts only: no texts, no visitor data. Nobody can read or write the table directly. It changes no existing table.
-- ai_track(p_kind) adds one to a known kind (called by the Worker, and by /ai/ when the phone brain answers).
-- admin_ai_usage() returns the last 14 days, only to the admin.
create table if not exists public.ai_usage (
  day date not null, kind text not null, n integer not null default 0, last_at timestamptz not null default now(),
  primary key (day, kind)
);
alter table public.ai_usage enable row level security;
revoke all on public.ai_usage from anon, authenticated;

create or replace function public.ai_track(p_kind text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_kind is null or p_kind not in ('groq_120b','groq_20b','groq_qwen','cloudflare','openrouter','stt','stt_groq','quota','phone') then
    return;
  end if;
  insert into ai_usage(day, kind, n, last_at) values ((now() at time zone 'utc')::date, p_kind, 1, now())
  on conflict (day, kind) do update set n = least(ai_usage.n + 1, 1000000), last_at = now();
end $$;
revoke execute on function public.ai_track(text) from public;
grant execute on function public.ai_track(text) to anon, authenticated;

create or replace function public.admin_ai_usage()
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  return jsonb_build_object('today', (now() at time zone 'utc')::date,
    'rows', coalesce((select jsonb_agg(jsonb_build_object('d', day, 'k', kind, 'n', n, 'at', last_at) order by day, kind)
                      from ai_usage where day > (now() at time zone 'utc')::date - 14), '[]'::jsonb));
end $$;
revoke execute on function public.admin_ai_usage() from public, anon;
grant execute on function public.admin_ai_usage() to authenticated;
notify pgrst, 'reload schema';
