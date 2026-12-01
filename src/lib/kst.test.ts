import { afterEach, describe, expect, it, vi } from "vitest";
import { addDaysIso, addYearIso, dateParts, kstDate, kstParts, parseInstant, todayKst } from "./kst.ts";

afterEach(() => vi.useRealTimers());

describe("한국 시간대 경계 (00:30 KST = 전날 15:30 UTC)", () => {
  it("UTC 15:00 부터는 한국 날짜가 다음 날이다", () => {
    expect(kstDate("2026-11-11T14:59:59Z")).toBe("2026-11-11");
    expect(kstDate("2026-11-11T15:00:00Z")).toBe("2026-11-12");
  });

  it("00:30 KST 는 UTC 로는 전날이어도 한국 날짜 · 시각으로 읽는다", () => {
    const at = parseInstant("2026-11-12T00:30:00+09:00");
    expect(at.toISOString()).toBe("2026-11-11T15:30:00.000Z");
    expect(kstParts(at)).toMatchObject({ year: 2026, month: 11, day: 12, hour: 0, minute: 30, weekday: 4 });
  });

  it("시간대 표시가 없는 시각은 한국 시간으로 읽는다", () => {
    expect(parseInstant("2026-11-12T15:00:00").toISOString()).toBe("2026-11-12T06:00:00.000Z");
    expect(parseInstant("2026-11-12").toISOString()).toBe("2026-11-11T15:00:00.000Z");
  });

  it("지금 날짜(todayKst)는 기기 시간대와 상관없이 한국 기준이다 — 한국 오전 9시 전에도 어제가 아니다", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-11-11T15:30:00Z")); // 한국 11-12 00:30
    expect(todayKst()).toBe("2026-11-12");
    expect(new Date().toISOString().slice(0, 10)).toBe("2026-11-11"); // 예전 방식(UTC)이면 어제로 찍혔다
    vi.setSystemTime(new Date("2026-11-12T00:00:00Z")); // 한국 11-12 09:00
    expect(todayKst()).toBe("2026-11-12");
  });

  it("기기 시간대를 바꿔도 같은 값이다", () => {
    const before = process.env.TZ;
    try {
      for (const tz of ["America/Los_Angeles", "Asia/Tokyo", "UTC"]) {
        process.env.TZ = tz;
        expect(kstDate("2026-11-11T15:30:00Z")).toBe("2026-11-12");
        expect(dateParts("2026-11-12").weekday).toBe(4);
      }
    } finally {
      if (before === undefined) delete process.env.TZ;
      else process.env.TZ = before;
    }
  });
});

describe("날짜 계산", () => {
  it("일수를 더한다 (월 · 연 경계)", () => {
    expect(addDaysIso("2026-11-30", 1)).toBe("2026-12-01");
    expect(addDaysIso("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDaysIso("2026-03-01", -1)).toBe("2026-02-28");
  });
  it("한 해를 더한다", () => {
    expect(addYearIso("2026-12-01")).toBe("2027-12-01");
  });
});
