// 앱 안 이동 사이에 이어져야 하는 모의 서버 상태 (새로 열면 비운다)
import type { Answers, ClosedKind, OrderStatus } from "../../lib/types.ts";

type Flow = {
  orderStatus: OrderStatus | null;
  closed: { kind: ClosedKind; declineReason?: string; refund: "full" | "none-unpaid" | "none-measured"; stepsDone: number } | null;
  review: { stars: number; showcase: boolean } | null;
  loggedIn: boolean;
  answers: Answers;
};

export const flow: Flow = { orderStatus: null, closed: null, review: null, loggedIn: false, answers: {} };

export function resetFlow() {
  flow.orderStatus = null;
  flow.closed = null;
  flow.review = null;
  flow.loggedIn = false;
  flow.answers = {};
}
