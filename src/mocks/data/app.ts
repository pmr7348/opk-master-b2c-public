// v2 화면 모의 데이터 — 이름 · 주소 · 대화 · 계좌처럼 사용자 데이터만 둔다 (화면 문구는 content.json)
import { walletBalance, walletCharge, walletHistory, walletRefund } from "./wallet.ts";
import type {
  AsData,
  ChatData,
  DepositData,
  DepositRow,
  HomeCase,
  IssueData,
  IssueKind,
  MyData,
  MyOrdersData,
  Order,
  OrderStatus,
  WalletData,
  WithdrawData,
} from "../../lib/types.ts";
import { flow } from "./flow.ts";
import { master, master2, master3, orderFor } from "./orders.ts";

const mk = (status: OrderStatus, over: Partial<Order> & { door?: string; m?: Order["master"] } = {}): Order => {
  const o = orderFor(status);
  const { door, m, ...rest } = over;
  return { ...o, ...rest, master: m ?? o.master, request: { ...o.request, ...(door ? { doorType: door } : {}) } };
};

/* ───────── 홈 ───────── */
const P = "/assets/photo/cases/case-";
const I = "/assets/photo/installed/installed-";
const D = "/assets/photo/door-types/";
/** 시공 사례 전체 — 홈 · 시공 사례 목록이 같은 데이터를 쓴다 (같은 사례는 예시 여부가 같다). 실제 후기 먼저 · 예시 뒤.
 * 2연동 슬라이딩 · 피벗 등은 실제 후기 0건 — 2연동은 예시만 있고(filtered), 피벗 · 양개는 예시마저 없다(empty) */
export const caseCatalog: HomeCase[] = [
  { id: "case-1", doorType: "perfect-sliding", region: "마포구", space: "거실-다이닝", photo: `${P}perfect-sliding.webp`, photos: [`${P}perfect-sliding.webp`, `${I}wide.webp`], stars: 5, review: "시간 약속을 잘 지키시고 마무리도 깔끔했어요", example: false },
  { id: "case-2", doorType: "two-sliding", region: "성동구", space: "거실-주방", photo: `${P}two-sliding.webp`, photos: [`${P}two-sliding.webp`, `${I}kitchen.webp`, `${I}living.webp`], stars: 0, example: true },
  { id: "case-3", doorType: "swing", region: "송파구", space: "현관", photo: `${P}swing.webp`, photos: [`${P}swing.webp`, `${I}entrance.webp`], stars: 0, example: true },
  { id: "case-4", doorType: "folding", region: "강서구", space: "거실-발코니", photo: `${P}folding.webp`, photos: [`${P}folding.webp`], stars: 0, example: true },
  { id: "case-5", doorType: "perfect-sliding", region: "용산구", space: "현관-거실", photo: `${D}perfect-sliding-2.webp`, photos: [`${D}perfect-sliding-2.webp`], stars: 0, example: true },
  { id: "case-6", doorType: "two-sliding", region: "광진구", space: "거실-다이닝", photo: `${D}two-sliding.webp`, photos: [`${D}two-sliding.webp`], stars: 0, example: true },
  { id: "case-7", doorType: "hanger", region: "영등포구", space: "거실", photo: `${P}hanger.webp`, photos: [`${P}hanger.webp`], stars: 0, example: true },
  { id: "case-9", doorType: "one-sliding", region: "강동구", space: "현관-거실", photo: `${I}entrance.webp`, photos: [`${I}entrance.webp`, `${I}wide.webp`], stars: 0, example: true },
  { id: "case-10", doorType: "pivot", region: "마포구", space: "거실-다이닝", photo: `${D}pivot.webp`, photos: [`${D}pivot.webp`], stars: 0, example: true },
  { id: "case-11", doorType: "double-sliding", region: "송파구", space: "거실-안방", photo: `${D}bi-parting-sliding.webp`, photos: [`${D}bi-parting-sliding.webp`], stars: 0, example: true },
  // 원슬라이딩 사례 4개 이상 — door-detail cases-many(3장 + 사례 더 보기) 목업. 이 셋은 cases-many 시나리오에서만 문 상세에 내려간다
  { id: "case-12", doorType: "one-sliding", region: "마포구", space: "거실-서재", photo: `${I}living.webp`, photos: [`${I}living.webp`], stars: 0, example: true },
  { id: "case-13", doorType: "one-sliding", region: "성동구", space: "주방-다이닝", photo: `${I}dining.webp`, photos: [`${I}dining.webp`], stars: 0, example: true },
  { id: "case-14", doorType: "one-sliding", region: "송파구", space: "거실-복도", photo: `${I}hall.webp`, photos: [`${I}hall.webp`], stars: 0, example: true },
  { id: "case-8", doorType: "pocket", region: "서초구", space: "드레스룸", photo: `${P}pocket.webp`, photos: [`${P}pocket.webp`], stars: 0, example: true },
];
/** 홈 시공 사례 구간 — 목록 앞 4건 */
export const MANY_ONLY_IDS = ["case-12", "case-13", "case-14"];
export const homeCases: HomeCase[] = caseCatalog.slice(0, 4);
export const homeOrdersOne = (): Order[] => [mk("quote-ready")];
export const homeOrdersMany = (): Order[] => [
  mk("quote-ready"),
  mk("payment-pending", { door: "swing", m: undefined }),
  mk("confirm-pending", { door: "perfect-sliding", m: master2, autoConfirmDue: "2026-12-08" }),
];

/* ───────── 내 주문 ───────── */
const activeRows = (): Order[] => [
  mk("quote-ready", { door: "two-sliding" }),
  mk("default", { door: "perfect-sliding" }),
  mk("in-progress", { door: "swing", m: master3 }),
];
const finishedRows = (): Order[] => [
  mk("done", { door: "hanger", m: master2, reviewPending: true, inWarranty: true, endedAt: "2026-10-21" }),
  mk("done", { door: "pocket", m: master, inWarranty: true, endedAt: "2026-09-02" }),
  mk("closed", { door: "double-sliding", closed: { kind: "expired", stepsDone: 5, refund: "none-measured" }, endedAt: "2026-08-17" }),
  mk("cancelled", { door: "swing", closed: { kind: "canceled", stepsDone: 1, refund: "full" }, endedAt: "2026-07-05" }),
];
export const myOrdersData = (patch: Partial<MyOrdersData> = {}): MyOrdersData => ({
  loggedIn: true,
  initialTab: "active",
  active: activeRows(),
  finished: finishedRows(),
  ...patch,
});

/* ───────── 문제 접수 결과 ───────── */
export const issueData = (kind: IssueKind): IssueData => ({
  kind,
  stage: kind === "default" ? 0 : kind === "reviewing" || kind === "appeal" ? 1 : kind === "compensation-received" ? 3 : 2,
  reason: "malfunction",
  text: "문을 열고 닫을 때 위쪽 레일에서 소리가 나고 중간에 걸려요",
  photos: ["/assets/photo/issue/issue-top-rail.webp", "/assets/photo/issue/issue-bottom-rail.webp", "/assets/photo/issue/issue-panel-gap.webp"],
  receivedAt: "2026-12-09",
  autoCompleteDate: kind === "rejected" || kind === "appeal-rejected" ? "2026-12-12" : undefined,
  rejectReason: kind === "rejected" || kind === "appeal-rejected" ? "촬영한 영상에서 레일 이상이 확인되지 않았어요. 소리가 계속 나면 A/S로 문짝 높이 조정을 요청할 수 있어요" : undefined,
  compensation: kind === "compensation" || kind === "compensation-received" ? { amount: 150000 } : undefined,
  // 보상금 말고 지갑에 이미 있는 환불금 — 계좌로 받을 때 함께 보내는 금액 (보상 받기 전 값)
  walletRefund: kind === "compensation" ? walletRefund() : undefined,
  revisitSlots: [
    { date: "2026-12-14", ampm: "am" },
    { date: "2026-12-14", ampm: "pm" },
    { date: "2026-12-15", ampm: "am" },
  ],
});

/* ───────── A/S ───────── */
export const asData = (phase: AsData["phase"]): AsData => {
  const content = {
    reason: "noise",
    text: "문을 닫을 때 아래쪽에서 끼익 소리가 나요",
    photos: ["/assets/photo/issue/as-angle.webp", "/assets/photo/issue/issue-bottom-rail.webp"],
    slots: [
      { date: "2026-12-16", ampm: "am" as const },
      { date: "2026-12-17", ampm: "pm" as const },
    ],
  };
  // 결제 중 · 실패 · 잔액 부족 · 완료는 작성을 마친 내용이 그대로 있다
  const hasDraft = phase === "paying" || phase === "pay-error" || phase === "wallet-insufficient" || phase === "submitted-paid";
  return {
    phase,
    warrantyUntil: "2027-12-01",
    paidVisitFee: 50000,
    stage: flow.asStage ?? 1,
    wallet: { balance: walletBalance() },
    method: flow.payMethod ?? (phase === "wallet-insufficient" ? "wallet" : "card"),
    content,
    paidVisit: flow.asPaid,
    visit: { slot: { date: "2026-12-16", ampm: "am" as const }, master: master.name, original: true },
    draft: hasDraft ? content : undefined,
  };
};

/* ───────── 채팅 ───────── */
export const chatData = (kind: ChatData["kind"]): ChatData => ({
  kind,
  master: { name: master.name, photo: master.photo },
  order: mk(kind === "closed" ? "done" : "quote-ready"),
  draft: kind === "number-warning" ? "010-9876-5432" : undefined,
  messages:
    kind === "empty"
      ? []
      : [
          { id: "m1", from: "master", text: "안녕하세요, 실측 결과 정리해서 견적 올렸어요. 궁금한 점은 편하게 물어보세요.", time: "오후 2:10", day: "2026-11-10" },
          { id: "m2", from: "mine", text: "문틀이 기울어진 건 시공할 때 맞춰 주시는 거죠?", time: "오후 2:14", day: "2026-11-10" },
          { id: "m3", from: "master", text: "네, 레벨 조정까지 견적에 포함돼 있어요.", time: "오후 2:16", day: "2026-11-10" },
        ],
});

/* ───────── 마이 · 내 정보 · 지갑 · 보증금 · 탈퇴 ───────── */
/** 저장된 내 번호 — 재인증으로 바꾼 번호가 있으면 그것 (숫자만 저장하고 010-0000-0000 모양으로 내려 준다) */
export const formatPhone = (raw: string): string => raw.replace(/^(\d{3})(\d{3,4})(\d{4})$/, "$1-$2-$3");
export const profilePhone = (): string => formatPhone(flow.profile?.phone ?? "01012345678");

export const myData = (loggedIn = true): MyData => ({
  loggedIn,
  name: flow.profile?.name ?? "홍길동",
  phone: profilePhone(),
  walletBalance: walletBalance(),
  depositTotal: 302000,
  todoCount: 1,
});

/** 은행 목록 — 지갑 환불 시트 · 탈퇴 환불 계좌가 같이 쓴다 */
export const BANKS = ["국민은행", "신한은행", "우리은행", "하나은행", "농협은행", "카카오뱅크", "토스뱅크"];

export const walletData = (patch: Partial<WalletData> = {}): WalletData => ({
  balance: walletBalance(),
  charge: walletCharge(),
  refund: walletRefund(),
  charge_state: "idle",
  refund_state: "idle",
  history: walletHistory(),
  banks: BANKS,
  ...patch,
});

/** 환불 신청을 이미 마친 지갑 — 환불금 전액(3,000원)을 신청해 환불금 0원 · 내역에 환불 신청 줄 */
export const walletRefundRequestedData = (): WalletData => {
  const base = walletData();
  const amount = base.refund;
  const history: WalletData["history"] = [{ id: "rq1", kind: "refund-request", date: "2026-11-06", amount: -amount }, ...base.history];
  return { ...base, history, balance: base.balance - amount, refund: 0, refundRequest: { amount, bank: BANKS[0], last4: "0123" } };
};

const depositRows = (kind: "default" | "released" | "compensated"): DepositRow[] => {
  const holding: DepositRow = { id: "d1", doorType: "two-sliding", due: "2026-12-15", amount: 302000, status: "holding" };
  // 지급됨 · 보상에 사용 상태는 그 줄이 맨 위 — 첫 줄을 열면 그 상태의 내역이 열린다
  if (kind === "released") return [{ id: "d2", doorType: "pocket", due: "2026-09-09", amount: 268000, status: "released", releasedAt: "2026-09-09" }, holding];
  if (kind === "compensated") return [{ id: "d3", doorType: "hanger", due: "2026-10-28", amount: 185000, status: "compensated", compensatedAmount: 150000, issueReason: "malfunction" }, holding];
  return [holding];
};
export const depositData = (kind: "default" | "released" | "compensated" | "empty"): DepositData => {
  if (kind === "empty") return { total: 0, rows: [] };
  const rows = depositRows(kind);
  return { total: rows.filter((r) => r.status === "holding").reduce((s, r) => s + r.amount, 0), rows };
};

export const withdrawData = (phase: WithdrawData["phase"]): WithdrawData => ({
  phase,
  activeCount: phase === "blocked" ? activeRows().length : 0,
  assuredCount: 2,
  refundAmount: phase === "refund-account" ? walletBalance() : 0,
  banks: BANKS,
});
