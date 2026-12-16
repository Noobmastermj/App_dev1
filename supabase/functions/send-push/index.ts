// Supabase Edge Function: send-push
//
// Sends a push alert for one approved promotion or event to everyone who
// turned on offer alerts on the website. Only a signed-in admin can call it:
// the database functions in supabase/sql/06_promo_push.sql check that, so
// this function needs no service key.
//
// Deploy:  supabase functions deploy send-push --no-verify-jwt
// Secret:  supabase secrets set VAPID_KEYS='{"publicKey":{...},"privateKey":{...}}'
//          supabase secrets set VAPID_CONTACT=mailto:you@example.com   (optional)
// The public half of the key also goes in index.html as VAPID_PUBLIC.

import { createClient } from "jsr:@supabase/supabase-js@2";
import * as webpush from "jsr:@negrel/webpush@0.5.0";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
};
const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "content-type": "application/json" } });

const LABEL: Record<string, Record<string, string>> = {
  en: { promo: "New offer", event: "Event", info: "Notice", closure: "Closure" },
  id: { promo: "Promo baru", event: "Acara", info: "Pengumuman", closure: "Penutupan" },
  ja: { promo: "新しいお得情報", event: "イベント", info: "お知らせ", closure: "休業のお知らせ" },
};

let server: Promise<webpush.ApplicationServer> | null = null;
function appServer() {
  if (!server) {
    server = (async () => {
      const raw = Deno.env.get("VAPID_KEYS") ?? "";
      if (!raw) throw new Error("VAPID_KEYS is not set on the server");
      const keys = await webpush.importVapidKeys(JSON.parse(raw), { extractable: false });
      return await webpush.ApplicationServer.new({
        contactInformation: Deno.env.get("VAPID_CONTACT") || "mailto:admin@example.com",
        vapidKeys: keys,
      });
    })();
    server.catch(() => { server = null; });
  }
  return server;
}

type Sub = { endpoint: string; p256dh: string; auth: string; lang: string };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "POST") return reply(405, { error: "Use POST" });

  const jwt = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!jwt) return reply(401, { error: "Sign in first" });
  let body: { notice_id?: unknown; site?: unknown };
  try { body = await req.json(); } catch { return reply(400, { error: "Send JSON" }); }
  const noticeId = String(body.notice_id ?? "");
  if (!noticeId || noticeId.length > 64) return reply(400, { error: "notice_id is missing" });
  const site = typeof body.site === "string" && /^https:\/\/[^\s"'<>]+$/.test(body.site) ? body.site : "./";

  let as: webpush.ApplicationServer;
  try { as = await appServer(); } catch (e) { return reply(500, { error: String((e as Error).message || e) }); }

  // Use the caller's own sign-in, so the database decides whether they are an admin.
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: "Bearer " + jwt } },
    auth: { persistSession: false },
  });
  const { data, error } = await sb.rpc("promo_push_targets", { p_notice: noticeId });
  if (error) return reply(403, { error: error.message });

  const t = data as { title: string; body: string | null; kind: string; store: string | null; subs: Sub[] };
  const url = site.replace(/#.*$/, "") + "#whatson";
  const payload = (lang: string) => {
    const L = LABEL[lang] ?? LABEL.en, head = L[t.kind] ?? L.promo;
    return JSON.stringify({
      title: head + (t.store ? " · " + t.store : "") + ": " + t.title,
      body: (t.body ?? "").slice(0, 200),
      tag: "notice-" + noticeId,
      url,
    });
  };

  let sent = 0, failed = 0;
  const gone: string[] = [];
  const queue = [...(t.subs ?? [])];
  const worker = async () => {
    for (let s = queue.shift(); s; s = queue.shift()) {
      try {
        const sub = as.subscribe({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } });
        await sub.pushTextMessage(payload(s.lang), { ttl: 86400, urgency: webpush.Urgency.Normal });
        sent++;
      } catch (e) {
        failed++;
        const st = e instanceof webpush.PushMessageError ? e.response.status : 0;
        if (st === 404 || st === 410) gone.push(s.endpoint); // the visitor turned alerts off or the browser dropped them
      }
    }
  };
  await Promise.all(Array.from({ length: 20 }, worker));

  const done = await sb.rpc("promo_push_done", { p_notice: noticeId, p_sent: sent, p_failed: failed, p_gone: gone });
  return reply(200, { sent, failed, removed: gone.length, total: (t.subs ?? []).length, log_error: done.error?.message ?? null });
});
