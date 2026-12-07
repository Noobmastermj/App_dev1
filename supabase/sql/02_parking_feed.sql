-- Live parking feed from AEON's parking system.
--
-- Paste this whole file into Supabase: SQL Editor, New query, Run.
-- It is safe to run more than once. Then deploy the parking-ingest function
-- (see docs/parking-integration.md).
--
-- How it fits together:
--   AEON's system --POST--> Edge Function "parking-ingest" (checks the API key)
--                 --calls--> parking_ingest() below (updates the parking table)
--   The website already listens for changes to the parking table, so every
--   visitor's screen updates within a second or two.

-- 1. Columns the website uses for sensor levels (no-ops if they already exist)
alter table public.parking add column if not exists source text not null default 'manual';
alter table public.parking add column if not exists sensor_id text;
alter table public.parking add column if not exists sensor_updated_at timestamptz;
-- change in free spaces over about the last 5 minutes (negative = filling up)
alter table public.parking add column if not exists trend int;

-- 2. History of readings, used for the trend and for reports later on
create table if not exists public.parking_readings (
  id bigint generated always as identity primary key,
  level text not null,
  free int not null,
  capacity int not null,
  at timestamptz not null default now()
);
create index if not exists parking_readings_level_at on public.parking_readings (level, at desc);
alter table public.parking_readings enable row level security;
-- staff can read the history; visitors cannot; nobody writes except parking_ingest()
drop policy if exists "admins read parking history" on public.parking_readings;
create policy "admins read parking history" on public.parking_readings
  for select to authenticated
  using (exists (select 1 from public.admins a where a.user_id = auth.uid()));
revoke insert, update, delete on public.parking_readings from anon, authenticated;

-- 3. Turns "12", 12 or 12.0 into 12; anything else into null
create or replace function public._to_int(v jsonb)
returns int language sql immutable as $$
  select case
    when v is null or jsonb_typeof(v) = 'null' then null
    when jsonb_typeof(v) = 'number' then round((v #>> '{}')::numeric)::int
    when jsonb_typeof(v) = 'string' and trim(v #>> '{}') ~ '^-?[0-9]+(\.[0-9]+)?$'
      then round(trim(v #>> '{}')::numeric)::int
    else null end
$$;

-- 4. The feed itself.
-- Accepts any of these shapes, so AEON's IT team can send what their system has:
--   {"levels":[{"sensor_id":"P1-CAR","free":120}]}
--   [{"id":"P1-CAR","available":120,"total":400}]
--   {"data":[{"zone":"P1","occupied":280,"capacity":400}]}
-- Name fields:     sensor_id, id, zone, code, level, name
-- Free fields:     free, available, vacant, empty
-- Taken fields:    taken, occupied, used
-- Capacity fields: capacity, total, spaces
-- Only levels set to "Sensor" in the admin panel are changed. A level matches
-- when its Sensor ID equals the name sent, or, with no Sensor ID, its level name.
create or replace function public.parking_ingest(p jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  items jsonb;
  it jsonb;
  key text;
  row_ public.parking%rowtype;
  cap int; fr int; tk int; cap_in int;
  before_ int;
  updated int := 0;
  unmatched jsonb := '[]'::jsonb;
  bad jsonb := '[]'::jsonb;
begin
  items := case jsonb_typeof(p)
    when 'array' then p
    else coalesce(p->'levels', p->'data', p->'zones', p->'items', p->'parking')
  end;
  if items is null or jsonb_typeof(items) <> 'array' then
    raise exception 'Send a list of levels, for example {"levels":[{"sensor_id":"P1-CAR","free":120}]}';
  end if;
  if jsonb_array_length(items) > 500 then
    raise exception 'Too many levels in one message (500 at most)';
  end if;

  for it in select * from jsonb_array_elements(items) loop
    key := trim(coalesce(it->>'sensor_id', it->>'id', it->>'zone', it->>'code', it->>'level', it->>'name', ''));
    if key = '' then
      bad := bad || jsonb_build_object('item', it, 'problem', 'no sensor_id');
      continue;
    end if;

    select * into row_ from public.parking
     where source = 'sensor'
       and (lower(sensor_id) = lower(key) or (coalesce(sensor_id, '') = '' and lower(level) = lower(key)))
     limit 1;
    if not found then
      unmatched := unmatched || to_jsonb(key);
      continue;
    end if;

    cap_in := public._to_int(coalesce(it->'capacity', it->'total', it->'spaces'));
    cap := coalesce(cap_in, row_.capacity);
    fr  := public._to_int(coalesce(it->'free', it->'available', it->'vacant', it->'empty'));
    tk  := public._to_int(coalesce(it->'taken', it->'occupied', it->'used'));
    if fr is null and tk is not null then fr := cap - tk; end if;
    if fr is null or cap is null or cap < 0 then
      bad := bad || jsonb_build_object('sensor_id', key, 'problem', 'no free or taken number');
      continue;
    end if;
    fr := greatest(0, least(cap, fr));

    select r.free into before_ from public.parking_readings r
     where r.level = row_.level and r.at <= now() - interval '5 minutes'
     order by r.at desc limit 1;

    insert into public.parking_readings (level, free, capacity) values (row_.level, fr, cap);

    update public.parking set
      free = fr,
      capacity = cap,
      trend = case when before_ is null then null else fr - before_ end,
      sensor_updated_at = now(),
      updated_at = now()
    where level = row_.level;
    updated := updated + 1;
  end loop;

  -- keep 30 days of history
  if random() < 0.01 then
    delete from public.parking_readings where at < now() - interval '30 days';
  end if;

  return jsonb_build_object('updated', updated, 'unmatched', unmatched, 'rejected', bad, 'at', now());
end;
$$;

-- Only the Edge Function (service role) may call it, never the browser.
revoke all on function public.parking_ingest(jsonb) from public, anon, authenticated;
grant execute on function public.parking_ingest(jsonb) to service_role;

-- Make sure parking changes reach visitors' screens instantly.
do $$ begin
  alter publication supabase_realtime add table public.parking;
exception when duplicate_object then null; when undefined_object then null; end $$;
