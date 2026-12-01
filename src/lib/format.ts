// 값 → 문구 조립. 모든 형식은 content.json 의 common.format.* 로 만든다
import { t } from "./content.ts";
import { addDaysIso, addYearIso, dateParts, kstDate, kstParts, parseInstant, todayKst } from "./kst.ts";

export const num = (n: number) => n.toLocaleString("ko-KR");
export const won = (n: number) => t("common.format.won", { n: num(n) });
export const wonMinus = (n: number) => t("common.format.won-minus", { n: num(Math.abs(n)) });
export const range = (min: number, max: number) => t("common.format.range", { min: won(min), max: won(max) });
export const mm = (n: number) => t("common.format.mm", { n: num(n) });
export const masterName = (name: string) => t("common.format.master-name", { name });

/** 날짜 표기는 한 덩어리 — 줄이 날짜 가운데서 끊기지 않게 공백은 줄바꿈 없는 공백, 괄호 앞 · 뒤(조사)는 단어 결합자로 잇는다 */
export function dateLabel(iso: string): string {
  const d = dateParts(iso);
  // 올해가 아닌 날짜에만 연도를 붙인다 (rv-80) — 올해 · 날짜 모두 한국 시간 기준
  const withYear = d.year !== dateParts(todayKst()).year;
  return t(withYear ? "common.format.date-with-year" : "common.format.date", {
    year: d.year,
    month: d.month,
    day: d.day,
    weekday: t(`common.weekday.${d.weekday}`),
  })
    .replace(/ /g, "\u00A0")
    .replace(/\(/g, "\u2060(")
    .replace(/\)/g, ")\u2060");
}

/** 날짜 + 시각 한 덩어리 (예: 11월 12일(목) 오후 3시) — 시각은 common.format.time · time-minute (분이 0이면 시만), 공백은 줄바꿈 없는 공백 */
export function dateTimeLabel(isoDateTime: string): string {
  // 날짜 · 시각 모두 같은 순간을 한국 시간으로 읽는다 — 시간대 표시(Z · +09:00)가 있어도 없어도 같은 날짜 · 시각
  const at = parseInstant(isoDateTime);
  const k = kstParts(at);
  const parts = {
    ampm: t(`common.format.ampm.${k.hour < 12 ? "am" : "pm"}`),
    hour: k.hour % 12 === 0 ? 12 : k.hour % 12,
    minute: k.minute,
  };
  const time = t(k.minute ? "common.format.time-minute" : "common.format.time", parts);
  return `${dateLabel(kstDate(at))} ${time.replace(/ /g, " ")}`;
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

export const addDays = addDaysIso;

/** 1년 뒤 같은 날 (보증 기간 = 시공 완료일 + 1년) */
export const addYear = addYearIso;

/** 순간 → 한국 날짜 YYYY-MM-DD (기기 시간대와 상관없다) */
export const toIso = (d: Date): string => kstDate(d);
