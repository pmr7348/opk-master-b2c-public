// 앱 안 이동 사이에 이어져야 하는 모의 서버 상태 (새로 열면 비운다)
import type { WalletRow, Answers, ClosedInfo, MyReview, OrderStatus } from "../../lib/types.ts";

type Flow = {
  orderStatus: OrderStatus | null;
  closed: ClosedInfo | null;
  review: MyReview | null;
  loggedIn: boolean;
  /** 방금 가입한 새 계정 — 홈에 진행 중 주문이 없다(no-order) */
  freshAccount: boolean;
  answers: Answers;
  /** 실측 의뢰 임시 저장의 질문 단계 · 시공 사례 목록을 다녀온 뒤 이어 가려면 true */
  draftStep: string;
  resumeDraft: boolean;
  /** 도어 먼저 진입 여부 · 고른 문 칩 모양 (door-detail 을 다녀온 뒤 이어 가기용) */
  draftEntry: "A" | "B";
  draftVia: "detail" | "sheet";
  /** A/S 접수 뒤 단계 (null = 접수 전) */
  asStage: 0 | 1 | 2 | 3 | null;
  /** 보증 기간 밖 방문비를 결제해 접수했는지 */
  asPaid: boolean;
  /** 앱 안 이동에서 고른 A/S 화면 상태 (null = 시나리오 기본) */
  asSelect: "default" | "out-of-warranty" | "status" | null;
  loggedOut: boolean;
  revisit: { date: string; ampm: "am" | "pm" } | null;
  walletAdded: WalletRow[];
  payMethod: "wallet" | "card" | null;
  /** 직접 열린 시나리오가 아니라 앱 안에서 이어진 흐름인지 */
  profile: { name: string; address: string; addressDetail: string; /** 번호 재인증을 마치고 저장한 새 번호(숫자만) */ phone?: string } | null;
  notifications: { order: boolean; benefit: boolean; night: boolean };
  /** 시공 일정 — 후보에서 확정한 일정 · 후보가 안 맞아 다른 날짜를 요청한 변경 요청인지 */
  installSlot: { date: string; ampm: "am" | "pm" } | null;
  changeNoSlot: boolean;
};

export const flow: Flow = { orderStatus: null, closed: null, review: null, loggedIn: false, freshAccount: false, answers: {}, draftStep: "place", resumeDraft: false, draftEntry: "A", draftVia: "detail", asStage: null, asPaid: false, asSelect: null, loggedOut: false, revisit: null, walletAdded: [], payMethod: null, profile: null, notifications: { order: true, benefit: true, night: false }, installSlot: null, changeNoSlot: false };

export function resetFlow() {
  flow.orderStatus = null;
  flow.closed = null;
  flow.review = null;
  flow.loggedIn = false;
  flow.freshAccount = false;
  flow.answers = {};
  flow.draftStep = "place";
  flow.resumeDraft = false;
  flow.draftEntry = "A";
  flow.draftVia = "detail";
  flow.asStage = null;
  flow.asPaid = false;
  flow.asSelect = null;
  flow.loggedOut = false;
  flow.revisit = null;
  flow.walletAdded = [];
  flow.payMethod = null;
  flow.profile = null;
  flow.notifications = { order: true, benefit: true, night: false };
  flow.installSlot = null;
  flow.changeNoSlot = false;
}
