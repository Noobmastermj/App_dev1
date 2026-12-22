/* Stage: the scroll engine for the immersive home.
   One rAF loop, no library. Each scene moves differently:
   hero = wipe cuts, push-in, cursor parallax, lettering
   floors = pinned descent with a counting numeral
   gallery = pinned sideways travel
   brands = scroll-velocity marquee
   plan = magenta field opening from an inset
   visit = photo unmasking
   Mounted whenever #app renders a .xhome; everything is torn down on leave. */
(function () {
  "use strict";
  const RM = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WIDE = () => matchMedia("(min-width: 900px)").matches && innerHeight >= 620;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  let root = null, off = [], raf = 0, lastY = 0, vel = 0, drift = 0, timer = 0, paused = false, floorIdx = -1;
  const S = {};

  function on(t, e, f, o) { t.addEventListener(e, f, o); off.push(() => t.removeEventListener(e, f, o)); }
  function teardown() {
    off.forEach(f => f()); off = []; cancelAnimationFrame(raf); raf = 0; clearInterval(timer); timer = 0; floorIdx = -1;
    document.body.classList.remove("xp-on", "xp-solid");
    const c = document.querySelector(".xp-chap"); if (c) c.remove(); S.chap = null;
  }

  /* chapter rail: jump between scenes on desktop */
  const CHAPS = [["#whatson", "What\u2019s on"], [".xp-floors", "Floors"], [".xp-gal", "Shops"], [".xp-brands", "Stores"], [".xp-plan", "Plan"], [".xp-visit", "Visit"]];
  function chapters(h) {
    const nav = document.createElement("nav"); nav.className = "xp-chap"; nav.setAttribute("aria-label", "Sections");
    S.chap = [];
    CHAPS.forEach(([sel, label]) => {
      const el = h.querySelector(sel); if (!el) return;
      const b = document.createElement("button"); b.type = "button"; b.innerHTML = "<i aria-hidden='true'></i><span>" + label + "</span>";
      b.addEventListener("click", () => { const top = el.getBoundingClientRect().top + scrollY; window.scrollTo({top: top + 2, behavior: RM() ? "auto" : "smooth"}); });
      nav.appendChild(b); S.chap.push([el, b]);
    });
    if (!S.chap.length) return;
    document.body.appendChild(nav);
    try { if (typeof applyLang === "function") applyLang(); } catch (e) {}
  }

  /* hero lettering: each letter rises on its own beat */
  function letter(el) {
    if (!el || el.dataset.split) return; el.dataset.split = "1";
    let i = 0;
    el.querySelectorAll(".xp-l1,.xp-l2").forEach(line => {
      const t = line.textContent; line.textContent = ""; line.setAttribute("aria-label", t);
      [...t].forEach(ch => { const s = document.createElement("span"); s.className = "xp-ch"; s.setAttribute("aria-hidden", "true"); s.style.setProperty("--i", i++); s.textContent = ch === " " ? "\u00a0" : ch; line.appendChild(s); });
    });
  }

  /* hero sequence: hard wipe cuts between real photographs */
  function sequence(h) {
    const shots = [...h.querySelectorAll(".xp-shot")], num = h.querySelector(".xp-count b"), cap = h.querySelector(".xp-cap");
    const caps = ["The atrium", "Evenings", "Food Culture", "From above"];
    let k = 0;
    if (RM() || shots.length < 2) return;
    const step = () => {
      if (paused || document.hidden) return;
      const prev = shots[k]; k = (k + 1) % shots.length; const next = shots[k];
      shots.forEach(s => s.classList.remove("prev"));
      prev.classList.add("prev"); prev.classList.remove("on");
      next.classList.remove("on"); void next.offsetWidth; next.classList.add("on");
      if (num) num.textContent = "0" + (k + 1);
      if (cap) cap.textContent = caps[k] || "";
    };
    timer = setInterval(step, 6200);
    const pz = document.createElement("button"); pz.type = "button"; pz.className = "xp-pause"; pz.setAttribute("aria-label", "Pause the photos"); pz.innerHTML = "<i></i><i></i>";
    on(pz, "click", () => { paused = !paused; pz.classList.toggle("is-paused", paused); pz.setAttribute("aria-label", paused ? "Play the photos" : "Pause the photos"); });
    const c = h.querySelector(".xp-count"); if (c) c.after(pz);
  }

  function measure() {
    if (!root) return;
    S.hero = root.querySelector(".xp-hero");
    S.floors = root.querySelector(".xp-floors");
    S.gal = root.querySelector(".xp-gal"); S.track = root.querySelector(".xp-track");
    S.rows = [...root.querySelectorAll(".xp-row")].map(r => ({el: r.querySelector(".xp-rt"), dir: +r.dataset.dir || 1, x: 0}));
    S.plan = root.querySelector(".xp-plan"); S.ptype = root.querySelector(".xp-ptype span");
    S.visit = root.querySelector(".xp-visit");
    const pin = WIDE() && !RM();
    root.classList.toggle("xp-pinned", pin);
    if (S.gal && S.track) {
      S.gal.style.height = "";
      if (pin) { const over = Math.max(0, S.track.scrollWidth - innerWidth + 96); S.over = over; S.gal.style.height = (innerHeight + over) + "px"; }
    }
  }

  function setFloor(i) {
    if (i === floorIdx) return; floorIdx = i;
    const b = root.querySelectorAll(".xp-floors .tfloor")[i];
    if (b && b.getAttribute("aria-pressed") !== "true") { S.auto = true; b.click(); S.auto = false; }
    root.querySelector(".xp-floors").style.setProperty("--fi", i);
  }

  function frame() {
    raf = 0; if (!root) return;
    const y = scrollY, H = innerHeight;
    vel = vel * 0.86 + (y - lastY) * 0.14; lastY = y;
    /* hero: image slower than the page, title faster, header turns solid past it */
    if (S.hero) {
      const hh = S.hero.offsetHeight || H, p = clamp(y / hh, 0, 1);
      S.hero.style.setProperty("--hp", p.toFixed(4));
      document.body.classList.toggle("xp-solid", y > hh - 90);
    }
    if (S.chap) { let cur = null; S.chap.forEach(([el, b]) => { if (el.getBoundingClientRect().top <= H * 0.5) cur = b; }); S.chap.forEach(([, b]) => b.classList.toggle("on", b === cur)); }
    const pinned = root.classList.contains("xp-pinned");
    /* floors: progress through the pinned shaft picks the floor */
    if (S.floors) {
      const r = S.floors.getBoundingClientRect(), span = Math.max(1, r.height - H), p = clamp(-r.top / span, 0, 1);
      S.floors.style.setProperty("--fp", p.toFixed(4));
      if (pinned && r.top < H * 0.5 && r.bottom > H * 0.5) setFloor(Math.min(4, Math.floor(p * 5)));
    }
    /* gallery: vertical scroll becomes sideways travel */
    if (S.gal && S.track) {
      const r = S.gal.getBoundingClientRect();
      if (pinned) {
        const span = Math.max(1, r.height - H), p = clamp(-r.top / span, 0, 1);
        S.track.style.transform = "translate3d(" + (-p * (S.over || 0)).toFixed(1) + "px,0,0)";
        S.gal.style.setProperty("--gp", p.toFixed(4));
      } else { S.track.style.transform = ""; }
    }
    /* brands: rows drift, and the scroll throws them */
    if (S.rows && S.rows.length && !RM()) {
      const r0 = S.rows[0].el.parentElement.getBoundingClientRect();
      if (r0.bottom > -200 && r0.top < H + 200) {
        drift += 0.35;
        S.rows.forEach(R => {
          const w = R.el.scrollWidth / 2 || 1;
          R.x = ((drift + y * 0.45 + vel * 4) * R.dir) % w; if (R.x > 0) R.x -= w;
          R.el.style.transform = "translate3d(" + R.x.toFixed(1) + "px,0,0)";
        });
      }
    }
    /* plan: the magenta field opens from an inset, giant type slides */
    if (S.plan) {
      const r = S.plan.getBoundingClientRect(), p = clamp((H - r.top) / (H * 0.9), 0, 1);
      S.plan.style.setProperty("--cp", p.toFixed(4));
      if (S.ptype && !RM()) S.ptype.style.transform = "translate3d(" + (-(1 - p) * 30 - p * 18 + "%") + ",0,0)";
    }
    /* visit: the facade unmasks */
    if (S.visit) {
      const r = S.visit.getBoundingClientRect(), p = clamp((H - r.top) / (H * 1.1), 0, 1);
      S.visit.style.setProperty("--vp", p.toFixed(4));
    }
    if (S.rows && S.rows.length && !RM() && !document.hidden) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  function mount() {
    const h = document.querySelector("#app > .xhome");
    if (h === root) { if (h) measure(); return; }
    teardown(); root = h; if (!h) return;
    document.body.classList.add("xp-on");
    letter(h.querySelector(".xp-title"));
    requestAnimationFrame(() => h.classList.add("xp-go"));
    sequence(h.querySelector(".xp-hero"));
    chapters(h);
    /* cursor parallax on the hero, desktop pointers only */
    const hero = h.querySelector(".xp-hero");
    if (hero && matchMedia("(pointer:fine)").matches && !RM()) {
      on(hero, "pointermove", e => { const r = hero.getBoundingClientRect(); hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3)); hero.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3)); });
      on(hero, "pointerleave", () => { hero.style.setProperty("--mx", 0); hero.style.setProperty("--my", 0); });
    }
    /* the floor plan names the shop under the pointer */
    on(h, "pointerover", e => {
      const g = e.target.closest && e.target.closest(".xp-fmap .sh[aria-label]"), rd = h.querySelector(".xp-fread"); if (!rd) return;
      if (!rd.dataset.def) rd.dataset.def = rd.textContent;
      if (g) { rd.textContent = g.getAttribute("aria-label"); rd.classList.add("is-on"); }
      else if (rd.classList.contains("is-on")) { rd.textContent = rd.dataset.def; rd.classList.remove("is-on"); }
    });
    /* a floor button clicked by a person travels to that floor in the shaft */
    on(h, "click", e => {
      const b = e.target.closest(".xp-floors .tfloor"); if (!b || S.auto) return;
      const all = [...root.querySelectorAll(".xp-floors .tfloor")], i = all.indexOf(b), f = root.querySelector(".xp-floors");
      f.style.setProperty("--fi", i);
      if (!root.classList.contains("xp-pinned")) return;
      const span = f.offsetHeight - innerHeight, top = f.getBoundingClientRect().top + scrollY;
      floorIdx = i; window.scrollTo({top: top + span * (i + 0.5) / 5, behavior: RM() ? "auto" : "smooth"});
    });
    /* scenes announce themselves once: each reveal has its own shape (CSS) */
    if ("IntersectionObserver" in window && !RM()) {
      const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("xp-in"); io.unobserve(x.target); } }), {threshold: 0.18});
      h.querySelectorAll(".xp-head,.xp-camp,.xp-park,.xp-pane,.xp-brands,.xp-vtext .hh-row,.xp-pin2").forEach(el => io.observe(el));
      off.push(() => io.disconnect());
    } else h.querySelectorAll(".xp-head,.xp-camp,.xp-park,.xp-pane,.xp-brands,.xp-vtext .hh-row,.xp-pin2").forEach(el => el.classList.add("xp-in"));
    measure();
    on(window, "scroll", kick, {passive: true});
    on(window, "resize", () => { measure(); kick(); });
    on(document, "visibilitychange", kick);
    lastY = scrollY; kick();
    /* images and fonts can change the gallery width after mount */
    setTimeout(() => { measure(); kick(); }, 600);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); kick(); });
  }

  const app = document.getElementById("app");
  if (app) new MutationObserver(mount).observe(app, {childList: true});
  mount();
  window.Stage = {mount};
})();
