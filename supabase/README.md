# Supabase files

Run each SQL file once in Supabase (SQL Editor, New query, paste, Run).
All of them are safe to run again.

| File | What it does |
|------|--------------|
| `sql/01_report_rate_limit.sql` | Spam limits on reports from visitors who are not logged in |
| `sql/02_parking_feed.sql` | Database side of the live parking feed from AEON's system |
| `sql/03_security_check.sql` | Sets photo upload limits, then lists security gaps to fix (tables without Row Level Security, risky policies) |
| `sql/04_store_hours.sql` | Adds opening hours to stores (Admin, Stores) |
| `sql/05_features_and_lockdown.sql` | Locks down functions visitors should not call, and adds the tables for map shape editing, the tenant store page, parking busy hours, feedback, error reports and visit counts. Ends with a check table: every row should say yes |

`functions/parking-ingest/` is the Edge Function AEON's parking system sends
counts to. Set-up steps: `docs/parking-integration.md`.
