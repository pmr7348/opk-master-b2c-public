// 값 → 문구 조립. 모든 형식은 content.json 의 common.format.* 로 만든다
import { t } from "./content.ts";

export const num = (n: number) => n.toLocaleString("ko-KR");
export const won = (n: number) => t("common.format.won", { n: num(n) });
export const wonMinus = (n: number) => t("common.format.won-minus", { n: num(Math.abs(n)) });
export const range = (min: number, max: number) => t("common.format.range", { min: won(min), max: won(max) });
export const mm = (n: number) => t("common.format.mm", { n: num(n) });
export const masterName = (name: string) => t("common.format.master-name", { name });

/** 날짜 표기는 한 덩어리 — 줄이 날짜 가운데서 끊기지 않게 공백은 줄바꿈 없는 공백, 괄호 앞 · 뒤(조사)는 단어 결합자로 잇는다 */
export function dateLabel(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  return t("common.format.date", {
    month: d.getMonth() + 1,
    day: d.getDate(),
    weekday: t(`common.weekday.${d.getDay()}`),
  })
    .replace(/ /g, "\u00A0")
    .replace(/\(/g, "\u2060(")
    .replace(/\)/g, ")\u2060");
}

export type Slot = { date: string; ampm: "am" | "pm" };
export const slotLabel = (s: Slot) =>
  t("common.format.slot", { date: dateLabel(s.date), ampm: t(`common.format.ampm.${s.ampm}`) });

/** 남은 시간 — 0초는 적지 않는다 (분만 · 초만 · 둘 다) */
export function remaining(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (seconds === 0) return t("common.format.remaining-minutes", { minutes });
  if (minutes === 0) return t("common.format.remaining-seconds", { seconds });
  return t("common.format.remaining", { minutes, seconds });
}

/** 휴대폰 번호 — 숫자만 받아 앞 3자리 · 가운데 · 끝 4자리로 나눠 적는다 (10자리 미만이면 입력한 그대로) */
export function phoneLabel(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 10) return raw;
  return t("common.format.phone", { head: digits.slice(0, 3), middle: digits.slice(3, digits.length - 4), tail: digits.slice(-4) });
}

export function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function toIso(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
