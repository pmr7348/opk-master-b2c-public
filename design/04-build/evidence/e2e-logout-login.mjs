// 사용자 제보 버그 확인 — 로그아웃 → 로그인 → 이름 확인 [시작하기] → 홈 이동을 Playwright 로 끝까지 눌러 결과를 e2e-logout-login.json 에 남긴다
// 실행: node design/04-build/evidence/e2e-logout-login.mjs  (개발 서버 5412 · 프로젝트 루트에서)
import { chromium } from "playwright";
import fs from "node:fs";

const BASE = "http://localhost:5412";
const OUT = "design/04-build/evidence";
const log = [];
const T = (page, id) => page.locator(`[data-testid="${id}"]`);
const step = (scenario, name, data = {}) => log.push({ scenario, step: name, ...data });

async function snapshotButton(page, id) {
  const el = T(page, id);
  const box = await el.boundingBox();
  const hit = await page.evaluate(
    ({ id, x, y }) => {
      const btn = document.querySelector(`[data-testid="${id}"]`);
      const top = document.elementFromPoint(x, y);
      return { disabled: btn.disabled || btn.getAttribute("aria-disabled") === "true", topIsButton: !!top && btn.contains(top) };
    },
    { id, x: box.x + box.width / 2, y: box.y + box.height / 2 },
  );
  return { box: { w: Math.round(box.width), h: Math.round(box.height) }, ...hit };
}
const store = (page) => page.evaluate(() => ({ lastEntry: localStorage.getItem("opk.lastEntry"), onboardingSeen: localStorage.getItem("opk.onboardingSeen") }));

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

async function logout() {
  await page.goto(`${BASE}/my?state=default`);
  await T(page, "logout").click();
  await T(page, "logout-confirm").click();
  await page.waitForURL("**/login-start");
}
async function smsPhone(consent) {
  await T(page, "sms-phone-input").fill("01012345678");
  if (consent) await T(page, "sms-phone-consent").click();
  await T(page, "sms-send-code").click();
  await T(page, "sms-code-input").fill("123456");
  await T(page, "sms-verify-submit").click();
}

// A) 마이 → 로그아웃 → 로그인 시작 → 휴대폰 신규 → 이름 확인 → 홈
const A = "A 로그아웃 → 휴대폰 로그인";
await logout();
step(A, "로그아웃 확정 → 로그인 시작", { url: page.url(), ...(await store(page)) });
await T(page, "login-phone").click();
await T(page, "sms-verify-sheet").waitFor();
step(A, "휴대폰 번호 시트", { indicator: await T(page, "signup-step-indicator").innerText() });
await T(page, "sms-phone-input").fill("01012345678");
step(A, "동의 전 [인증번호 받기]", { disabled: await T(page, "sms-send-code").isDisabled(), reason: await T(page, "sms-consent-reason").innerText() });
await T(page, "sms-phone-consent").click();
await T(page, "sms-send-code").click();
await T(page, "sms-code-input").fill("123456");
await T(page, "sms-verify-submit").click();
await T(page, "signup-terms-sheet").waitFor();
step(A, "약관 시트", { indicator: await T(page, "signup-step-indicator").innerText() });
await T(page, "terms-agree-all").click();
await T(page, "terms-next").click();
await T(page, "signup-name-sheet").waitFor();
step(A, "이름 확인 시트 (이름 비어 있음)", { indicator: await T(page, "signup-step-indicator").innerText(), startButton: await snapshotButton(page, "name-confirm-start"), reason: await T(page, "name-empty-reason").innerText() });
await T(page, "signup-name-input").fill("김도현");
step(A, "이름 입력 뒤 [시작하기]", { startButton: await snapshotButton(page, "name-confirm-start") });
await page.screenshot({ path: `${OUT}/e2e-A--name-sheet.png` });
await T(page, "name-confirm-start").click();
await page.waitForURL("**/home", { timeout: 5000 });
await page.waitForTimeout(600);
step(A, "홈 도착", { url: page.url(), loggedOutIntro: await T(page, "intro-card").count(), sheetOpen: await T(page, "signup-name-sheet").count(), ...(await store(page)) });
await page.screenshot({ path: `${OUT}/e2e-A--home.png` });

// B) 마이에서 로그아웃 → 카카오(소셜 신규) → 약관 → 문자 인증 → 이름(미리 채움) → 홈
const B = "B 로그아웃 → 카카오 신규";
await logout();
await T(page, "login-kakao").click();
await T(page, "signup-terms-sheet").waitFor();
step(B, "약관 시트", { indicator: await T(page, "signup-step-indicator").innerText() });
await T(page, "terms-agree-all").click();
await T(page, "terms-next").click();
await T(page, "sms-verify-sheet").waitFor();
step(B, "문자 인증", { indicator: await T(page, "signup-step-indicator").innerText(), consentLine: await T(page, "sms-phone-consent").count() });
await smsPhone(false);
await T(page, "signup-name-sheet").waitFor();
step(B, "이름 확인(미리 채움)", { indicator: await T(page, "signup-step-indicator").innerText(), name: await T(page, "signup-name-input").inputValue(), startButton: await snapshotButton(page, "name-confirm-start") });
await T(page, "name-confirm-start").click();
await page.waitForURL("**/home", { timeout: 5000 });
await page.waitForTimeout(600);
step(B, "홈 도착", { url: page.url(), loggedOutIntro: await T(page, "intro-card").count(), ...(await store(page)) });

// C) 제보 경로 — 로그아웃 뒤 [둘러보기] 홈의 [로그인] → 로그인 시트 → 이름 확인 [시작하기] → 시트가 닫히고 로그인된 홈
const C = "C 로그아웃 → 둘러보기 홈 → 로그인";
await logout();
await T(page, "browse-around").click();
await page.waitForURL("**/home");
await T(page, "intro-card").waitFor();
step(C, "둘러보기 홈", { loggedOutIntro: await T(page, "intro-card").count(), ...(await store(page)) });
await T(page, "login-link").click();
await T(page, "login-method-sheet").waitFor();
await T(page, "login-phone").click();
await T(page, "sms-verify-sheet").waitFor();
await smsPhone(true);
await T(page, "terms-agree-all").click();
await T(page, "terms-next").click();
await T(page, "signup-name-input").fill("박오픈");
await T(page, "name-confirm-start").click();
await page.waitForTimeout(1500);
step(C, "[시작하기] 뒤", { url: page.url(), sheetOpen: await T(page, "signup-name-sheet").count(), loggedOutIntro: await T(page, "intro-card").count(), ...(await store(page)) });
await page.screenshot({ path: `${OUT}/e2e-C--home.png` });

// D) 이미 가입한 사람(소셜) — 약관 · 이름 없이 인증 1/1 만 하고 홈
const D = "D 기존 가입자(카카오)";
await page.goto(`${BASE}/login-start?state=existing-member`);
await T(page, "login-kakao").click();
await T(page, "sms-verify-sheet").waitFor();
// 단계가 하나뿐인 시트는 막대 · 라벨을 모두 숨긴다 (design-rules §20.5 ui-34)
step(D, "문자 인증", { indicatorCount: await T(page, "signup-step-indicator").count() });
await smsPhone(false);
await page.waitForURL("**/home", { timeout: 5000 });
await page.waitForTimeout(600);
step(D, "홈 도착(이름 확인 없음)", { url: page.url(), loggedOutIntro: await T(page, "intro-card").count(), ...(await store(page)) });

// E) 소셜 신규인데 번호가 이미 다른 계정 → 계정 연결 안내 → [계속하기] → 홈
const E = "E 계정 연결";
await page.goto(`${BASE}/login-start?state=default`);
await T(page, "login-kakao").click();
await T(page, "terms-agree-all").click();
await T(page, "terms-next").click();
await T(page, "sms-phone-input").fill("01099990000");
await T(page, "sms-send-code").click();
await T(page, "sms-code-input").fill("123456");
await T(page, "sms-verify-submit").click();
await T(page, "account-linked-sheet").waitFor();
step(E, "연결 안내 시트", { indicatorCount: await T(page, "signup-step-indicator").count(), text: await T(page, "account-linked-sheet").innerText() });
await T(page, "account-linked-continue").click();
await page.waitForURL("**/home", { timeout: 5000 });
step(E, "홈 도착", { url: page.url(), ...(await store(page)) });

// F) 이름 저장 실패 → 시트 유지 · 이름 유지 · [다시 시도]
const F = "F 이름 저장 실패";
await page.goto(`${BASE}/login-start?state=name-save-error`);
await T(page, "login-kakao").click();
await T(page, "terms-agree-all").click();
await T(page, "terms-next").click();
await smsPhone(false);
await T(page, "name-confirm-start").click();
await T(page, "name-save-error").waitFor();
step(F, "오류 한 줄 + [다시 시도]", { error: await T(page, "name-save-error").innerText(), name: await T(page, "signup-name-input").inputValue(), retry: await T(page, "name-save-retry").count(), url: page.url() });

// H) 홈(로그인 전) [로그인] 링크 — ?state=logged-out 홈에서 바로 공통 시트 → 휴대폰 신규 → 이름 → 로그인된 홈 (rv-88)
const H = "H 홈 [로그인] 링크";
await page.goto(`${BASE}/home?state=logged-out`);
await T(page, "intro-card").waitFor();
step(H, "로그인 전 홈", { introCard: await T(page, "intro-card").count(), loginLink: await T(page, "login-link").count() });
await T(page, "login-link").click();
await T(page, "login-method-sheet").waitFor();
step(H, "공통 시트 열림", { title: await page.locator('[data-testid="login-method-sheet"] [class*="title"]').first().innerText(), methods: await page.locator('[data-testid="login-method-sheet"] [data-testid^="login-"]').count() });
await T(page, "login-phone").click();
await smsPhone(true);
await T(page, "terms-agree-all").click();
await T(page, "terms-next").click();
await T(page, "signup-name-input").fill("이오픈");
await T(page, "name-confirm-start").click();
await page.waitForTimeout(1500);
step(H, "[시작하기] 뒤", { url: page.url(), sheetOpen: await T(page, "signup-name-sheet").count(), loggedOutIntro: await T(page, "intro-card").count(), homeContent: { priceEntryCard: await T(page, "price-entry-card").count(), orderCarousel: await T(page, "order-carousel").count() }, ...(await store(page)) });
// 로그인 뒤 홈이 서버 데이터대로 default · multiple · no-order 로 열리는지 (같은 로그인 상태에서 주소만 바꿔 연다)
for (const st of ["default", "multiple", "no-order"]) {
  await page.goto(`${BASE}/home?state=${st}`);
  await page.waitForTimeout(500);
  step(H, `로그인 뒤 홈 ?state=${st}`, { loggedOutIntro: await T(page, "intro-card").count(), priceEntryCard: await T(page, "price-entry-card").count(), orderCarousel: await T(page, "order-carousel").count() });
}

// G) 스플래시 분기 (기기에 저장된 값)
async function splash(label, seen, entry) {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await c.addInitScript(
    ([s, e]) => {
      if (s) localStorage.setItem("opk.onboardingSeen", "1");
      if (e) localStorage.setItem("opk.lastEntry", e);
    },
    [seen, entry],
  );
  const p = await c.newPage();
  await p.goto(`${BASE}/`);
  const first = new URL(p.url()).pathname;
  await p.waitForURL((u) => u.pathname !== "/" && !u.pathname.startsWith("/splash"), { timeout: 4000 });
  await p.waitForTimeout(600);
  step("G 스플래시 분기", label, { start: first, arrived: new URL(p.url()).pathname, loggedOutIntro: await p.locator('[data-testid="intro-card"]').count() });
  await c.close();
}
await splash("첫 실행 → 온보딩", false, null);
await splash("member → 홈", true, "member");
await splash("logout → 로그인 시작", true, "logout");
await splash("none → 로그인 시작", true, "none");
await splash("browse → 로그인 전 홈", true, "browse");

step("공통", "페이지 오류", { errors });
fs.writeFileSync(`${OUT}/e2e-logout-login.json`, JSON.stringify({ when: new Date().toISOString(), base: BASE, viewport: "390x844", codeHash: JSON.parse(fs.readFileSync("design/04-build/captures/index.json", "utf8")).codeHash, steps: log }, null, 2));
console.log(JSON.stringify(log, null, 1));
await browser.close();
