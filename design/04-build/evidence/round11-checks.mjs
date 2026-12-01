// 라운드 11 측정 — ① measure-payment 360×780 취소 규칙이 첫 화면(결제 바 위)에 드는지 ② login-start.error 360×844 첫 화면 ③ 누르는 영역(높이 · 폭 40 미만) 전수
// 결과: round11-checks.json (코드 해시 포함). 실행: node design/04-build/evidence/round11-checks.mjs  (개발 서버 5412 · 프로젝트 루트에서)
import { chromium } from "playwright";
import fs from "node:fs";
import { createHash } from "node:crypto";

const OUT = "design/04-build/evidence";
const routes = JSON.parse(fs.readFileSync("design/04-build/routes.json", "utf8"));
const index = JSON.parse(fs.readFileSync("design/04-build/captures/index.json", "utf8"));
const base = routes.baseUrl;
const browser = await chromium.launch();
const result = { when: new Date().toISOString(), codeHash: index.codeHash };

/* ① measure-payment 360×780 — 취소 규칙 카드 제목 + 첫 문장이 결제 바 윗선 위에 오는지 (스크롤 없는 첫 화면) */
{
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 } });
  await ctx.addInitScript(() => (window.__HARNESS_CAPTURE__ = false));
  const page = await ctx.newPage();
  await page.goto(`${base}/measure-payment?state=default`);
  await page.waitForTimeout(1200);
  const m = await page.evaluate(() => {
    const r = (el) => {
      const b = el.getBoundingClientRect();
      return { top: Math.round(b.top), bottom: Math.round(b.bottom), height: Math.round(b.height) };
    };
    const card = document.querySelector('[data-testid="cancel-rule"]');
    const title = card.querySelector("h2");
    const first = card.querySelector("p");
    const bar = document.querySelector('[data-testid="pay-bar"]');
    return { cardTitle: r(title), firstSentence: r(first), cardText: card.innerText.replace(/\s+/g, " ").slice(0, 80), payBarTop: Math.round(bar.getBoundingClientRect().top), scrollY: window.scrollY, docHeight: document.documentElement.scrollHeight, winHeight: window.innerHeight };
  });
  m.firstSentenceAbovePayBar = m.firstSentence.bottom <= m.payBarTop;
  m.titleAbovePayBar = m.cardTitle.bottom <= m.payBarTop;
  result.measurePayment360x780 = m;
  await ctx.close();
}

/* ② login-start.error 360×844 */
{
  const ctx = await browser.newContext({ viewport: { width: 360, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(`${base}/login-start?state=error`);
  await page.waitForTimeout(900);
  const first = await page.evaluate(() => {
    const out = {};
    for (const id of ["login-error", "retry-login", "login-kakao", "login-naver", "login-apple", "login-phone", "browse-around"]) {
      const el = document.querySelector(`[data-testid="${id}"]`);
      const b = el?.getBoundingClientRect();
      out[id] = b ? { top: Math.round(b.top), bottom: Math.round(b.bottom), height: Math.round(b.height), fontSize: getComputedStyle(el).fontSize } : null;
    }
    return { elements: out, docH: document.documentElement.scrollHeight };
  });
  first.fits = Object.values(first.elements).every((b) => b && b.bottom <= 844) && first.docH <= 844;
  first.gapRetryToKakao = first.elements["login-kakao"].top - first.elements["retry-login"].bottom;
  result.loginStartError360x844 = first;
  await ctx.close();
}

/* ③ 누르는 영역 — 모든 화면×상태(+겹침)의 보이는 조작 요소 중 높이 · 폭이 40 미만인 것 */
const small = {};
let scanned = 0;
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
await ctx.addInitScript(() => (window.__HARNESS_CAPTURE__ = true));
const page = await ctx.newPage();
const scan = () =>
  page.evaluate(() => {
    const sel = 'button, a[href], [role="button"], [role="radio"], [role="tab"], [role="checkbox"], [role="switch"], input:not([type="hidden"]), textarea, select';
    const out = [];
    for (const el of document.querySelectorAll(sel)) {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") continue;
      const b = el.getBoundingClientRect();
      if (b.width === 0 || b.height === 0) continue;
      // 안 보이는 입력(SEED 숨은 input)은 건너뜀
      if (cs.opacity === "0" || cs.clip === "rect(0px, 0px, 0px, 0px)" || (b.width <= 1 && b.height <= 1)) continue;
      // 눌리는 바깥 요소(라벨 · 행)가 있으면 그 크기로 본다
      const outer = el.closest("label, [data-testid], li, [class*=touch]") ?? el;
      const ob = outer.getBoundingClientRect();
      const w = Math.max(b.width, ob.width);
      const h = Math.max(b.height, ob.height);
      if (w < 40 || h < 40) out.push({ id: el.getAttribute("data-testid") || outer.getAttribute?.("data-testid") || "", tag: el.tagName.toLowerCase(), cls: String(el.className).split(" ")[0], w: Math.round(w), h: Math.round(h), text: (el.innerText || el.getAttribute("aria-label") || "").trim().slice(0, 16) });
    }
    return out;
  });
for (const r of routes.routes) {
  for (const ov of [null, ...(r.overlays ?? [])]) {
    const label = `${r.screen}.${r.state}${ov ? "." + ov.id : ""}`;
    try {
      await page.goto(base + r.url, { waitUntil: "load" });
      await page.waitForTimeout(700);
      if (ov) {
        for (const s of ov.open.steps) {
          const loc = page.locator(`[data-testid="${s.click ?? s.fill}"]`).first();
          if (s.click) await loc.click({ timeout: 6000 });
          else await loc.fill(s.value, { timeout: 6000 });
        }
        await page.locator(`[data-testid="${ov.open.waitFor}"]`).first().waitFor({ state: "visible", timeout: 8000 });
        await page.waitForTimeout(250);
      }
      scanned += 1;
      for (const s of await scan()) {
        const key = `${s.id || s.cls || s.tag}|${s.tag}|${s.w}x${s.h}`;
        (small[key] ||= { ...s, cases: [] }).cases.push(label);
      }
    } catch (e) {
      (small["열기 실패|" + label] ||= { id: "열기 실패", cases: [] }).cases.push(label + " " + String(e.message).split("\n")[0]);
    }
  }
}
await ctx.close();
await browser.close();
result.tapTargets = { scanned, under40: Object.values(small).map((s) => ({ ...s, cases: s.cases.length > 4 ? [...s.cases.slice(0, 4), `…외 ${s.cases.length - 4}곳`] : s.cases })) };
fs.writeFileSync(`${OUT}/round11-checks.json`, JSON.stringify(result, null, 1));
console.log("scanned", scanned, "under40 kinds", result.tapTargets.under40.length, "pay360x780 first-sentence-above-bar", result.measurePayment360x780.firstSentenceAbovePayBar, "login-error fits", result.loginStartError360x844.fits);
