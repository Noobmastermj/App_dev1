# Connecting AEON's parking system

AEON's parking system sends live counts to one web address. Visitors' screens
update by themselves within a second or two and show a green **Live** tag, an
"updated 20 s ago" line and an arrow for levels that are filling up or emptying.

```
AEON parking system ──POST every few seconds──▶ parking-ingest (Supabase Edge Function)
                                                   │ checks the API key
                                                   ▼
                                            parking table ──live──▶ every visitor's phone
```

## Part 1: set-up (done once, by the site owner)

1. **Run the SQL.** In Supabase open *SQL Editor*, *New query*, paste all of
   `supabase/sql/02_parking_feed.sql`, and press *Run*. While you are there,
   also run `supabase/sql/01_report_rate_limit.sql` (spam protection for reports).
2. **Choose an API key.** Any long random text, at least 16 characters, for example
   from a password manager. In Supabase open *Edge Functions*, *Secrets*, and add
   `PARKING_INGEST_KEY` with that value.
3. **Deploy the function.** Either:
   - Dashboard: *Edge Functions*, *Deploy a new function*, *Via Editor*, name it
     `parking-ingest`, paste `supabase/functions/parking-ingest/index.ts`, deploy.
     Then open the function's *Details* and turn **off** "Enforce JWT verification"
     (AEON's system uses the API key instead).
   - Or command line: `supabase functions deploy parking-ingest --no-verify-jwt`
4. **Choose which levels are live.** Website, *Account*, *Admin panel*, *Parking*.
   Under *Live sensor connection* set each level to **Sensor**, and type the name
   AEON's system uses for that level as its Sensor ID (leave it empty if their
   name is the same as the level name, such as `P1`).

## Part 2: what to give AEON's IT team

- **Address:** `https://smgxmflhgdrubmyufxft.supabase.co/functions/v1/parking-ingest`
- **Method:** `POST`
- **Header:** `x-api-key: <the key from step 2>` (send it privately, never by public chat)
- **How often:** whenever counts change, or every 5 to 30 seconds. Sending all
  levels in one message is best.

### Message format

JSON (preferred):

```json
{"levels": [
  {"sensor_id": "P1-CAR", "free": 120},
  {"sensor_id": "P2-CAR", "taken": 280, "capacity": 400},
  {"sensor_id": "M1-MOTOR", "free": 35}
]}
```

The feed also accepts the field names their system may already use, so they
often do not need to change anything:

| Meaning        | Accepted names                                    |
|----------------|---------------------------------------------------|
| Level name     | `sensor_id`, `id`, `zone`, `code`, `level`, `name` |
| Free spaces    | `free`, `available`, `vacant`, `empty`            |
| Taken spaces   | `taken`, `occupied`, `used`                       |
| Total spaces   | `capacity`, `total`, `spaces` (optional)          |

The list can be at the top level (`[...]`) or under `levels`, `data`, `zones`,
`items` or `parking`. Numbers may be sent as numbers or text.

CSV also works (header row first, comma or semicolon):

```
sensor_id,free,capacity
P1-CAR,120,400
P2-CAR,15,300
```

### Test with curl

```sh
curl -X POST 'https://smgxmflhgdrubmyufxft.supabase.co/functions/v1/parking-ingest' \
  -H 'content-type: application/json' \
  -H 'x-api-key: YOUR_KEY' \
  -d '{"levels":[{"sensor_id":"P1","free":120}]}'
```

### Replies

| Code | Meaning |
|------|---------|
| 200  | `{"updated": 3, "unmatched": [], "rejected": []}`. `unmatched` lists names that match no Sensor level on the website; `rejected` lists entries with no usable number. |
| 400  | The message could not be read. `error` says why. |
| 401  | Wrong or missing `x-api-key`. |
| 413  | Message larger than 200 KB. |

Free spaces are capped between 0 and the level's total, so a faulty sensor cannot
show negative or impossible numbers. If no reading arrives for 20 minutes,
visitors see a warning that the numbers may be out of date.

### If AEON's system cannot send, only be asked

Some parking systems only offer an address that has to be asked for counts. Tell
us that address and its format, and a small scheduled function can collect the
counts every minute instead.

## Part 3: demo before AEON is connected

Admin panel, *Parking*, *Live feed demo*:

1. Press **Set every level to Sensor**.
2. Paste the API key and press **Start live demo feed**. Pick *Quiet*, *Normal* or
   *Rush hour*.
3. Open the website on any phone: the numbers move every 5 seconds, with the Live
   tag and trend arrows. This goes through the same address AEON's system will
   use, so it also proves the set-up works.
4. Afterwards press **Stop**, then **Set every level back to Staff update** if
   staff should type the numbers again.

The older *Start demo* button on the parking page still exists. It only changes
numbers on that one device and saves nothing, which is handy offline.
