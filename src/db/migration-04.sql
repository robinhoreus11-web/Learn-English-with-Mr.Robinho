-- 04: full backup for the academy owner. Only an admin can run it; it returns every table as JSON.
create or replace function public.admin_backup()
returns jsonb language plpgsql security definer set search_path = public as $$
declare out jsonb := '{}'::jsonb; t text; rows jsonb;
begin
  if not is_admin() then raise exception 'not allowed'; end if;
  foreach t in array array['profiles','lessons','progress','words','stories','points_log','posts','comments',
    'post_likes','events','event_rsvps','certificates','announcements','upgrade_requests','app_settings'] loop
    execute format('select coalesce(jsonb_agg(to_jsonb(x)), ''[]''::jsonb) from public.%I x', t) into rows;
    out := out || jsonb_build_object(t, rows);
  end loop;
  return jsonb_build_object('backup_at', now(), 'tables', out);
end $$;
revoke all on function public.admin_backup() from public, anon;
grant execute on function public.admin_backup() to authenticated;
