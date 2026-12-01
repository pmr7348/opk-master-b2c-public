// 라운드 11 e2e — 유료 A/S 결제 · 계좌로 받기(지갑 · 보상) · 고객센터 시트(진입점 전부)를 Playwright 로 끝까지 눌러 결과를 e2e-round11.json 에 남긴다
// 실행: node design/04-build/evidence/e2e-round11.mjs  (개발 서버 5412 · 프로젝트 루트에서)
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE = "http://localhost:5412";
const OUT = "design/04-build/evidence";
const log = [];
const T = (page, id) => page.locator(`[data-testid="${id}"]`);
const rec = (scenario, step, data = {}) => log.push({ scenario, step, ...data });
const text = async (page, id) => (await T(page, id).first().innerText()).replace(/\s+/g, " ").trim();
const body = (page) => page.evaluate(() => document.body.innerText.replace(/\s+/g, " "));

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
await ctx.addInitScript(() => {
  window.__HARNESS_CAPTURE__ = true;
});
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push("PAGEERROR " + e.message));
page.on("console", (m) => m.type() === "error" && !/Failed to load resource/.test(m.text()) && errors.push(m.text().slice(0, 200)));

// 사진 파일 하나 (올리기 입력에 넣는다)
const photo = path.resolve("public/assets/photo/issue/as-angle.webp");

/* I-1 유료 A/S: 보증 밖 → 입력 → 결제 수단 → [방문비 5만원 내고 요청] → 결제 중 → 접수 완료 */
{
  const A = "I-1 유료 A/S 결제 (카드)";
  await page.goto(`${BASE}/as-request?state=out-of-warranty`);
  await T(page, "submit-as").waitFor();
  rec(A, "처음 — 버튼 라벨 · 비활성", { label: await text(page, "submit-as"), disabled: await T(page, "submit-as").isDisabled() });
  await T(page, "as-reason-noise").click();
  await T(page, "as-photo-upload-input").setInputFiles(photo);
  await T(page, "as-text-input").fill("문을 닫을 때 아래쪽에서 소리가 나요");
  rec(A, "사유 · 사진 · 글 입력 뒤", { disabled: await T(page, "submit-as").isDisabled() });
  rec(A, "방문비 카드", { text: await text(page, "visit-fee-card") });
  await T(page, "payment-method-select").click();
  await T(page, "payment-method-sheet").waitFor();
  await T(page, "payment-method-option-card").click();
  await T(page, "payment-method-confirm").click();
  rec(A, "결제 수단 카드로 변경", { row: await text(page, "payment-method-row") });
  await T(page, "submit-as").click();
  await T(page, "pay-progress").waitFor({ timeout: 3000 }).then(
    async () => rec(A, "결제 중 — 같은 자리 진행 표시", { text: await text(page, "pay-progress"), inputsLocked: await T(page, "as-text-input").evaluate((el) => el.readOnly) }),
    () => rec(A, "결제 중 화면 못 잡음(너무 빨리 지나감)"),
  );
  await T(page, "paid-summary-card").waitFor({ timeout: 6000 });
  rec(A, "접수 완료(submitted-paid)", { summary: await text(page, "paid-summary-card"), refundSentence: await text(page, "refund-amount-line") });
  await T(page, "back-to-order").click();
  await page.waitForURL("**/order-detail");
  await T(page, "status-title").waitFor();
  rec(A, "주문 상세로 돌아감", { url: page.url(), title: await text(page, "status-title") });
}

/* I-2 결제 실패 → 다시 결제하기 */
{
  const A = "I-2 결제 실패 화면";
  await page.goto(`${BASE}/as-request?state=pay-error`);
  await T(page, "retry-payment").waitFor();
  rec(A, "pay-error", { title: await text(page, "exception-title"), callout: await text(page, "pay-error-callout"), iconSize: await T(page, "exception-icon").evaluate((el) => el.getBoundingClientRect().width) });
}

/* I-3 지갑 잔액 부족 → 충전 → 결제 가능 → 결제 */
{
  const A = "I-3 지갑 부족 → 충전 → 결제";
  await page.goto(`${BASE}/as-request?state=wallet-insufficient`);
  await T(page, "charge-wallet").waitFor();
  rec(A, "부족 상태", { callout: await text(page, "wallet-insufficient-callout"), shortfall: await text(page, "shortfall-row"), payDisabled: await T(page, "pay-disabled").isDisabled() });
  await T(page, "charge-wallet").click();
  await T(page, "charge-sheet").waitFor();
  rec(A, "충전 시트 — 입력값 형식", { input: await T(page, "charge-input").inputValue(), submit: await text(page, "confirm-charge") });
  await T(page, "confirm-charge").click();
  await T(page, "submit-as").waitFor({ timeout: 6000 });
  rec(A, "충전 뒤 자동 복귀 — 결제 버튼 눌림", { label: await text(page, "submit-as"), disabled: await T(page, "submit-as").isDisabled(), method: await text(page, "payment-method-row") });
  await T(page, "submit-as").click();
  await T(page, "paid-summary-card").waitFor({ timeout: 6000 });
  rec(A, "결제 완료", { summary: await text(page, "paid-summary-card") });
}

/* II-1 지갑 환불금 [계좌로 받기] → 시트 → 은행 · 계좌 · 예금주 → 신청 */
{
  const A = "II-1 지갑에서 계좌로 받기";
  await page.goto(`${BASE}/wallet?state=default`);
  await T(page, "withdraw-refund").waitFor();
  rec(A, "처음", { balance: await text(page, "wallet-balance-card"), chips: await T(page, "history-chips").locator("button").allInnerTexts() });
  await T(page, "withdraw-refund").click();
  await T(page, "refund-account-sheet").waitFor();
  rec(A, "시트", { amount: await text(page, "refund-sheet-amount"), submitDisabled: await T(page, "submit-refund").isDisabled(), timing: await text(page, "refund-timing-note") });
  await T(page, "select-bank").click();
  await T(page, "bank-select-sheet").waitFor();
  await T(page, "bank-option-first").click();
  await T(page, "account-number-input").fill("1234567890123");
  await T(page, "account-holder-input").fill("홍길동");
  rec(A, "입력 뒤", { submitDisabled: await T(page, "submit-refund").isDisabled() });
  await T(page, "submit-refund").click();
  await T(page, "refund-requested-notice").waitFor({ timeout: 6000 });
  rec(A, "신청 완료", { notice: await text(page, "refund-requested-notice"), refundRow: await text(page, "wallet-refund-row"), reason: await text(page, "refund-disabled-reason"), buttonDisabled: await T(page, "withdraw-refund").isDisabled() });
  rec(A, "내역에 환불 신청 줄", { rows: await T(page, "history-row").allInnerTexts() });
}

/* II-2 보상: 계좌로 받기 → 지갑 시트(금액 = 이번 보상금) */
{
  const A = "II-2 보상금 계좌로 받기";
  await page.goto(`${BASE}/issue-result?state=compensation`);
  await T(page, "receive-compensation").click();
  await T(page, "compensation-method-sheet").waitFor();
  rec(A, "보상 시트", { buttons: [await text(page, "compensation-to-wallet"), await text(page, "compensation-to-account")], note: await text(page, "compensation-account-note") });
  await T(page, "compensation-to-account").click();
  await T(page, "refund-account-sheet").waitFor({ timeout: 6000 });
  rec(A, "지갑 계좌 시트 열림", { url: page.url(), amount: await text(page, "refund-sheet-amount"), chipPicked: await T(page, "history-chip-compensation").getAttribute("aria-pressed") });
  await T(page, "select-bank").click();
  await T(page, "bank-option-first").click();
  await T(page, "account-number-input").fill("9876543210123");
  await T(page, "account-holder-input").fill("홍길동");
  await T(page, "submit-refund").click();
  await T(page, "refund-requested-notice").waitFor({ timeout: 6000 });
  rec(A, "신청 완료", { notice: await text(page, "refund-requested-notice") });
}

/* II-3 보상: 지갑 환불금으로 받기 → compensation-received → 지갑(보상 칩) */
{
  const A = "II-3 보상금 지갑 환불금으로 받기";
  await page.goto(`${BASE}/issue-result?state=compensation`);
  await T(page, "receive-compensation").click();
  await T(page, "compensation-to-wallet").click();
  await T(page, "view-wallet-compensation").waitFor({ timeout: 6000 });
  rec(A, "받은 뒤 화면", { title: await text(page, "state-title"), amount: await text(page, "compensation-amount"), rowButtons: await T(page, "receive-compensation").count() });
  await T(page, "view-wallet-compensation").click();
  await T(page, "history-chips").waitFor();
  rec(A, "지갑 열림 — 보상 칩 미리 선택", { pressed: await T(page, "history-chip-compensation").getAttribute("aria-pressed"), rows: await T(page, "history-row").allInnerTexts(), balance: await text(page, "wallet-balance-card") });
}

/* III 고객센터 시트 — 진입점마다 같은 시트 */
{
  const A = "III 고객센터 시트";
  const entries = [
    ["order-detail", "default"],
    ["order-detail", "in-progress"],
    ["order-detail", "closed"],
    ["order-detail", "cancelled"],
    ["order-detail", "issue-reported"],
    ["issue-result", "appeal-rejected"],
    ["chat", "closed"],
    ["my", "default"],
    ["my", "logged-out"],
    ["my", "support-after-hours"],
  ];
  for (const [screen, state] of entries) {
    await page.goto(`${BASE}/${screen}?state=${state}`);
    await T(page, "contact-support").first().waitFor({ timeout: 8000 });
    await T(page, "contact-support").first().click();
    await T(page, "customer-support-sheet").waitFor({ timeout: 6000 });
    const kakao = await T(page, "support-kakao").isVisible();
    const call = T(page, "support-call");
    const hoursNote = await T(page, "support-hours-note").count();
    rec(A, `${screen}.${state}`, {
      title: (await page.locator('[data-testid="customer-support-sheet"] h2, [data-testid="customer-support-sheet"] [class*="title"]').first().innerText()).trim(),
      kakao,
      kakaoPrimary: await T(page, "support-kakao").evaluate((el) => el.className.includes("brandSolid")),
      callDisabled: await call.isDisabled(),
      hoursNote: hoursNote ? await text(page, "support-hours-note") : null,
      sheetText: (await text(page, "customer-support-sheet")).slice(0, 160),
    });
  }
}

await browser.close();
const out = { codeNote: "개발 서버 5412 에서 실행", errors, log };
fs.writeFileSync(`${OUT}/e2e-round11.json`, JSON.stringify(out, null, 1));
console.log("steps:", log.length, "errors:", errors.length);
