-- Security check and upload limits.
--
-- Paste into Supabase: SQL Editor, New query, Run. Safe to run more than once.
-- Part A changes upload limits. Parts B to D only READ and show results:
-- look at each result table (the dropdown above the results switches between them
-- when the editor shows several) and fix anything they list.

-- A. Upload limits for the photo buckets ------------------------------------
-- The app shrinks photos before uploading (well under 1 MB), so 3 MB is plenty.
-- Anything that is not an image is refused, so the buckets cannot be used to
-- host other files.
update storage.buckets
   set file_size_limit = 3 * 1024 * 1024,
       allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp']
 where id in ('report-photos', 'store-logos', 'promo-images');

-- B. Tables WITHOUT Row Level Security ----------------------------------------
-- Every row here is a table anyone with the website's public key can read and
-- change freely. This should come back EMPTY. If not, for each table run:
--   alter table public.<name> enable row level security;
-- and then add the policies it needs.
select c.relname as table_without_rls
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
 where n.nspname = 'public' and c.relkind = 'r' and not c.relrowsecurity
 order by 1;

-- C. Policies that let visitors who are NOT logged in change data --------------
-- Check each row is intended. Visitors normally only send reports, and the app
-- does that through submit_ticket(), so you would expect few or no rows here.
select tablename, policyname, cmd, roles, qual as using_rule, with_check
  from pg_policies
 where schemaname = 'public'
   and cmd in ('INSERT', 'UPDATE', 'DELETE', 'ALL')
   and (roles && array['anon', 'public']::name[])
 order by tablename, policyname;

-- D. Who can make themselves an admin? -----------------------------------------
-- Rows here are policies that allow writing to the admins table.
-- Only existing admins (or no one, with claim_first_admin() used once) should.
select policyname, cmd, roles, qual as using_rule, with_check
  from pg_policies
 where schemaname = 'public' and tablename = 'admins' and cmd <> 'SELECT';

-- E. Functions visitors can call -------------------------------------------------
-- SECURITY DEFINER functions run with full rights. Each one listed here can be
-- called by anyone with the public key, so each must check its own inputs.
-- Expected: submit_ticket, my_tickets, my_comments, rate_ticket, save_push,
-- remove_push, claim_first_admin (which must refuse once an admin exists).
select p.proname as function_anyone_can_call
  from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
 where n.nspname = 'public' and p.prosecdef
   and has_function_privilege('anon', p.oid, 'execute')
 order by 1;
