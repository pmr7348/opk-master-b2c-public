// 환불 안내 세 줄 — 환불 금액(가장 먼저) → 받는 곳 → 입금 시기. 취소 확인창 · 환불 확인창 · 취소됨 카드가 같은 순서 · 같은 모양 (design-rules §20.7b)
import { AmountRows } from "../../components/custom/AmountRows/AmountRows.tsx";
import { t } from "../../lib/content.ts";

type Props = {
  /** 환불 금액 줄 — AmountRows 한 줄(라벨 + 금액) 또는 문장 한 줄(done) */
  amountLabel?: string;
  amount?: string;
  /** 이미 환불한 안내(취소됨 카드)는 한 문장이 금액 줄이다 */
  sentence?: string;
  method: "card" | "wallet";
  /** 끝난 환불 — 받는 곳 문장이 과거형 */
  done?: boolean;
  testId?: string;
  /** 금액 줄 바로 아래 한 줄 이유 (전액 환불돼요 · 시공비와 추가 작업비만 돌려받아요) — 금액과 분리 (LQ-053) */
  reason?: string;
  /** 금액 줄 바로 아래 덧붙일 내용 (시공비 · 추가 작업비 · 제품가 내역) */
  extra?: React.ReactNode;
};

export function RefundInfo({ amountLabel, amount, sentence, method, done, testId = "cancel-refund-amount", reason, extra }: Props) {
  return (
    <div className="refundinfo" data-testid="refund-info">
      {sentence ? (
        <p className="refundinfo__amount" data-testid="refund-amount-line">
          {sentence}
        </p>
      ) : (
        <div className="refundinfo__amount" data-testid="refund-amount-line">
          <AmountRows lines={[{ label: amountLabel ?? "", amount: amount ?? "" }]} testId={testId} />
        </div>
      )}
      {reason ? (
        <p className="refundinfo__dest" data-testid="refund-reason-line">
          {reason}
        </p>
      ) : null}
      {extra}
      <p className="refundinfo__dest" data-testid="refund-destination-line">
        {t(`common.refund.${done ? "destination-line-done" : "destination-line"}.${method}`)}
      </p>
      {/* 지갑으로 환불될 때만 지갑 설명 (B-10) — 카드는 결제 수단 그대로 취소돼 설명이 필요 없다 */}
      {!done && method === "wallet" ? (
        <p className="refundinfo__timing" data-testid="refund-wallet-explain">
          {t("common.refund.wallet-explain")}
        </p>
      ) : null}
      {/* 끝난 환불: 지갑은 입금 시기 줄 없음, 카드는 완료형 문장 (rv-99) */}
      {done && method === "wallet" ? null : (
        <p className="refundinfo__timing" data-testid="refund-timing-note">
          {t(done ? "common.refund.timing-note-done.card" : "common.refund.timing-note")}
        </p>
      )}
    </div>
  );
}

/** 환불 없음 — 금액 줄(amountLabel + amount)이 있으면 다른 확인창과 같은 AmountRows 한 줄 + 이유 줄 (R2-02) · 없으면 문장 한 줄(취소됨 카드) */
export function RefundNone({ text, amountLabel, amount }: { text: string; amountLabel?: string; amount?: string }) {
  if (amountLabel !== undefined && amount !== undefined) {
    return (
      <div className="refundinfo" data-testid="refund-info">
        <div className="refundinfo__amount" data-testid="refund-amount-line">
          <AmountRows lines={[{ label: amountLabel, amount }]} testId="cancel-refund-amount" />
        </div>
        <p className="refundinfo__dest" data-testid="refund-none-line">
          {text}
        </p>
      </div>
    );
  }
  return (
    <p className="refundinfo__none" data-testid="refund-none-line">
      {text}
    </p>
  );
}
