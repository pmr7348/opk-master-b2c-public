// 예상 가격대 목업 — 답(종류 · 폭 · 기존 문)에 따라 달라진다. 모르겠어요(null)는 그 항목의 전체 범위로 넓힌다 (P-01 · P-02)
// 포함 범위: 제품 + 시공비 + 부가세. 철거 · 전기 등 추가 작업은 실측 뒤 견적에 따로 (가격대에 넣지 않는다)
import type { Answers, Estimate } from "../../lib/types.ts";

const DOOR_BASE: Record<string, number> = {
  "one-sliding": 3000000,
  "perfect-sliding": 3300000,
  "two-sliding": 3200000,
  "double-sliding": 3600000,
  pocket: 3900000,
  hanger: 2900000,
  folding: 2600000,
  pivot: 3400000,
  swing: 2400000,
};
const WIDTH_FACTOR: Record<string, number> = { "under-1-2m": 0.8, "1-2m": 1, "2-3m": 1.3, "over-3m": 1.6 };
const EXISTING_ADD: Record<string, number> = { yes: 100000, no: 0 };

const round = (n: number, unit = 10000) => Math.round(n / unit) * unit;
const pick = <T>(table: Record<string, T>, answer: string | null | undefined): T[] =>
  answer === null || answer === undefined ? Object.values(table) : answer in table ? [table[answer]] : Object.values(table);

export function estimateFor(answers: Answers): Estimate {
  const doors = pick(DOOR_BASE, answers.doorType);
  const widths = pick(WIDTH_FACTOR, answers.width);
  const existings = pick(EXISTING_ADD, answers.existingDoor);
  const mids: number[] = [];
  for (const d of doors) for (const w of widths) for (const e of existings) mids.push(d * w + e);
  // 한 가지로 정해진 답이면 중심값 ±12.5% — 모르겠어요가 섞이면 가능한 값 전체의 가장 낮은 값 ~ 가장 높은 값
  const lo = Math.min(...mids);
  const hi = Math.max(...mids);
  const unsure: Estimate["unsure"] = [];
  if (answers.doorType === null) unsure.push("door");
  if (answers.width === null) unsure.push("width");
  if (answers.existingDoor === null) unsure.push("existing");
  return { min: round(lo * 0.875), max: round(hi * 1.125), unsure };
}
