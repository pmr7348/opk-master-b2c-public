import { describe, expect, it } from "vitest";
import { cancelDeadlineOf, cancelPlanOf, FULL_REFUND_WINDOW_MS, isPastDeadline, refundAmount } from "./refund.ts";
import { parseInstant } from "./kst.ts";

// 견적 3,020,000원 = 제품 2,480,000 + 시공비 450,000 + 추가 작업 120,000 − 실측비 30,000
const BREAKDOWN = { labor: 450000, extra: 120000, product: 2480000 };
const PAID = { amount: 3020000, paidAt: "2026-11-11T15:00:00+09:00" };
const at = (iso: string) => parseInstant(iso).getTime();

describe("24시간 전액 환불 마감 (결제 시각에서 계산)", () => {
  it("마감 = 결제 시각 + 24시간 (한국 시간 표기)", () => {
    expect(cancelDeadlineOf("2026-11-11T15:00:00+09:00")).toBe("2026-11-12T15:00:00+09:00");
    expect(cancelDeadlineOf("2026-11-11T06:00:00Z")).toBe("2026-11-12T15:00:00+09:00");
    expect(FULL_REFUND_WINDOW_MS).toBe(24 * 60 * 60 * 1000);
  });

  it("마감 정각까지는 전액 · 1초라도 지나면 지난 것", () => {
    expect(isPastDeadline(PAID.paidAt, at("2026-11-12T15:00:00+09:00"))).toBe(false);
    expect(isPastDeadline(PAID.paidAt, at("2026-11-12T15:00:01+09:00"))).toBe(true);
    expect(isPastDeadline(PAID.paidAt, at("2026-11-11T15:00:00+09:00"))).toBe(false);
  });

  it("자정을 넘긴 결제도 같은 규칙 (00:30 KST 결제 → 다음 날 00:30 까지)", () => {
    const paidAt = "2026-11-12T00:30:00+09:00";
    expect(cancelDeadlineOf(paidAt)).toBe("2026-11-13T00:30:00+09:00");
    expect(isPastDeadline(paidAt, new Date("2026-11-12T15:30:00Z"))).toBe(false); // = 한국 11-13 00:30
    expect(isPastDeadline(paidAt, new Date("2026-11-12T15:30:01Z"))).toBe(true);
  });
});

describe("환불 금액 계산 (한 곳)", () => {
  it("24시간 안: 낸 금액 전액", () => {
    const plan = cancelPlanOf(PAID, BREAKDOWN, at("2026-11-12T10:00:00+09:00"));
    expect(plan.kind).toBe("full-24h");
    expect(plan.refund).toBe(3020000);
    expect(plan.deadline).toBe("2026-11-12T15:00:00+09:00");
  });

  it("마감 뒤: 시공비 + 추가 작업비만 (제품가 제외)", () => {
    const plan = cancelPlanOf(PAID, BREAKDOWN, at("2026-11-12T15:00:01+09:00"));
    expect(plan.kind).toBe("partial");
    expect(plan.refund).toBe(570000);
    expect(plan.product).toBe(2480000);
    expect(plan.refund).toBe(plan.labor + plan.extra);
  });

  it("부분 환불: 환불액 + 제외 제품가 = 결제 금액 + 실측비 (실측비는 시공 대금에서 이미 차감)", () => {
    const MEASURE_FEE = 30000;
    const plan = cancelPlanOf(PAID, BREAKDOWN, at("2026-11-12T15:00:01+09:00"));
    expect(plan.refund + plan.product).toBe(PAID.amount + MEASURE_FEE);
  });

  it("종류별 금액", () => {
    expect(refundAmount("full-24h", 3020000, BREAKDOWN)).toBe(3020000);
    expect(refundAmount("partial", 3020000, BREAKDOWN)).toBe(570000);
  });
});
