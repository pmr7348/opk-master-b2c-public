// 주문 카드 · 주문 줄이 같이 쓰는 이동 · 문구 조립 (home · my-orders)
import { api } from "./api.ts";
import { t } from "./content.ts";
import { dateLabel, remaining, slotLabel, won } from "./format.ts";
import { navigate } from "./router.ts";
import type { Order, ScreenId } from "./types.ts";
import { primaryOf, type Primary } from "../screens/order-detail/status.ts";

const TARGET: Record<NonNullable<Primary>, ScreenId> = {
  "pay-measure-fee": "measure-payment",
  "view-quote": "quote-checkout",
  "start-completion-check": "completion-review",
  "call-master": "masked-call",
};

/** 주문 상세와 같은 주 버튼 — 같은 문구 키 (screens.order-detail.{상태}.{행동}) */
export const orderAction = (order: Order) => {
  const primary = primaryOf(order.status);
  return primary ? { primary, label: t(`screens.order-detail.${order.status}.${primary}`, { amount: won(order.fee) }) } : null;
};

/** 이 주문을 현재 주문으로 고른 뒤 이동 (모의 서버에 주문 하나뿐이라 상태를 알린다) */
async function select(order: Order) {
  await api("/api/orders/select", { method: "POST", body: { status: order.status } });
}
export async function openOrderDetail(order: Order) {
  await select(order);
  await navigate("order-detail");
}
export async function runOrderAction(order: Order) {
  const act = orderAction(order);
  if (!act) return openOrderDetail(order);
  await select(order);
  await navigate(TARGET[act.primary]);
}

/** 주문 카드 · 줄의 "다음 일" 한 줄 — 상태마다 content.json 키 하나 */
export function nextLine(order: Order, S: string): string {
  const k = (key: string) => t(`${S}.order-row-next-${key}`, {});
  switch (order.status) {
    case "payment-pending":
      return t(`${S}.order-row-next-pay`, { remaining: remaining(order.unpaidRemainingSec ?? 0) });
    case "measure-scheduled":
    case "measuring":
      return order.measureSlot ? t(`${S}.order-row-next-measure`, { slot: slotLabel(order.measureSlot) }) : k("none");
    case "quote-ready":
      return order.quoteDue ? t(`${S}.order-row-next-quote`, { date: dateLabel(order.quoteDue) }) : k("none");
    case "schedule-confirmed":
    case "in-progress":
      return order.installSlot ? t(`${S}.order-row-next-install`, { slot: slotLabel(order.installSlot) }) : k("none");
    case "confirm-pending":
      return order.autoConfirmDue ? t(`${S}.order-row-next-confirm`, { date: dateLabel(order.autoConfirmDue) }) : k("none");
    default:
      return k("none");
  }
}
