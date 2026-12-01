// ui-18 — measure-payment 의뢰 요약 한 줄이 가운뎃점에서 줄이 시작하지 않는지 (360 · 390 · 430). 결과: summary-line-check.json
import { chromium } from "playwright";
import fs from "node:fs";
const index = JSON.parse(fs.readFileSync("design/04-build/captures/index.json", "utf8"));
const browser = await chromium.launch();
const out = [];
for (const w of [360, 390, 430]) {
  const page = await (await browser.newContext({ viewport: { width: w, height: 844 } })).newPage();
  await page.goto("http://localhost:5412/measure-payment?state=default");
  await page.waitForTimeout(1000);
  const r = await page.evaluate(() => {
    const el = document.querySelector('[data-testid="request-summary"]');
    const spans = [...el.querySelectorAll(".nb")];
    const lines = [];
    for (const s of spans) {
      const b = s.getBoundingClientRect();
      const top = Math.round(b.top);
      let l = lines.find((x) => x.top === top);
      if (!l) lines.push((l = { top, parts: [] }));
      l.parts.push(s.textContent);
    }
    return { lines: lines.map((l) => l.parts.join(" ")), startsWithDot: lines.some((l) => l.parts[0].trim().startsWith("·")), lineCount: lines.length };
  });
  out.push({ width: w, ...r });
  await page.context().close();
}
await browser.close();
fs.writeFileSync("design/04-build/evidence/summary-line-check.json", JSON.stringify({ codeHash: index.codeHash, widths: out }, null, 1));
console.log(JSON.stringify(out));
