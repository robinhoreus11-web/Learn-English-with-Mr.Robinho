-- migration-13: the owner's own visits leave the numbers by themselves.
-- When the admin page («الإدارة») opens on a device that is signed in as the admin,
-- it calls admin_forget_visitor with that device's random visit number (from rb-stats.js),
-- and the visits made from that device before signing in are removed.
-- Only the admin can call it (profiles.role = 'admin'), and it touches only the visit tables.
-- Applied on 18 December 2026 with the owner's approval.

create or replace function public.admin_forget_visitor(p_vid uuid)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  n integer := 0;
begin
  if not is_admin() then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if p_vid is null then
    return 0;
  end if;
  delete from site_events where vid = p_vid;
  get diagnostics n = row_count;
  delete from site_visitors where vid = p_vid;
  return n;
end $$;

revoke execute on function public.admin_forget_visitor(uuid) from public, anon;
grant execute on function public.admin_forget_visitor(uuid) to authenticated;

notify pgrst, 'reload schema';
