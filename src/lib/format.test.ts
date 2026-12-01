import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { addDays, dateLabel, dateTimeLabel, num, range, toIso, won, wonMinus } from "./format.ts";

/** 줄바꿈 없는 공백 · 단어 결합자는 화면용이라 비교에서는 뺀다 */
const plain = (s: string) => s.replace(/\u2060/g, "").replace(/\u00A0/g, " ");

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-11-11T06:00:00Z"));
});
afterEach(() => vi.useRealTimers());

describe("금액 포맷", () => {
  it("천 단위 쉼표 + 원", () => {
    expect(won(0)).toBe("0원");
    expect(won(30000)).toBe("30,000원");
    expect(won(3020000)).toBe("3,020,000원");
    expect(num(1234567)).toBe("1,234,567");
  });
  it("마이너스는 부호 기호를 앞에 둔다 (절댓값 사용)", () => {
    expect(wonMinus(30000)).toBe("−30,000원");
    expect(wonMinus(-30000)).toBe("−30,000원");
  });
  it("가격대", () => {
    expect(range(2500000, 3200000)).toBe("2,500,000원~3,200,000원");
  });
});

describe("날짜 · 시각 문구 (한국 시간 기준)", () => {
  it("날짜만 — 올해는 연도 없이, 다른 해는 연도를 붙인다", () => {
    expect(plain(dateLabel("2026-11-12"))).toBe("11월 12일(목)");
    expect(plain(dateLabel("2027-01-03"))).toBe("2027년 1월 3일(일)");
  });

  it("한국 날짜 경계: 00:30 KST 는 UTC(전날 15:30Z) 응답이어도 12일 오전 12시 30분", () => {
    expect(plain(dateTimeLabel("2026-11-11T15:30:00Z"))).toBe("11월 12일(목) 오전 12시 30분");
    expect(plain(dateTimeLabel("2026-11-12T00:30:00+09:00"))).toBe("11월 12일(목) 오전 12시 30분");
  });

  it("23:59 KST 는 11일, UTC 15:00 정각부터 12일 (날짜와 시각이 같은 순간에서 나온다)", () => {
    expect(plain(dateTimeLabel("2026-11-11T14:59:00Z"))).toBe("11월 11일(수) 오후 11시 59분");
    expect(plain(dateTimeLabel("2026-11-11T15:00:00Z"))).toBe("11월 12일(목) 오전 12시");
  });

  it("시간대 표시가 없으면 한국 시간 · 분이 0이면 시만", () => {
    expect(plain(dateTimeLabel("2026-11-12T15:00:00"))).toBe("11월 12일(목) 오후 3시");
    expect(plain(dateTimeLabel("2026-11-12T12:05:00"))).toBe("11월 12일(목) 오후 12시 5분");
  });

  it("올해 판단도 한국 시간 — 한국 새해 0시 30분(UTC 12-31 15:30)은 이미 다음 해", () => {
    vi.setSystemTime(new Date("2026-12-31T15:30:00Z")); // 한국 2027-01-01 00:30
    expect(plain(dateLabel("2027-01-03"))).toBe("1월 3일(일)");
    expect(plain(dateLabel("2026-12-31"))).toBe("2026년 12월 31일(목)");
  });
});

describe("오늘 날짜 유틸", () => {
  it("toIso 는 한국 날짜 — 한국 오전 9시 전(UTC 로는 전날)에도 오늘", () => {
    expect(toIso(new Date("2026-11-11T15:30:00Z"))).toBe("2026-11-12");
    expect(addDays(toIso(new Date("2026-11-11T15:30:00Z")), 2)).toBe("2026-11-14");
  });
});
