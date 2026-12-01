import { describe, expect, it } from "vitest";
import { alternativesFor, doorFit, fitResult, hasExtraWork, installUnsure, keptHardDoor, needsWallwork, sortDoors } from "./doorFit.ts";

// Q-09 가: 옆벽 판정 (door-install-conditions.md 1절)
describe("doorFit", () => {
  it("옆벽 양쪽 다 있으면 포켓만 어렵다", () => {
    expect(doorFit("one-sliding", "both", undefined).status).toBe("ok");
    expect(doorFit("double-sliding", "both", undefined).status).toBe("ok");
    expect(doorFit("pocket", "both", undefined)).toEqual({ status: "hard", reason: "pocket-space" });
  });
  it("한쪽만 있으면 양개 연동 · 포켓이 어렵다", () => {
    expect(doorFit("double-sliding", "one", undefined)).toEqual({ status: "hard", reason: "both-walls" });
    expect(doorFit("pocket", "one", undefined).status).toBe("hard");
    expect(doorFit("hanger", "one", undefined).status).toBe("ok");
  });
  it("거의 없으면 폴딩 · 여닫이 · 피벗만 가능, 포켓은 벽 공사 답에 따른다", () => {
    for (const id of ["folding", "swing", "pivot"]) expect(doorFit(id, "none", undefined).status).toBe("ok");
    for (const id of ["one-sliding", "hanger", "two-sliding", "perfect-sliding", "double-sliding"]) expect(doorFit(id, "none", undefined)).toEqual({ status: "hard", reason: "short-wall" });
    expect(doorFit("pocket", "none", "yes").status).toBe("ok");
    expect(doorFit("pocket", "none", "no")).toEqual({ status: "hard", reason: "wallwork" });
    expect(doorFit("pocket", "none", null).status).toBe("check");
  });
  it("옆벽을 모르면 전부 실측 확인", () => {
    expect(doorFit("swing", null, undefined).status).toBe("check");
  });
});

describe("flow helpers", () => {
  it("벽 공사 질문은 진입 A 는 옆벽 거의 없음, 진입 B 는 포켓일 때만", () => {
    expect(needsWallwork({ sidewall: "none" }, false)).toBe(true);
    expect(needsWallwork({ sidewall: "none", doorType: "swing" }, true)).toBe(false);
    expect(needsWallwork({ sidewall: "none", doorType: "pocket" }, true)).toBe(true);
    expect(needsWallwork({ sidewall: "both", doorType: "pocket" }, true)).toBe(false);
  });
  it("설치 가능 결과", () => {
    expect(fitResult({ doorType: "one-sliding", sidewall: "both" })).toBe("ok");
    expect(fitResult({ doorType: "pocket", sidewall: "one" })).toBe("hard");
    expect(fitResult({ doorType: "one-sliding", sidewall: null })).toBe("unsure");
  });
  it("대안은 가능 문만 최대 3개", () => {
    const alts = alternativesFor({ doorType: "pocket", sidewall: "one" });
    expect(alts).toHaveLength(3);
    expect(alts).not.toContain("pocket");
    expect(alts).not.toContain("double-sliding");
  });
  it("카드 순서는 추천 → 확인 → 어려움, 같은 무리는 기존 순서", () => {
    const ids = sortDoors({ sidewall: "one" }).map((d) => d.id);
    expect(ids.slice(-2)).toEqual(["double-sliding", "pocket"]);
    expect(ids[0]).toBe("one-sliding");
  });
  it("안내 줄 조건", () => {
    expect(hasExtraWork("plaster")).toBe(true);
    expect(hasExtraWork("solid")).toBe(false);
    expect(hasExtraWork(null)).toBe(true);
    expect(installUnsure({ sidewall: null, ceiling: null }, false)).toEqual(["sidewall", "ceiling"]);
    expect(keptHardDoor({ doorType: "pocket", sidewall: "one" })).toBe(true);
    expect(keptHardDoor({ doorType: null, sidewall: "one" })).toBe(false);
  });
});
