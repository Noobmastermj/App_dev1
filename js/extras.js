/* Extra features: "you are here" QR codes, map editing, pinch zoom, tenant portal, parking busy hours,
   feedback, error reports, visit counts, guided tour and the update banner.
   Loaded after the main script; it uses that script's globals (sb, view, render, D, role, INFO ...). */
(function () {
  const today = () => new Date().toISOString().slice(0, 10);
  const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const needSql = err => err && /does not exist|not find|schema cache/i.test(err.message || "");
  const SQL_MSG = "This needs supabase/sql/05_features_and_lockdown.sql. Run it in Supabase first.";

  /* ---------- Update banner ---------- */
  window.showUpdateBanner = function () {
    if (document.getElementById("updbar")) return;
    const d = document.createElement("div"); d.id = "updbar"; d.className = "updbar"; d.setAttribute("role", "status");
    d.innerHTML = "<span>A new version of this site is ready.</span><button class='btn sm' data-act='updreload'>Refresh</button><button class='hbtn' data-act='updclose' aria-label='Close'>&times;</button>";
    document.body.appendChild(d); applyLang();
  };

  /* ---------- You are here (QR codes on the directory boards) ---------- */
  window.HERE = null;
  window.hereFromHash = function (v) {
    let p = null;
    const all = (window.MAP_ENTR || []).concat(POINTS.filter(q => q.kind === "entrance"));
    const hit = all.find(q => String(q.id) === v);
    if (hit) p = {floor: hit.floor, x: +hit.x, y: +hit.y, label: hit.label};
    else { const m = v.split(":"); if (m.length >= 3 && FLOORS.includes(m[0])) p = {floor: m[0], x: +m[1], y: +m[2], label: m.slice(3).join(":")}; }
    if (!p || isNaN(p.x) || isNaN(p.y)) return false;
    window.HERE = {id: "here", kind: "entrance", floor: p.floor, x: p.x, y: p.y, label: "You are here" + (p.label ? " (" + p.label.replace(/ entrance$/, "") + ")" : " (" + p.floor + ")")};
    route.start = "here"; route.steps = null; mapSel.f = p.floor; mapSel.i = null; view = "map";
    return true;
  };
  window.herePin = f => window.HERE && window.HERE.floor === f ? "<span class='herepin' style='left:" + window.HERE.x + "%;top:" + window.HERE.y + "%'><b>You are here</b></span>" : "";
  window.hereDirBtn = x => window.HERE && pinOf(x) ? "<button class='btn alt sm' data-act='herego' data-i='" + x.i + "'>Directions from here</button>" : "";

  /* ---------- Admin: link map shapes to stores ---------- */
  async function loadShapes() {
    if (!sb) return;
    try { const r = await sb.from("map_shapes").select("*"); if (r.error) return;
      Object.keys(SHAPE_OV).forEach(k => delete SHAPE_OV[k]);
      (r.data || []).forEach(o => { (SHAPE_OV[o.floor] || (SHAPE_OV[o.floor] = {}))[o.shape] = o.store || ""; });
      if (view === "map" || view === "stores") render();
    } catch (e) {}
  }
  window.shapeEditor = function (f) {
    if (!mapEdit || role !== "admin") return "";
    if (!shapeSel || shapeSel.split(":")[0] !== f) return "<div class='panel' style='margin-top:12px'><b>Editing shapes.</b> <span class='muted'>Tap a shape to choose which store it is.</span></div>";
    const si = +shapeSel.split(":")[1], G = window.MAP_GEO[f], base = G.shops[si].k, ov = SHAPE_OV[f] || {}, cur = si in ov ? ov[si] : base;
    return "<div class='panel' style='margin-top:12px'><h3 style='margin-top:0'>Shape " + si + " on " + f + "</h3><div class='muted'>Now: <b>" + esc(cur || "empty") + "</b>" + (si in ov ? " (changed by staff; from the board: " + esc(base || "empty") + ")" : "") + "</div>" +
      "<label for='shst'>Store</label><input type='text' id='shst' list='stores6' value='" + esc(cur || "") + "' placeholder='Start typing a store name'>" +
      "<div class='acts'><button class='btn sm' data-act='shapesave'>Save</button><button class='btn alt sm' data-act='shapeempty'>Make empty</button>" + (si in ov ? "<button class='btn alt sm' data-act='shapereset'>Back to the board</button>" : "") + "</div></div>";
  };
  async function saveShape(store, reset) {
    const [f, s] = shapeSel.split(":"), si = +s;
    const q = reset ? sb.from("map_shapes").delete().eq("floor", f).eq("shape", si) : sb.from("map_shapes").upsert({floor: f, shape: si, store: store || null, updated_at: new Date().toISOString()});
    const {error} = await q;
    if (error) { toast(needSql(error) ? SQL_MSG : "Failed: " + error.message); return; }
    const o = SHAPE_OV[f] || (SHAPE_OV[f] = {}); if (reset) delete o[si]; else o[si] = store || "";
    toast("Map updated"); drawMap();
  }

  /* ---------- Pinch and trackpad zoom on the map ---------- */
  function zoomTo(sc, nz, cx, cy) {
    const w = sc.querySelector(".mapwrap"); if (!w) return;
    nz = Math.max(1, Math.min(4, nz)); const r = sc.getBoundingClientRect(), ow = w.offsetWidth;
    const px = sc.scrollLeft + (cx - r.left), py = sc.scrollTop + (cy - r.top);
    w.style.width = nz * 100 + "%"; mapOpt.z = nz;
    const k = w.offsetWidth / ow; sc.scrollLeft = px * k - (cx - r.left); sc.scrollTop = py * k - (cy - r.top);
  }
  let pinch = null;
  const tdist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  document.addEventListener("touchstart", e => { const sc = e.target.closest && e.target.closest(".mapscroll"); if (sc && e.touches.length === 2) pinch = {sc, d: tdist(e.touches), z: mapOpt.z}; }, {passive: true});
  document.addEventListener("touchmove", e => {
    if (!pinch || e.touches.length !== 2) return; e.preventDefault();
    zoomTo(pinch.sc, pinch.z * tdist(e.touches) / pinch.d, (e.touches[0].clientX + e.touches[1].clientX) / 2, (e.touches[0].clientY + e.touches[1].clientY) / 2);
  }, {passive: false});
  document.addEventListener("touchend", e => { if (e.touches.length < 2) pinch = null; });
  document.addEventListener("wheel", e => { const sc = e.target.closest && e.target.closest(".mapscroll"); if (!sc || !e.ctrlKey) return; e.preventDefault(); zoomTo(sc, mapOpt.z * Math.exp(-e.deltaY * 0.01), e.clientX, e.clientY); }, {passive: false});

  /* ---------- Store promotions (set by tenants or staff) ---------- */
  window.promoLine = function (x) {
    const i = INFO[x.key]; if (!i || !i.promo || (i.promo_until && i.promo_until < today())) return "";
    return "<div class='promo'><b>Promotion</b> " + esc(i.promo) + (i.promo_until ? " <span class='muted'>until " + esc(i.promo_until) + "</span>" : "") + "</div>";
  };

  /* ---------- Tenant portal ---------- */
  window.tenantStorePanel = function () {
    if (role !== "tenant" || !profile || !profile.store) return "";
    const i = INFO[profile.store] || {}, x = STORE_OBJ.find(o => o.key === profile.store);
    return "<div class='panel' style='margin-bottom:20px'><h2>Your store page</h2><div class='muted'>Visitors see this on your store page and the map. Leave a box empty to use the mall's default text.</div>" +
      "<label for='tsd'>Description (English)</label><textarea id='tsd' rows='3' maxlength='600'>" + esc(i.description || "") + "</textarea>" +
      "<label for='tsi'>Description (Bahasa Indonesia)</label><textarea id='tsi' rows='3' maxlength='600'>" + esc(i.description_id || "") + "</textarea>" +
      "<label for='tsh'>Opening hours</label><input type='text' id='tsh' maxlength='120' placeholder='10:00-22:00; Sat-Sun 10:00-23:00' value='" + esc(i.hours || "") + "'>" +
      "<label for='tsp'>Promotion (optional)</label><input type='text' id='tsp' maxlength='200' placeholder='For example: 20% off all shoes' value='" + esc(i.promo || "") + "'>" +
      "<label for='tsu'>Promotion ends</label><input type='date' id='tsu' value='" + esc(i.promo_until || "") + "'>" +
      "<div class='acts'><button class='btn sm' data-act='tenantsave'>Save store page</button>" + (x ? "<button class='btn alt sm' data-act='planstore' data-i='" + x.i + "'>View store page</button>" : "") + "</div></div>";
  };
  async function tenantSave() {
    const v = id => (document.getElementById(id) || {}).value || "";
    const args = {p_description: v("tsd"), p_description_id: v("tsi"), p_hours: v("tsh"), p_promo: v("tsp"), p_promo_until: v("tsu") || null};
    const {error} = await sb.rpc("tenant_update_store", args);
    if (error) { toast(needSql(error) ? SQL_MSG : "Failed: " + error.message); return; }
    INFO[profile.store] = Object.assign(INFO[profile.store] || {store: profile.store}, {description: args.p_description.trim() || null, description_id: args.p_description_id.trim() || null, hours: args.p_hours.trim() || null, promo: args.p_promo.trim() || null, promo_until: args.p_promo_until});
    toast("Store page saved");
  }

  /* ---------- Parking: busy hours ---------- */
  let busy = lsGet("aeon_busy", null), busyLoading = false;
  async function loadBusy() {
    if (busyLoading || !sb || (busy && Date.now() - busy.at < 30 * 6e4)) return; busyLoading = true;
    try { const r = await sb.rpc("parking_busy"); if (!r.error) { busy = {at: Date.now(), rows: r.data || []}; lsSet("aeon_busy", busy); if (view === "parking") render(); } } catch (e) {}
  }
  window.busyPanel = function () {
    loadBusy(); if (!busy || !busy.rows.length) return "";
    const now = new Date(new Date().toLocaleString("en-US", {timeZone: "Asia/Jakarta"})), dow = now.getDay(), hr = now.getHours();
    const rows = busy.rows.filter(r => r.dow === dow && r.hour >= 8 && r.hour <= 22);
    if (rows.reduce((s, r) => s + r.samples, 0) < 12) return "";
    const by = {}; rows.forEach(r => by[r.hour] = r.full_pct);
    const hrs = []; for (let h = 8; h <= 22; h++) hrs.push(h);
    const peak = rows.slice().sort((a, b) => b.full_pct - a.full_pct)[0];
    const day = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][dow];
    return "<div class='panel' style='margin-top:18px'><h3>Usually busy on " + day + "s</h3><div class='muted'>How full the car park usually is, from the last 8 weeks." + (peak ? " Busiest around " + peak.hour + ":00." : "") + "</div><div class='chart busy'>" +
      hrs.map(h => "<div" + (h === hr ? " class='now'" : "") + "><span>" + (by[h] != null ? by[h] + "%" : "") + "</span><i style='height:" + Math.max(2, by[h] || 0) + "%'></i>" + (h % 2 === 0 ? h : "") + "</div>").join("") + "</div></div>";
  };

  /* ---------- Feedback ---------- */
  function sheet(html) {
    let d = document.getElementById("xsheet");
    if (!d) { d = document.createElement("div"); d.id = "xsheet"; d.className = "sheet"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); document.body.appendChild(d); d.addEventListener("click", e => { if (e.target === d) closeSheet(); }); }
    d.innerHTML = "<div class='sheet-card'>" + html + "</div>"; d.classList.remove("hidden"); applyLang();
    const f = d.querySelector("button,textarea,input"); if (f) f.focus();
  }
  const closeSheet = () => { const d = document.getElementById("xsheet"); if (d) d.classList.add("hidden"); };
  let fbRating = 0;
  function feedbackSheet() {
    fbRating = 0;
    sheet("<h2>Send feedback</h2><div class='muted'>How is this website? Your feedback is anonymous.</div><div class='fbstars' role='radiogroup' aria-label='Rating'>" + [1, 2, 3, 4, 5].map(n => "<button type='button' data-act='fbstar' data-n='" + n + "' role='radio' aria-checked='false' aria-label='" + n + " stars'>&#9733;</button>").join("") + "</div>" +
      "<label for='fbm'>Anything we should fix or add? (optional)</label><textarea id='fbm' rows='3' maxlength='1000'></textarea><div class='acts'><button class='btn' data-act='fbsend'>Send</button><button class='btn alt' data-act='xclose'>Cancel</button></div>");
  }
  async function sendFeedback() {
    if (!fbRating) { toast("Please choose a star rating"); return; }
    if (!sb) { toast("You are offline. Please try again later."); return; }
    const {error} = await sb.rpc("send_feedback", {p_rating: fbRating, p_message: (document.getElementById("fbm") || {}).value || "", p_page: view, p_lang: LANG});
    if (error) { toast(needSql(error) ? "Feedback is not switched on yet." : error.message); return; }
    closeSheet(); toast("Thank you for your feedback");
  }

  /* ---------- Error reports and visit counts (no personal data) ---------- */
  const sent = new Set();
  function logError(msg, src) {
    if (!sb || sent.size >= 5) return; msg = String(msg || "").slice(0, 500); if (!msg || sent.has(msg)) return; sent.add(msg);
    sb.rpc("log_client_error", {p_message: msg, p_source: String(src || "").slice(0, 300), p_page: view, p_agent: navigator.userAgent.slice(0, 200)}).then(() => {}, () => {});
  }
  addEventListener("error", e => { if (e.filename && e.filename.indexOf(location.origin) !== 0) return; logError(e.message, (e.filename || "").replace(location.origin, "") + ":" + e.lineno); });
  addEventListener("unhandledrejection", e => { const r = e.reason; logError(r && (r.message || r), r && r.stack ? String(r.stack).split("\n")[1] : ""); });
  const tracked = new Set();
  function track() { if (!sb || tracked.has(view)) return; tracked.add(view); sb.rpc("track_view", {p_page: view}).then(() => {}, () => {}); }

  /* ---------- Admin: feedback and stats, map and QR codes ---------- */
  AD_TABS.push(["ad-visitors", "Feedback & stats"], ["ad-mapqr", "QR codes"]);
  const XD = {fb: null, st: null, er: null};
  async function loadVisitors() {
    const since = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
    const [fb, st, er] = await Promise.all([sb.from("feedback").select("*").order("created_at", {ascending: false}).limit(100), sb.from("page_stats").select("*").gte("day", since), sb.from("client_errors").select("*").order("created_at", {ascending: false}).limit(50)]);
    XD.fb = fb.error ? {err: fb.error} : fb.data || []; XD.st = st.error ? {err: st.error} : st.data || []; XD.er = er.error ? {err: er.error} : er.data || [];
    if (adTab === "ad-visitors") render();
  }
  function monthlyCsv() {
    const T = D.tickets, by = {};
    T.forEach(t => { const m = String(t.created_at).slice(0, 7); (by[m] || (by[m] = [])).push(t); });
    const hrs = (a, b) => (new Date(b) - new Date(a)) / 36e5, avg = a => a.length ? (a.reduce((s, x) => s + x, 0) / a.length).toFixed(1) : "";
    const rows = Object.keys(by).sort().reverse().map(m => { const L = by[m], fin = L.filter(t => t.resolved_at && t.verification !== "rejected"), rated = L.filter(t => t.rating);
      return {month: m, reports: L.length, facility: L.filter(t => t.kind === "fac").length, lost_and_found: L.filter(t => t.kind === "lost").length, rejected: L.filter(t => t.verification === "rejected").length,
        finished: fin.length, avg_hours_to_finish: avg(fin.map(t => hrs(t.created_at, t.resolved_at))), overdue_now: L.filter(t => overdue(t) > 0).length, avg_rating: avg(rated.map(t => t.rating))}; });
    download("aeon-monthly-report.csv", csv(rows, ["month", "reports", "facility", "lost_and_found", "rejected", "finished", "avg_hours_to_finish", "overdue_now", "avg_rating"]));
  }
  function visitorsTab() {
    if (!XD.fb) { loadVisitors(); return "<div class='panel'><h2>Feedback & stats</h2><div class='muted'>Loading...</div></div>"; }
    if (XD.fb.err) return "<div class='panel'><h2>Feedback & stats</h2><div class='pkwarn'>" + SQL_MSG + "</div>" + reportsBox() + "</div>";
    const F = XD.fb, avgR = F.length ? (F.reduce((s, f) => s + f.rating, 0) / F.length).toFixed(1) : "-", S = XD.st, E = XD.er;
    const days = []; for (let i = 13; i >= 0; i--) days.push(new Date(Date.now() - i * 864e5).toISOString().slice(0, 10));
    const perDay = days.map(d => S.filter(r => r.day === d).reduce((s, r) => s + r.n, 0)), pages = {};
    S.forEach(r => pages[r.page] = (pages[r.page] || 0) + r.n);
    const pmax = Math.max(1, ...Object.values(pages)), dmax = Math.max(1, ...perDay), wk = perDay.slice(-7).reduce((a, b) => a + b, 0);
    return "<div class='panel' style='margin-bottom:20px'><h2>Feedback & stats</h2><div class='stat'><div><b>" + avgR + "</b>Average rating (" + F.length + ")</div><div><b>" + wk + "</b>Page views, last 7 days</div><div><b>" + E.length + "</b>Errors reported</div></div>" +
      "<h3>Page views per day</h3><div class='chart'>" + perDay.map((v, i) => "<div><span>" + (v || "") + "</span><i style='height:" + Math.max(2, Math.round(v / dmax * 100)) + "%'></i>" + (i % 2 ? "" : days[i].slice(8)) + "</div>").join("") + "</div>" +
      "<h3 style='margin-top:18px'>Most used pages (30 days)</h3>" + (Object.keys(pages).length ? Object.entries(pages).sort((a, b) => b[1] - a[1]).map(([k, v]) => "<div class='hb'><span>" + esc(k) + "</span><span class='b' style='width:" + Math.round(v / pmax * 100) + "%'></span><b>" + v + "</b></div>").join("") : "<div class='muted'>No visits counted yet.</div>") +
      "<h3 style='margin-top:18px'>Latest feedback</h3>" + (F.length ? F.slice(0, 30).map(f => "<div class='cm'><span class='stars' style='font-size:15px'>" + "&#9733;".repeat(f.rating) + "</span> <span class='muted'>" + esc(ago(f.created_at)) + " &middot; " + esc(f.page || "") + "</span>" + (f.message ? "<div>" + esc(f.message) + "</div>" : "") + "</div>").join("") : "<div class='muted'>No feedback yet. Visitors can send it from the link at the bottom of every page.</div>") +
      "<h3 style='margin-top:18px'>Errors visitors hit</h3>" + (E.length ? E.slice(0, 20).map(x => "<div class='cm'><b>" + esc(x.message) + "</b><div class='muted'>" + esc(ago(x.created_at)) + " &middot; " + esc(x.page || "") + " &middot; " + esc(x.source || "") + "</div></div>").join("") + "<div class='acts'><button class='btn alt sm' data-act='errclear'>Clear errors</button></div>" : "<div class='muted'>No errors reported.</div>") +
      reportsBox() + "</div>";
  }
  const reportsBox = () => "<h3 style='margin-top:18px'>Reports and alerts</h3><div class='acts'><button class='btn sm' data-act='monthcsv'>Download monthly report (CSV)</button>" +
    ("Notification" in window && Notification.permission !== "granted" ? "<button class='btn alt sm' data-act='odalert'>Alert me about overdue jobs</button>" : "") + "</div>" +
    ("Notification" in window && Notification.permission === "granted" ? "<div class='muted'>Desktop alerts for overdue jobs are on while the admin panel is open.</div>" : "");
  let qrReady = !!window.qrcode;
  function qrTab() {
    if (!qrReady) { const s = document.createElement("script"); s.src = "vendor/qrcode.js"; s.onload = () => { qrReady = true; if (adTab === "ad-mapqr") render(); }; document.head.appendChild(s); return "<div class='panel'><h2>QR codes</h2><div class='muted'>Loading...</div></div>"; }
    const E = POINTS.filter(p => p.kind === "entrance").length ? POINTS.filter(p => p.kind === "entrance") : (window.MAP_ENTR || []);
    const card = p => { const url = siteUrl() + "#at=" + encodeURIComponent(p.id), q = qrcode(0, "M"); q.addData(url); q.make();
      return "<div class='qrcard'>" + q.createSvgTag({cellSize: 4, margin: 2, scalable: true}) + "<b>You are here: " + esc(p.label || p.floor + " entrance") + "</b><span>Scan for the mall map and directions</span></div>"; };
    return "<div class='panel'><h2>QR codes for directory boards</h2><div class='muted'>Print these and stick each one on the directory board or entrance it names. Scanning opens the map with &ldquo;You are here&rdquo; marked, and directions start from that spot.</div>" +
      "<div class='acts'><button class='btn sm' data-act='qrprint'>Print all</button></div><div id='qrsheet' class='qrgrid'>" + E.map(card).join("") + "</div></div>";
  }
  window.extTab = tab => tab === "ad-visitors" ? visitorsTab() : tab === "ad-mapqr" ? qrTab() : "";

  /* overdue alerts for admins */
  let lastLate = null;
  setInterval(() => {
    if (role !== "admin" || !D || !D.tickets) { if (lastLate !== null) { document.title = document.title.replace(/^\(\d+\) /, ""); lastLate = null; } return; }
    const late = D.tickets.filter(t => overdue(t) > 0).length;
    document.title = (late ? "(" + late + ") " : "") + document.title.replace(/^\(\d+\) /, "");
    if (lastLate !== null && late > lastLate && "Notification" in window && Notification.permission === "granted") { try { new Notification("Overdue jobs: " + late, {body: "A report has gone past its time limit.", icon: "icon-192.png"}); } catch (e) {} }
    lastLate = late;
  }, 60000);

  /* ---------- Guided tour ---------- */
  const TOUR = [
    ["home", "Welcome! This is the home page: mall news, live parking and quick links to everything."],
    ["parking", "Parking shows free spaces on every level, live from the mall's system, and when it is usually busy."],
    ["map", "The mall map. Tap any shop to see what it is, or search for a store. Lifts, escalators and toilets are marked."],
    ["stores", "Explore every store by category or floor. Each store page has opening hours, a mini map and walking directions."],
    ["plan", "Plan my visit: pick what you want to do and get a suggested route through the mall."],
    ["report", "Spotted a problem, like a broken toilet or a spill? Report it here and mall staff will fix it."],
    ["lost", "Lost or found something? Post it here and staff will help match it up."],
    ["getting", "Getting here: directions, opening hours and contact details. That's the tour!"]
  ];
  let tourStep = -1;
  window.startTour = function () { tourStep = 0; showTour(); };
  function showTour() {
    let d = document.getElementById("tourcard");
    if (tourStep < 0 || tourStep >= TOUR.length) { if (d) d.remove(); tourStep = -1; return; }
    const [v, text] = TOUR[tourStep]; view = v; window.scrollTo(0, 0); render();
    if (!d) { d = document.createElement("div"); d.id = "tourcard"; d.className = "tourcard"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Tour"); document.body.appendChild(d); }
    d.innerHTML = "<div class='muted'>Step " + (tourStep + 1) + " of " + TOUR.length + "</div><p>" + text + "</p><div class='acts'>" + (tourStep ? "<button class='btn alt sm' data-act='tourback'>Back</button>" : "") +
      "<button class='btn sm' data-act='tournext'>" + (tourStep === TOUR.length - 1 ? "Finish" : "Next") + "</button><button class='btn alt sm' data-act='tourend'>Close</button></div>";
    applyLang(); const n = d.querySelector("[data-act=tournext]"); if (n) n.focus();
  }

  /* ---------- Offer alerts (push): visitors opt in, admins send ---------- */
  const PA_KEY = "aeon_promo_push", PA_SQL = "Offer alerts need supabase/sql/06_promo_push.sql. Run it in Supabase first.";
  const paMode = () => lsGet(PA_KEY, "");
  const paCan = () => typeof canPush === "function" && canPush() && !!sb;
  async function paSub() {
    const reg = await navigator.serviceWorker.ready; let sub = await reg.pushManager.getSubscription();
    if (!sub) {
      try { sub = await reg.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: b64(VAPID_PUBLIC)}); }
      catch (e) { const old = await reg.pushManager.getSubscription(); if (!old) throw e; await old.unsubscribe(); sub = await reg.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: b64(VAPID_PUBLIC)}); }
    }
    return sub;
  }
  async function paSave(mode, quiet) {
    const j = (await paSub()).toJSON();
    const {error} = await sb.rpc("save_promo_push", {p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth, p_mode: mode, p_stores: FAV.slice(0, 300), p_lang: LANG});
    if (error) throw needSql(error) ? new Error(PA_SQL) : error;
    lsSet(PA_KEY, mode);
    if (!quiet) toast(mode === "saved" ? "Alerts are on for your saved stores" : "Offer alerts are on");
  }
  async function promoOn(mode) {
    if (!paCan()) { toast("Alerts are not available on this device."); return; }
    try {
      const perm = await Notification.requestPermission();
      if (perm !== "granted") { toast("Alerts are blocked in your browser settings."); return; }
      await paSave(mode, false); render();
    } catch (e) { toast("Could not turn on alerts: " + (e.message || e)); }
  }
  async function promoOff() {
    try {
      const reg = await navigator.serviceWorker.ready, sub = await reg.pushManager.getSubscription();
      if (sub) { await sb.rpc("remove_promo_push", {p_endpoint: sub.endpoint}); if (!TICKET_PUSH) await sub.unsubscribe(); }
      lsSet(PA_KEY, ""); toast("Offer alerts are off"); render();
    } catch (e) { toast("Could not turn off alerts."); }
  }
  let paTimer = null;
  window.promoSyncFav = () => {
    if (paMode() !== "saved" || !paCan() || Notification.permission !== "granted") return;
    clearTimeout(paTimer); paTimer = setTimeout(() => paSave("saved", true).catch(() => {}), 1500);
  };
  window.promoAlertBtn = () => paCan() && !paMode() ? "<div class='acts'><button class='btn alt sm' data-act='promoon' data-m='all'>Get offer alerts</button></div>" : "";
  window.promoAlertPanel = hasSaved => {
    if (!paCan()) return "";
    const m = paMode(), b = (act, mm, t, alt) => "<button class='btn " + (alt ? "alt " : "") + "sm' data-act='" + act + "'" + (mm ? " data-m='" + mm + "'" : "") + ">" + t + "</button>";
    const txt = m === "saved" ? "On for offers from the stores you saved." : m === "all" ? "On for every offer and event." : "Get a notification when there is a new offer or event. You can turn it off any time.";
    return "<div class='panel' style='margin-top:18px'><h3 style='margin:0 0 4px'>Offer alerts</h3><div class='muted'>" + txt + "</div><div class='acts'>" +
      (m !== "all" ? b("promoon", "all", m ? "Switch to every offer" : "Every offer", !!m) : "") +
      (m !== "saved" && hasSaved ? b("promoon", "saved", "Only my saved stores", true) : "") +
      (m ? b("promooff", "", "Turn off", true) : "") + "</div></div>";
  };
  let paCount = null, paCountAt = 0;
  window.pushCountLine = () => {
    if (role !== "admin" || !paCan()) return "";
    if (Date.now() - paCountAt > 60000) {
      paCountAt = Date.now();
      sb.rpc("promo_push_count").then(({data, error}) => { paCount = error ? (needSql(error) ? "sql" : null) : data; if (view === "account" && adTab === "ad-notices") render(); });
    }
    if (paCount === "sql") return "<div class='muted'>" + PA_SQL + "</div>";
    return paCount ? "<div class='muted'>" + (paCount.all + paCount.saved) + " visitors have offer alerts on (" + paCount.saved + " only for stores they saved).</div>" : "";
  };
  window.pushNoticeBtn = n => {
    if (role !== "admin" || !paCan() || n.status === "rejected" || (n.expires_at && new Date(n.expires_at) < new Date())) return "";
    if (n.pushed_at) return "<span class='badge s-ok'>Alert sent" + (n.pushed_count != null ? " to " + n.pushed_count : "") + "</span> ";
    return "<button class='btn alt sm' data-act='pushnotice' data-id='" + esc(String(n.id)) + "'>Send push alert</button> ";
  };
  async function pushNotice(id, btn) {
    if (!ask("Send this as a push alert to everyone who turned on offer alerts? It can only be sent once.")) return;
    if (btn) { btn.disabled = true; btn.textContent = "Sending..."; }
    try {
      const {data, error} = await sb.functions.invoke("send-push", {body: {notice_id: id, site: siteUrl()}});
      if (error) {
        let msg = error.message; try { const j = await error.context.json(); if (j && j.error) msg = j.error; } catch (x) {}
        if (/promo_push_targets|does not exist|schema cache/i.test(msg)) msg = PA_SQL;
        else if (/Failed to send|not found|404/i.test(msg)) msg = "The send-push Edge Function is not deployed yet.";
        throw new Error(msg);
      }
      toast(data.total ? "Sent to " + data.sent + " of " + data.total : "Nobody has turned on offer alerts yet. You can send it later.");
      paCountAt = 0; await reload(); render();
    } catch (e) { toast("Could not send: " + (e.message || e)); if (btn) { btn.disabled = false; btn.textContent = "Send push alert"; } }
  }
  let paHash = location.hash === "#whatson";

  /* ---------- Clicks ---------- */
  document.addEventListener("click", async e => {
    const b = e.target.closest && e.target.closest("[data-act]"); if (!b) return; const a = b.dataset.act;
    if (a === "updreload") location.reload();
    else if (a === "updclose") { const u = document.getElementById("updbar"); if (u) u.remove(); }
    else if (a === "herego") { route.start = "here"; route.steps = null; dir.store = +b.dataset.i; dir.q = ""; dir.fl = null; view = "stores"; window.scrollTo(0, 0); render(); }
    else if (a === "mapcat") { mapOpt.cat = mapOpt.cat === b.dataset.c ? null : b.dataset.c; drawMap(); }
    else if (a === "mapedit") { mapEdit = !mapEdit; shapeSel = null; drawMap(); }
    else if (a === "shapepick") { shapeSel = mapSel.f + ":" + b.dataset.s; drawMap(); const p = document.getElementById("shst"); if (p) p.scrollIntoView({block: "center"}); }
    else if (a === "shapesave") { const v = ((document.getElementById("shst") || {}).value || "").trim(); if (v && !STORE_OBJ.some(o => o.key === v)) { toast("Pick a store from the list"); return; } saveShape(v, false); }
    else if (a === "shapeempty") saveShape("", false);
    else if (a === "shapereset") saveShape("", true);
    else if (a === "tenantsave") tenantSave();
    else if (a === "feedback") feedbackSheet();
    else if (a === "fbstar") { fbRating = +b.dataset.n; document.querySelectorAll(".fbstars button").forEach(x => { const on = +x.dataset.n <= fbRating; x.classList.toggle("on", on); x.setAttribute("aria-checked", String(+x.dataset.n === fbRating)); }); }
    else if (a === "fbsend") sendFeedback();
    else if (a === "xclose") closeSheet();
    else if (a === "tour") startTour();
    else if (a === "tournext") { tourStep++; showTour(); }
    else if (a === "tourback") { tourStep = Math.max(0, tourStep - 1); showTour(); }
    else if (a === "tourend") { tourStep = -1; showTour(); }
    else if (a === "monthcsv") monthlyCsv();
    else if (a === "odalert") { try { await Notification.requestPermission(); } catch (x) {} render(); }
    else if (a === "errclear") { const {error} = await sb.from("client_errors").delete().gte("id", 0); if (error) toast("Failed: " + error.message); else { XD.er = []; render(); toast("Errors cleared"); } }
    else if (a === "promoon") promoOn(b.dataset.m === "saved" ? "saved" : "all");
    else if (a === "promooff") promoOff();
    else if (a === "pushnotice") pushNotice(b.dataset.id, b);
    else if (a === "qrprint") { document.body.classList.add("printqr"); window.print(); setTimeout(() => document.body.classList.remove("printqr"), 500); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeSheet(); if (tourStep >= 0) { tourStep = -1; showTour(); } } });

  /* ---------- After every render ---------- */
  window.afterRender = function () {
    track();
    if (view !== "account") { XD.fb = null; }
    if (paHash && view === "home") { const w = document.getElementById("whatson"); if (w) { paHash = false; setTimeout(() => w.scrollIntoView({behavior: "smooth", block: "start"}), 300); } }
    if (view === "map") { const el = document.getElementById("mapbody"); if (el && mapOpt.z > 1) centerMap(el); }
  };

  /* ---------- Styles for the features above ---------- */
  const css = document.createElement("style");
  css.textContent = ".updbar{position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:40;display:flex;align-items:center;gap:10px;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-left:5px solid var(--brand);border-radius:14px;padding:8px 10px 8px 14px;box-shadow:0 6px 24px rgba(0,0,0,.2);font-weight:700;font-size:14px;max-width:calc(100% - 20px)}" +
    ".promo{margin-top:8px;padding:8px 12px;border-radius:12px;background:var(--soft);color:var(--ink);font-size:14px}.promo b{color:var(--brand);margin-right:4px}" +
    ".fbstars{display:flex;gap:6px;margin:12px 0}.fbstars button{font-size:32px;line-height:1;background:none;border:0;color:var(--line);cursor:pointer;padding:2px}.fbstars button.on{color:var(--gold)}" +
    ".chart.busy>div.now i{background:var(--gold)}.chart.busy>div.now{font-weight:800;color:var(--ink)}" +
    ".tourcard{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:35;width:min(460px,calc(100% - 24px));background:var(--surface);color:var(--ink);border-radius:18px;padding:14px 16px;box-shadow:0 10px 40px rgba(0,0,0,.3);border-top:5px solid var(--brand)}.tourcard p{margin:6px 0 4px;font-size:15px}" +
    "@media(min-width:900px){.tourcard{bottom:24px}}" +
    ".qrgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:14px;margin-top:14px}.qrcard{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:12px;border:1px solid var(--line);border-radius:14px;background:#fff;color:#221a20}.qrcard svg{width:150px;height:150px}.qrcard span{font-size:12px;color:#6b5f66}" +
    "@media print{body.printqr>*{display:none!important}body.printqr #app{display:block!important}body.printqr #app>*{display:none!important}body.printqr #app .adbody{display:block!important}body.printqr .adbody>.panel>*:not(#qrsheet){display:none!important}body.printqr .adbody>.panel{box-shadow:none;padding:0}body.printqr .qrgrid{grid-template-columns:repeat(3,1fr)}body.printqr .qrcard{break-inside:avoid}}";
  document.head.appendChild(css);

  loadShapes();
  track();
  if (location.hash === "#tour") setTimeout(startTour, 600);
  let at = ""; try { at = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
  if (at.indexOf("at=") === 0 && window.hereFromHash(at.slice(3))) render();
  else if (view === "map" || view === "parking") render();
})();
