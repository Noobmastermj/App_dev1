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
| `sql/06_promo_push.sql` | Push alerts for promotions and events: who signed up, and the admin-only functions the `send-push` Edge Function uses. Ends with a check table |

`functions/parking-ingest/` is the Edge Function AEON's parking system sends
counts to. Set-up steps: `docs/parking-integration.md`.

`functions/send-push/` sends a push alert for one approved promotion or event
when an admin presses "Send push alert" (Admin, Notices). Set-up:

1. Run `sql/06_promo_push.sql`.
2. In Supabase, Edge Functions, create a function named `send-push`, paste
   `functions/send-push/index.ts`, and turn off "Verify JWT" (the database
   checks that the caller is an admin). With the CLI:
   `supabase functions deploy send-push --no-verify-jwt`
3. Add the secret `VAPID_KEYS` (Edge Functions, Secrets): the JSON key pair
   whose public half is `VAPID_PUBLIC` in `index.html`. Optionally add
   `VAPID_CONTACT` as `mailto:` plus an address the push services can reach.

To make a new key pair, run this in a browser console or Node 20 and put the
first line in `VAPID_PUBLIC` and the second in the `VAPID_KEYS` secret:

```js
const s = crypto.subtle, k = await s.generateKey({name: "ECDSA", namedCurve: "P-256"}, true, ["sign", "verify"]);
const raw = new Uint8Array(await s.exportKey("raw", k.publicKey));
console.log(btoa(String.fromCharCode(...raw)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""));
console.log(JSON.stringify({publicKey: await s.exportKey("jwk", k.publicKey), privateKey: await s.exportKey("jwk", k.privateKey)}));
```

Changing the key pair turns off alerts for everyone who signed up with the old one.
