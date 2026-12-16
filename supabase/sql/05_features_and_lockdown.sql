-- 05: lock down functions, plus the tables behind the new features.
-- Paste into Supabase: SQL Editor, New query, Run. Safe to run more than once.
-- The website keeps working before this is run; the new features switch on once it has been.

------------------------------------------------------------------------------
-- 1. Lock down functions that visitors should not call directly
------------------------------------------------------------------------------
-- Trigger functions run automatically; nobody needs to call them by hand.
-- Admin and staff functions need a signed-in user.
do $$
declare r record;
begin
  for r in
    select p.oid::regprocedure as sig, p.proname
      from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = 'public'
       and p.proname in ('comment_defaults','comments_before_insert','handle_new_user','log_ticket_activity',
                         'log_ticket_change','notices_before_insert','notify_ticket_push','tickets_rate_limit')
  loop
    execute format('revoke execute on function %s from public, anon, authenticated', r.sig);
  end loop;
  for r in
    select p.oid::regprocedure as sig
      from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = 'public'
       and p.proname in ('claim_first_admin','make_admin','remove_admin','delete_account','tech_set_status','tenant_resolve')
  loop
    execute format('revoke execute on function %s from public, anon', r.sig);
    execute format('grant execute on function %s to authenticated', r.sig);
  end loop;
end $$;

------------------------------------------------------------------------------
-- 2. Map: more point types, and admin links between map shapes and stores
------------------------------------------------------------------------------
do $$
declare c record;
begin
  for c in select conname from pg_constraint
            where conrelid = 'public.map_points'::regclass and contype = 'c' and pg_get_constraintdef(oid) ilike '%kind%'
  loop
    execute format('alter table public.map_points drop constraint %I', c.conname);
  end loop;
end $$;
alter table public.map_points add constraint map_points_kind_check
  check (kind in ('lift','steps','toilet','entrance','prayer','nursing','info','atm'));

create table if not exists public.map_shapes (
  floor text not null,
  shape int not null,
  store text,               -- store key, or null to show the shape as empty
  updated_at timestamptz not null default now(),
  primary key (floor, shape)
);
alter table public.map_shapes enable row level security;
drop policy if exists "anyone reads map shapes" on public.map_shapes;
create policy "anyone reads map shapes" on public.map_shapes for select using (true);
drop policy if exists "admins edit map shapes" on public.map_shapes;
create policy "admins edit map shapes" on public.map_shapes for all
  using (exists (select 1 from public.admins a where a.user_id = auth.uid())) with check (exists (select 1 from public.admins a where a.user_id = auth.uid()));

------------------------------------------------------------------------------
-- 3. Tenant portal: an approved tenant can edit their own store's text and hours
------------------------------------------------------------------------------
alter table public.store_info add column if not exists promo text;
alter table public.store_info add column if not exists promo_until date;

create or replace function public.tenant_update_store(p_description text, p_description_id text, p_hours text, p_promo text, p_promo_until date)
returns void language plpgsql security definer set search_path = public as $$
declare k text;
begin
  select store into k from public.profiles where user_id = auth.uid() and approved and store is not null;
  if k is null then raise exception 'Only an approved tenant can edit a store.'; end if;
  insert into public.store_info (store, description, description_id, hours, promo, promo_until, updated_at)
  values (k, left(nullif(trim(p_description), ''), 600), left(nullif(trim(p_description_id), ''), 600),
          left(nullif(trim(p_hours), ''), 120), left(nullif(trim(p_promo), ''), 200), p_promo_until, now())
  on conflict (store) do update set description = excluded.description, description_id = excluded.description_id,
    hours = excluded.hours, promo = excluded.promo, promo_until = excluded.promo_until, updated_at = now();
end $$;
revoke execute on function public.tenant_update_store(text, text, text, text, date) from public, anon;
grant execute on function public.tenant_update_store(text, text, text, text, date) to authenticated;

------------------------------------------------------------------------------
-- 4. Parking: keep history for manual updates too, and share busy hours
------------------------------------------------------------------------------
create or replace function public.parking_keep_history()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' or new.free is distinct from old.free or new.capacity is distinct from old.capacity then
    -- at most one reading per level per 5 minutes
    if not exists (select 1 from public.parking_readings where level = new.level and at > now() - interval '5 minutes') then
      insert into public.parking_readings (level, free, capacity) values (new.level, new.free, new.capacity);
    end if;
  end if;
  return new;
end $$;
revoke execute on function public.parking_keep_history() from public, anon, authenticated;
drop trigger if exists parking_keep_history on public.parking;
create trigger parking_keep_history after insert or update on public.parking
  for each row execute function public.parking_keep_history();

-- Average share of car spaces taken, by weekday (0 = Sunday) and hour, Jakarta time, last 8 weeks.
create or replace function public.parking_busy()
returns table (dow int, hour int, full_pct int, samples int)
language sql stable security definer set search_path = public as $$
  select extract(dow from at at time zone 'Asia/Jakarta')::int, extract(hour from at at time zone 'Asia/Jakarta')::int,
         round(100 * avg(1 - free::numeric / nullif(capacity, 0)))::int, count(*)::int
    from public.parking_readings r
   where at > now() - interval '56 days' and capacity > 0
     and r.level in (select level from public.parking where coalesce(vehicle, 'car') <> 'motorcycle')
   group by 1, 2
$$;
grant execute on function public.parking_busy() to anon, authenticated;

------------------------------------------------------------------------------
-- 5. Visitor feedback, error reports and page counts (no personal data)
------------------------------------------------------------------------------
create table if not exists public.feedback (
  id bigint generated always as identity primary key,
  rating int not null check (rating between 1 and 5),
  message text check (char_length(message) <= 1000),
  page text check (char_length(page) <= 40),
  lang text check (char_length(lang) <= 5),
  created_at timestamptz not null default now()
);
alter table public.feedback enable row level security;
drop policy if exists "admins read feedback" on public.feedback;
create policy "admins read feedback" on public.feedback for select using (exists (select 1 from public.admins a where a.user_id = auth.uid()));
drop policy if exists "admins delete feedback" on public.feedback;
create policy "admins delete feedback" on public.feedback for delete using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create table if not exists public.client_errors (
  id bigint generated always as identity primary key,
  message text check (char_length(message) <= 500),
  source text check (char_length(source) <= 300),
  page text check (char_length(page) <= 40),
  agent text check (char_length(agent) <= 200),
  created_at timestamptz not null default now()
);
alter table public.client_errors enable row level security;
drop policy if exists "admins read errors" on public.client_errors;
create policy "admins read errors" on public.client_errors for select using (exists (select 1 from public.admins a where a.user_id = auth.uid()));
drop policy if exists "admins delete errors" on public.client_errors;
create policy "admins delete errors" on public.client_errors for delete using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create table if not exists public.page_stats (
  day date not null,
  page text not null check (char_length(page) <= 40),
  n int not null default 0,
  primary key (day, page)
);
alter table public.page_stats enable row level security;
drop policy if exists "admins read page stats" on public.page_stats;
create policy "admins read page stats" on public.page_stats for select using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

-- Visitors write through these functions only, with limits so they cannot be flooded.
create or replace function public.send_feedback(p_rating int, p_message text, p_page text, p_lang text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.feedback where created_at > now() - interval '10 minutes') >= 30 then
    raise exception 'Too much feedback right now. Please try again later.';
  end if;
  insert into public.feedback (rating, message, page, lang)
  values (greatest(1, least(5, p_rating)), left(nullif(trim(p_message), ''), 1000), left(p_page, 40), left(p_lang, 5));
end $$;
grant execute on function public.send_feedback(int, text, text, text) to anon, authenticated;

create or replace function public.log_client_error(p_message text, p_source text, p_page text, p_agent text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.client_errors where created_at > now() - interval '10 minutes') >= 50 then return; end if;
  insert into public.client_errors (message, source, page, agent) values (left(p_message, 500), left(p_source, 300), left(p_page, 40), left(p_agent, 200));
  delete from public.client_errors where created_at < now() - interval '30 days';
end $$;
grant execute on function public.log_client_error(text, text, text, text) to anon, authenticated;

create or replace function public.track_view(p_page text)
returns void language sql security definer set search_path = public as $$
  insert into public.page_stats (day, page, n) values ((now() at time zone 'Asia/Jakarta')::date, left(p_page, 40), 1)
  on conflict (day, page) do update set n = public.page_stats.n + 1;
$$;
grant execute on function public.track_view(text) to anon, authenticated;

------------------------------------------------------------------------------
-- 6. Check: functions that change accounts should check who is calling.
--    Every row should say yes. If one says no, send it to the developer.
------------------------------------------------------------------------------
select p.proname as function_name,
       case when p.prosrc ~* '(is_admin|auth\.uid)' then 'yes' else 'NO - check this' end as checks_who_is_calling,
       has_function_privilege('anon', p.oid, 'execute') as visitors_can_call
  from pg_proc p join pg_namespace n on n.oid = p.pronamespace
 where n.nspname = 'public'
   and p.proname in ('claim_first_admin','make_admin','remove_admin','delete_account','tech_set_status','tenant_resolve','tenant_update_store')
 order by 1;
