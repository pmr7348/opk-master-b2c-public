// 화면 ↔ API 계약 타입 (msw 가 이 모양으로 응답한다)
export type ScreenId = "measure-request" | "measure-payment" | "order-detail" | "quote-checkout" | "completion-review";

export type Slot = { date: string; ampm: "am" | "pm" };

/* ── 실측 의뢰 ── */
export type Step = "door" | "place" | "width" | "existing" | "estimate" | "address" | "schedule" | "extra" | "confirm";
export type Answers = {
  doorType?: string | null; // null = 모르겠어요
  place?: string | null;
  width?: string | null;
  existingDoor?: string | null;
  address?: string;
  addressDetail?: string;
  residence?: string;
  slots?: Slot[];
  photos?: number;
  memo?: string;
};
export type Draft = { step: Step; answers: Answers; areaCheck?: "outside" };
export type Estimate = { min: number; max: number };

/* ── 실측비 결제 ── */
export type PaymentSummary = {
  request: Answers;
  fee: number;
  autoCancelRemainingSec: number;
  payment: { status: "idle" | "processing" | "failed" };
};

/* ── 주문 상세 ── */
export type OrderStatus =
  | "default"
  | "payment-pending"
  | "measure-scheduled"
  | "measuring"
  | "quote-ready"
  | "production"
  | "schedule-confirmed"
  | "in-progress"
  | "confirm-pending"
  | "done"
  | "closed"
  | "unassigned-24h"
  | "issue-reported";

export type ClosedKind = "canceled" | "unassigned" | "unpaid" | "declined" | "expired";
export type Master = { name: string; company: string; rating: string; reviews: number };
export type Order = {
  number: string;
  status: OrderStatus;
  /** 시공 완료 사진 (done 머리글 아래 · 장식) */
  installedPhotos?: string[];
  master?: Master;
  requestedSlots: Slot[];
  measureSlot?: Slot;
  installSlot?: Slot;
  visitDayCancel?: boolean;
  request: { doorType: string; doorPhotoSecond?: boolean; place: string; width: string; existingDoor: string; address: string; memo?: string; photos?: string[] };
  fee: number;
  feeDate: string;
  feePaid: boolean;
  construction?: { amount: number; date: string };
  quoteArrival?: string;
  quoteDue?: string;
  autoConfirmDue?: string;
  weeks?: number;
  unpaidRemainingSec?: number;
  /** 주문 취소 확인창에 보일 환불 금액 (null = 환불할 결제 금액 없음) */
  cancelRefund: number | null;
  closed?: { kind: ClosedKind; declineReason?: string; stepsDone: number; refund: "full" | "none-unpaid" | "none-measured" };
  review?: { stars: number; showcase: boolean };
};

/* ── 견적 확인 · 시공 결제 ── */
export type QuoteLine = { key: "product" | "labor" | "extra"; amount: number };
export type Quote = {
  status: "ready" | "recalculating" | "paying" | "pay-error" | "expired";
  arrivalDate: string;
  dueDate: string;
  daysLeft: number;
  width: number;
  height: number;
  measuredSlot: Slot;
  master: string;
  memo: string;
  photos: string[];
  product: { name: string; weeks: number; image: string };
  options: { colors: { id: string; label: string }[]; glasses: { id: string; label: string }[]; color: string; glass: string };
  lines: { label: string; amount: number }[];
  deduct: number;
  total: number;
};

/* ── 완료 확인 · 후기 ── */
export type Completion = {
  stage: "check" | "review";
  dueDate: string;
  daysLeft: number;
  before: string[];
  after: string[];
  noPhotos: boolean;
  videoUrl?: string;
};
