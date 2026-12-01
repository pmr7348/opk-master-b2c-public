// 문구 키 검사 — routes.json 전체(겹침 포함)를 열어 콘솔의 "[content] 없는 키" · 페이지 오류를 모은다. 결과: key-check.json
import { chromium } from "playwright";
import fs from "node:fs";
const routes = JSON.parse(fs.readFileSync("design/04-build/routes.json", "utf8"));
const base = routes.baseUrl;
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
await ctx.addInitScript(() => { window.__HARNESS_CAPTURE__ = true; });
const page = await ctx.newPage();
let cur = "";
const missing = {}; const errors = [];
page.on("console", (m) => {
  const t = m.text();
  if (m.type() === "error") {
    const mm = t.match(/\[content\] 없는 키: (.+)/);
    if (mm) (missing[mm[1]] ||= new Set()).add(cur);
    else if (!/Failed to load resource/.test(t)) errors.push(cur + " :: " + t.slice(0, 200));
  }
});
page.on("pageerror", (e) => errors.push(cur + " :: PAGEERROR " + e.message.slice(0, 200)));
for (const r of routes.routes) {
  const cases = [null, ...(r.overlays || [])];
  for (const ov of cases) {
    cur = `${r.screen}.${r.state}${ov ? "." + ov.id : ""}`;
    try {
      await page.goto(base + r.url, { waitUntil: "load" });
      await page.waitForTimeout(900);
      if (ov) {
        for (const s of ov.open.steps) {
          const loc = page.locator(`[data-testid="${s.click ?? s.fill}"]`).first();
          if (s.click) await loc.click({ timeout: 6000 }); else await loc.fill(s.value, { timeout: 6000 });
        }
        await page.locator(`[data-testid="${ov.open.waitFor}"]`).first().waitFor({ state: "visible", timeout: 8000 });
        await page.waitForTimeout(200);
      }
      // 값 자리({amount} 같은 자리표시)가 그대로 화면에 남았는지
      const left = await page.evaluate(() => (document.body.innerText.match(/\{\w+\}/g) || []).join(","));
      if (left) errors.push(cur + " :: 값 자리 남음 " + left);
    } catch (e) { errors.push(cur + " :: OPEN-FAIL " + String(e.message).split("\n")[0]); }
  }
}
await browser.close();
const out = { missing: Object.fromEntries(Object.entries(missing).map(([k, v]) => [k, [...v]])), errors };
fs.writeFileSync("design/04-build/evidence/key-check.json", JSON.stringify(out, null, 1));
console.log("missing keys:", Object.keys(missing).length, "errors:", errors.length);
