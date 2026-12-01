// 반응형 검사 (design-rules §13) — routes.json 의 화면×필수 상태 + 겹침 화면을 360 · 390 · 430 · 520 폭에서 열어
// 가로 넘침(문서 가로 폭 > 창 폭) · 화면 밖으로 나간 요소 · 로그인 시작 error 의 첫 화면(360×844) 높이를 센다. 결과: responsive-check.json
// 실행: node design/04-build/evidence/responsive-check.mjs  (개발 서버 5412 · 프로젝트 루트에서)
import { chromium } from "playwright";
import fs from "node:fs";

const OUT = "design/04-build/evidence";
const routes = JSON.parse(fs.readFileSync("design/04-build/routes.json", "utf8"));
const index = JSON.parse(fs.readFileSync("design/04-build/captures/index.json", "utf8"));
const WIDTHS = [360, 390, 430, 520];
const HEIGHT = 844;

/** 화면 밖으로 나간 보이는 요소 — 가로 스크롤 영역(overflow-x: auto|scroll) 안 요소 · 시트 가림막 · 안 보이는 것은 제외 */
const offscreen = (W) => {
  const out = [];
  const inScroller = (el) => {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const ox = getComputedStyle(p).overflowX;
      if ((ox === "auto" || ox === "scroll" || ox === "hidden") && p.scrollWidth > p.clientWidth + 1) return true;
      if (ox === "hidden" || ox === "clip") {
        const r = p.getBoundingClientRect();
        if (r.right <= W + 1 && r.left >= -1) return true;
      }
    }
    return false;
  };
  for (const el of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || cs.position === "fixed" && el.className?.toString().includes("backdrop")) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (r.right > W + 1 || r.left < -1) {
      if (el.closest("[class*=sr-only],[class*=visually-hidden]") || el.tagName === "INPUT" && cs.opacity === "0") continue;
      if (inScroller(el)) continue;
      out.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0]} ${Math.round(r.left)}..${Math.round(r.right)}`);
    }
  }
  return out.slice(0, 5);
};

async function openCase(page, base, route, overlay) {
  await page.goto(base + route.url, { waitUntil: "load" });
  await page.waitForTimeout(350);
  if (!overlay) return;
  for (const s of overlay.open.steps) {
    const loc = page.locator(`[data-testid="${s.click ?? s.fill}"]`).first();
    if (s.click) await loc.click({ timeout: 8000 });
    else await loc.fill(s.value, { timeout: 8000 });
  }
  await page.locator(`[data-testid="${overlay.open.waitFor}"]`).first().waitFor({ state: "visible", timeout: 10000 });
  await page.waitForTimeout(250);
}

const browser = await chromium.launch();
const problems = [];
let cases = 0;
async function runWidth(W) {
  const ctx = await browser.newContext({ viewport: { width: W, height: HEIGHT } });
  await ctx.addInitScript(() => {
    window.__HARNESS_CAPTURE__ = true;
  });
  const page = await ctx.newPage();
  for (const route of routes.routes) {
    const list = [null, ...(route.overlays ?? [])];
    for (const overlay of list) {
      const label = `${route.screen}.${route.state}${overlay ? "." + overlay.id : ""}@${W}`;
      try {
        await openCase(page, routes.baseUrl, route, overlay);
        const m = await page.evaluate(
          (W) => ({ docW: document.documentElement.scrollWidth, winW: window.innerWidth, docH: document.documentElement.scrollHeight }),
          W,
        );
        const off = await page.evaluate(`(${offscreen.toString()})(${W})`);
        cases += 1;
        if (m.docW > m.winW) problems.push({ case: label, kind: "가로 넘침", docW: m.docW, winW: m.winW });
        if (off.length) problems.push({ case: label, kind: "화면 밖 요소", items: off });
      } catch (e) {
        problems.push({ case: label, kind: "열기 실패", error: String(e.message).split("\n")[0] });
      }
    }
  }
  await ctx.close();
}
await Promise.all(WIDTHS.map(runWidth));

// 로그인 시작 error — 360×844 첫 화면 안에 Callout · [다시 시도] · 방식 4 · [둘러보기]가 모두 든다 (스크롤 없음, 문서 높이 = 창 높이)
const ctx = await browser.newContext({ viewport: { width: 360, height: 844 } });
const page = await ctx.newPage();
await page.goto(routes.baseUrl + "/login-start?state=error");
await page.waitForTimeout(600);
const box = async (id) => page.locator(`[data-testid="${id}"]`).first().boundingBox();
const first = {};
for (const id of ["login-error", "retry-login", "login-kakao", "login-naver", "login-apple", "login-phone", "browse-around"]) {
  const b = await box(id);
  first[id] = b ? { top: Math.round(b.y), bottom: Math.round(b.y + b.height) } : null;
}
const docH = await page.evaluate(() => document.documentElement.scrollHeight);
const loginErrorFits = Object.values(first).every((b) => b && b.bottom <= 844) && docH <= 844;
if (!loginErrorFits) problems.push({ case: "login-start.error@360x844", kind: "첫 화면 밖", first, docH });
await ctx.close();
await browser.close();

const result = {
  when: new Date().toISOString(),
  codeHash: index.codeHash,
  widths: WIDTHS,
  height: HEIGHT,
  cases,
  problems,
  loginStartError360: { fits: loginErrorFits, documentHeight: docH, elements: first },
};
fs.writeFileSync(`${OUT}/responsive-check.json`, JSON.stringify(result, null, 2));
console.log(`cases ${cases} · problems ${problems.length} · login-start.error 360x844 첫 화면 안 ${loginErrorFits} (문서 높이 ${docH}) · 해시 ${index.codeHash}`);
for (const p of problems.slice(0, 40)) console.log(JSON.stringify(p));
