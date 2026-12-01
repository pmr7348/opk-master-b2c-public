// v3 수정 라운드(라운드 10) 확인 — rv-86 · 87 · 89 · 90 · 91 · 84/85 를 Playwright 로 잰다 → rv-checks.json
// 실행: node design/04-build/evidence/rv-checks.mjs (개발 서버 5412 · 프로젝트 루트)
import { chromium } from "playwright";
import fs from "node:fs";
const BASE = "http://localhost:5412";
const routes = JSON.parse(fs.readFileSync("design/04-build/routes.json", "utf8")).routes;
const content = JSON.parse(fs.readFileSync("design/03-rules/content.json", "utf8"));
const T = (page, id) => page.locator(`[data-testid="${id}"]`);
const out = {};
const errors = [];
const browser = await chromium.launch();

async function open(page, screen, state, overlayId) {
  const r = routes.find((x) => x.screen === screen && x.state === state);
  await page.goto(BASE + r.url);
  if (overlayId) {
    const o = r.overlays.find((x) => x.id === overlayId);
    for (const s of o.open.steps) {
      if (s.click) await T(page, s.click).click();
      if (s.fill !== undefined && s.fill) await T(page, s.fill).fill(s.value);
    }
    await T(page, o.open.waitFor).waitFor();
  } else await page.waitForTimeout(600);
}
const rect = (page, sel) =>
  page.evaluate((s) => {
    const e = document.querySelector(s);
    if (!e) return null;
    const r = e.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height, right: r.right, bottom: r.bottom };
  }, sel);
const lum = (c) => {
  const v = c.map((n) => {
    n /= 255;
    return n <= 0.03928 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
};
const rgb = (s) => s.match(/[\d.]+/g).slice(0, 3).map(Number);
const ratio = (a, b) => {
  const [x, y] = [lum(rgb(a)), lum(rgb(b))].sort((p, q) => q - p);
  return +((x + 0.05) / (y + 0.05)).toFixed(2);
};
const nb = (s) => s.replace(/ /g, "<NBSP>");

for (const w of [360, 390, 430, 520]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 844 } });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(`${w} ${e.message}`));
  const R = (out[w] = {});
  // rv-89
  await open(page, "login-start", "error");
  const retry = await rect(page, '[data-testid="retry-login"]');
  const callout = await rect(page, '[data-testid="login-error"]');
  const browse = await rect(page, '[data-testid="browse-around"]');
  const kakao = await rect(page, '[data-testid="login-kakao"]');
  const doc = await page.evaluate(() => {
    const b = document.querySelector('[data-testid="retry-login"]');
    return { scrollH: document.documentElement.scrollHeight, inner: innerHeight, variant: b.className.match(/variant_\w+/)[0], size: b.className.match(/size_\w+/)[0] };
  });
  R["rv-89"] = { retry, calloutBottom: callout.bottom, gapToCallout: retry.y - callout.bottom, retryWidthEqCallout: Math.abs(retry.w - callout.w) < 1, kakaoY: kakao.y, browseBottom: browse.bottom, ...doc, scroll0: doc.scrollH <= doc.inner };

  const gaps = {};
  const stepGap = async (name) => {
    gaps[name] = await page.evaluate(() => {
      const l = document.querySelector('[data-testid="signup-step-indicator"] .lstep__label');
      const c = document.querySelector('[data-testid="sheet-close"]');
      const lr = l.getBoundingClientRect();
      const cr = c.getBoundingClientRect();
      return { labelRight: lr.right, closeLeft: cr.left, gap: cr.left - lr.right, text: l.textContent };
    });
  };
  const reason = async (name, id, btnId) => {
    gaps[name] = await page.evaluate(
      ({ id, btnId }) => {
        const e = document.querySelector(`[data-testid="${id}"]`);
        const b = document.querySelector(`[data-testid="${btnId}"]`);
        const cs = getComputedStyle(e);
        const er = e.getBoundingClientRect();
        const br = b.getBoundingClientRect();
        const title = document.querySelector('[class*="bottom-sheet__title"]');
        return { textAlign: cs.textAlign, fontSize: cs.fontSize, color: cs.color, gapToButton: br.top - er.bottom, left: er.left, buttonLeft: br.left, titleLeft: title ? title.getBoundingClientRect().left : null, lines: Math.round(er.height / parseFloat(cs.lineHeight)), text: e.textContent };
      },
      { id, btnId },
    );
  };
  await open(page, "login-start", "default", "signup-name-sheet");
  await stepGap("name");
  await T(page, "signup-name-input").fill("");
  await reason("name-empty-reason", "name-empty-reason", "name-confirm-start");
  await open(page, "login-start", "default", "phone-terms-sheet");
  await stepGap("terms-phone");
  await reason("terms-required-hint", "terms-required-hint", "terms-next");
  await open(page, "login-start", "default", "signup-terms-sheet");
  await stepGap("terms-kakao");
  await page.goto(BASE + "/login-start?state=default");
  await T(page, "login-phone").click();
  await T(page, "sms-phone-input").fill("01012345678");
  await reason("sms-consent-reason", "sms-consent-reason", "sms-send-code");
  await stepGap("phone-number");
  await T(page, "sms-phone-consent").click();
  await T(page, "sms-send-code").click();
  await T(page, "sms-code-input").waitFor();
  await stepGap("code");
  R["rv-86"] = Object.fromEntries(Object.entries(gaps).filter(([k]) => ["name", "terms-phone", "terms-kakao", "phone-number", "code"].includes(k)));
  R["rv-91"] = Object.fromEntries(Object.entries(gaps).filter(([k]) => ["name-empty-reason", "terms-required-hint", "sms-consent-reason"].includes(k)));
  await ctx.close();
}

// rv-87 : 저장 중 입력칸 (390)
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  out["rv-87"] = {};
  for (const screen of ["login-start", "measure-payment"]) {
    await open(page, screen, "name-saving", "signup-name-sheet-saving");
    const input = T(page, "signup-name-input");
    const before = await input.inputValue();
    let action = "typed";
    try {
      await input.click({ timeout: 2000 });
      await page.keyboard.type("XYZ");
    } catch (e) {
      action = "click-blocked";
    }
    const after = await input.inputValue();
    const info = await page.evaluate(() => {
      const i = document.querySelector('[data-testid="signup-name-input"]');
      const root = i.closest(".name-field");
      const ci = getComputedStyle(i);
      const cr = getComputedStyle(root);
      return { readOnlyProp: i.readOnly, disabledProp: i.disabled, color: ci.color, inputBg: ci.backgroundColor, rootBg: cr.backgroundColor, cursor: ci.cursor, rootCursor: cr.cursor, rootBorder: cr.borderTopWidth + " " + cr.borderTopStyle + " " + cr.borderTopColor, rootBoxShadow: cr.boxShadow, rootClass: root.className };
    });
    const face = info.inputBg === "rgba(0, 0, 0, 0)" ? info.rootBg : info.inputBg;
    out["rv-87"][screen] = { valueBefore: before, afterTyping: after, unchanged: before === after, action, ...info, contrast: ratio(info.color, face) };
    await page.screenshot({ path: `design/04-build/evidence/rv-87--${screen}--name-saving--after.png` });
  }
  await ctx.close();
}

// rv-90 : measure-payment 맥락 문구
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  const D = content.screens["measure-payment"].default;
  out["rv-90"] = {};
  await open(page, "measure-payment", "default", "login-method-sheet");
  const mt = await page.locator('[data-testid="login-method-sheet"] [class*="title"]').first().innerText();
  out["rv-90"].methodTitle = { shown: mt, expected: D["signup-method-sheet-title"], ok: mt === D["signup-method-sheet-title"] };
  await open(page, "measure-payment", "default", "signup-name-sheet");
  const btn = await T(page, "name-confirm-start").innerText();
  const desc = await page.locator('[data-testid="signup-name-sheet"] [class*="description"]').first().innerText();
  await T(page, "signup-name-input").fill("");
  const reason = await T(page, "name-empty-reason").innerText();
  out["rv-90"].name = {
    description: { shown: desc, expected: D["signup-name-sheet-description"], ok: desc === D["signup-name-sheet-description"] },
    button: { shown: btn, expected: D["signup-complete"], ok: btn === D["signup-complete"] },
    reason: { shown: reason, expected: D["name-input-error"], ok: reason === D["name-input-error"] },
  };
  await open(page, "login-start", "default", "signup-name-sheet");
  out["rv-90"].loginStartKeepsCommon = { button: await T(page, "name-confirm-start").innerText(), expected: content.common["login.complete"] };
  await ctx.close();
}

// rv-84 · 85 : content.json 의 U+00A0 가 화면에 그대로 (정규화 없음)
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  const flat = [];
  (function w(o, p) {
    for (const [k, v] of Object.entries(o)) typeof v === "object" ? w(v, p + "." + k) : typeof v === "string" && / /.test(v) && flat.push([p + "." + k, v]);
  })(content.screens, "screens");
  const re = /기사님이? |단순 변심|시도해 주세요|다시 시도/;
  const cands = flat.filter(([, v]) => re.test(v));
  const checks = [];
  // 같은 화면 · 상태의 기본 화면 + 겹침 화면을 차례로 열어 글자가 DOM 에 nbsp 그대로 들어 있는지 본다
  for (const [key, val] of cands) {
    const [, screen, state] = key.split(".");
    const r = routes.find((x) => x.screen === screen && x.state === state);
    if (!r) { checks.push({ key, skipped: "routes 에 없는 상태" }); continue; }
    const places = [null, ...(r.overlays ?? []).map((o) => o.id)];
    let found = null;
    for (const ov of places) {
      try {
        await open(page, screen, state, ov);
        await page.waitForTimeout(300);
        const norm = (x) => x.replace(/[ \t\r\n]+/g, " ").replace(/⁠/g, "");
        const text = norm(await page.evaluate(() => document.body.innerText));
        if (text.includes(norm(val))) { found = ov ?? "(기본 화면)"; break; }
      } catch (e) { /* 이 겹침은 못 열었다 */ }
    }
    checks.push({ key, expect: nb(val), inDom: found !== null, where: found });
  }
  out["rv-84-85"] = { nbspStringsInContent: flat.length, candidateCount: cands.length, checks };
  await ctx.close();
}
out.pageErrors = errors;
fs.writeFileSync("design/04-build/evidence/rv-checks.json", JSON.stringify(out, null, 1));
console.log("done pageErrors", errors.length);
await browser.close();
