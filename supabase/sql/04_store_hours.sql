-- Opening hours per store, shown as "Open now" / "Closed" in the store directory.
-- Paste into Supabase: SQL Editor, New query, Run. Safe to run more than once.
-- Staff fill the hours in: Admin panel, Stores, Store logos and descriptions.
-- Format: 10:00-22:00, or different weekend hours: 10:00-22:00; Sat-Sun 10:00-23:00
alter table public.store_info add column if not exists hours text;
