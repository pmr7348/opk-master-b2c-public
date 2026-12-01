// wr-52 — measure-request.confirm: 맨 아래까지 스크롤했을 때 안내 상자(submit-notice)가 하단 고정 행동 영역에 가려지지 않는지 (360 · 390). 결과: confirm-notice-check.json
import { chromium } from "playwright";
import fs from "node:fs";
const index = JSON.parse(fs.readFileSync("design/04-build/captures/index.json", "utf8"));
const browser = await chromium.launch();
const out = [];
for (const w of [360, 390]) {
  const page = await (await browser.newContext({ viewport: { width: w, height: 780 } })).newPage();
  await page.goto("http://localhost:5412/measure-request?state=confirm");
  await page.waitForTimeout(1000);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(300);
  const r = await page.evaluate(() => {
    const n = document.querySelector('[data-testid="submit-notice"]').getBoundingClientRect();
    const bar = document.querySelector('[data-testid="bottom-action-area"]').getBoundingClientRect();
    return { noticeTop: Math.round(n.top), noticeBottom: Math.round(n.bottom), barTop: Math.round(bar.top), hidden: n.bottom > bar.top + 1 };
  });
  out.push({ width: w, ...r });
  await page.context().close();
}
await browser.close();
fs.writeFileSync("design/04-build/evidence/confirm-notice-check.json", JSON.stringify({ codeHash: index.codeHash, widths: out }, null, 1));
console.log(JSON.stringify(out));
