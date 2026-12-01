// 라운드 12 측정 · e2e — 도어 타일 짜임 · 목록 줄 오른쪽 끝 · 사례 → 의뢰 · 후기 공개 → 철회 · rv-94~97 · wr-52
// 결과: round12-checks.json. 실행: node design/04-build/evidence/round12-checks.mjs (개발 서버 5412 · 프로젝트 루트에서)
import { chromium } from "playwright";
import fs from "node:fs";

const OUT = "design/04-build/evidence";
const routes = JSON.parse(fs.readFileSync("design/04-build/routes.json", "utf8"));
const base = routes.baseUrl;
const browser = await chromium.launch();
const result = { when: new Date().toISOString() };
const open = async (w, h, url) => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(String(e)));
  await page.goto(`${base}${url}`);
  await page.waitForTimeout(1100);
  return { ctx, page };
};
const rr = (x) => Math.round(x * 10) / 10;

/* ① 도어 타일 짜임 */
result.doorTiles = {};
for (const w of [360, 390, 430]) {
  const { ctx, page } = await open(w, 844, "/measure-request?state=default");
  result.doorTiles[w] = await page.evaluate(() => {
    const tiles = [...document.querySelectorAll(".stile--choice")];
    const rows = tiles.map((el) => {
      const b = el.getBoundingClientRect();
      const off = (sel) => {
        const n = el.querySelector(sel);
        if (!n) return null;
        return Math.round((n.getBoundingClientRect().top - b.top) * 10) / 10;
      };
      const lines = (sel) => {
        const n = el.querySelector(sel);
        if (!n) return null;
        return Math.round(n.getBoundingClientRect().height / parseFloat(getComputedStyle(n).lineHeight));
      };
      return { id: el.getAttribute("data-testid"), height: Math.round(b.height * 10) / 10, icon: off(".stile__icon"), iconSize: el.querySelector(".stile__icon")?.getBoundingClientRect().width, title: off(".stile__title"), alias: off(".stile__alias"), desc: off(".stile__desc"), titleLines: lines(".stile__title"), descLines: lines(".stile__desc"), aliasGapToDesc: (() => { const a = el.querySelector(".stile__alias"), d = el.querySelector(".stile__desc"); return a && d ? Math.round((d.getBoundingClientRect().top - a.getBoundingClientRect().bottom) * 10) / 10 : null; })() };
    });
    const wide = document.querySelector(".stile--wide");
    const wi = wide?.querySelector(".stile__icon")?.getBoundingClientRect();
    const uniq = (k) => [...new Set(rows.map((r) => r[k]))];
    return { count: rows.length, heights: uniq("height"), iconTop: uniq("icon"), titleTop: uniq("title"), aliasTop: uniq("alias"), descTop: uniq("desc"), maxDescLines: Math.max(...rows.map((r) => r.descLines)), maxTitleLines: Math.max(...rows.map((r) => r.titleLines)), aliasGap: uniq("aliasGapToDesc"), iconSizes: uniq("iconSize"), wideIcon: wi ? [wi.width, wi.height] : null, rows };
  });
  await page.screenshot({ path: `${OUT}/round12--door-tiles-${w}.png`, fullPage: true });
  await ctx.close();
}

/* ② 목록 줄 오른쪽 끝 */
const lists = [
  { name: "deposit.deprow", url: "/deposit?state=default", rows: ".deprow", right: ".deprow__right", chev: ".deprow__chev" },
  { name: "wallet.histrow", url: "/wallet?state=default", rows: ".histrow", right: ".histrow__amount" },
  { name: "my-orders.finished.badge", url: "/my-orders?state=finished", rows: ".orderrow", right: ".orderrow__badge", chev: ".orderrow__chev" },
  { name: "my-orders.active.chev", url: "/my-orders?state=default", rows: ".orderrow", chev: ".orderrow__chev" },
  { name: "my.menurow", url: "/my?state=default", rows: ".menurow", right: ".menurow__value", chev: ".menurow__chev" },
  { name: "order-detail.helprow", url: "/order-detail?state=done", rows: ".helprow", chev: ".helprow__chevron" },
  { name: "order-detail.payment AmountRows", url: "/order-detail?state=done", rows: "[data-testid=payment-list] .ar__row", right: ".ar__value" },
  { name: "quote-checkout.AmountRows", url: "/quote-checkout?state=default", rows: ".ar__row", right: ".ar__value" },
  { name: "notification-settings.setrow", url: "/notification-settings?state=default", rows: ".setrow", right: ".seed-switchmark__root, [class*=switchmark__root]" },
];
result.lists = {};
for (const w of [360, 390]) {
  for (const L of lists) {
    const { ctx, page } = await open(w, 844, L.url);
    const m = await page.evaluate(({ rows, right, chev }) => {
      const out = [];
      for (const el of document.querySelectorAll(rows)) {
        const rowR = el.getBoundingClientRect().right;
        const r = right ? el.querySelector(right)?.getBoundingClientRect().right : null;
        const c = chev ? el.querySelector(chev)?.getBoundingClientRect().right : null;
        out.push({ right: r == null ? null : Math.round(r * 10) / 10, chev: c == null ? null : Math.round(c * 10) / 10, rowRight: Math.round(rowR * 10) / 10 });
      }
      return out;
    }, L);
    const spread = (k) => {
      const v = m.map((x) => x[k]).filter((x) => x != null);
      return v.length ? rr(Math.max(...v) - Math.min(...v)) : null;
    };
    (result.lists[L.name] ??= {})[w] = { rows: m.length, rightSpread: spread("right"), chevSpread: spread("chev"), samples: m.slice(0, 4) };
    await ctx.close();
  }
}

/* ③ 사례 → 의뢰 */
{
  const { ctx, page } = await open(390, 844, "/home?state=default");
  const out = {};
  const badge = await page.locator("[data-testid^=case-example-badge-]").count();
  out.exampleBadgeCount = badge;
  await page.click('[data-testid="case-1"]');
  await page.waitForSelector('[data-testid="case-detail-sheet"]');
  await page.waitForTimeout(500);
  out.sheetPhotos = await page.evaluate(() => {
    const el = document.querySelector('[data-testid="case-detail-photos"]');
    return { count: el.children.length, scrollW: el.scrollWidth, clientW: el.clientWidth, dots: !!document.querySelector('[data-testid="case-detail-page-dots"]'), photoW: Math.round(el.children[0].getBoundingClientRect().width), snap: getComputedStyle(el).scrollSnapType };
  });
  await page.evaluate(() => { const el = document.querySelector('[data-testid="case-detail-photos"]'); el.scrollTo({ left: el.children[0].getBoundingClientRect().width + 8 }); });
  await page.waitForTimeout(500);
  out.dotNowAfterSwipe = await page.getAttribute('[data-testid="case-detail-page-dots"]', "aria-valuenow");
  out.sheetText = await page.innerText('[data-testid="case-detail-sheet"]');
  await page.screenshot({ path: `${OUT}/round12--case-detail-sheet.png` });
  await page.click('[data-testid="case-detail-start"]');
  await page.waitForTimeout(900);
  out.afterStart = { url: page.url(), body: (await page.innerText("main")).slice(0, 80), checked: await page.evaluate(() => document.querySelector(".stile:has(input:checked)")?.getAttribute("data-testid")) };
  out.errors = page.errors;
  result.caseToRequest = out;
  await ctx.close();
  // 예시 사례 (case-2) 시트
  const b = await open(390, 844, "/home?state=default");
  await b.page.click('[data-testid="case-2"]');
  await b.page.waitForSelector('[data-testid="case-detail-sheet"]');
  await b.page.waitForTimeout(400);
  result.exampleSheet = (await b.page.innerText('[data-testid="case-detail-sheet"]')).replace(/\s+/g, " ");
  await b.page.screenshot({ path: `${OUT}/round12--case-detail-sheet-example.png` });
  await b.ctx.close();
  // 눌림 모양
  const c = await open(390, 844, "/home?state=default");
  const box = await c.page.locator('[data-testid="case-1"]').boundingBox();
  await c.page.mouse.move(box.x + 20, box.y + 20);
  await c.page.mouse.down();
  await c.page.waitForTimeout(300);
  result.casePressed = await c.page.evaluate(() => { const s = getComputedStyle(document.querySelector('[data-testid="case-1"]')); return { scale: s.scale, bg: s.backgroundColor, tag: document.querySelector('[data-testid="case-1"]').tagName }; });
  await c.page.mouse.up();
  await c.ctx.close();
}

/* ④ 후기 공개 → 철회 */
{
  const { ctx, page } = await open(390, 844, "/completion-review?state=review");
  const out = {};
  await page.click('[data-testid="star-5"]');
  await page.click('[data-testid="showcase-consent"]');
  await page.waitForTimeout(400);
  out.pickerBefore = await page.evaluate(() => ({ items: document.querySelectorAll(".showpick__item").length, cols: getComputedStyle(document.querySelector(".showpick__grid")).gridTemplateColumns, hintColor: getComputedStyle(document.querySelector('[data-testid="showcase-photo-hint"]')).color, empty: !!document.querySelector('[data-testid="showcase-photo-empty"]'), scope: document.querySelector('[data-testid="showcase-scope-note"]')?.textContent }));
  await page.screenshot({ path: `${OUT}/round12--review-picker-0.png`, fullPage: true });
  await page.click('[data-testid="showcase-photo-1"]');
  await page.click('[data-testid="showcase-photo-2"]');
  await page.waitForTimeout(300);
  out.pickerAfter = await page.evaluate(() => ({ checkedCount: document.querySelectorAll(".showpick__item:has(input:checked)").length, checkVisible: [...document.querySelectorAll(".showpick__item:has(input:checked) .showpick__check")].map((e) => getComputedStyle(e).display), hintColor: getComputedStyle(document.querySelector('[data-testid="showcase-photo-hint"]')).color, boxShadow: getComputedStyle(document.querySelector(".showpick__item:has(input:checked)"), "::after").boxShadow }));
  await page.screenshot({ path: `${OUT}/round12--review-picker-2.png`, fullPage: true });
  await page.click('[data-testid="privacy-guide-link"]');
  await page.waitForSelector('[data-testid="privacy-guide-sheet"]');
  await page.waitForTimeout(500);
  out.privacyRows = (await page.locator('[data-testid="privacy-guide-rows"] li').count());
  await page.screenshot({ path: `${OUT}/round12--privacy-guide-sheet.png` });
  await page.click('[data-testid="privacy-guide-close"]');
  await page.waitForTimeout(500);
  await page.fill('[data-testid="review-text"]', "문이 부드럽게 열려서 좋아요");
  await page.click('[data-testid="submit-review"]');
  await page.waitForSelector('[data-testid="review-submitted-toast"]', { timeout: 4000 });
  out.toast1 = await page.innerText('[data-testid="review-submitted-toast"]');
  await page.screenshot({ path: `${OUT}/round12--review-submitted-toast.png` });
  await page.waitForSelector('[data-testid="my-review-card"]', { timeout: 8000 });
  await page.waitForTimeout(500);
  out.pending = await page.evaluate(() => ({ url: location.pathname, badge: document.querySelector('[data-testid="review-visibility-badge"]')?.textContent, note: document.querySelector('[data-testid="review-visibility-note"]')?.textContent, text: document.querySelector('[data-testid="my-review-text"]')?.textContent, photos: document.querySelectorAll('[data-testid="my-review-photos"] > div').length, unpublish: !!document.querySelector('[data-testid="unpublish-case"]'), title: document.querySelector('[data-testid="state-title"], h1')?.textContent }));
  await page.locator('[data-testid="my-review-card"]').scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${OUT}/round12--my-review-pending.png` });
  await page.click('[data-testid="unpublish-case"]');
  await page.waitForSelector('[data-testid="unpublish-confirm-dialog"]');
  await page.waitForTimeout(400);
  out.dialogText = (await page.innerText('[data-testid="unpublish-confirm-dialog"]')).replace(/\s+/g, " ");
  out.dialogOrder = await page.evaluate(() => { const a = document.querySelector('[data-testid="unpublish-cancel"]').getBoundingClientRect(), b = document.querySelector('[data-testid="unpublish-confirm"]').getBoundingClientRect(); return { cancelTop: Math.round(a.top), confirmTop: Math.round(b.top), confirmClass: document.querySelector('[data-testid="unpublish-confirm"]').className.match(/variant_\w+/)?.[0] }; });
  await page.screenshot({ path: `${OUT}/round12--unpublish-dialog.png` });
  await page.click('[data-testid="unpublish-confirm"]');
  await page.waitForSelector('[data-testid="unpublished-toast"]', { timeout: 4000 });
  out.toast2 = await page.innerText('[data-testid="unpublished-toast"]');
  await page.waitForTimeout(700);
  out.privateAfter = await page.evaluate(() => ({ badge: document.querySelector('[data-testid="review-visibility-badge"]')?.textContent, reason: document.querySelector('[data-testid="review-private-reason"]')?.textContent, unpublish: !!document.querySelector('[data-testid="unpublish-case"]') }));
  out.errors = page.errors;
  result.reviewFlow = out;
  await ctx.close();
}
/* ④-b 후기: 동의 안 함 · 동의 + 0장 */
for (const [name, steps] of [["noConsent", []], ["consentNoPhoto", ["showcase-consent"]]]) {
  const { ctx, page } = await open(390, 844, "/completion-review?state=review");
  await page.click('[data-testid="star-5"]');
  for (const s of steps) await page.click(`[data-testid="${s}"]`);
  await page.click('[data-testid="submit-review"]');
  await page.waitForSelector('[data-testid="review-private-saved-toast"]', { timeout: 4000 });
  const toastText = await page.innerText('[data-testid="review-private-saved-toast"]');
  await page.waitForSelector('[data-testid="my-review-card"]', { timeout: 8000 });
  await page.waitForTimeout(400);
  (result.reviewBranches ??= {})[name] = { toastText, badge: await page.textContent('[data-testid="review-visibility-badge"]'), reason: await page.textContent('[data-testid="review-private-reason"]'), unpublish: await page.locator('[data-testid="unpublish-case"]').count() };
  await ctx.close();
}
/* ④-c 3상태 직접 열기 */
for (const st of ["done-review-pending", "done-review-published", "done-review-private", "done"]) {
  const { ctx, page } = await open(390, 844, `/order-detail?state=${st}`);
  result[`od_${st}`] = await page.evaluate(() => ({ card: !!document.querySelector('[data-testid="my-review-card"]'), badge: document.querySelector('[data-testid="review-visibility-badge"]')?.textContent, reason: document.querySelector('[data-testid="review-private-reason"]')?.textContent, unpublish: !!document.querySelector('[data-testid="unpublish-case"]'), headTitleRight: (() => { const h = document.querySelector(".myreview__head"); if (!h) return null; const t = h.querySelector(".myreview__title").getBoundingClientRect(), b = h.querySelector(".myreview__badge").getBoundingClientRect(); return { badgeRight: Math.round(b.right), titleRight: Math.round(t.right), sameLine: Math.abs(t.top - b.top) < 20 }; })() }));
  await page.screenshot({ path: `${OUT}/round12--od-${st}.png`, fullPage: true });
  await ctx.close();
}

/* ⑤ 후보 지적 */
{
  // rv-94 환불 실패 시트 — 예금주 입력칸이 Callout 에 가려지는지
  const { ctx, page } = await open(390, 844, "/wallet?state=refund-error");
  const m = await (async () => {
    // 겹침 열기
    const r = routes.routes.find((x) => x.screen === "wallet" && x.state === "refund-error");
    const ov = r.overlays?.[0];
    for (const s of ov?.open.steps ?? []) {
      if (s.click) await page.click(`[data-testid="${s.click}"]`);
      if (s.fill) await page.fill(`[data-testid="${s.fill}"]`, s.value);
      await page.waitForTimeout(200);
    }
    await page.waitForTimeout(700);
    return page.evaluate(() => {
      const h = document.querySelector('[data-testid="account-holder-input"]').getBoundingClientRect();
      const c = document.querySelector('[data-testid="refund-error-message"]').getBoundingClientRect();
      const body = document.querySelector('[data-testid="refund-account-sheet"] [class*="bottom-sheet__body"]');
      return { holderTop: Math.round(h.top), holderBottom: Math.round(h.bottom), calloutTop: Math.round(c.top), covered: Math.round(h.bottom - c.top), bodyOverflow: getComputedStyle(body).overflow };
    });
  })();
  result.rv94 = m;
  await page.screenshot({ path: `${OUT}/round12--rv94-refund-error-sheet.png` });
  await ctx.close();
}
{
  // rv-95 휴대폰 인증 단계 라벨 x ↔ 시트 제목 x
  const { ctx, page } = await open(390, 844, "/login-start?state=default");
  const r = routes.routes.find((x) => x.screen === "login-start" && x.state === "default");
  const ov = r.overlays.find((o) => o.id === "phone-sms-verify-sheet");
  for (const s of ov.open.steps) {
    if (s.click) await page.click(`[data-testid="${s.click}"]`);
  }
  await page.waitForSelector(`[data-testid="${ov.open.waitFor}"]`);
  await page.waitForTimeout(600);
  result.rv95 = await page.evaluate(() => {
    const l = document.querySelector(".lstep__label").getBoundingClientRect();
    const title = document.querySelector('[data-testid="sms-verify-sheet"] [class*="bottom-sheet__title"]').getBoundingClientRect();
    return { labelLeft: Math.round(l.left * 10) / 10, titleLeft: Math.round(title.left * 10) / 10, labelText: document.querySelector(".lstep__label").textContent };
  });
  await page.screenshot({ path: `${OUT}/round12--rv95-phone-sheet.png` });
  await ctx.close();
}
{
  // rv-96 completion-review 문제 접수 뒤 안내 — 톤
  const { ctx, page } = await open(390, 844, "/completion-review?state=default");
  await page.click('[data-testid="report-issue"]');
  await page.waitForTimeout(500);
  await page.click('[data-testid="issue-reason-malfunction"]');
  await page.click('[data-testid="submit-issue"]');
  await page.waitForSelector('[data-testid="issue-reported-callout"]', { timeout: 4000 });
  await page.waitForTimeout(500);
  result.rv96 = await page.evaluate(() => { const el = document.querySelector('[data-testid="issue-reported-callout"]'); return { tag: el.tagName, className: el.className, bg: getComputedStyle(el).backgroundColor, hasCallout: !!el.closest('[class*="seed-callout"]'), text: el.innerText.replace(/\s+/g, " ") }; });
  await page.screenshot({ path: `${OUT}/round12--rv96-issue-reported.png` });
  await ctx.close();
}
for (const [screen, url] of [["measure-payment", "/measure-payment?state=error"], ["as-request", "/as-request?state=pay-error"]]) {
  const { ctx, page } = await open(390, 844, url);
  (result.rv97 ??= {})[screen] = await page.evaluate(() => { const i = document.querySelector('[data-testid="exception-icon"]').getBoundingClientRect(); const t = document.querySelector('[data-testid="exception-title"]').getBoundingClientRect(); return { iconTop: Math.round(i.top), iconSize: Math.round(i.width), titleTop: Math.round(t.top), hasFill: !!document.querySelector('[data-testid="exception-fill"]') }; });
  await page.screenshot({ path: `${OUT}/round12--rv97-${screen}.png` });
  await ctx.close();
}
for (const [w, h] of [[390, 844], [360, 780]]) {
  const { ctx, page } = await open(w, h, "/measure-request?state=confirm");
  (result.wr52 ??= {})[`${w}x${h}`] = await page.evaluate(() => { const n = document.querySelector('[data-testid="submit-notice"]').getBoundingClientRect(); const bar = document.querySelector('[data-testid="submit-request"]').closest("[class*=bottom-action]") ?? document.querySelector('[data-testid="submit-request"]'); return { noticeTop: Math.round(n.top), noticeBottom: Math.round(n.bottom), barTop: Math.round(bar.getBoundingClientRect().top), scrollY: window.scrollY }; });
  await page.screenshot({ path: `${OUT}/round12--wr52-${w}.png` });
  await ctx.close();
}

fs.writeFileSync(`${OUT}/round12-checks.json`, JSON.stringify(result, null, 1));
await browser.close();
console.log("done");
