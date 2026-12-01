// 주문 상태 → 상태 카드 문구 · 진행 표시 · 보이는 구역. 문구는 모두 content.json 키로 만든다
import type { ReactNode } from "react";
import { has, t } from "../../lib/content.ts";
import { iconUrl, statusIconUrl } from "../../lib/doorIcons.ts";
import { dateLabel, remaining, slotLabel, won } from "../../lib/format.ts";
import { IcAlert, IcBox, IcCalendar, IcCard, IcCheckCircle, IcCircleClose, IcDoc, IcRuler, IcSearch, IcTool } from "../../lib/icons.tsx";
import type { StepState } from "../../components/custom/StepProgress/StepProgress.tsx";
import type { Order, OrderStatus } from "../../lib/types.ts";

const S = "screens.order-detail";

export type Tone = "neutral" | "warning" | "positive" | "critical";
export type Primary = "pay-measure-fee" | "call-master" | "view-quote" | "start-completion-check" | null;
/** 주문 상세 화면 안에서만 쓰는 주 행동 — 목록(home · my-orders)의 주문 카드에는 나오지 않는다 (시트를 열거나 후기 화면으로 간다) */
export type ScreenPrimary = Primary | "pick-install-slot" | "write-review";

const TONE: Record<OrderStatus, Tone> = {
  default: "neutral",
  "payment-pending": "warning",
  "measure-scheduled": "neutral",
  measuring: "neutral",
  "quote-ready": "warning",
  production: "neutral",
  "schedule-pick": "warning",
  "schedule-change-requested": "neutral",
  "schedule-confirmed": "neutral",
  "in-progress": "neutral",
  "confirm-pending": "warning",
  done: "positive",
  closed: "critical",
  cancelled: "neutral",
  "unassigned-24h": "warning",
  "issue-reported": "warning",
  "as-requested": "positive",
};

const PRIMARY: Partial<Record<OrderStatus, Primary>> = {
  "payment-pending": "pay-measure-fee",
  "measure-scheduled": "call-master",
  measuring: "call-master",
  "quote-ready": "view-quote",
  "confirm-pending": "start-completion-check",
};

/** 주문 취소 버튼 · 확인창이 있는 상태 (in-progress 이후는 고객센터 문의만) */
export const CANCELABLE: OrderStatus[] = ["default", "payment-pending", "measure-scheduled", "measuring", "quote-ready", "production", "schedule-pick", "schedule-confirmed", "schedule-change-requested"];
/** 기사님 카드가 보이는 상태 */
export const WITH_MASTER: OrderStatus[] = ["measure-scheduled", "measuring", "quote-ready", "production", "schedule-pick", "schedule-confirmed", "schedule-change-requested", "in-progress", "confirm-pending", "done", "issue-reported", "as-requested"];

export const ICON: Record<OrderStatus, ReactNode> = {
  default: IcSearch,
  "payment-pending": IcCard,
  "measure-scheduled": IcCalendar,
  measuring: IcRuler,
  "quote-ready": IcDoc,
  production: IcBox,
  "schedule-pick": IcCalendar,
  "schedule-change-requested": IcCalendar,
  "schedule-confirmed": IcCalendar,
  "in-progress": IcTool,
  "confirm-pending": IcCheckCircle,
  done: IcCheckCircle,
  closed: IcCircleClose,
  cancelled: IcCircleClose,
  "unassigned-24h": IcAlert,
  "issue-reported": IcAlert,
  "as-requested": IcCheckCircle,
};
/** 둘째 줄(놓치면 생기는 일)을 경고색으로 두는 상태 */
export const WARN_LINE: OrderStatus[] = ["payment-pending", "quote-ready", "confirm-pending"];

/** 문구 상태 — 후기를 쓴 시공 완료 주문은 공개 상태별 키(done-review-pending · -published · -private)를 쓴다 */
export const contentState = (order: Order): string =>
  order.status === "done" && order.review?.visibility ? `done-review-${order.review.visibility}` : order.status === "default" && order.notifOff ? "default-notif-off" : order.status;

export function statusCard(order: Order) {
  const s = order.status;
  const master = order.master?.name ?? "";
  const cs = contentState(order);
  const k = (key: string) => `${S}.${cs}.${key}`;
  const vars: Record<string, string | number> = { master };
  if (order.measureSlot && (s === "measure-scheduled" || s === "measuring")) vars.slot = slotLabel(order.measureSlot);
  if (order.installSlot && (s === "schedule-confirmed" || s === "schedule-change-requested")) vars.slot = slotLabel(order.installSlot);
  vars.amount = won(order.fee);
  if (order.unpaidRemainingSec !== undefined) vars.remaining = remaining(order.unpaidRemainingSec);
  if (order.quoteDue) vars.date = dateLabel(order.quoteDue);
  if (s === "confirm-pending" && order.autoConfirmDue) vars.date = dateLabel(order.autoConfirmDue);
  if (order.weeks) vars.weeks = order.weeks;

  // 실측 종료(기한 · 거절) — 사용자 취소는 cancelled 상태가 따로 있다 (adapter §2 취소됨 / 종료)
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
  // 키가 있는 줄만 그린다 — status-line-2 · status-meta 는 상태마다 없을 수 있다 (줄도 빈 자리도 없다)
  let line1 = has(k("status-line-1")) ? k("status-line-1") : k("status-sub");
  let titleKey = k("status-title");
  // 요소 변형 — 새 후보가 다시 왔다(schedule-pick) · 후보가 안 맞아 다른 날짜를 요청했다(schedule-change-requested, 확정 일정 없음)
  if (s === "schedule-pick" && order.candidatesRenewed) line1 = k("status-line-1-renewed");
  if (s === "schedule-change-requested" && !order.changeRequest?.from) {
    titleKey = k("status-title-no-slot");
    line1 = k("status-line-1-no-slot");
  }
  return {
    badge: t(k("status-badge")),
    title: t(titleKey, vars),
    lines: [has(line1) ? t(line1, vars) : "", has(k("status-line-2")) ? t(k("status-line-2"), vars) : ""],
    meta: has(k("status-meta")) ? t(k("status-meta"), vars) : undefined,
    tone: TONE[s],
  };
}

export const primaryOf = (status: OrderStatus): Primary => PRIMARY[status] ?? null;
/** 주문 상세 화면의 주 행동 — 목록과 달리 일정 고르기 · 후기 남기기도 포함 */
export const screenPrimaryOf = (status: OrderStatus): ScreenPrimary => (status === "schedule-pick" ? "pick-install-slot" : status === "done" ? "write-review" : primaryOf(status));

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
  const buildAt: Partial<Record<OrderStatus, number>> = { production: 0, "schedule-pick": 1, "schedule-change-requested": 1, "schedule-confirmed": 1, "in-progress": 2, "confirm-pending": 3, "issue-reported": 3 };

  if (s === "closed" || s === "cancelled") {
    const done = order.closed?.stepsDone ?? 0;
    measure = states(5, null, done);
    build = states(5, null, 0);
    measureTitle = t(s === "cancelled" ? "common.order.progress.measure-cancelled" : "common.order.progress.measure-closed");
    buildTitle = t("common.order.progress.build-skipped"); // 닫힌 주문 공통 — 시공은 시작하지 않는다 (wr-11)
    locked = true;
  } else if (s in measureAt) {
    const at = measureAt[s] as number;
    measure = states(5, at, at);
    build = states(5, null, 0);
    measureTitle = t("common.order.progress.measure-title", { total: 5, current: at + 1 });
    buildTitle = t("common.order.progress.build-locked");
    locked = true;
  } else if (s === "done" || s === "as-requested") {
    measure = states(5, null, 5);
    build = states(5, null, 5);
    measureTitle = t("common.order.progress.measure-done");
    buildTitle = t("common.order.progress.build-done");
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
  const afterQuote = ["production", "schedule-pick", "schedule-change-requested", "schedule-confirmed", "in-progress", "confirm-pending", "done", "issue-reported", "as-requested"].includes(s);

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
  const installKey = s === "schedule-confirmed" || s === "schedule-change-requested" ? "install-scheduled" : s === "in-progress" ? "install-progress" : "install-done";
  const install: Fact = order.installSlot
    ? { key: "install", label: t("common.order.schedule.install"), value: dateLabel(order.installSlot.date), sub: t(`${SUB}.${installKey}`, { ampm: ampmOf(order.installSlot) }) }
    : { key: "install", label: t("common.order.schedule.install"), value: pending, sub: t(`${SUB}.${afterQuote ? "install-production" : "install-pending"}`), tone: "dim" };

  return [measure, arrival, due, install];
}

/** 상태 머리글의 3D 아이콘 (public/assets/3d-icon-gpt/status · 투명 PNG) — 상태마다 다른 그림 */
export const STATUS_FILE: Record<OrderStatus, string> = {
  default: "finding",
  "payment-pending": "payment",
  "measure-scheduled": "calendar",
  measuring: "measuring",
  "quote-ready": "quote",
  production: "production",
  "schedule-pick": "calendar",
  "schedule-change-requested": "calendar",
  "schedule-confirmed": "calendar",
  "in-progress": "install",
  "confirm-pending": "confirm",
  done: "celebrate",
  closed: "closed-x",
  // 취소됨은 종료와 같은 아이콘 — 구분은 배지 · 제목 글자 (design-rules §20.1)
  cancelled: "closed-x",
  "unassigned-24h": "expired",
  "issue-reported": "issue",
  "as-requested": "celebrate",
};
/** A/S 진행 중은 상태 아이콘 폴더 밖의 as-repair — 경로는 doorIcons 한 곳 */
export const statusIconSrc = (status: OrderStatus) => (status === "as-requested" ? iconUrl("as-repair") : status === "issue-reported" ? iconUrl("issue-received") : statusIconUrl(STATUS_FILE[status]));
