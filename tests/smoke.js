/* Smoke test: opens every public page with Supabase blocked and fails on any script error.
   Run: python3 -m http.server 8765 &  then  node tests/smoke.js */
const {chromium} = require("playwright");
const BASE = process.env.BASE_URL || "http://localhost:8765/index.html";
(async () => {
  const browser = await chromium.launch(), page = await browser.newPage({viewport: {width: 1100, height: 1200}});
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.route(/supabase\.co|zapier/, r => r.abort());
  const check = (ok, what) => { if (!ok) errors.push("Check failed: " + what); console.log((ok ? "ok   " : "FAIL ") + what); };
  await page.goto(BASE); await page.waitForTimeout(1500);
  for (const v of ["home", "parking", "report", "lost", "plan", "stores", "map", "getting", "account"]) {
    await page.evaluate(x => { view = x; render(); }, v); await page.waitForTimeout(600);
    check((await page.textContent("#app")).trim().length > 50, "page " + v + " shows content");
  }
  await page.evaluate(() => { view = "map"; render(); }); await page.waitForTimeout(1200);
  for (const f of ["GF", "1F", "2F", "3F"]) {
    await page.click(`[data-act=mapfloor][data-f='${f}']`); await page.waitForTimeout(500);
    check(await page.$$eval(".vmap .sh[data-act]", e => e.length) > 30, "map " + f + " has shops");
  }
  await page.click(".vmap .sh[data-act]"); await page.waitForTimeout(300);
  check(await page.$$eval("[data-act=planstore]", e => e.length) > 0, "tapping a shop opens its card");
  await page.goto(BASE + "#store=" + encodeURIComponent("H&M (1F)")); await page.waitForTimeout(1500);
  check(await page.$$eval(".minimap .vmap", e => e.length) === 1, "store page shows the mini map");
  await page.goto(BASE + "#at=d-GF-9"); await page.waitForTimeout(2000);
  check(await page.$$eval(".herepin", e => e.length) === 1, "QR link marks You are here");
  await page.click("[data-act=lang]"); await page.waitForTimeout(500);
  check(!/Mall map/.test(await page.textContent("#app")), "language switch translates the page");
  await browser.close();
  if (errors.length) { console.error("\n" + errors.join("\n")); process.exit(1); }
  console.log("\nAll checks passed");
})();
