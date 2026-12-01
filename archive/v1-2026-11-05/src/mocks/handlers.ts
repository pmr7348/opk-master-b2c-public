import { delay, http, HttpResponse, type RequestHandler } from "msw";
import type { Answers, Completion, Draft, Order, OrderStatus, PaymentSummary, Quote } from "../lib/types.ts";
import { flow } from "./data/flow.ts";
import { orderFor } from "./data/orders.ts";
import { completionBase, paymentBase, priceFor, quoteBase } from "./data/quote.ts";

/* ───────── 시나리오가 재사용하는 응답 조각 ───────── */
const forever = async () => {
  await delay("infinite");
  return new HttpResponse(null, { status: 204 });
};
const fail = () => new HttpResponse(null, { status: 500 });

export const draftGet = (draft: Draft) => http.get("/api/measure-request/draft", () => HttpResponse.json(draft));
export const estimatesHang = () => http.post("/api/estimates", forever);
export const estimatesFail = () => http.post("/api/estimates", fail);

export const paymentGet = (patch: Partial<PaymentSummary["payment"]> = {}) =>
  http.get("/api/measure-payment", () => HttpResponse.json({ ...paymentBase, payment: { ...paymentBase.payment, ...patch } }));
export const paymentsHang = () => http.post("/api/payments", forever);

/** 주문 상세 — 처음 한 번은 initial 상태, 그 뒤로는 모의 서버(flow)의 상태 */
export const orderGet = (initial: OrderStatus) =>
  http.get("/api/orders/current", () => {
    flow.orderStatus ??= initial;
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
    return HttpResponse.json({ ...quoteBase, ...patch });
  });
export const quoteHang = () => http.get("/api/quote", forever);
export const quoteFail = () => http.get("/api/quote", fail);
export const quotePriceHang = () => http.post("/api/quote/price", forever);
export const quotePayHang = () => http.post("/api/quote/pay", forever);

export const completionGet = (patch: Partial<Completion> = {}) =>
  http.get("/api/completion", () => HttpResponse.json({ ...completionBase, ...patch }));
export const completionHang = () => http.get("/api/completion", forever);
export const completionFail = () => http.get("/api/completion", fail);

/* ───────── 모든 화면이 공통으로 쓰는 기본 응답 (정상 흐름) ───────── */
const closedFor = (status: OrderStatus): NonNullable<Order["closed"]> => {
  if (status === "payment-pending") return { kind: "canceled", stepsDone: 0, refund: "none-unpaid" };
  if (status === "default" || status === "measure-scheduled") return { kind: "canceled", stepsDone: 1, refund: "full" };
  return { kind: "canceled", stepsDone: 3, refund: "none-measured" };
};

export const handlers: RequestHandler[] = [
  // 실측 의뢰
  http.get("/api/measure-request/draft", () => HttpResponse.json({ step: "door", answers: {} } satisfies Draft)),
  http.post("/api/measure-request/draft", async ({ request }) => {
    flow.answers = ((await request.json()) as { answers: Answers }).answers;
    return new HttpResponse(null, { status: 204 });
  }),
  http.post("/api/estimates", async () => {
    await delay(500);
    return HttpResponse.json({ min: 2800000, max: 3600000 });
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

  // 실측비 결제 · 가입
  http.get("/api/measure-payment", () => HttpResponse.json(paymentBase)),
  http.get("/api/session", () => HttpResponse.json({ loggedIn: flow.loggedIn })),
  http.post("/api/sms/send", async () => {
    await delay(200);
    return HttpResponse.json({ remainingSec: 180 });
  }),
  http.post("/api/sms/verify", async ({ request }) => {
    const { code } = (await request.json()) as { code: string };
    await delay(200);
    return code === "000000" ? HttpResponse.json({ reason: "mismatch" }, { status: 400 }) : new HttpResponse(null, { status: 204 });
  }),
  http.post("/api/signup", () => {
    flow.loggedIn = true;
    return new HttpResponse(null, { status: 204 });
  }),
  http.post("/api/payments", async () => {
    await delay(700);
    flow.orderStatus = "default";
    return HttpResponse.json({ ok: true });
  }),

  // 주문 상세
  http.get("/api/orders/current", () => HttpResponse.json(orderFor(flow.orderStatus ?? "default"))),
  http.post("/api/orders/current/cancel", () => {
    const status = flow.orderStatus ?? "default";
    flow.closed = closedFor(status);
    flow.orderStatus = "closed";
    return new HttpResponse(null, { status: 204 });
  }),
  http.post("/api/orders/current/refund", () => {
    flow.closed = { kind: "unassigned", stepsDone: 1, refund: "full" };
    flow.orderStatus = "closed";
    return new HttpResponse(null, { status: 204 });
  }),
  http.post("/api/orders/current/reschedule", () => {
    flow.orderStatus = "default";
    return new HttpResponse(null, { status: 204 });
  }),

  // 견적 확인 · 시공 결제
  http.get("/api/quote", () => HttpResponse.json(quoteBase)),
  http.post("/api/quote/price", async ({ request }) => {
    const { color, glass } = (await request.json()) as { color: string; glass: string };
    await delay(600);
    return HttpResponse.json(priceFor(color, glass));
  }),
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
    flow.review = (await request.json()) as { stars: number; showcase: boolean };
    return new HttpResponse(null, { status: 204 });
  }),
];
