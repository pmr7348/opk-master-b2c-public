// 화면 ↔ API 계약 타입 (msw 가 이 모양으로 응답한다)
export type ScreenId =
  | "measure-request"
  | "measure-payment"
  | "door-detail"
  | "order-detail"
  | "quote-checkout"
  | "completion-review"
  | "home"
  | "case-list"
  | "my-orders"
  | "issue-result"
  | "as-request"
  | "chat"
  | "masked-call"
  | "my"
  | "profile-edit"
  | "notification-settings"
  | "wallet"
  | "deposit"
  | "withdraw"
  | "splash"
  | "onboarding"
  | "login-start";

export type Slot = { date: string; ampm: "am" | "pm" };

/* ── 실측 의뢰 ── */
/** place → width → sidewall → ceiling → [wallwork] → door(진입 A) | fit(진입 B) → existing → estimate … */
export type Step = "place" | "width" | "sidewall" | "ceiling" | "wallwork" | "door" | "fit" | "existing" | "estimate" | "address" | "schedule" | "extra" | "confirm";
export type Answers = {
  doorType?: string | null; // null = 모르겠어요
  place?: string | null;
  width?: string | null;
  /** both · one · none · null(모르겠어요) — Q-09 가 */
  sidewall?: string | null;
  /** plaster · solid · recess-molding · null(모르겠어요) */
  ceiling?: string | null;
  /** yes · no · null(모르겠어요) — 옆벽이 거의 없고 포켓일 때만 묻는다 */
  wallwork?: string | null;
  existingDoor?: string | null;
  address?: string;
  addressDetail?: string;
  residence?: string;
  slots?: Slot[];
  photos?: number;
  memo?: string;
};
/** entry B = 도어 먼저(door-detail · 사례 시트) · via = 고른 문 칩이 눌리는지(detail) 정보 표시인지(sheet) */
export type Draft = { step: Step; answers: Answers; areaCheck?: "outside" | "outside-applied"; entry?: "A" | "B"; via?: "detail" | "sheet" };
/** unsure = 모르겠어요로 답해 전체 범위로 넓힌 항목 (비면 estimate · 있으면 estimate-unsure) */
export type Estimate = { min: number; max: number; unsure?: ("door" | "width" | "existing")[] };

/* ── 실측비 결제 ── */
export type PayMethod = "wallet" | "card";
export type PaymentSummary = {
  request: Answers;
  /** 처음 본 예상 가격대 — 요약에 희망 일시와 함께 보인다 (B-04) */
  estimate: { min: number; max: number };
  fee: number;
  autoCancelRemainingSec: number;
  payment: { status: "idle" | "processing" | "failed" };
  /** 지갑 잔액 · 처음 고른 결제 수단 */
  wallet: { balance: number };
  method: PayMethod;
};

/* ── 주문 상세 ── */
export type OrderStatus =
  | "default"
  | "cancelled"
  | "payment-pending"
  | "measure-scheduled"
  | "measuring"
  | "quote-ready"
  | "production"
  | "schedule-confirmed"
  | "in-progress"
  | "confirm-pending"
  | "schedule-pick"
  | "schedule-change-requested"
  | "done"
  | "closed"
  | "unassigned-24h"
  | "issue-reported"
  | "as-requested";

/** 내가 남긴 후기 — 공개 상태: 검토 중 · 공개됨 · 비공개(이유 네 갈래) */
export type ReviewVisibility = "pending" | "published" | "private";
export type PrivateReason = "no-consent" | "no-photo" | "rejected" | "unpublished";
export type MyReview = { stars: number; showcase: boolean; tags?: string[]; text?: string; photos?: string[]; visibility?: ReviewVisibility; privateReason?: PrivateReason };

export type ClosedKind = "canceled" | "unassigned" | "unpaid" | "declined" | "expired";
/** 닫힌 주문의 환불 결과 — 실측비(full · none-*) 와 시공 대금(construction-full 전액 · construction-partial 시공비 + 추가 작업비, 제품가 제외) */
export type ClosedRefund = "full" | "none-unpaid" | "none-measured" | "construction-full" | "construction-partial";
export type ClosedInfo = {
  kind: ClosedKind;
  declineReason?: string;
  stepsDone: number;
  refund: ClosedRefund;
  /** 시공 대금 환불일 때 — 취소 확인창에 보인 것과 같은 금액 · 환불되지 않은 제품가 · 낸 시공 대금 */
  refundAmount?: number;
  productExcluded?: number;
  construction?: { amount: number; date: string; paidAt: string };
  constructionMethod?: "card" | "wallet";
};
export type Master = { name: string; company: string; rating: string; reviews: number; photo?: string };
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
  /** 시공 대금 결제 — paidAt(한국 시간 +09:00 ISO)에서 24시간 마감 · 환불 종류를 계산한다 (lib/refund.ts) */
  construction?: { amount: number; date: string; paidAt: string };
  /** 서버가 응답을 만든 시각 — 마감이 지났는지 잴 때 쓴다 (기기 시각이 틀려도 같은 결과) */
  serverNow?: string;
  quoteArrival?: string;
  quoteDue?: string;
  autoConfirmDue?: string;
  weeks?: number;
  unpaidRemainingSec?: number;
  /** 주문 취소 확인창에 보일 환불 금액 (null = 환불할 결제 금액 없음) */
  cancelRefund: number | null;
  closed?: ClosedInfo;
  review?: MyReview;
  /** 실측비를 낸 수단 — 환불 안내의 "받는 곳" 문장이 이 값으로 갈린다 */
  feeMethod?: "card" | "wallet";
  /** 진행 중인 A/S (0 접수 · 1 배정 · 2 방문 예정 · 3 완료). visit = 확정 방문 일시 · 담당 기사(없으면 조율 중 · desired = 내가 고른 희망 일시) */
  as?: { stage: 0 | 1 | 2 | 3; visit?: { slot: Slot; master: string; original: boolean }; desired?: Slot };
  /** 후기를 아직 안 쓴 시공 완료 주문 */
  reviewPending?: boolean;
  /** 재방문 일정을 고른 뒤 (issue-reported) */
  revisit?: Slot;
  /** 보증 기간 안인지 (끝난 주문) */
  inWarranty?: boolean;
  /** 끝난 주문이 끝난 날 */
  endedAt?: string;
  /** 기사 찾는 중(default)인데 배정 알림이 꺼져 있다 → 문구 상태 default-notif-off */
  notifOff?: boolean;
  /** 시공 대금을 낸 수단 — 환불 받는 곳 문장이 이 값으로 갈린다 (카드 → 카드 · 지갑 → 지갑) */
  constructionMethod?: "card" | "wallet";
  /** 시공 대금 취소 규칙(P-04) — 결제 뒤 24시간 안(전액) · 그 뒤 제작이 시작되면 시공비 + 추가 작업비만 */
  cancelPlan?: { labor: number; extra: number; product: number };
  /** schedule-pick — 기사님이 보낸 날짜 후보 3개 · 새 후보가 다시 온 경우 */
  installCandidates?: Slot[];
  candidatesRenewed?: boolean;
  /** schedule-confirmed 의 일정 바꾸기 시트에 보일 기사님의 다른 후보 */
  installChangeCandidates?: Slot[];
  /** 일정 변경 결과 — 수락 · 불가 · 마감까지 무응답 · 마감 지남(변경 기간 끝) */
  scheduleChange?: { result: "changed" | "declined" | "no-reply" | "closed"; from?: Slot; to?: Slot; reason?: string };
  /** schedule-change-requested — 확정 일정이 있는 변경 요청이면 from(기존 일정), 후보가 안 맞아 다른 날짜를 요청했으면 비어 있다 */
  changeRequest?: { from?: Slot };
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
  product: { doorType: string; weeks: number; image: string };
  /** 지갑 잔액 · 처음 고른 결제 수단 */
  wallet: { balance: number };
  method: PayMethod;
  options: { colors: { id: string; label: string; extra?: number }[]; glasses: { id: string; label: string; extra?: number }[]; color: string; glass: string };
  lines: { label: string; amount: number }[];
  deduct: number;
  total: number;
  /** 처음 본 예상 가격대(실측 의뢰 때) — 견적과 비교한다 (B-14) */
  estimate: { min: number; max: number };
  /** 추가 작업 항목 이름 — 금액 항목 설명에 들어간다 (B-15) */
  extraItem: string;
  /** 서버 현재 시각 — 지금 결제하면 이 시각 + 24시간까지 전액 취소할 수 있다 (P-04 · lib/refund.ts) */
  serverNow: string;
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
  /** 품질보증금 — 완료 확인 뒤 7일까지 OPK 가 맡아 두는 금액 */
  deposit: { amount: number; dueDate: string };
  /** 무료 A/S 보증 종료일 — 시공 완료일 + 1년 */
  warrantyUntil: string;
};

/* ───────── v2 소비자 앱 화면 ───────── */
export type NavParams = {
  /** 지갑을 열 때 내역 칩을 미리 고른다 (compensation) */
  filter?: string;
  /** 지갑을 열자마자 환불 계좌 시트를 연다 */
  openRefund?: boolean;
  /** 보상금을 계좌로 받으러 왔을 때 — 보상금 외 지갑 환불금 (환불 시트에 함께 보낸다고 안내) */
  walletRefund?: number;
  /** 홈에서 도어 종류를 골라 의뢰를 시작 */
  door?: string;
  /** 도어 먼저 진입(door 와 함께) — 사례 시트에서 오면 고른 문 칩은 눌리지 않는 표시 */
  via?: "detail" | "sheet";
  /** door-detail 을 질문 중 칩으로 열었다 */
  inQuestion?: boolean;
  /** 시공 사례 목록 진입 맥락 — 실측 의뢰의 도어 종류 고르기에서 열었다 (from=measure) */
  from?: "measure" | "door";
  /** 완료 확인 화면을 후기 단계로 연다 */
  review?: boolean;
  /** 후기 단계를 열 때 미리 채울 별점 (주문 상세 후기 남기기 카드에서 누른 별) */
  stars?: number;
};

/** 시공 사례 — 공개된 후기(example=false) 또는 예시(example=true). 사진은 가로 넘김, 후기 한 줄은 없을 수 있다 */
export type HomeCase = { id: string; doorType: string; region: string; space: string; photo: string; photos: string[]; stars: number; review?: string; example: boolean };
/** 시공 사례 목록 응답 — kind 는 걸러진 종류(all = 전체) · context 는 진입 맥락 */
export type CaseListData = { kind: string; context?: "measure" | "door"; cases: HomeCase[] };
/** 도어 종류 상세 — 문 종류 · 대략 가격대 · 이 문 사례 (글은 content.json 이 갖는다) */
export type DoorDetailData = { door: string; priceMin: number; priceMax: number; cases: HomeCase[] };
export type HomeData = { loggedIn: boolean; orders: Order[]; cases: HomeCase[] };

export type MyOrdersData = {
  loggedIn: boolean;
  initialTab: "active" | "finished";
  active: Order[];
  finished: Order[];
};

export type IssueKind = "default" | "reviewing" | "revisit" | "compensation" | "compensation-received" | "rejected" | "appeal" | "appeal-rejected";
export type IssueData = {
  kind: IssueKind;
  /** 현재 단계 (0 접수 · 1 확인 중 · 2 결과 · 3 완료) */
  stage: 0 | 1 | 2 | 3;
  reason: "malfunction" | "damage" | "mismatch" | "other";
  text: string;
  photos: string[];
  receivedAt: string;
  autoCompleteDate?: string;
  rejectReason?: string;
  compensation?: { amount: number };
  /** 보상금 외에 지갑에 이미 있는 환불금 (0 · 없음이면 함께 보낸다는 안내를 보이지 않는다) */
  walletRefund?: number;
  revisitSlots: Slot[];
  revisit?: Slot;
};

export type AsPhase = "default" | "out-of-warranty" | "paying" | "pay-error" | "wallet-insufficient" | "submitted" | "submitted-paid" | "status";
export type AsData = {
  phase: AsPhase;
  /** 지갑 잔액 · 처음 고른 결제 수단 (보증 기간 밖 방문비 결제) */
  wallet: { balance: number };
  method: PayMethod;
  warrantyUntil: string;
  paidVisitFee: number;
  stage: 0 | 1 | 2 | 3;
  content: { reason: string; text: string; photos: string[]; slots: Slot[] };
  /** 보증 기간 밖 방문비를 결제해 접수한 A/S 인지 (status 에 결제한 방문비를 보인다) */
  paidVisit?: boolean;
  /** 확정 방문 일시 · 담당 기사 (없으면 조율 중) */
  visit?: { slot: Slot; master: string; original: boolean };
  /** 이미 작성해 둔 접수 내용 — 결제 중 · 결제 실패 · 지갑 잔액 부족으로 열릴 때 입력이 그대로 있다 */
  draft?: { reason: string; text: string; photos: string[]; slots: Slot[] };
};

export type ChatMessage = { id: string; from: "mine" | "master"; text?: string; photo?: string; time: string; day: string; /** 보내지 못한 내 말 — 말풍선 아래 실패 표시 + 다시 보내기 */ failed?: boolean };
export type ChatData = {
  kind: "default" | "empty" | "number-warning" | "closed";
  master: { name: string; photo?: string };
  order: Order;
  messages: ChatMessage[];
  draft?: string;
};

export type MaskedCallData = { phase: "default" | "connecting" | "out-of-hours"; master: { name: string; photo?: string } };

export type MyData = { loggedIn: boolean; name: string; phone: string; walletBalance: number; depositTotal: number; todoCount: number };
export type ProfileData = { phase: "default" | "reauth"; name: string; phone: string; newPhone?: string; address: string; addressDetail: string };
export type NotificationData = { order: boolean; benefit: boolean; night: boolean };

/** compensation(보상 입금) · refund-request(환불 신청 — 음수)은 환불금 칸에서 움직인다. use 는 무엇을 결제했는지(useKind)로 제목이 갈린다 */
export type WalletRow = { id: string; kind: "charge" | "use" | "refund" | "compensation" | "refund-request"; date: string; amount: number; useKind?: "measure" | "construction" };
export type WalletData = {
  balance: number;
  charge: number;
  refund: number;
  history: WalletRow[];
  /** 충전이 이미 처리 중이거나 실패한 채로 열린 경우 */
  charge_state: "idle" | "processing" | "failed";
  /** 환불 신청이 이미 처리 중인 채로 열린 경우 (시트가 신청 중 모양으로 열린다) */
  refund_state: "idle" | "requesting";
  /** 환불 신청을 마친 뒤 — 화면 위 신청 완료 안내에 쓰는 값 */
  refundRequest?: { amount: number; bank: string; last4: string };
  /** 신청 중인 채로 열릴 때 시트 입력칸에 이미 들어 있는 값 */
  refundDraft?: { bank: string; account: string; holder: string };
  banks: string[];
};

export type DepositStatus = "holding" | "released" | "compensated";
export type DepositRow = { id: string; doorType: string; due: string; amount: number; status: DepositStatus; releasedAt?: string; compensatedAmount?: number; issueReason?: string };
export type DepositData = { total: number; rows: DepositRow[] };

export type WithdrawData = { phase: "default" | "blocked" | "refund-account"; activeCount: number; assuredCount: number; refundAmount: number; banks: string[] };
