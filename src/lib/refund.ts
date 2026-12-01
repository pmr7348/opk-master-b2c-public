// 시공 대금 취소 규칙(P-04)과 환불 금액 계산 — 화면 · 확인창 · 목업 서버가 모두 이 한 곳의 함수만 쓴다
// 결제 뒤 24시간 안이면 낸 금액 전액 · 그 뒤(제작 시작)에는 시공비 + 추가 작업비만 (제품가는 환불 불가)
import { DAY_MS, parseInstant } from "./kst.ts";

/** 취소 가능한 전액 환불 기간 */
export const FULL_REFUND_WINDOW_MS = DAY_MS;

/** 결제 시각(paidAt) 에서 전액 환불 마감 시각 — 한국 시간 +09:00 표기 ISO */
export function cancelDeadlineOf(paidAt: string): string {
  const end = new Date(parseInstant(paidAt).getTime() + FULL_REFUND_WINDOW_MS);
  const k = new Date(end.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 19);
  return `${k}+09:00`;
}

/** 마감이 지났는지 — 마감 시각 정각까지는 전액 */
export function isPastDeadline(paidAt: string, now: Date | number): boolean {
  const at = typeof now === "number" ? now : now.getTime();
  return at > parseInstant(paidAt).getTime() + FULL_REFUND_WINDOW_MS;
}

export type ConstructionPay = { amount: number; paidAt: string };
export type PlanBreakdown = { labor: number; extra: number; product: number };
export type CancelPlan = PlanBreakdown & { kind: "full-24h" | "partial"; deadline: string; refund: number };

/** 환불 금액 한 곳 — 전액이면 낸 금액, 부분이면 시공비 + 추가 작업비 */
export function refundAmount(kind: CancelPlan["kind"], paid: number, b: PlanBreakdown): number {
  return kind === "full-24h" ? paid : b.labor + b.extra;
}

/** 지금 취소하면 어떻게 환불되는지 — 마감 · 종류 · 금액 · 내역 */
export function cancelPlanOf(construction: ConstructionPay, b: PlanBreakdown, now: Date | number): CancelPlan {
  const kind = isPastDeadline(construction.paidAt, now) ? "partial" : "full-24h";
  return { kind, deadline: cancelDeadlineOf(construction.paidAt), refund: refundAmount(kind, construction.amount, b), ...b };
}
