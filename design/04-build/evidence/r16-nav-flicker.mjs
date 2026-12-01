// r16 — 화면 이동 깜빡임 측정. 이동 직후 0~800ms 를 프레임(rAF ≈16ms)마다 .main · 앱 바 투명도와 본문 유무를 기록한다.
// 사용: node r16-nav-flicker.mjs before|after  → evidence/r16-nav-flicker.{phase}.json
import { chromium } from "playwright";
import fs from "node:fs";
const phase = process.argv[2] ?? "after";
const base = "http://localhost:5412";
const cases = [
  { name: "home→order-detail→뒤로", start: "/home?state=default", steps: [{ click: '[data-testid="order-card-action"], [data-testid="order-card-open"]' }, { back: true }] },
  { name: "home→measure-request", start: "/home?state=default", steps: [{ click: '[data-testid="start-estimate"]' }] },
  { name: "my→wallet(처음 방문)", start: "/my?state=default", steps: [{ click: '[data-testid="wallet-summary-amount"]' }] },
];
const sampler = () => {
  window.__s = [];
  const t0 = performance.now();
  const tick = () => {
    const t = performance.now() - t0;
    const vis = (e) => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden"; // display:none(Suspense 가 숨긴 이전 화면)은 안 보이는 것
    const main = [...document.querySelectorAll(".main, .onb__main")].find(vis) ?? null;
    const bar = [...document.querySelectorAll("header.appbar, [data-testid='app-bar']")].find(vis) ?? null;
    window.__s.push({ t: Math.round(t), path: location.pathname, hasMain: !!main, hasBar: !!bar, main: main ? +getComputedStyle(main).opacity : null, mid: main ? (main.dataset.testid || "") + ":" + getComputedStyle(main).animationName + ":" + document.documentElement.hasAttribute("data-after-load") + ":" + (document.querySelector(".route")?.dataset.dir || "") : "", bar: bar ? +getComputedStyle(bar).opacity : null });
    if (t < 800) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const analyze = (s) => {
  const startPath = s[0].path;
  const after = s.filter((x) => x.path !== startPath);
  const firstVisible = after.findIndex((x) => x.hasMain);
  const blankAfterUrlChange = after.filter((x) => !x.hasMain || !x.hasBar).length; // 주소가 바뀐 뒤 본문 또는 앱 바가 안 보인 프레임
  const m = after.filter((x) => x.main !== null);
  let peak = 0, redrop = 0;
  for (const x of m) { if (x.main > peak) peak = x.main; else if (peak > 0.05 && x.main < peak - 0.02) redrop++; }
  return {
    frames: s.length, framesOnNewScreen: after.length,
    rises: (() => { let r = 0; for (let i = 1; i < m.length; i++) if (m[i].main > m[i - 1].main + 0.02) r++; return r; })(),
    redropFrames: redrop,
    barMinOpacity: Math.min(...after.filter((x) => x.bar !== null).map((x) => x.bar), 1),
    blankFramesNoMain: s.filter((x) => !x.hasMain).length,
    blankAfterUrlChange, blankMs: (() => { const b = after.filter((x) => !x.hasMain); return b.length ? b.at(-1).t - b[0].t + 16 : 0; })(),
    blankFramesNoBar: s.filter((x) => !x.hasBar).length,
    mainMinOpacityAfterFirstShown: m.length ? Math.min(...m.slice(m.findIndex((x) => x.main > 0.9) < 0 ? m.length : m.findIndex((x) => x.main > 0.9)).map((x) => x.main), 1) : null,
    series: after.map((x) => `${x.t}:${x.main}/${x.bar}:${x.mid}`),
  };
};
const browser = await chromium.launch();
const out = [];
for (const c of cases) {
  const page = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await page.goto(base + c.start);
  await page.waitForTimeout(1500);
  for (const [i, st] of c.steps.entries()) {
    await page.evaluate(sampler);
    if (st.click) await page.locator(st.click).first().click().catch((e) => out.push({ case: c.name, error: String(e).slice(0, 120) }));
    else if (st.back) await page.goBack();
    await page.waitForTimeout(1000);
    const s = await page.evaluate(() => window.__s); if (!s) { console.log("no sampler", c.name, st, page.url()); continue; }
    out.push({ case: c.name, step: i === 0 && st.click ? "이동" : "뒤로", to: s.at(-1).path, ...analyze(s) });
    await page.waitForTimeout(300);
  }
  await page.context().close();
}
await browser.close();
const res = { phase, results: out.map(({ series, ...r }) => r), series: Object.fromEntries(out.map((r) => [r.case + "|" + r.step, r.series])) };
fs.writeFileSync(`design/04-build/evidence/r16-nav-flicker.${phase}.json`, JSON.stringify(res, null, 1));
console.log(JSON.stringify(res.results));
