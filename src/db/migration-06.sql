-- 06: certificates for the Life topics (v17). Only adds; no data is changed or deleted.
-- A student may claim a certificate for a life topic only after finishing its 10-day plan
-- (the plan writes progress code 'tp:<topic>:d10'). The certificate is stored as level 'T:<topic>'.
-- Anyone can still check any certificate by its number with verify_certificate (unchanged).

create or replace function public.claim_topic_certificate(p_topic text)
returns uuid language plpgsql security definer set search_path = public as $$
declare cid uuid; uid uuid := auth.uid();
begin
  if uid is null then raise exception 'sign in first'; end if;
  if p_topic !~ '^[a-z]{2,20}$' then raise exception 'bad topic'; end if;
  if not exists (select 1 from progress where user_id = uid and lesson_code = 'tp:' || p_topic || ':d10') then
    raise exception 'topic not finished';
  end if;
  insert into certificates (user_id, level, score) values (uid, 'T:' || p_topic, 100)
    on conflict (user_id, level) do nothing;
  select id into cid from certificates where user_id = uid and level = 'T:' || p_topic;
  return cid;
end $$;
revoke all on function public.claim_topic_certificate(text) from public, anon;
grant execute on function public.claim_topic_certificate(text) to authenticated;
