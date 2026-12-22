/* AEON Mall BSD City: offline support and push notifications */
const VERSION = "aeon-v39";
const SHELL = ["./", "index.html", "manifest.webmanifest", "vendor/supabase.js", "js/data.js", "js/map-pins.js", "js/map-geo.js", "js/extras.js", "js/motion.js", "js/stage.js", "js/i18n-ja.js", "privacy.html", "terms.html", "js/i18n-id.js",
  "icon-180.png", "icon-192.png", "icon-512.png", "icon-512-maskable.png",
  "images/aerial.webp", "images/atrium.webp", "images/evening.webp", "images/food-culture.webp", "images/mall-front.webp",
  "images/map-GF.webp", "images/map-1F.webp", "images/map-2F.webp", "images/map-3F.webp",
  "fonts/plus-jakarta-sans.woff2", "fonts/inter.woff2", "fonts/overpass-latin.woff2", "fonts/big-shoulders-display-latin.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname.endsWith("supabase.co")) return; // live data is never cached here
  if (req.mode === "navigate") {
    // newest page when online, saved page when offline
    e.respondWith(
      fetch(req).then((r) => { const copy = r.clone(); caches.open(VERSION).then((c) => c.put("index.html", copy)); return r; })
        .catch(() => caches.match("index.html").then((r) => r || caches.match("./"))),
    );
    return;
  }
  // everything else: show the saved copy at once and refresh it in the background
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((r) => {
        if (r && (r.ok || r.type === "opaque")) { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
        return r;
      }).catch(() => hit);
      return hit || net;
    }),
  );
});

self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data.json(); } catch (_) { d = { title: "AEON Mall BSD City", body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "AEON Mall BSD City", {
    body: d.body || "", icon: "icon-192.png", badge: "icon-192.png", tag: d.tag || undefined, data: { url: d.url || "./" },
  }));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const target = new URL((e.notification.data && e.notification.data.url) || "./", self.registration.scope).href;
  e.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if (c.url.startsWith(self.registration.scope) && "focus" in c) { return c.navigate(target).catch(() => {}).then(() => c.focus()); }
      }
      return clients.openWindow(target);
    }),
  );
});
