-- V13.2.2: allow explicitly ended placement attempts after a passed stage.
-- Existing completed attempts remain valid. Early finish is inferred from a
-- contiguous sequence of fully passed stages shorter than A1-C2.
-- Does not alter the table, rows, grants, or RLS policies.
begin;

create or replace function public.mt_valid_placement_scores(s jsonb)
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
  end loop;
  return true;
end;
$$;

-- Preserve the existing CHECK constraint and function permissions.
commit;
