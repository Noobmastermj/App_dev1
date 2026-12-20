/* AEON Mall BSD City: motion and micro-interactions.
   Decoration only: it watches the page and adds classes or custom properties. It never changes data,
   text the app relies on, or what a click does. With "reduce motion" switched on it adds nothing that moves. */
(() => {
  const root = document.documentElement, app = document.getElementById("app");
  if (!app) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  root.classList.add("mjs");

  /* ---------- Sliding indicator for the main tabs and the Directory/Map/Saved switch ---------- */
  const place = (bar, btn, instant) => {
    if (!bar || !btn) { if (bar) { bar.style.setProperty("--ind-o", "0"); bar.classList.remove("ind-on"); } return; }
    const b = bar.getBoundingClientRect(), r = btn.getBoundingClientRect();
    if (instant) bar.classList.add("ind-now");
    bar.style.setProperty("--ind-x", (r.left - b.left + bar.scrollLeft) + "px");
    bar.style.setProperty("--ind-w", r.width + "px");
    bar.style.setProperty("--ind-o", "1");
    bar.classList.add("ind-on"); /* the thumb is in place, so the active label can rely on it */
    if (instant) requestAnimationFrame(() => requestAnimationFrame(() => bar.classList.remove("ind-now")));
  };
  const tabs = document.querySelector(".tabs");
  const syncTabs = instant => { if (tabs) { tabs.classList.add("has-ind"); place(tabs, tabs.querySelector("button[aria-pressed=true]"), instant); } };
  let segX = null; /* last position, so the thumb slides from where it was even though the switch is redrawn */
  const syncSeg = () => {
    const s = app.querySelector(".segx"); if (!s) { segX = null; return; }
    if (s.classList.contains("has-ind")) return;
    s.classList.add("has-ind");
    if (segX) { s.classList.add("ind-now"); s.style.setProperty("--ind-x", segX[0]); s.style.setProperty("--ind-w", segX[1]); s.style.setProperty("--ind-o", "1"); }
    requestAnimationFrame(() => requestAnimationFrame(() => { s.classList.remove("ind-now"); place(s, s.querySelector("button[aria-pressed=true]"), !segX); s.classList.add("ind-ready"); segX = [s.style.getPropertyValue("--ind-x"), s.style.getPropertyValue("--ind-w")]; }));
    /* measure again once the page has finished sliding in, and whenever the switch changes size (fonts, translations) */
    const again = () => { if (s.isConnected) place(s, s.querySelector("button[aria-pressed=true]"), true); };
    setTimeout(again, 520);
    if ("ResizeObserver" in window) { let first = true; new ResizeObserver(() => { if (first) { first = false; return; } again(); }).observe(s); }
  };
  if (tabs) new MutationObserver(() => syncTabs(false)).observe(tabs, {subtree: true, attributes: true, attributeFilter: ["aria-pressed"]});
  if (tabs && "ResizeObserver" in window) new ResizeObserver(() => syncTabs(true)).observe(tabs); /* fonts, language or window size changed the bar */
  addEventListener("resize", () => { syncTabs(true); const s = app.querySelector(".segx.has-ind"); if (s) place(s, s.querySelector("button[aria-pressed=true]"), true); }, {passive: true});
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => syncTabs(true));

  /* ---------- Live parking: briefly mark a level whose free spaces changed, with the change in numbers ---------- */
  const lastFree = new Map();
  const num = t => parseInt(String(t).replace(/[^\d]/g, ""), 10);
  const watchParking = () => {
    app.querySelectorAll(".lv").forEach(card => {
      const name = card.querySelector(".lv-name"), n = card.querySelector(".rn b"); if (!name || !n || moving.has(n)) return; /* skip numbers this script is animating */
      const sr = n.querySelector(".rsr"), key = name.textContent.trim(), now = num(sr ? sr.textContent : n.textContent), was = lastFree.get(key); /* while a number rolls, its true value is in .rsr */
      lastFree.set(key, now);
      if (was === undefined || was === now || isNaN(now)) return;
      const d = now - was, tag = document.createElement("span");
      tag.className = "lv-delta " + (d > 0 ? "up" : "down"); tag.setAttribute("aria-hidden", "true"); /* the number itself is the accessible value */
      tag.textContent = (d > 0 ? "+" : "−") + Math.abs(d).toLocaleString("en-US");
      card.appendChild(tag); card.classList.add("lv-bump");
      /* the digits themselves roll to the new value (morph in index.html) */
      setTimeout(() => { card.classList.remove("lv-bump"); tag.remove(); }, 2600);
    });
  };
  const moving = new WeakSet();
  const tween = (el, a, b) => {
    const t0 = performance.now(), dur = 600, fmt = v => Math.round(v).toLocaleString("en-US"); moving.add(el);
    const step = t => { if (!el.isConnected) return moving.delete(el); const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(a + (b - a) * e); if (p < 1) requestAnimationFrame(step); else { el.textContent = fmt(b); requestAnimationFrame(() => moving.delete(el)); } };
    requestAnimationFrame(step);
  };

  /* ---------- Favourite heart: a small pop where you tapped (the heart is redrawn after the tap) ---------- */
  let popKey = null;
  document.addEventListener("click", e => {
    const h = e.target.closest && e.target.closest(".heart[data-act=fav]");
    if (h) { popKey = h.getAttribute("data-i"); if (navigator.vibrate && !calm.matches) try { navigator.vibrate(8); } catch (x) {} }
  }, true);
  const popHeart = () => {
    if (!popKey) return;
    const h = [...document.querySelectorAll(".heart[data-act=fav]")].find(x => x.getAttribute("data-i") === popKey);
    popKey = null; if (!h) return;
    h.classList.remove("pop"); void h.offsetWidth; h.classList.add("pop");
  };

  /* ---------- Images fade in once loaded instead of popping in ---------- */
  const markImgs = scope => scope.querySelectorAll("img:not(.ld)").forEach(i => { if (i.complete && i.naturalWidth) i.classList.add("ld"); });
  document.addEventListener("load", e => { if (e.target && e.target.tagName === "IMG") e.target.classList.add("ld"); }, true);
  document.addEventListener("error", e => { if (e.target && e.target.tagName === "IMG") e.target.classList.add("ld"); }, true);

  /* ---------- Route line draws itself on: CSS reads --len (on-screen length in px) ---------- */
  const drawRoutes = () => document.querySelectorAll(".routeline:not(.draw)").forEach(l => {
    const r = l.ownerSVGElement && l.ownerSVGElement.getBoundingClientRect(); if (!r || !r.width) return;
    const q = (l.getAttribute("points") || "").trim().split(/\s+/).map(v => v.split(",").map(Number));
    let len = 0; for (let i = 1; i < q.length; i++) len += Math.hypot((q[i][0] - q[i - 1][0]) * r.width / 100, (q[i][1] - q[i - 1][1]) * r.height / 100);
    l.style.setProperty("--len", Math.ceil(len + 8) + "px"); l.classList.add("draw");
  });

  /* ---------- Header slides away while scrolling down, comes back on scroll up ---------- */
  const hdr = document.querySelector("header");
  if (hdr) {
    let lastY = scrollY, tick = false;
    const onScroll = () => {
      tick = false; const y = scrollY, d = y - lastY;
      if (y < 120 || d < -6 || hdr.contains(document.activeElement)) hdr.classList.remove("hdr-hide");
      else if (d > 6) hdr.classList.add("hdr-hide");
      if (Math.abs(d) > 6 || y < 120) lastY = y;
    };
    addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, {passive: true});
    hdr.addEventListener("focusin", () => hdr.classList.remove("hdr-hide"));
  }

  /* ---------- Carousel progress line: CSS reads --cw (visible share) and --cx (position) ---------- */
  const prog = w => {
    const h = w.querySelector(".hscroll"); if (!h) return;
    const max = h.scrollWidth - h.clientWidth;
    w.classList.toggle("cw-none", max < 4);
    w.style.setProperty("--cw", (h.clientWidth / Math.max(1, h.scrollWidth) * 100).toFixed(2) + "%");
    w.style.setProperty("--cx", (max > 0 ? h.scrollLeft / max * 100 : 0).toFixed(2) + "%");
  };
  document.addEventListener("scroll", e => { const w = e.target.closest && e.target.closest(".cwrap"); if (w) prog(w); }, {capture: true, passive: true});
  addEventListener("resize", () => document.querySelectorAll(".cwrap").forEach(prog), {passive: true});

  /* ---------- Run after every redraw of the page ---------- */
  let queued = false;
  const afterRender = () => { queued = false; syncSeg(); watchParking(); popHeart(); markImgs(app); drawRoutes(); document.querySelectorAll(".cwrap").forEach(prog); };
  new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(afterRender); } }).observe(app, {childList: true, subtree: true});
  syncTabs(true); afterRender();

  /* ---------- Pointer light on photo tiles: CSS reads --px/--py (pointer only, never on touch) ---------- */
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    app.addEventListener("pointermove", e => {
      if (calm.matches) return;
      const t = e.target.closest && e.target.closest(".bt,.tcard,.ncard,.pcard,.ccard,.dcard,.lv,.kpi"); if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty("--px", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
      t.style.setProperty("--py", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    }, {passive: true});
  }
})();
