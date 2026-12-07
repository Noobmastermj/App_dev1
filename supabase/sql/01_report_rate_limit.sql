-- Spam protection for public reports (problem reports and lost and found).
--
-- Paste this whole file into Supabase: SQL Editor, New query, Run.
-- It is safe to run more than once.
--
-- What it does, for visitors who are NOT logged in:
--   * at most 5 reports per device per hour
--   * at most 10 reports per internet address per hour
--   * the same text cannot be sent twice within 10 minutes
--   * at most 60 reports from all visitors together in 10 minutes
--     (a safety net if someone floods from many devices)
-- Logged-in staff, tenants and technicians are never limited.
-- Change the numbers in the "limits" block below if they are too strict.

-- Remembers the internet address of recent anonymous reports.
-- Only the trigger below can read or write it.
create table if not exists public.report_rate_log (
  id bigint generated always as identity primary key,
  ip text not null,
  at timestamptz not null default now()
);
create index if not exists report_rate_log_ip_at on public.report_rate_log (ip, at);
alter table public.report_rate_log enable row level security;
revoke all on public.report_rate_log from anon, authenticated;

create index if not exists tickets_device_created on public.tickets (device_id, created_at);
create index if not exists tickets_created on public.tickets (created_at);

create or replace function public.tickets_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  -- limits
  per_device_hour constant int := 5;
  per_ip_hour     constant int := 10;
  all_10_min      constant int := 60;

  hdrs jsonb;
  client_ip text;
  n    int;
begin
  -- Staff, tenants and technicians are logged in: never limited.
  if auth.uid() is not null then
    return new;
  end if;

  -- 1. Per device (the app gives each browser its own id)
  if new.device_id is not null then
    select count(*) into n from public.tickets
     where device_id = new.device_id and created_at > now() - interval '1 hour';
    if n >= per_device_hour then
      raise exception 'Too many reports from this device. Please wait an hour or ask at the information desk.'
        using errcode = 'P0001';
    end if;
  end if;

  -- 2. Per internet address. A new device id is easy to fake; an address is not.
  begin
    hdrs := current_setting('request.headers', true)::jsonb;
  exception when others then
    hdrs := null;
  end;
  client_ip := nullif(trim(split_part(coalesce(hdrs->>'cf-connecting-ip', hdrs->>'x-forwarded-for', hdrs->>'x-real-ip', ''), ',', 1)), '');
  if client_ip is not null then
    select count(*) into n from public.report_rate_log
     where report_rate_log.ip = client_ip and at > now() - interval '1 hour';
    if n >= per_ip_hour then
      raise exception 'Too many reports from your network. Please wait an hour or ask at the information desk.'
        using errcode = 'P0001';
    end if;
    insert into public.report_rate_log (ip) values (client_ip);
    -- tidy up now and then
    if random() < 0.02 then
      delete from public.report_rate_log where at < now() - interval '1 day';
    end if;
  end if;

  -- 3. Exact same text twice in 10 minutes
  if coalesce(trim(new.description), '') <> '' then
    perform 1 from public.tickets
     where created_at > now() - interval '10 minutes'
       and lower(trim(description)) = lower(trim(new.description))
     limit 1;
    if found then
      raise exception 'This report was already sent a moment ago.'
        using errcode = 'P0001';
    end if;
  end if;

  -- 4. Flood safety net across all visitors
  select count(*) into n from public.tickets
   where created_at > now() - interval '10 minutes' and reporter_id is null;
  if n >= all_10_min then
    raise exception 'We are receiving a lot of reports right now. Please try again in a few minutes or ask at the information desk.'
      using errcode = 'P0001';
  end if;

  return new;
end;
$$;

drop trigger if exists tickets_rate_limit on public.tickets;
create trigger tickets_rate_limit
  before insert on public.tickets
  for each row execute function public.tickets_rate_limit();

-- Check it is in place (should return one row):
-- select tgname from pg_trigger where tgname = 'tickets_rate_limit';
