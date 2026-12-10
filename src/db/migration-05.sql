-- 05: stability and safety hardening. Only adds protection; no data is changed or deleted.
-- 1) Visitors and students never need to empty, reference or attach triggers to tables (Supabase grants these by default).
revoke truncate, references, trigger on all tables in schema public from anon, authenticated;
alter default privileges in schema public revoke truncate, references, trigger on tables from anon, authenticated;

-- 2) progress: a score must be a sensible number, lesson codes short, and one student cannot create endless rows.
alter table public.progress drop constraint if exists progress_score_range;
alter table public.progress add constraint progress_score_range check (score is null or (score between 0 and 100)) not valid;
alter table public.progress drop constraint if exists progress_code_len;
alter table public.progress add constraint progress_code_len check (char_length(lesson_code) between 1 and 80) not valid;

create or replace function public.progress_guard() returns trigger language plpgsql set search_path = public as $$
begin
  if tg_op = 'INSERT' and (select count(*) from public.progress where user_id = new.user_id) >= 1000 then
    raise exception 'too many lessons';
  end if;
  return new;
end $$;
drop trigger if exists progress_guard_t on public.progress;
create trigger progress_guard_t before insert on public.progress for each row execute function public.progress_guard();
