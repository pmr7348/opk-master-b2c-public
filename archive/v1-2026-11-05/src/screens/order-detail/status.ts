// 주문 상태 → 상태 카드 문구 · 진행 표시 · 보이는 구역. 문구는 모두 content.json 키로 만든다
import type { ReactNode } from "react";
import { t } from "../../lib/content.ts";
import { dateLabel, remaining, slotLabel, won } from "../../lib/format.ts";
import { IcAlert, IcBox, IcCalendar, IcCard, IcCheckCircle, IcCircleClose, IcDoc, IcRuler, IcSearch, IcTool } from "../../lib/icons.tsx";
import type { StepState } from "../../components/custom/StepProgress/StepProgress.tsx";
import type { Order, OrderStatus } from "../../lib/types.ts";

const S = "screens.order-detail";

export type Tone = "neutral" | "warning" | "positive" | "critical";
export type Primary = "pay-measure-fee" | "call-master" | "view-quote" | "start-completion-check" | null;

const TONE: Record<OrderStatus, Tone> = {
  default: "neutral",
  "payment-pending": "warning",
  "measure-scheduled": "neutral",
  measuring: "neutral",
  "quote-ready": "warning",
  production: "neutral",
  "schedule-confirmed": "neutral",
  "in-progress": "neutral",
  "confirm-pending": "warning",
  done: "positive",
  closed: "critical",
  "unassigned-24h": "warning",
  "issue-reported": "warning",
};

const PRIMARY: Partial<Record<OrderStatus, Primary>> = {
  "payment-pending": "pay-measure-fee",
  "measure-scheduled": "call-master",
  measuring: "call-master",
  "quote-ready": "view-quote",
  "confirm-pending": "start-completion-check",
};

/** 주문 취소 버튼 · 확인창이 있는 상태 (in-progress 이후는 고객센터 문의만) */
export const CANCELABLE: OrderStatus[] = ["default", "payment-pending", "measure-scheduled", "measuring", "quote-ready", "production", "schedule-confirmed"];
/** 기사님 카드가 보이는 상태 */
export const WITH_MASTER: OrderStatus[] = ["measure-scheduled", "measuring", "quote-ready", "production", "schedule-confirmed", "in-progress", "confirm-pending", "done", "issue-reported"];

export const ICON: Record<OrderStatus, ReactNode> = {
  default: IcSearch,
  "payment-pending": IcCard,
  "measure-scheduled": IcCalendar,
  measuring: IcRuler,
  "quote-ready": IcDoc,
  production: IcBox,
  "schedule-confirmed": IcCalendar,
  "in-progress": IcTool,
  "confirm-pending": IcCheckCircle,
  done: IcCheckCircle,
  closed: IcCircleClose,
  "unassigned-24h": IcAlert,
  "issue-reported": IcAlert,
};
/** 둘째 줄(놓치면 생기는 일)을 경고색으로 두는 상태 */
export const WARN_LINE: OrderStatus[] = ["payment-pending", "quote-ready", "confirm-pending"];

export function statusCard(order: Order) {
  const s = order.status;
  const master = order.master?.name ?? "";
  const k = (key: string) => `${S}.${s}.${key}`;
  const vars: Record<string, string | number> = { master };
  if (order.measureSlot && (s === "measure-scheduled" || s === "measuring")) vars.slot = slotLabel(order.measureSlot);
  if (order.installSlot && s === "schedule-confirmed") vars.slot = slotLabel(order.installSlot);
  vars.amount = won(order.fee);
  if (order.unpaidRemainingSec !== undefined) vars.remaining = remaining(order.unpaidRemainingSec);
  if (order.quoteDue) vars.date = dateLabel(order.quoteDue);
  if (s === "confirm-pending" && order.autoConfirmDue) vars.date = dateLabel(order.autoConfirmDue);
  if (order.weeks) vars.weeks = order.weeks;

  if (s === "closed") {
    const ended = order.closed?.kind === "declined" || order.closed?.kind === "expired";
    return {
      badge: t(k(ended ? "status-badge-ended" : "status-badge-canceled")),
      title: t(k(ended ? "status-title-ended" : "status-title-canceled")),
      lines: [t(k("status-line-1"))],
      meta: undefined,
      tone: TONE[s],
    };
  }
  const hasMeta = ["default", "production", "unassigned-24h", "measuring", "schedule-confirmed", "in-progress"].includes(s);
  return {
    badge: t(k("status-badge")),
    title: t(k("status-title"), vars),
    lines: [t(k("status-line-1"), vars), t(k("status-line-2"), vars)],
    meta: hasMeta ? t(k("status-meta"), vars) : undefined,
    tone: TONE[s],
  };
}

export const primaryOf = (status: OrderStatus): Primary => PRIMARY[status] ?? null;

/* ── 진행 표시 ── */
const MEASURE = ["pay", "assign", "measure-schedule", "measure", "quote"] as const;
const BUILD = ["production", "install-schedule", "install", "confirm", "done"] as const;

function states(count: number, current: number | null, doneUpTo: number): StepState[] {
  return Array.from({ length: count }, (_, i) => (i < doneUpTo ? "done" : i === current ? "current" : "todo"));
}

export function progress(order: Order) {
  const s = order.status;
  let measure: StepState[];
  let build: StepState[];
  let measureTitle: string;
  let buildTitle: string;
  let locked = false;

  const measureAt: Partial<Record<OrderStatus, number>> = { "payment-pending": 0, default: 1, "unassigned-24h": 1, "measure-scheduled": 2, measuring: 3, "quote-ready": 4 };
  const buildAt: Partial<Record<OrderStatus, number>> = { production: 0, "schedule-confirmed": 1, "in-progress": 2, "confirm-pending": 3, "issue-reported": 3 };

  if (s === "closed") {
    const done = order.closed?.stepsDone ?? 0;
    measure = states(5, null, done);
    build = states(5, null, 0);
    measureTitle = t("common.order.progress.measure-closed");
    buildTitle = t("common.order.progress.build-locked");
    locked = true;
  } else if (s in measureAt) {
    const at = measureAt[s] as number;
    measure = states(5, at, at);
    build = states(5, null, 0);
    measureTitle = t("common.order.progress.measure-title", { total: 5, current: at + 1 });
    buildTitle = t("common.order.progress.build-locked");
    locked = true;
  } else if (s === "done") {
    measure = states(5, null, 5);
    build = states(5, null, 5);
    measureTitle = t("common.order.progress.measure-done");
    buildTitle = t("common.order.progress.build-title", { total: 5, current: 5 });
  } else {
    const at = buildAt[s] ?? 0;
    measure = states(5, null, 5);
    build = states(5, at, at);
    measureTitle = t("common.order.progress.measure-done");
    buildTitle = t("common.order.progress.build-title", { total: 5, current: at + 1 });
  }
  return {
    measure: { title: measureTitle, steps: MEASURE.map((key, i) => ({ label: t(`common.order.step.${key}`), state: measure[i] })) },
    build: { title: buildTitle, steps: BUILD.map((key, i) => ({ label: t(`common.order.step.${key}`), state: build[i] })), locked },
  };
}

/* ── 일정 2×2 칸 ── */
export type Fact = { key: string; label: string; value: string; sub: string; tone?: "warn" | "dim" };

const daysBetween = (fromIso: string, toIso: string) => Math.round((new Date(`${toIso}T00:00:00`).getTime() - new Date(`${fromIso}T00:00:00`).getTime()) / 86400000);
const ampmOf = (slot?: { ampm: "am" | "pm" }) => t(`common.format.ampm.${slot?.ampm ?? "am"}`);
const SUB = "common.order.schedule.sub";

export function scheduleFacts(order: Order): Fact[] {
  const s = order.status;
  const pending = t("common.order.schedule.pending");
  const afterQuote = ["production", "schedule-confirmed", "in-progress", "confirm-pending", "done", "issue-reported"].includes(s);

  // 실측
  const measure: Fact = order.measureSlot
    ? {
        key: "measure",
        label: t("common.order.schedule.measure"),
        value: dateLabel(order.measureSlot.date),
        sub: t(`${SUB}.${s === "measure-scheduled" ? "measure-scheduled" : s === "measuring" ? "measuring" : "measure-done"}`, { ampm: ampmOf(order.measureSlot) }),
      }
    : { key: "measure", label: t("common.order.schedule.measure"), value: pending, sub: t(`${SUB}.measure-pending`), tone: "dim" };

  // 견적 도착 — 실측일과의 날짜 차이로 당일 · 다음 날 · n일 뒤를 고른다
  let arrivalSub = t(`${SUB}.quote-arrival-pending`);
  if (order.quoteArrival && order.measureSlot) {
    const diff = daysBetween(order.measureSlot.date, order.quoteArrival);
    arrivalSub = diff <= 0 ? t(`${SUB}.quote-arrival-same-day`) : diff === 1 ? t(`${SUB}.quote-arrival-next-day`) : t(`${SUB}.quote-arrival-days`, { days: diff });
  }
  const arrival: Fact = order.quoteArrival
    ? { key: "arrival", label: t("common.order.schedule.quote-arrived"), value: dateLabel(order.quoteArrival), sub: arrivalSub }
    : { key: "arrival", label: t("common.order.schedule.quote-arrived"), value: pending, sub: arrivalSub, tone: "dim" };

  // 견적 기한 — 경고 면은 견적 확인 대기 상태만 (결제를 마친 뒤에는 결과를 알린다)
  const due: Fact = order.quoteDue
    ? { key: "due", label: t("common.order.schedule.quote-due"), value: dateLabel(order.quoteDue), sub: t(`${SUB}.${afterQuote ? "quote-due-paid" : "quote-due"}`), tone: s === "quote-ready" ? "warn" : undefined }
    : { key: "due", label: t("common.order.schedule.quote-due"), value: pending, sub: t(`${SUB}.quote-due`), tone: "dim" };

  // 시공
  const installKey = s === "schedule-confirmed" ? "install-scheduled" : s === "in-progress" ? "install-progress" : "install-done";
  const install: Fact = order.installSlot
    ? { key: "install", label: t("common.order.schedule.install"), value: dateLabel(order.installSlot.date), sub: t(`${SUB}.${installKey}`, { ampm: ampmOf(order.installSlot) }) }
    : { key: "install", label: t("common.order.schedule.install"), value: pending, sub: t(`${SUB}.${s === "production" ? "install-production" : "install-pending"}`), tone: "dim" };

  return [measure, arrival, due, install];
}

/** 상태 머리글의 3D 아이콘 (public/assets/3d-blender/status-icons · 투명 PNG) — 상태마다 다른 그림 */
const STATUS_DIR = "/assets/3d-blender/status-icons";
const STATUS_FILE: Record<OrderStatus, string> = {
  default: "finding",
  "payment-pending": "payment",
  "measure-scheduled": "calendar",
  measuring: "measuring",
  "quote-ready": "quote",
  production: "production",
  "schedule-confirmed": "calendar",
  "in-progress": "install",
  "confirm-pending": "confirm",
  done: "celebrate",
  closed: "closed",
  "unassigned-24h": "expired",
  "issue-reported": "issue",
};
export const statusIconSrc = (status: OrderStatus) => `${STATUS_DIR}/${STATUS_FILE[status]}.png`;
