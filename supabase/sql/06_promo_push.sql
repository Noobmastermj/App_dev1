-- 06: Push alerts for promotions and events
--
-- Visitors opt in from the site ("Get offer alerts"), either for every offer
-- or only for the stores they saved. When an admin presses "Send push alert"
-- on an approved promotion or event, the send-push Edge Function
-- (supabase/functions/send-push) asks promo_push_targets() who to send to,
-- sends the messages, then reports back with promo_push_done().
--
-- Safe to run more than once. Run it in the Supabase SQL editor.

-- 1. Who wants alerts
create table if not exists public.promo_subs (
  endpoint   text primary key,
  p256dh     text not null,
  auth       text not null,
  mode       text not null default 'all' check (mode in ('all', 'saved')),
  stores     text[] not null default '{}',
  lang       text not null default 'en',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.promo_subs enable row level security;
-- No policies: nobody reads or writes this table directly. Only the
-- functions below (which run as the table owner) touch it.
revoke all on public.promo_subs from anon, authenticated;

-- 2. Remember which notices already went out, so one offer is sent once
alter table public.notices add column if not exists pushed_at timestamptz;
alter table public.notices add column if not exists pushed_count int;

create table if not exists public.promo_push_log (
  id         bigint generated always as identity primary key,
  notice_id  text not null,
  title      text,
  store      text,
  sent       int not null default 0,
  failed     int not null default 0,
  removed    int not null default 0,
  sent_by    uuid default auth.uid(),
  created_at timestamptz not null default now()
);
alter table public.promo_push_log enable row level security;
drop policy if exists "admins read push log" on public.promo_push_log;
create policy "admins read push log" on public.promo_push_log for select
  using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

-- 3. Visitors: turn alerts on or update their store list
-- Only real browser push services are accepted, so the server never posts
-- to an address someone typed in.
create or replace function public.save_promo_push(
  p_endpoint text, p_p256dh text, p_auth text,
  p_mode text default 'all', p_stores text[] default '{}', p_lang text default 'en')
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_endpoint is null or length(p_endpoint) > 800
     or p_endpoint !~ '^https://(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9.-]+\.notify\.windows\.com|web\.push\.apple\.com|[a-z0-9.-]+\.push\.apple\.com)/' then
    raise exception 'This browser''s push address is not supported.';
  end if;
  if coalesce(length(p_p256dh), 0) not between 40 and 120 or coalesce(length(p_auth), 0) not between 16 and 40 then
    raise exception 'Bad push keys.';
  end if;
  if (select count(*) from public.promo_subs) >= 50000
     and not exists (select 1 from public.promo_subs where endpoint = p_endpoint) then
    raise exception 'Alerts are full right now. Please try later.';
  end if;
  insert into public.promo_subs (endpoint, p256dh, auth, mode, stores, lang)
  values (p_endpoint, p_p256dh, p_auth,
          case when p_mode = 'saved' then 'saved' else 'all' end,
          coalesce((select array_agg(distinct left(s, 80)) from unnest(coalesce(p_stores, '{}')) s
                     where s is not null and s <> ''), '{}'),
          case when p_lang in ('en', 'id', 'ja') then p_lang else 'en' end)
  on conflict (endpoint) do update
     set p256dh = excluded.p256dh, auth = excluded.auth, mode = excluded.mode,
         stores = excluded.stores, lang = excluded.lang, updated_at = now();
  -- keep the store list a sensible size
  update public.promo_subs set stores = stores[1:300] where endpoint = p_endpoint and cardinality(stores) > 300;
end $$;

create or replace function public.remove_promo_push(p_endpoint text)
returns void language sql security definer set search_path = public as $$
  delete from public.promo_subs where endpoint = p_endpoint;
$$;

revoke execute on function public.save_promo_push(text, text, text, text, text[], text) from public;
revoke execute on function public.remove_promo_push(text) from public;
grant execute on function public.save_promo_push(text, text, text, text, text[], text) to anon, authenticated;
grant execute on function public.remove_promo_push(text) to anon, authenticated;

-- 4. Admins only: who to send a notice to (used by the Edge Function)
-- Marks the notice as sent first, so pressing the button twice cannot
-- send the same offer twice.
create or replace function public.promo_push_targets(p_notice text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare n record; subs jsonb;
begin
  if not exists (select 1 from public.admins a where a.user_id = auth.uid()) then
    raise exception 'Only mall staff can send alerts.';
  end if;
  select * into n from public.notices where id::text = p_notice for update;
  if not found then raise exception 'That notice no longer exists.'; end if;
  if coalesce(n.status, 'approved') <> 'approved' then raise exception 'Approve the promotion first.'; end if;
  if n.expires_at is not null and n.expires_at < now() then raise exception 'That notice has ended.'; end if;
  if n.pushed_at is not null then raise exception 'An alert for this notice was already sent.'; end if;
  update public.notices set pushed_at = now() where id = n.id;
  select coalesce(jsonb_agg(jsonb_build_object('endpoint', s.endpoint, 'p256dh', s.p256dh, 'auth', s.auth, 'lang', s.lang)), '[]')
    into subs
    from public.promo_subs s
   where s.mode = 'all' or (n.store is not null and n.store = any(s.stores));
  return jsonb_build_object('title', n.title, 'body', n.body, 'kind', n.kind, 'store', n.store, 'subs', subs);
end $$;

-- Report back. If nobody received it (no one signed up yet, or every send
-- failed), the notice can be sent again later.
create or replace function public.promo_push_done(p_notice text, p_sent int, p_failed int, p_gone text[])
returns void language plpgsql security definer set search_path = public as $$
declare n record; removed int := 0;
begin
  if not exists (select 1 from public.admins a where a.user_id = auth.uid()) then
    raise exception 'Only mall staff can send alerts.';
  end if;
  select id, title, store into n from public.notices where id::text = p_notice;
  delete from public.promo_subs where endpoint = any(coalesce(p_gone, '{}'));
  get diagnostics removed = row_count;
  update public.notices
     set pushed_count = greatest(p_sent, 0),
         pushed_at = case when p_sent = 0 then null else pushed_at end
   where id::text = p_notice;
  insert into public.promo_push_log (notice_id, title, store, sent, failed, removed)
  values (p_notice, n.title, n.store, greatest(p_sent, 0), greatest(p_failed, 0), removed);
end $$;

-- How many people have alerts on (for the admin screen)
create or replace function public.promo_push_count()
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.admins a where a.user_id = auth.uid()) then
    raise exception 'Only mall staff can see this.';
  end if;
  return jsonb_build_object(
    'all', (select count(*) from public.promo_subs where mode = 'all'),
    'saved', (select count(*) from public.promo_subs where mode = 'saved'));
end $$;

revoke execute on function public.promo_push_targets(text) from public, anon;
revoke execute on function public.promo_push_done(text, int, int, text[]) from public, anon;
revoke execute on function public.promo_push_count() from public, anon;
grant execute on function public.promo_push_targets(text) to authenticated;
grant execute on function public.promo_push_done(text, int, int, text[]) to authenticated;
grant execute on function public.promo_push_count() to authenticated;

-- Check: every row should say yes
select 'promo_subs is locked' as item,
       case when not has_table_privilege('anon', 'public.promo_subs', 'select') then 'yes' else 'NO - check this' end as ok
union all
select 'visitors can turn alerts on',
       case when has_function_privilege('anon', 'public.save_promo_push(text,text,text,text,text[],text)', 'execute') then 'yes' else 'NO - check this' end
union all
select 'visitors cannot send alerts',
       case when not has_function_privilege('anon', 'public.promo_push_targets(text)', 'execute') then 'yes' else 'NO - check this' end
union all
select 'notices.pushed_at exists',
       case when exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'notices' and column_name = 'pushed_at') then 'yes' else 'NO - check this' end;
