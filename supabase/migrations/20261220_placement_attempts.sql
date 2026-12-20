-- MichaelTech V13.2. Run once in the existing Supabase project, before deploying the frontend.
-- This migration adds a new table only; it does not change lesson, exercise or vocabulary records.
begin;

create function public.mt_valid_placement_scores(s jsonb)
returns boolean language plpgsql immutable strict
set search_path = pg_catalog
as $$
declare
  levels text[] := array['A1','A2','B1','B2','C1','C2'];
  n integer;
  i integer;
  item jsonb;
  correct_count numeric;
begin
  if jsonb_typeof(s) <> 'array' then return false; end if;
  n := jsonb_array_length(s);
  if n < 1 or n > 6 then return false; end if;
  for i in 0..n-1 loop
    item := s -> i;
    if jsonb_typeof(item) <> 'object' then return false; end if;
    if not (item ? 'level' and item ? 'correct')
      or item ->> 'level' is distinct from levels[i+1]
      or jsonb_typeof(item -> 'correct') is distinct from 'number'
    then return false; end if;
    correct_count := (item ->> 'correct')::numeric;
    if correct_count < 0 or correct_count > 6 or trunc(correct_count) <> correct_count then return false; end if;
    if i < n-1 and correct_count < 5 then return false; end if;
    if i = n-1 and n < 6 and correct_count >= 5 then return false; end if;
  end loop;
  return true;
end;
$$;

create table public.placement_attempts (
  user_id uuid not null references auth.users(id) on delete cascade,
  course text not null check (course in ('de','en','fr')),
  test_version text not null check (test_version = 'pilot-1'),
  completed_at timestamptz not null check (isfinite(completed_at)),
  scores jsonb not null check (public.mt_valid_placement_scores(scores) and octet_length(scores::text) <= 1024),
  created_at timestamptz not null default now(),
  primary key (user_id, course, test_version, completed_at)
);

alter table public.placement_attempts enable row level security;

revoke all on table public.placement_attempts from public, anon, authenticated;
grant select on table public.placement_attempts to authenticated;
grant insert (user_id, course, test_version, completed_at, scores)
  on table public.placement_attempts to authenticated;
revoke all on function public.mt_valid_placement_scores(jsonb) from public, anon;
grant execute on function public.mt_valid_placement_scores(jsonb) to authenticated;

create policy placement_select_own on public.placement_attempts
  for select to authenticated using ((select auth.uid()) = user_id);
create policy placement_insert_own on public.placement_attempts
  for insert to authenticated with check ((select auth.uid()) = user_id);
-- No UPDATE or DELETE grant/policy; a retake is a new immutable attempt.
-- Scores are client-provided advisory results, not certified assessments or authorization data.
commit;
