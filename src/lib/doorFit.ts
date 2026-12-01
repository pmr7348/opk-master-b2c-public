// 설치 가능 판정 목업 — design/06-planning-review/door-install-conditions.md 1절 '가' 표를 옆벽 4지선다로 옮긴 것이다.
// Q-09 가: 도면 값 + 스토퍼 · 손잡이 여유 50mm 를 앱이 mm 로 묻지 않고 그림 선택지로 대신한다. 기사님 확인 전 임시값이라 고객 화면에는 '참고용 · 실측 때 확정' 성격 안내만 쓴다.
import type { Answers } from "./types.ts";

/** 도어 종류 9종 (모르겠어요 제외) — 같은 무리 안의 표시 순서 */
export const DOOR_IDS = ["one-sliding", "perfect-sliding", "two-sliding", "double-sliding", "pocket", "hanger", "folding", "pivot", "swing"] as const;
export type DoorId = (typeof DOOR_IDS)[number];

/** ok = 달 수 있어 보여요(추천) · check = 실측 때 확인(배지 없음) · hard = 어려울 수 있어요(회색 + 이유) */
export type FitStatus = "ok" | "check" | "hard";
export type HardReason = "pocket-space" | "both-walls" | "short-wall" | "wallwork";
export type Fit = { status: FitStatus; reason?: HardReason };

// 옆벽 '거의 없어요'에서도 달 수 있는 문 (겹치지 않고 접히거나 열리는 문)
const NO_WALL_OK = new Set<string>(["folding", "swing", "pivot"]);

/** 옆벽 · 벽 공사 답으로 문마다 판정한다. 옆벽 null(모르겠어요) = 전부 실측 확인 */
export function doorFit(door: string, sidewall: Answers["sidewall"], wallwork: Answers["wallwork"]): Fit {
  if (sidewall === undefined || sidewall === null) return { status: "check" };
  if (sidewall === "both") return door === "pocket" ? { status: "hard", reason: "pocket-space" } : { status: "ok" };
  if (sidewall === "one") {
    if (door === "pocket") return { status: "hard", reason: "pocket-space" };
    if (door === "double-sliding") return { status: "hard", reason: "both-walls" };
    return { status: "ok" };
  }
  // 옆벽 거의 없음
  if (door === "pocket") {
    if (wallwork === "yes") return { status: "ok" };
    if (wallwork === "no") return { status: "hard", reason: "wallwork" };
    return { status: "check" };
  }
  return NO_WALL_OK.has(door) ? { status: "ok" } : { status: "hard", reason: "short-wall" };
}

/** 벽 공사 질문이 필요한가 — 진입 A: 옆벽이 거의 없으면 · 진입 B: 고른 문이 포켓이고 옆벽이 거의 없으면 */
export const needsWallwork = (answers: Answers, entryB: boolean) => answers.sidewall === "none" && (!entryB || answers.doorType === "pocket");

/** 고른 문 기준 설치 가능 결과 화면 — ok · hard · unsure(실측 때 확인) */
export function fitResult(answers: Answers): "ok" | "hard" | "unsure" {
  const f = doorFit(answers.doorType ?? "", answers.sidewall, answers.wallwork);
  return f.status === "ok" ? "ok" : f.status === "hard" ? "hard" : "unsure";
}

/** 어려운 문 대신 고를 수 있는 '가능' 문 (최대 3개) */
export const alternativesFor = (answers: Answers, limit = 3): string[] =>
  DOOR_IDS.filter((id) => id !== answers.doorType && doorFit(id, answers.sidewall, answers.wallwork).status === "ok").slice(0, limit);

/** 도어 고르기 카드 순서 — 추천 → 실측 확인 → 회색, 같은 무리 안은 기존 순서 (pc-85) */
export function sortDoors(answers: Answers): { id: string; fit: Fit }[] {
  const rank: Record<FitStatus, number> = { ok: 0, check: 1, hard: 2 };
  return DOOR_IDS.map((id, i) => ({ id, fit: doorFit(id, answers.sidewall, answers.wallwork), i }))
    .sort((a, b) => rank[a.fit.status] - rank[b.fit.status] || a.i - b.i)
    .map(({ id, fit }) => ({ id, fit }));
}

/** 천장이 석고 · 우물천장 · 몰딩 · 모르겠어요 → 예상 가격에 '추가 작업이 생길 수 있어요' 한 줄 */
export const hasExtraWork = (ceiling: Answers["ceiling"]) => ceiling === undefined ? false : ceiling === null || ceiling === "plaster" || ceiling === "recess-molding";

/** 옆벽 · 천장 · 벽 공사 중 모르겠어요가 있으면 '실측 때 설치 방법을 확인해요' 한 줄 — 가격대는 넓히지 않는다 (pc-80) */
export function installUnsure(answers: Answers, entryB: boolean): ("sidewall" | "ceiling" | "wallwork")[] {
  const out: ("sidewall" | "ceiling" | "wallwork")[] = [];
  if (answers.sidewall === null) out.push("sidewall");
  if (answers.ceiling === null) out.push("ceiling");
  if (answers.wallwork === null && needsWallwork(answers, entryB)) out.push("wallwork");
  return out;
}

/** 어려운 문을 그대로 고른 채 진행하는가 → 예상 가격에 door-check-note */
export const keptHardDoor = (answers: Answers): boolean => typeof answers.doorType === "string" && doorFit(answers.doorType, answers.sidewall, answers.wallwork).status === "hard";
