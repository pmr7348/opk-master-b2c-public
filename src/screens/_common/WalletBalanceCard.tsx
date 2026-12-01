// 지갑 잔액 카드 — my 지갑 요약 · wallet 잔액 카드가 같은 부품 · 같은 배치 (design-rules §20.5 ui-08)
// 왼쪽 아이콘 칸 40 → 오른쪽에 라벨(t4 보조) → 금액(t9 굵게) 두 줄이 한 시작선. 충전금 · 환불금 행은 카드 아래 전체 폭
import type { ReactNode } from "react";
import { Icon } from "@seed-design/react";
import { IcChevron } from "../../lib/icons.tsx";
import { Icon3d } from "./kit.tsx";

type Props = {
  label: string;
  amount: string;
  /** 있으면 카드 전체가 눌리는 줄(마이) — 오른쪽 › */
  onOpen?: () => void;
  testId?: string;
  amountTestId?: string;
  /** 카드 아래 전체 폭 행 (wallet 의 충전금 · 환불금) */
  children?: ReactNode;
  /** 아이콘 파일 — 기본 my-wallet (deposit 합계 카드는 my-deposit · LQ-012) */
  iconFile?: string;
  /** 구분선 없이 카드 아래에 이어지는 안내 · 버튼 (deposit 합계 카드) */
  below?: ReactNode;
};

export function WalletBalanceCard({ label, amount, onOpen, testId = "wallet-balance-card", amountTestId = "balance-amount", children, iconFile = "my-wallet", below }: Props) {
  const top = (
    <>
      <Icon3d file={iconFile} size={40} />
      <span className="walletbal__text">
        <span className="metaline">{label}</span>
        <span className="walletbal__amount" data-testid={amountTestId}>
          {amount}
        </span>
      </span>
      {onOpen ? (
        <span className="menurow__chev" aria-hidden="true">
          <Icon svg={IcChevron} size="x5" />
        </span>
      ) : null}
    </>
  );
  return (
    <section className="card walletbal" data-testid={testId} aria-label={label}>
      {onOpen ? (
        <button type="button" className="walletbal__top walletbal__top--link" data-testid="wallet-summary" onClick={onOpen}>
          {top}
        </button>
      ) : (
        <div className="walletbal__top">{top}</div>
      )}
      {children ? <div className="walletbal__rows">{children}</div> : null}
      {below ? <div className="walletbal__below">{below}</div> : null}
    </section>
  );
}
