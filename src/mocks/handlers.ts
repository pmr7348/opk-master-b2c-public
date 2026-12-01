import { delay, http, HttpResponse, type RequestHandler } from "msw";
import type { Answers, Completion, Draft, MyReview, Order, OrderStatus, PaymentSummary, Quote } from "../lib/types.ts";
import { flow } from "./data/flow.ts";
import { estimateFor } from "./data/estimate.ts";
import { walletBalance } from "./data/wallet.ts";
import { orderFor } from "./data/orders.ts";
import { mockNowMs } from "./data/clock.ts";
import { cancelPlanOf } from "../lib/refund.ts";
import { completionBase, paymentBase, priceFor, quoteBase } from "./data/quote.ts";
import { handlersAuth } from "./handlers.auth.ts";
import { handlersDoors } from "./handlers.doors.ts";
import { handlersV2 } from "./handlers.v2.ts";
import { readUpload, saveUpload } from "./data/uploads.ts";

/* ───────── 시나리오가 재사용하는 응답 조각 ───────── */
const forever = async () => {
  await delay("infinite");
  return new HttpResponse(null, { status: 204 });
};
const fail = () => new HttpResponse(null, { status: 500 });

export const draftGet = (draft: Draft) => http.get("/api/measure-request/draft", () => HttpResponse.json(draft));
export const estimatesHang = () => http.post("/api/estimates", forever);
export const estimatesFail = () => http.post("/api/estimates", fail);

export const paymentGet = (patch: Partial<PaymentSummary["payment"]> = {}, top: Partial<PaymentSummary> = {}) =>
  http.get("/api/measure-payment", () =>
    HttpResponse.json({ ...paymentBase, ...top, wallet: { balance: walletBalance() }, method: flow.payMethod ?? top.method ?? paymentBase.method, payment: { ...paymentBase.payment, ...patch } }),
  );
/** 결제 처리 중으로 열린 화면 — 결제를 다시 보내지 않고 결과를 묻는 조회가 계속 "처리 중"을 돌려준다 */
export const paymentsProcessing = () => http.get("/api/payments/status", () => HttpResponse.json({ status: "processing" }));

/** 주문 상세 — 처음 한 번은 initial 상태, 그 뒤로는 모의 서버(flow)의 상태 */
export const orderGet = (initial: OrderStatus, review?: MyReview) =>
  http.get("/api/orders/current", () => {
    flow.orderStatus ??= initial;
    if (review && !flow.review) flow.review = review;
    return HttpResponse.json(orderFor(flow.orderStatus));
  });
/** 같은 상태의 변형(요소 변형 — 변경 결과 · 새 후보 · 다른 날짜 요청 등) — 처음 열린 상태에서만 patch 를 덮는다 (앱 안 이동으로 상태가 바뀌면 기본 응답) */
export const orderGetVariant = (initial: OrderStatus, patch: Partial<Order>, init?: () => void) =>
  http.get("/api/orders/current", () => {
    if (flow.orderStatus === null) init?.();
    flow.orderStatus ??= initial;
    const base = orderFor(flow.orderStatus);
    return HttpResponse.json(flow.orderStatus === initial ? { ...base, ...patch } : base);
  });
/** 기사 찾는 중 + 배정 알림 꺼짐 — 처음 한 번만 알림을 끈다 (알림 켜기를 누르면 default 로 돌아온다) */
export const orderGetNotifOff = () =>
  http.get("/api/orders/current", () => {
    if (flow.orderStatus === null) {
      flow.orderStatus = "default";
      flow.notifications.order = false;
    }
    return HttpResponse.json(orderFor(flow.orderStatus));
  });
export const orderHang = () => http.get("/api/orders/current", forever);
export const orderFail = () => http.get("/api/orders/current", fail);

export const quoteGet = (patch: Partial<Quote> = {}) =>
  http.get("/api/quote", () => {
    // 기한이 지난 견적은 주문도 이미 실측 종료 상태다
    if (patch.status === "expired") {
      flow.orderStatus = "closed";
      flow.closed = { kind: "expired", stepsDone: 5, refund: "none-measured" };
    }
    return HttpResponse.json({ ...quoteBase, ...patch, wallet: { balance: walletBalance() }, method: flow.payMethod ?? patch.method ?? quoteBase.method });
  });
export const quoteHang = () => http.get("/api/quote", forever);
export const quoteFail = () => http.get("/api/quote", fail);
export const quotePriceHang = () => http.post("/api/quote/price", forever);
export const quotePayProcessing = () => http.get("/api/quote/pay/status", () => HttpResponse.json({ status: "processing" }));

export const completionGet = (patch: Partial<Completion> = {}) =>
  http.get("/api/completion", () => HttpResponse.json({ ...completionBase, ...patch }));
export const completionHang = () => http.get("/api/completion", forever);
export const completionFail = () => http.get("/api/completion", fail);

/* ───────── 모든 화면이 공통으로 쓰는 기본 응답 (정상 흐름) ───────── */
const closedFor = (status: OrderStatus): NonNullable<Order["closed"]> => {
  if (status === "payment-pending") return { kind: "canceled", stepsDone: 0, refund: "none-unpaid" };
  if (status === "default" || status === "measure-scheduled") return { kind: "canceled", stepsDone: 1, refund: "full" };
  // 시공 대금을 낸 뒤 — 환불 종류 · 금액은 lib/refund.ts 한 곳에서 (확인창에 보인 금액과 같다)
  const order = orderFor(status);
  if (order.construction && order.cancelPlan) {
    const plan = cancelPlanOf(order.construction, order.cancelPlan, mockNowMs());
    return {
      kind: "canceled",
      stepsDone: 5,
      refund: plan.kind === "full-24h" ? "construction-full" : "construction-partial",
      refundAmount: plan.refund,
      productExcluded: plan.kind === "partial" ? plan.product : undefined,
      construction: order.construction,
      constructionMethod: order.constructionMethod,
    };
  }
  return { kind: "canceled", stepsDone: 3, refund: "none-measured" };
};


export const handlers: RequestHandler[] = [
  ...handlersAuth,
  ...handlersV2,
  ...handlersDoors,
  // 실측 의뢰
  // 시공 사례 목록을 다녀온 뒤(resumeDraft)에는 고르던 단계 · 답을 그대로 돌려준다
  http.get("/api/measure-request/draft", () => HttpResponse.json((flow.resumeDraft ? { step: flow.draftStep, answers: flow.answers, entry: flow.draftEntry, via: flow.draftVia } : { step: "place", answers: {} }) as Draft)),
  http.post("/api/measure-request/draft", async ({ request }) => {
    const body = (await request.json()) as { step?: string; answers: Answers; resume?: boolean; entry?: "A" | "B"; via?: "detail" | "sheet" };
    flow.answers = body.answers;
    if (body.entry) flow.draftEntry = body.entry;
    if (body.via) flow.draftVia = body.via;
    if (body.step) flow.draftStep = body.step;
    if (body.resume) flow.resumeDraft = true;
    return new HttpResponse(null, { status: 204 });
  }),
  // 시공 사례 목록에서 [이 문으로 고르기] — 고르던 답에 그 사례의 도어 종류만 바꿔 담는다
  http.post("/api/measure-request/draft/pick", async ({ request }) => {
    const body = (await request.json()) as { doorType: string; step?: string; refit?: boolean; entry?: "A" | "B"; via?: "detail" | "sheet" };
    flow.answers = { ...flow.answers, doorType: body.doorType };
    // refit = 질문 중 고른 문 칩으로 다른 문을 보고 확인을 다시 누름 — 설치 가능 결과(또는 그 뒤 단계)였으면 결과 화면으로, 앞 단계였으면 그 단계로
    flow.draftStep = body.refit ? (flow.draftStep === "existing" || flow.draftStep === "fit" ? "fit" : flow.draftStep) : (body.step ?? "door");
    if (body.entry) flow.draftEntry = body.entry;
    if (body.via) flow.draftVia = body.via;
    flow.resumeDraft = true;
    return new HttpResponse(null, { status: 204 });
  }),
  http.delete("/api/measure-request/draft/resume", () => {
    flow.resumeDraft = false;
    return new HttpResponse(null, { status: 204 });
  }),
  http.post("/api/estimates", async ({ request }) => {
    const { answers } = (await request.json()) as { answers: Answers };
    await delay(500);
    return HttpResponse.json(estimateFor(answers));
  }),
  http.post("/api/address/check", async ({ request }) => {
    const { address } = (await request.json()) as { address: string };
    await delay(200);
    return HttpResponse.json({ serviceable: !address.includes("제주") });
  }),
  http.post("/api/measure-request/submit", async () => {
    await delay(300);
    return HttpResponse.json({ ok: true });
  }),
  http.post("/api/open-alerts", () => new HttpResponse(null, { status: 204 })),

  // 고객센터 운영 시간 — 기본은 운영 시간 안 (my.support-after-hours 시나리오가 시간 밖으로 바꾼다)
  http.get("/api/support/hours", () => HttpResponse.json({ open: true })),

  // 실측비 결제 · 가입
  http.get("/api/measure-payment", () => HttpResponse.json({ ...paymentBase, wallet: { balance: walletBalance() }, method: flow.payMethod ?? paymentBase.method })),
  http.get("/api/session", () => HttpResponse.json({ loggedIn: flow.loggedIn })),
  http.get("/api/payments/status", () => HttpResponse.json({ status: "paid" })),
  http.post("/api/payments", async () => {
    await delay(700);
    flow.orderStatus = "default";
    flow.freshAccount = false;
    return HttpResponse.json({ ok: true });
  }),

  // 주문 상세
  http.get("/api/orders/current", () => HttpResponse.json(orderFor(flow.orderStatus ?? "default"))),
  http.post("/api/orders/current/notifications", async () => {
    await delay(150);
    flow.notifications.order = true;
    return new HttpResponse(null, { status: 204 });
  }),
  http.post("/api/orders/current/cancel", () => {
    const status = flow.orderStatus ?? "default";
    flow.closed = closedFor(status);
    flow.orderStatus = "cancelled";
    return new HttpResponse(null, { status: 204 });
  }),
  http.post("/api/orders/current/refund", () => {
    flow.closed = { kind: "unassigned", stepsDone: 1, refund: "full" };
    flow.orderStatus = "cancelled";
    return new HttpResponse(null, { status: 204 });
  }),
  http.post("/api/orders/current/reschedule", () => {
    flow.orderStatus = "default";
    return new HttpResponse(null, { status: 204 });
  }),
  // 시공 일정 — 후보에서 확정 (schedule-pick → schedule-confirmed)
  http.post("/api/orders/current/install-slot", async ({ request }) => {
    const { slot } = (await request.json()) as { slot: { date: string; ampm: "am" | "pm" } };
    await delay(300);
    flow.installSlot = slot;
    flow.changeNoSlot = false;
    flow.orderStatus = "schedule-confirmed";
    return new HttpResponse(null, { status: 204 });
  }),
  // 일정 바꾸기 · 맞는 날짜가 없어요 — 둘 다 기사님 확인을 기다리는 schedule-change-requested 로 (none = 후보가 안 맞아 확정 일정이 없는 변형)
  http.post("/api/orders/current/install-change", async ({ request }) => {
    const { none } = (await request.json()) as { none?: boolean };
    await delay(300);
    flow.changeNoSlot = Boolean(none);
    flow.orderStatus = "schedule-change-requested";
    return new HttpResponse(null, { status: 204 });
  }),

  // 견적 확인 · 시공 결제
  http.get("/api/quote", () => HttpResponse.json({ ...quoteBase, wallet: { balance: walletBalance() }, method: flow.payMethod ?? quoteBase.method })),
  http.post("/api/quote/price", async ({ request }) => {
    const { color, glass } = (await request.json()) as { color: string; glass: string };
    await delay(600);
    return HttpResponse.json(priceFor(color, glass));
  }),
  http.get("/api/quote/pay/status", () => HttpResponse.json({ status: "paid" })),
  http.post("/api/quote/pay", async () => {
    await delay(800);
    flow.orderStatus = "production";
    return HttpResponse.json({ ok: true });
  }),
  http.post("/api/quote/decline", async ({ request }) => {
    const { reason } = (await request.json()) as { reason: string };
    flow.closed = { kind: "declined", declineReason: reason, stepsDone: 5, refund: "none-measured" };
    flow.orderStatus = "closed";
    return new HttpResponse(null, { status: 204 });
  }),

  // 사진 올리기 — 받은 파일을 보관하고 보관 주소를 돌려준다
  http.post("/api/uploads", async ({ request }) => {
    const file = (await request.formData()).get("file");
    if (!(file instanceof File)) return new HttpResponse(null, { status: 400 });
    await delay(200);
    return HttpResponse.json({ url: saveUpload(await file.arrayBuffer(), file.type || "image/jpeg") });
  }),
  http.get("/mock-uploads/:id", ({ params }) => {
    const hit = readUpload(String(params.id));
    return hit ? new HttpResponse(hit.data, { headers: { "Content-Type": hit.type } }) : new HttpResponse(null, { status: 404 });
  }),

  // 완료 확인 · 후기
  http.get("/api/completion", () => HttpResponse.json(completionBase)),
  http.post("/api/completion/confirm", () => {
    flow.orderStatus = "done";
    return new HttpResponse(null, { status: 204 });
  }),
  http.post("/api/issues", async () => {
    await delay(300);
    flow.orderStatus = "issue-reported";
    return new HttpResponse(null, { status: 204 });
  }),
  http.post("/api/reviews", async ({ request }) => {
    const body = (await request.json()) as { stars: number; showcase: boolean; tags?: string[]; text?: string; photos?: string[]; showcasePhotos?: string[] };
    await delay(300);
    // 공개 동의 + 공개할 사진 1장 이상 = OPK 검토 중 · 그 밖은 비공개(이유가 갈린다). 글 · 사진은 내 후기로 남는다
    const shown = body.showcasePhotos ?? [];
    const visibility = body.showcase && shown.length > 0 ? "pending" : "private";
    flow.review = {
      stars: body.stars,
      showcase: body.showcase,
      tags: body.tags,
      text: body.text,
      photos: shown.length ? shown : (body.photos ?? []),
      visibility,
      privateReason: visibility === "private" ? (body.showcase ? "no-photo" : "no-consent") : undefined,
    };
    flow.orderStatus = "done";
    return new HttpResponse(null, { status: 204 });
  }),
  http.post("/api/reviews/unpublish", async () => {
    await delay(300);
    if (flow.review) flow.review = { ...flow.review, visibility: "private", privateReason: "unpublished" };
    return new HttpResponse(null, { status: 204 });
  }),
];
