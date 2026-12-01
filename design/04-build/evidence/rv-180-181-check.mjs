// 라운드 46 rv-181 · rv-180 — 360×640 · 360×844 · 390×844 에서 폭 그림 · 첫 칸 · 하단 바 · 모르겠어요 아이콘을 잰다 → rv-180-181--after.json
// 실행: node design/04-build/evidence/rv-180-181-check.mjs (개발 서버 5412 · 프로젝트 루트)
import { chromium } from "playwright";
import fs from "node:fs";
const BASE = "http://localhost:5412";
const routes = JSON.parse(fs.readFileSync("design/04-build/routes.json", "utf8")).routes;
const browser = await chromium.launch();
const out = {};
const rc = (page, sel) => page.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, right: r.right, bottom: r.bottom }; }, sel);
const textX = (page, sel) => page.evaluate((s) => { const e = document.querySelector(s + " .stile__title"); if (!e) return null; const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().x; }, sel);
for (const [w, h] of [[360, 640], [360, 844], [390, 844]]) {
  const key = `${w}x${h}`; out[key] = {};
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  const open = async (state) => { await page.goto(BASE + routes.find((x) => x.screen === "measure-request" && x.state === state).url); await page.waitForTimeout(900); };
  await open("step-width");
  const o = out[key]["step-width"] = {
    img: await rc(page, ".wg__img"), tile1: await rc(page, "[data-testid=width-tile-under-1-2m]"), nextBar: await rc(page, "[data-testid=next-step]"),
  };
  const bar = await page.evaluate(() => { const b = document.querySelector("[data-testid=next-step]"); let e = b; while (e && getComputedStyle(e).position !== "fixed" && getComputedStyle(e).position !== "sticky") e = e.parentElement; if (!e) return null; const r = e.getBoundingClientRect(); return { y: r.y, h: r.height }; });
  o.bottomBar = bar; o.tile1VisibleAboveBar = bar ? o.tile1.bottom <= bar.y : null;
  await page.screenshot({ path: `design/04-build/evidence/rv-181--measure-request--step-width--after-${key}.png` });
  for (const st of ["step-sidewall", "step-ceiling"]) {
    await open(st);
    const tiles = await page.$$eval("[data-testid$='-tile-both'],[data-testid^='sidewall-tile'],[data-testid^='ceiling-tile']", (es) => es.map((e) => e.getAttribute("data-testid")));
    const first = tiles[0];
    const r = out[key][st] = { firstTile: first, firstTitleX: await textX(page, `[data-testid=${first}]`), unsureTitleX: await textX(page, "[data-testid=dont-know]") };
    r.figure = await rc(page, `[data-testid=${first}] .stile__figure`);
    r.unsureIconBox = await rc(page, "[data-testid=dont-know] .stile__icon");
    r.unsureIconImg = await rc(page, "[data-testid=dont-know] .stile__icon > *");
    r.iconCenterX = r.unsureIconImg.x + r.unsureIconImg.w / 2; r.figureCenterX = r.figure.x + r.figure.w / 2;
    r.titleXMatch = r.firstTitleX === r.unsureTitleX;
    await page.screenshot({ path: `design/04-build/evidence/rv-180--measure-request--${st}--after-${key}.png` });
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync("design/04-build/evidence/rv-180-181--after.json", JSON.stringify(out, null, 1));
console.log(JSON.stringify(out, null, 1));
