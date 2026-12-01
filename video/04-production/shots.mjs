// 앱 화면을 영상용으로 다시 찍는다 (390×844 · 3배 선명도 · Pretendard 적용).
// 실행: node shots.mjs   (개발 서버 http://localhost:5412 이 켜져 있어야 함)
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const BASE = process.env.BASE_URL ?? "http://localhost:5412";
const font = fs.readFileSync(path.join(here, "node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2")).toString("base64");
const fontCss = `@font-face{font-family:"Pretendard Variable";font-weight:45 920;font-style:normal;src:url(data:font/woff2;base64,${font}) format("woff2-variations");}`;

// [파일 이름, 주소, 세로 스크롤(px, 선택)]
const SHOTS = [
  ["q-door-0", "/measure-request?state=default"],
  ["q-place", "/measure-request?state=step-place"],
  ["q-place-1", "/measure-request?state=step-place", 0, ["거실-주방"]],
  ["q-width-1", "/measure-request?state=step-width", 0, ["1.2~2m"]],
  ["schedule-1", "/measure-request?state=schedule", 0, ["20"]],
  ["schedule-2", "/measure-request?state=schedule", 0, ["20", "오전"]],
  ["q-door", "/measure-request?state=door-picked"],
  ["q-width", "/measure-request?state=step-width"],
  ["estimate", "/measure-request?state=estimate"],
  ["schedule", "/measure-request?state=schedule"],
  ["measure-scheduled", "/order-detail?state=measure-scheduled"],
  ["quote", "/quote-checkout?state=default"],
  ["quote-2", "/quote-checkout?state=default", 1150],
  ["production", "/order-detail?state=production"],
  ["schedule-confirmed", "/order-detail?state=schedule-confirmed"],
  ["done", "/order-detail?state=done"],
  ["home", "/home?state=logged-out"],
];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, locale: "ko-KR", timezoneId: "Asia/Seoul", reducedMotion: "reduce" });
const page = await ctx.newPage();
for (const [name, url, scroll, taps] of SHOTS) {
  await page.goto(BASE + url, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: fontCss });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(900);
  for (const label of taps ?? []) {
    const hit = page.getByText(label, { exact: true }).first();
    if (await hit.count()) { await hit.click(); await page.waitForTimeout(500); } else console.log("  (누를 곳 없음)", label);
  }
  if (scroll) await page.evaluate((y) => { const els=[document.scrollingElement, ...document.querySelectorAll("*")].filter(e=>e && e.scrollHeight>e.clientHeight+50 && ["auto","scroll"].includes(getComputedStyle(e).overflowY) || e===document.scrollingElement); els.forEach(e=>e.scrollTo(0,y)); }, scroll);
  await page.screenshot({ path: path.join(here, "shots", `${name}.png`) });
  await page.screenshot({ path: path.join(here, "shots", `${name}--full.png`), fullPage: true });
  console.log("shot", name);
}
await browser.close();
