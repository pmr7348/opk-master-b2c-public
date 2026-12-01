// 주문 상세 모의 데이터 — 상태마다 한 건. 주문번호가 같으면 의뢰 내용(도어 종류 · 장소 · 폭 · 현장 사진)도 모두 같다 (검정 2연동 · rv-48) (금액 · 날짜는 서로 맞게 둔다: 실측비 30,000 · 견적 총액 3,020,000 · 견적 도착 = 실측 다음 날 · 견적 기한 = 도착일 + 7일 · 오늘은 2026-11-11)
import type { Order, OrderStatus } from "../../lib/types.ts";
import { MOCK_NOW } from "./clock.ts";
import { flow } from "./flow.ts";

export const master = { name: "김도현", company: "한빛중문시공", rating: "4.9", reviews: 38, photo: "/assets/photo/masters/master-1.webp" };
export const master2 = { name: "박성호", company: "대성도어", rating: "4.8", reviews: 52, photo: "/assets/photo/masters/master-2.webp" };
export const master3 = { name: "이정민", company: "우리집중문", rating: "4.9", reviews: 21, photo: "/assets/photo/masters/master-3.webp" };

// 오늘 = 2026-11-11 — 앞으로 잡힌 일정(희망 일시 · 방문 예정 · 시공 일정)은 모두 오늘 이후, 지난 일(실측 · 견적 도착 · 결제)만 과거 날짜다
const base: Order = {
  number: "OPK-20261105-0412",
  status: "default",
  requestedSlots: [
    { date: "2026-11-13", ampm: "am" },
    { date: "2026-11-14", ampm: "pm" },
  ],
  request: {
    doorType: "two-sliding",
    place: "living-kitchen",
    width: "1-2m",
    existingDoor: "no",
    address: "서울 성동구 성수이로 118 성수 하이츠 101동 1204호",
    photos: ["/assets/photo/before-after/pair1-before.webp", "/assets/photo/before-after/pair2-before.webp"],
  },
  fee: 30000,
  feeDate: "2026-11-05",
  feePaid: true,
  // 카드로 낸 목업 — 환불도 카드로 취소된다 (지갑으로 낸 경우만 지갑 환불금 · 결제 수단을 바꾸면 flow.payMethod 가 덮는다)
  feeMethod: "card",
  cancelRefund: 30000,
};

// 견적 결제 직후 — 실측 어제(11-10) · 견적 오늘 도착(11-11 · 기한 11-18) · 시공 대금 오늘 결제
const measured = { master, measureSlot: { date: "2026-11-10", ampm: "am" as const } };
const afterQuote = {
  ...measured,
  construction: { amount: 3020000, date: "2026-11-11", paidAt: MOCK_NOW },
  constructionMethod: "card" as const,
  quoteArrival: "2026-11-11",
  quoteDue: "2026-11-18",
  weeks: 3,
};
// 결제한 지 며칠 지난 시공 단계 — 실측 11-04 · 견적 11-05 · 시공 대금 11-06 결제 (제작은 시작됨)
const early = {
  master,
  measureSlot: { date: "2026-11-04", ampm: "am" as const },
  construction: { amount: 3020000, date: "2026-11-06", paidAt: "2026-11-06T15:00:00+09:00" },
  constructionMethod: "card" as const,
  quoteArrival: "2026-11-05",
  quoteDue: "2026-11-12",
  weeks: 3,
};
// 취소 규칙(P-04) — 결제 뒤 24시간 안이면 전액 · 제작이 시작된 뒤 시공 전이면 시공비 + 추가 작업비(제품가는 환불 불가). 금액은 quote.ts 값과 같다 (시공비 450,000 + 추가 작업 120,000)
// 종류(전액 · 부분) · 마감 · 환불 금액은 결제 시각(construction.paidAt)에서 lib/refund.ts 가 계산한다 — 여기에는 내역만 둔다
export const PLAN = { labor: 450000, extra: 120000, product: 2480000 };
const INSTALL = { date: "2026-12-01", ampm: "am" as const };

const byStatus: Record<OrderStatus, Partial<Order>> = {
  default: {},
  "payment-pending": { feePaid: false, cancelRefund: null, unpaidRemainingSec: 1500 },
  // 방문 예정 = 앞으로 (11-13) · 방문 당일(measuring) = 오늘 (11-11)
  "measure-scheduled": { master, measureSlot: { date: "2026-11-13", ampm: "am" }, cancelRefund: 30000 },
  measuring: { master, measureSlot: { date: "2026-11-11", ampm: "am" }, cancelRefund: 0, visitDayCancel: true },
  "quote-ready": { ...measured, quoteArrival: "2026-11-11", quoteDue: "2026-11-18", cancelRefund: 0 },
  production: { ...afterQuote, cancelPlan: PLAN, cancelRefund: null },
  "schedule-pick": {
    ...early,
    installCandidates: [
      { date: "2026-12-01", ampm: "am" },
      { date: "2026-12-02", ampm: "pm" },
      { date: "2026-12-04", ampm: "am" },
    ],
    cancelPlan: PLAN,
    cancelRefund: null,
  },
  "schedule-confirmed": {
    ...early,
    installSlot: INSTALL,
    installChangeCandidates: [
      { date: "2026-12-03", ampm: "am" },
      { date: "2026-12-05", ampm: "pm" },
    ],
    cancelPlan: PLAN,
    cancelRefund: null,
  },
  "schedule-change-requested": { ...early, installSlot: INSTALL, changeRequest: { from: INSTALL }, cancelPlan: PLAN, cancelRefund: null },
  "in-progress": { ...early, installSlot: INSTALL, cancelRefund: 0 },
  "confirm-pending": { ...early, installSlot: INSTALL, autoConfirmDue: "2026-12-08", cancelRefund: 0 },
  done: {
    installedPhotos: ["/assets/photo/before-after/pair1-after.webp", "/assets/photo/before-after/pair2-after.webp"],
    ...early, installSlot: INSTALL, cancelRefund: 0 },
  // 실측 종료 — 견적 기한이 지나 종료됐다 (사용자 취소는 cancelled)
  closed: {
    cancelRefund: null,
    master,
    measureSlot: { date: "2026-10-20", ampm: "am" },
    quoteArrival: "2026-10-21",
    quoteDue: "2026-10-28",
    closed: { kind: "expired", stepsDone: 5, refund: "none-measured" },
  },
  // 취소됨 — 사용자 취소 · 결제 30분 초과 자동 취소 (환불 전액)
  cancelled: {
    cancelRefund: null,
    closed: { kind: "canceled", stepsDone: 1, refund: "full" },
  },
  "unassigned-24h": { cancelRefund: 30000 },
  "as-requested": {
    installedPhotos: ["/assets/photo/before-after/pair1-after.webp", "/assets/photo/before-after/pair2-after.webp"],
    ...early,
    installSlot: INSTALL,
    cancelRefund: 0,
    // 확정 방문 일시 · 담당 기사 — 원래 시공한 기사님이 우선 (P-09)
    as: { stage: 1, visit: { slot: { date: "2026-12-16", ampm: "am" }, master: master.name, original: true } },
  },
  "issue-reported": { ...early, installSlot: INSTALL, autoConfirmDue: "2026-12-08", cancelRefund: 0 },
};

/** 모의 서버가 지금 주문 상태로 내려 주는 한 건. flow.closed 가 있으면 닫힌 주문으로 덮는다 */
export function orderFor(status: OrderStatus): Order {
  const order: Order = { ...base, ...byStatus[status], status, serverNow: MOCK_NOW };
  // done = 후기를 아직 안 쓴 주문(내 후기 카드 없음) · 후기를 쓰면 공개 상태(검토 중 · 공개됨 · 비공개)가 붙는다
  if ((status === "done" || status === "as-requested") && flow.review) order.review = flow.review;
  if (status === "as-requested" && !flow.review) order.review = { stars: 5, showcase: true, tags: ["kind", "precise"], visibility: "published" };
  if (status === "default" && !flow.notifications.order) order.notifOff = true;
  if (flow.payMethod) {
    order.feeMethod = flow.payMethod;
    if (order.construction) order.constructionMethod = flow.payMethod;
  }
  if (status === "issue-reported" && flow.revisit) order.revisit = flow.revisit;
  if (status === "as-requested" && flow.asStage !== null) order.as = { ...order.as, stage: flow.asStage };
  // 후보에서 일정을 확정했거나(flow.installSlot) 일정 변경을 요청한 뒤의 시공 일정
  if (flow.installSlot && (status === "schedule-confirmed" || status === "schedule-change-requested")) order.installSlot = flow.installSlot;
  if (status === "schedule-change-requested") {
    if (flow.changeNoSlot) {
      delete order.installSlot;
      order.changeRequest = {};
    } else order.changeRequest = { from: order.installSlot };
  }
  if ((status === "closed" || status === "cancelled") && flow.closed) {
    const { construction, constructionMethod, ...closed } = flow.closed;
    order.closed = closed;
    order.feePaid = closed.refund !== "none-unpaid";
    // 시공 대금을 낸 뒤 취소했으면 낸 시공 대금과 환불 결과를 함께 보인다
    if (construction) {
      order.construction = construction;
      order.constructionMethod = constructionMethod ?? "card";
    }
  }
  return order;
}
