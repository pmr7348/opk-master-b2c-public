// 주문 상세 모의 데이터 — 상태마다 한 건. 주문번호가 같으면 의뢰 내용(도어 종류 · 장소 · 폭 · 현장 사진)도 모두 같다 (검정 2연동 · rv-48) (금액 · 날짜는 서로 맞게 둔다: 실측비 30,000 · 견적 총액 3,020,000 · 견적 도착 = 실측 다음 날 11-10 · 견적 기한 = 도착일 + 7일 = 11-17)
import type { Order, OrderStatus } from "../../lib/types.ts";
import { flow } from "./flow.ts";

const master = { name: "김도현", company: "한빛중문시공", rating: "4.9", reviews: 38 };

const base: Order = {
  number: "OPK-20261105-0412",
  status: "default",
  requestedSlots: [
    { date: "2026-11-09", ampm: "am" },
    { date: "2026-11-10", ampm: "pm" },
  ],
  request: {
    doorType: "two-sliding",
    place: "living-kitchen",
    width: "1-2m",
    existingDoor: "yes",
    address: "서울 성동구 성수이로 118 성수 하이츠 101동 1204호",
    photos: ["/assets/photo/before-after/pair1-before.webp", "/assets/photo/before-after/pair2-before.webp"],
  },
  fee: 30000,
  feeDate: "2026-11-05",
  feePaid: true,
  cancelRefund: 30000,
};

const withMaster = { master, measureSlot: { date: "2026-11-09", ampm: "am" as const } };
const afterQuote = {
  ...withMaster,
  construction: { amount: 3020000, date: "2026-11-11" },
  quoteArrival: "2026-11-10",
  quoteDue: "2026-11-17",
  weeks: 3,
};

const byStatus: Record<OrderStatus, Partial<Order>> = {
  default: {},
  "payment-pending": { feePaid: false, cancelRefund: null, unpaidRemainingSec: 1500 },
  "measure-scheduled": { ...withMaster, cancelRefund: 30000 },
  measuring: { ...withMaster, cancelRefund: 0, visitDayCancel: true },
  "quote-ready": { ...withMaster, quoteArrival: "2026-11-10", quoteDue: "2026-11-17", cancelRefund: 0 },
  production: { ...afterQuote, cancelRefund: 0 },
  "schedule-confirmed": { ...afterQuote, installSlot: { date: "2026-12-01", ampm: "am" }, cancelRefund: 0 },
  "in-progress": { ...afterQuote, installSlot: { date: "2026-12-01", ampm: "am" }, cancelRefund: 0 },
  "confirm-pending": { ...afterQuote, installSlot: { date: "2026-12-01", ampm: "am" }, autoConfirmDue: "2026-12-08", cancelRefund: 0 },
  done: {
    installedPhotos: ["/assets/photo/before-after/pair1-after.webp", "/assets/photo/before-after/pair2-after.webp"],
    ...afterQuote, installSlot: { date: "2026-12-01", ampm: "am" }, cancelRefund: 0 },
  closed: {
    cancelRefund: null,
    quoteArrival: "2026-11-10",
    quoteDue: "2026-11-17",
    closed: { kind: "canceled", stepsDone: 1, refund: "full" },
  },
  "unassigned-24h": { cancelRefund: 30000 },
  "issue-reported": { ...afterQuote, installSlot: { date: "2026-12-01", ampm: "am" }, autoConfirmDue: "2026-12-08", cancelRefund: 0 },
};

/** 모의 서버가 지금 주문 상태로 내려 주는 한 건. flow.closed 가 있으면 닫힌 주문으로 덮는다 */
export function orderFor(status: OrderStatus): Order {
  const order: Order = { ...base, ...byStatus[status], status };
  if (status === "done" && flow.review) order.review = flow.review;
  if (status === "done" && !flow.review) order.review = { stars: 5, showcase: true };
  if (status === "closed" && flow.closed) {
    order.closed = { ...flow.closed };
    order.feePaid = flow.closed.refund !== "none-unpaid";
  }
  return order;
}
