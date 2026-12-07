// Supabase Edge Function: parking-ingest
//
// AEON's parking system sends live counts here. This function checks the
// API key, reads JSON or CSV, and hands the levels to the parking_ingest()
// database function (supabase/sql/02_parking_feed.sql).
//
// Deploy:   supabase functions deploy parking-ingest --no-verify-jwt
// Secret:   supabase secrets set PARKING_INGEST_KEY=<a long random key>
// Full guide: docs/parking-integration.md

import { createClient } from "jsr:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "content-type, x-api-key, authorization, apikey, x-client-info",
};
const MAX_BYTES = 200_000;

const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "content-type": "application/json" } });

// constant-time comparison so the key cannot be guessed one letter at a time
function sameKey(a: string, b: string): boolean {
  const x = new TextEncoder().encode(a), y = new TextEncoder().encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

// "sensor_id,free\nP1-CAR,120" -> [{sensor_id:"P1-CAR", free:"120"}]
function parseCsv(text: string): Record<string, string>[] {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2) return [];
  const sep = lines[0].includes(";") && !lines[0].includes(",") ? ";" : ",";
  const head = lines[0].split(sep).map((h) => h.trim().replace(/^"|"$/g, "").toLowerCase());
  return lines.slice(1).map((l) => {
    const cells = l.split(sep).map((c) => c.trim().replace(/^"|"$/g, ""));
    return Object.fromEntries(head.map((h, i) => [h, cells[i] ?? ""]));
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "POST") return reply(405, { error: "Use POST" });

  const expected = Deno.env.get("PARKING_INGEST_KEY") ?? "";
  if (expected.length < 16) return reply(500, { error: "PARKING_INGEST_KEY is not set on the server (16 characters or more)" });
  const given = req.headers.get("x-api-key") ?? (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!sameKey(given, expected)) return reply(401, { error: "Wrong or missing x-api-key" });

  const raw = await req.text();
  if (raw.length > MAX_BYTES) return reply(413, { error: "Message too large" });

  let payload: unknown;
  const type = req.headers.get("content-type") ?? "";
  const t = raw.trim();
  if (type.includes("csv") || (!t.startsWith("{") && !t.startsWith("["))) {
    payload = { levels: parseCsv(t) };
  } else {
    try { payload = JSON.parse(t); } catch { return reply(400, { error: "Body is not valid JSON" }); }
  }

  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });
  const { data, error } = await sb.rpc("parking_ingest", { p: payload });
  if (error) return reply(400, { error: error.message });
  return reply(200, data);
});
