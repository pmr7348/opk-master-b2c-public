import type { RequestHandler } from "msw";
import type { MyReview, PrivateReason, ScreenId } from "../lib/types.ts";
import { draftFilled } from "./data/quote.ts";
import { flow } from "./data/flow.ts";
import { WALLET_HISTORY } from "./data/wallet.ts";
import { doorDetailFail, doorDetailGet, doorDetailHang } from "./handlers.doors.ts";
import { bootFail, bootOk, loginStartGet, onboardingPage, signupFail, signupHang, smsVerifyExisting, socialAuthResult } from "./handlers.auth.ts";
import {
  asFail, asGet, casesFail, casesGet, casesHang, asHang, asPayFail, asPayProcessing, chatFail, chatGet, chatHang, depositFail, depositGet, depositHang, homeFail, homeGet, homeHang,
  issueFail, issueGet, issueHang, maskedFail, maskedGet, myFail, myGet, myHang, myOrdersFail, myOrdersGet, myOrdersHang,
  notificationsFail, notificationsGet, notificationsHang, notificationsSaveFail, profileFail, profileGet, profileHang,
  supportAfterHours, walletFail, walletGet, walletHang, walletRefundFail, walletRefundRequestedGet, withdrawFail, withdrawGet, withdrawHang,
} from "./handlers.v2.ts";
import {
  completionFail,
  completionGet,
  completionHang,
  draftGet,
  estimatesFail,
  estimatesHang,
  orderFail,
  orderGet,
  orderGetNotifOff,
  orderGetVariant,
  orderHang,
  paymentGet,
  paymentsProcessing,
  quoteFail,
  quoteGet,
  quoteHang,
  quotePayProcessing,
  quotePriceHang,
} from "./handlers.ts";

type StateId = string;

// screen id → state id → 그 상태를 만드는 msw 핸들러
// 모든 화면×필수 상태는 /{screen-id}?state={state-id} 로 열린다 (check-coverage · capture 가 이 주소로 들어온다)
// 화면은 응답(진행 중이던 단계 · 상태 값 · 오류 코드 · 지연)만 보고 그린다
const reviewMock = (visibility: NonNullable<MyReview["visibility"]>, privateReason?: PrivateReason): MyReview => ({
  stars: 5,
  showcase: visibility !== "private" || privateReason !== "no-consent",
  tags: ["punctual", "clean"],
  text: "시간 약속을 잘 지키시고 마무리도 깔끔하게 해 주셨어요. 문이 부드럽게 열려서 만족해요",
  photos: ["/assets/photo/before-after/pair1-after.webp", "/assets/photo/before-after/pair2-after.webp", "/assets/photo/installed/installed-living.webp"],
  visibility,
  privateReason,
});
const { doorType, place, width, existingDoor, sidewall, ceiling } = draftFilled;
const structure = { place, width, sidewall, ceiling };
const upToExisting = { doorType, ...structure, existingDoor };
const upToAddress = { ...upToExisting, address: draftFilled.address, addressDetail: draftFilled.addressDetail, residence: draftFilled.residence };
const outsideAddress = { ...upToExisting, address: "제주특별자치도 제주시 첨단로 242", addressDetail: "", residence: "apartment" };
// 진입 B(도어 먼저) — 고른 문 칩은 door-detail 에서 왔으니 눌리는 칩
const entryB = { entry: "B", via: "detail" } as const;
// 도어 고르기 · 설치 가능 결과용 구조 답 — 한쪽만 있는 옆벽이면 양개 연동 · 포켓이 회색이다 (Q-09 가)
const oneWall = { place, width, sidewall: "one", ceiling };

export const scenarios = {
  "measure-request": {
    // 진입 A(구조 먼저) 첫 질문 — 설치할 곳, 아무것도 안 고른 모습
    default: [draftGet({ step: "place", answers: {} })],
    // 진입 B(도어 먼저) 첫 질문 — door-detail 에서 고른 문이 채워진 채 설치할 곳부터
    "door-preselected": [draftGet({ step: "place", answers: { doorType: "one-sliding" }, ...entryB })],
    // 도어 종류를 하나 고른 모습 — 어려운 문(양개 연동)이라 [다음] 위에 실측 때 확인 안내가 뜬다
    "door-picked": [draftGet({ step: "door", answers: { ...oneWall, doorType: "double-sliding" } })],
    "door-recommended": [draftGet({ step: "door", answers: oneWall })],
    // 질문 단계 — 앞 단계 답이 채워진 채 그 단계에서 시작 (일반 흐름과 같은 화면 코드)
    "step-width": [draftGet({ step: "width", answers: { place } })],
    "step-sidewall": [draftGet({ step: "sidewall", answers: { place, width } })],
    "step-ceiling": [draftGet({ step: "ceiling", answers: { place, width, sidewall } })],
    // 옆벽 거의 없음 → 벽 공사 꼬리 질문 (진입 A)
    "step-wallwork": [draftGet({ step: "wallwork", answers: { place, width, sidewall: "none", ceiling } })],
    // 설치 가능 결과 3종 (진입 B)
    "door-fit-ok": [draftGet({ step: "fit", answers: { doorType: "one-sliding", place, width, sidewall: "both", ceiling }, ...entryB })],
    "door-fit-hard": [draftGet({ step: "fit", answers: { doorType: "pocket", place, width, sidewall: "one", ceiling }, ...entryB })],
    "door-fit-unsure": [draftGet({ step: "fit", answers: { doorType: "one-sliding", place, width, sidewall: null, ceiling }, ...entryB })],
    "step-existing": [draftGet({ step: "existing", answers: { doorType, ...structure } })],
    "step-address": [draftGet({ step: "address", answers: upToExisting })],
    "step-extra": [draftGet({ step: "extra", answers: { ...upToAddress, slots: draftFilled.slots } })],
    loading: [draftGet({ step: "estimate", answers: upToExisting }), estimatesHang()],
    // 목업 답은 석고 천장이라 '추가 작업이 생길 수 있어요' 한 줄이 보인다
    estimate: [draftGet({ step: "estimate", answers: upToExisting })],
    // 모르겠어요가 섞인 답 — 폭을 모른다고 답해 가격대가 넓어진다 (P-02)
    "estimate-unsure": [draftGet({ step: "estimate", answers: { ...upToExisting, width: null } })],
    schedule: [draftGet({ step: "schedule", answers: upToAddress })],
    confirm: [draftGet({ step: "confirm", answers: draftFilled })],
    error: [draftGet({ step: "estimate", answers: upToExisting }), estimatesFail()],
    "out-of-area": [draftGet({ step: "address", answers: outsideAddress, areaCheck: "outside" })],
    "out-of-area-applied": [draftGet({ step: "address", answers: outsideAddress, areaCheck: "outside-applied" })],
  },
  "door-detail": {
    default: [doorDetailGet()],
    "icon-open": [doorDetailGet()],
    "cases-many": [doorDetailGet(true)],
    loading: [doorDetailHang()],
    error: [doorDetailFail()],
  },
  "measure-payment": {
    default: [paymentGet()],
    loading: [paymentGet({ status: "processing" }), paymentsProcessing()],
    error: [paymentGet({ status: "failed" })],
    "wallet-insufficient": [paymentGet({}, { method: "wallet" })],
    // 로그인 · 가입 시트 상태 — 기존 가입자(소셜 인증 직후 판정) · 이름 저장 중(응답이 오지 않음) · 이름 저장 실패
    "existing-member": [paymentGet(), socialAuthResult(true), smsVerifyExisting()],
    "name-saving": [paymentGet(), signupHang()],
    "name-save-error": [paymentGet(), signupFail()],
  },
  "order-detail": {
    default: [orderGet("default")],
    "default-notif-off": [orderGetNotifOff()],
    "payment-pending": [orderGet("payment-pending")],
    "measure-scheduled": [orderGet("measure-scheduled")],
    "quote-ready": [orderGet("quote-ready")],
    production: [orderGet("production")],
    // 시공 일정 — 제작이 끝나기 1주 전 기사님이 보낸 후보 3개 · 새 후보 도착 · 일정 변경 요청 중 · 요청 결과 갈래(수락 · 불가 · 무응답 · 마감 지남)
    "schedule-pick": [orderGet("schedule-pick")],
    "schedule-pick-renewed": [orderGetVariant("schedule-pick", { candidatesRenewed: true })],
    "schedule-change-requested": [orderGet("schedule-change-requested")],
    "schedule-change-requested-no-slot": [orderGetVariant("schedule-change-requested", { changeRequest: {}, installSlot: undefined }, () => { flow.changeNoSlot = true; })],
    "schedule-changed": [
      orderGetVariant("schedule-confirmed", {
        installSlot: { date: "2026-12-03", ampm: "am" },
        scheduleChange: { result: "changed", from: { date: "2026-12-01", ampm: "am" }, to: { date: "2026-12-03", ampm: "am" } },
      }),
    ],
    "schedule-change-declined": [orderGetVariant("schedule-confirmed", { scheduleChange: { result: "declined", reason: "그날은 다른 현장 일정이 먼저 잡혀 있어요" } })],
    "schedule-change-no-reply": [orderGetVariant("schedule-confirmed", { scheduleChange: { result: "no-reply" } })],
    "schedule-change-closed": [orderGetVariant("schedule-confirmed", { scheduleChange: { result: "closed" } })],
    measuring: [orderGet("measuring")],
    "schedule-confirmed": [orderGet("schedule-confirmed")],
    "in-progress": [orderGet("in-progress")],
    "confirm-pending": [orderGet("confirm-pending")],
    done: [orderGet("done")],
    "done-review-pending": [orderGet("done", reviewMock("pending"))],
    "done-review-published": [orderGet("done", reviewMock("published"))],
    // 비공개 기본 갈래 = OPK 가 게시하지 않음(이유 한 줄이 보이는 모습)
    "done-review-private": [orderGet("done", reviewMock("private", "rejected"))],
    closed: [orderGet("closed")],
    cancelled: [orderGet("cancelled")],
    "unassigned-24h": [orderGet("unassigned-24h")],
    "issue-reported": [orderGet("issue-reported")],
    "as-requested": [orderGet("as-requested")],
    loading: [orderHang()],
    error: [orderFail()],
  },
  "quote-checkout": {
    default: [quoteGet()],
    recalculating: [quoteGet({ status: "recalculating" }), quotePriceHang()],
    loading: [quoteHang()],
    paying: [quoteGet({ status: "paying" }), quotePayProcessing()],
    "pay-error": [quoteGet({ status: "pay-error" })],
    expired: [quoteGet({ status: "expired" })],
    "wallet-insufficient": [quoteGet({ method: "wallet" })],
    error: [quoteFail()],
  },
  "completion-review": {
    default: [completionGet()],
    "no-photos": [completionGet({ noPhotos: true, before: [], after: [] })],
    review: [completionGet({ stage: "review" })],
    loading: [completionHang()],
    error: [completionFail()],
  },
  home: {
    default: [homeGet("default")],
    multiple: [homeGet("multiple")],
    "no-order": [homeGet("no-order")],
    "logged-out": [homeGet("logged-out")],
    loading: [homeHang()],
    error: [homeFail()],
  },
  // 2연동 = 실제 후기 0건 · 예시만(filtered) · 피벗 = 예시마저 없음(empty) · from-measure = 실측 의뢰에서 열린 맥락
  "case-list": {
    default: [casesGet()],
    filtered: [casesGet({ kind: "two-sliding" })],
    "from-measure": [casesGet({ kind: "perfect-sliding", context: "measure" })],
    "from-door": [casesGet({ kind: "one-sliding", context: "door" })],
    loading: [casesHang()],
    empty: [casesGet({ kind: "pivot", none: true })],
    error: [casesFail()],
  },
  "my-orders": {
    default: [myOrdersGet()],
    finished: [myOrdersGet({ initialTab: "finished" })],
    empty: [myOrdersGet({ active: [], finished: [] })],
    "logged-out": [myOrdersGet({ loggedIn: false })],
    loading: [myOrdersHang()],
    error: [myOrdersFail()],
  },
  "issue-result": {
    default: [issueGet("default")],
    reviewing: [issueGet("reviewing")],
    revisit: [issueGet("revisit")],
    compensation: [issueGet("compensation")],
    "compensation-received": [issueGet("compensation-received")],
    rejected: [issueGet("rejected")],
    appeal: [issueGet("appeal")],
    "appeal-rejected": [issueGet("appeal-rejected")],
    loading: [issueHang()],
    error: [issueFail()],
  },
  "as-request": {
    default: [asGet("default")],
    "out-of-warranty": [asGet("out-of-warranty")],
    paying: [asGet("paying"), asPayProcessing()],
    "pay-error": [asGet("pay-error"), asPayFail()],
    "wallet-insufficient": [asGet("wallet-insufficient")],
    "submitted-paid": [asGet("submitted-paid")],
    submitted: [asGet("submitted")],
    status: [asGet("status")],
    loading: [asHang()],
    error: [asFail()],
  },
  chat: {
    default: [chatGet("default")],
    empty: [chatGet("empty")],
    "number-warning": [chatGet("number-warning")],
    closed: [chatGet("closed")],
    loading: [chatHang()],
    error: [chatFail()],
  },
  "masked-call": {
    default: [maskedGet("default")],
    connecting: [maskedGet("connecting")],
    "out-of-hours": [maskedGet("out-of-hours")],
    error: [maskedFail()],
  },
  my: {
    default: [myGet()],
    "logged-out": [myGet(false)],
    // 고객센터 시트가 운영 시간 밖 모습 (시각을 평일 19시로 고정)
    "support-after-hours": [myGet(), supportAfterHours()],
    loading: [myHang()],
    error: [myFail()],
  },
  "profile-edit": {
    default: [profileGet("default")],
    reauth: [profileGet("reauth")],
    loading: [profileHang()],
    error: [profileFail()],
  },
  "notification-settings": {
    default: [notificationsGet()],
    loading: [notificationsHang()],
    error: [notificationsFail()],
    "save-error": [notificationsGet(), notificationsSaveFail()],
  },
  wallet: {
    default: [walletGet()],
    empty: [walletGet({ balance: 0, charge: 0, refund: 0, history: [] })],
    charging: [walletGet({ charge_state: "processing" })],
    "charge-error": [walletGet({ charge_state: "failed" })],
    // 환불금 0원 — 충전금만 있다 (보상 · 환불 입금 내역 없음)
    "refund-zero": [walletGet({ balance: 9000, charge: 9000, refund: 0, history: WALLET_HISTORY.filter((r) => r.kind !== "refund" && r.kind !== "compensation").map((r) => r) })],
    "refund-requesting": [walletGet({ refund_state: "requesting", refundDraft: { bank: "국민은행", account: "1234567890123", holder: "홍길동" } })],
    // 시트에서 [신청하기] 를 누르면 실패한다 (입력 · 시트는 overlay 조작으로 이어진다)
    "refund-error": [walletGet(), walletRefundFail()],
    "refund-requested": [walletRefundRequestedGet()],
    loading: [walletHang()],
    error: [walletFail()],
  },
  deposit: {
    default: [depositGet("default")],
    released: [depositGet("released")],
    compensated: [depositGet("compensated")],
    empty: [depositGet("empty")],
    loading: [depositHang()],
    error: [depositFail()],
  },
  withdraw: {
    default: [withdrawGet("default")],
    blocked: [withdrawGet("blocked")],
    "refund-account": [withdrawGet("refund-account")],
    loading: [withdrawHang()],
    error: [withdrawFail()],
  },
  splash: {
    default: [bootOk()],
    error: [bootFail()],
  },
  onboarding: {
    default: [onboardingPage(1)],
    "page-2": [onboardingPage(2)],
    "page-3": [onboardingPage(3)],
  },
  "login-start": {
    default: [loginStartGet()],
    "existing-member": [loginStartGet(), socialAuthResult(true), smsVerifyExisting()],
    "signing-in": [loginStartGet("signing-in", "kakao")],
    "name-saving": [loginStartGet(), signupHang()],
    "name-save-error": [loginStartGet(), signupFail()],
    error: [loginStartGet("error", "kakao")],
  },
} satisfies Record<ScreenId, Partial<Record<StateId, RequestHandler[]>>>;
