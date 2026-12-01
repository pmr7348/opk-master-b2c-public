// 한국 시간대(Asia/Seoul · UTC+9 · 서머타임 없음) 기준 날짜·시각 도구 — 화면 · 계산이 기기 시간대와 상관없이 같은 날짜를 보게 한다
// 순수 함수만 둔다 (문구는 format.ts 가 content.json 으로 조립한다)

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
export const HOUR_MS = 60 * 60 * 1000;
export const DAY_MS = 24 * HOUR_MS;

export type KstParts = { year: number; month: number; day: number; hour: number; minute: number; weekday: number };

/** 시각 문자열 → 순간. 시간대 표시(Z · +09:00)가 없는 값은 한국 시간으로 읽는다. 날짜만(YYYY-MM-DD)이면 그날 00:00(한국) */
export function parseInstant(iso: string): Date {
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) return new Date(`${iso}T00:00:00+09:00`);
  return new Date(/(Z|[+-]\d{2}:?\d{2})$/i.test(iso) ? iso : `${iso}+09:00`);
}

/** 순간 → 한국 시간 기준 연 · 월 · 일 · 시 · 분 · 요일(0=일) */
export function kstParts(when: Date | string): KstParts {
  const d = typeof when === "string" ? parseInstant(when) : when;
  const k = new Date(d.getTime() + KST_OFFSET_MS);
  return { year: k.getUTCFullYear(), month: k.getUTCMonth() + 1, day: k.getUTCDate(), hour: k.getUTCHours(), minute: k.getUTCMinutes(), weekday: k.getUTCDay() };
}

const p2 = (n: number) => String(n).padStart(2, "0");

/** 순간 → 한국 날짜 YYYY-MM-DD */
export function kstDate(when: Date | string): string {
  const k = kstParts(when);
  return `${k.year}-${p2(k.month)}-${p2(k.day)}`;
}

/** 지금 한국 날짜 (테스트에서는 now 를 넘긴다) */
export const todayKst = (now: Date = new Date()): string => kstDate(now);

/** YYYY-MM-DD 한 날을 (연 · 월 · 일 · 요일) 로 — 기기 시간대와 상관없다 */
export function dateParts(iso: string): { year: number; month: number; day: number; weekday: number } {
  const [year, month, day] = iso.slice(0, 10).split(/\D/).map(Number);
  return { year, month, day, weekday: new Date(Date.UTC(year, month - 1, day)).getUTCDay() };
}

/** YYYY-MM-DD 에 일수를 더한다 */
export function addDaysIso(iso: string, days: number): string {
  const { year, month, day } = dateParts(iso);
  const d = new Date(Date.UTC(year, month - 1, day + days));
  return `${d.getUTCFullYear()}-${p2(d.getUTCMonth() + 1)}-${p2(d.getUTCDate())}`;
}

/** YYYY-MM-DD 에 한 해를 더한다 (2월 29일 → 다음 해 3월 1일 · 서버가 계산한 값이 있으면 그것을 쓴다) */
export function addYearIso(iso: string): string {
  const { year, month, day } = dateParts(iso);
  const d = new Date(Date.UTC(year + 1, month - 1, day));
  return `${d.getUTCFullYear()}-${p2(d.getUTCMonth() + 1)}-${p2(d.getUTCDate())}`;
}
