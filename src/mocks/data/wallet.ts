/** 지갑 내역 · 잔액 · 충전금 · 환불금 — 모든 화면(마이 · 지갑 · 결제 수단 시트 · 부족 금액 · 충전 뒤)이 이 내역 한 곳에서 계산한다 */
import type { WalletRow } from "../../lib/types.ts";
import { todayKst } from "../../lib/kst.ts";
import { flow } from "./flow.ts";

/** 기본 내역 (최신순). 합계 = 12,000 (충전금 9,000 + 환불금 3,000) */
export const WALLET_HISTORY: WalletRow[] = [
  { id: "w1", kind: "use", useKind: "measure", date: "2026-11-05", amount: -30000 },
  { id: "w2", kind: "charge", date: "2026-11-05", amount: 50000 },
  { id: "w3", kind: "compensation", date: "2026-10-20", amount: 2000 },
  { id: "w3b", kind: "refund", date: "2026-10-12", amount: 1000 },
  { id: "w4", kind: "charge", date: "2026-10-02", amount: 20000 },
  { id: "w5", kind: "use", useKind: "construction", date: "2026-09-02", amount: -31000 },
];
/** 환불금 칸에서 움직이는 내역 종류 — 환불 입금 · 보상 입금(+) · 환불 신청(−) */
const REFUND_KINDS: WalletRow["kind"][] = ["refund", "compensation", "refund-request"];

const sum = (rows: WalletRow[]) => rows.reduce((s, r) => s + r.amount, 0);

/** 지금 내역 (기본 + 앱 안에서 더해진 충전 · 보상) */
export const walletHistory = (): WalletRow[] => [...flow.walletAdded, ...WALLET_HISTORY];
/** 잔액 = 내역 합 */
export const walletBalance = (): number => sum(walletHistory());
/** 환불금 = 환불 입금 + 보상 입금 − 환불 신청 */
export const walletRefund = (): number => sum(walletHistory().filter((r) => REFUND_KINDS.includes(r.kind)));
/** 충전금 = 잔액 − 환불금 */
export const walletCharge = (): number => walletBalance() - walletRefund();

/** 기본 잔액 (아직 아무것도 더하지 않은 값) */
export const WALLET_BALANCE = sum(WALLET_HISTORY);

export function addWalletRow(kind: WalletRow["kind"], amount: number, useKind?: WalletRow["useKind"]) {
  flow.walletAdded.unshift({ id: `n${flow.walletAdded.length + 1}`, kind, date: todayKst(), amount, ...(useKind ? { useKind } : {}) });
}
