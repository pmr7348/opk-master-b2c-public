// 눌리는 영역 확인 — 보이는 크기가 40 미만인 조작(SEED 인라인 배너 링크 · [변경] 버튼 · 필터 칩)이 ::after 로 넓힌 영역에서 실제로 눌리는지
// 요소 위 · 아래 가장자리 바깥으로 1px 씩 elementFromPoint 로 찍어 그 요소(또는 안쪽)가 잡히는 만큼(위 · 아래)을 잰다. 결과: hit-check.json
import { chromium } from "playwright";
import fs from "node:fs";
const index = JSON.parse(fs.readFileSync("design/04-build/captures/index.json", "utf8"));
const base = "http://localhost:5412";
const cases = [
  ["/order-detail?state=issue-reported", "view-issue-result"],
  ["/measure-payment?state=default", "payment-method-select"],
  ["/wallet?state=default", "history-chip-compensation"],
  ["/wallet?state=default", "withdraw-refund"],
];
const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
const out = [];
for (const [url, id] of cases) {
  await page.goto(base + url);
  await page.waitForTimeout(900);
  const r = await page.evaluate((id) => {
    const el = document.querySelector(`[data-testid="${id}"]`);
    el.scrollIntoView({ block: "center" });
    const b = el.getBoundingClientRect();
    const x = b.left + b.width / 2;
    const hit = (y) => { const h = document.elementFromPoint(x, y); return !!h && (el === h || el.contains(h)); };
    let up = 0;
    while (up < 20 && hit(b.top - (up + 1))) up += 1;
    let down = 0;
    while (down < 20 && hit(b.bottom + (down + 1))) down += 1;
    return { visible: { w: Math.round(b.width), h: Math.round(b.height) }, extendUp: up, extendDown: down, insideHit: hit(b.top + b.height / 2), effectiveH: Math.round(b.height + up + down) };
  }, id);
  out.push({ route: url, id, ...r });
}
await browser.close();
fs.writeFileSync("design/04-build/evidence/hit-check.json", JSON.stringify({ codeHash: index.codeHash, cases: out }, null, 1));
console.log(JSON.stringify(out));
