import { ActionButton } from "@seed-design/react";
import "./PayBar.css";

type Props = {
  label: string;
  disabled?: boolean;
  pending?: boolean;
  /** 비활성 이유 · 돈 이야기를 버튼 바로 위에 */
  hint?: string;
  hintTestId?: string;
  /** 있으면 힌트를 눌림 칸(ghost xsmall)으로 — 누르면 비활성 이유가 있는 자리로 이동 (§23.5) */
  onHintClick?: () => void;
  onClick?: () => void;
  testId: string;
  regionLabel?: string;
  /** 보조 행동 — 주 버튼 바로 아래 가운데 ghost medium (결제 실패의 [다른 결제 수단으로 결제]) */
  secondary?: { label: string; onClick: () => void; testId: string };
};

/** 하단 sticky 결제 바 — 흰 면 · 위 모서리만 r6 · 위 구분선 없음 (custom-registry: PayBar) */
export function PayBar({ label, disabled, pending, hint, hintTestId, onHintClick, onClick, testId, regionLabel, secondary }: Props) {
  return (
    <div className="pb" role="region" aria-label={regionLabel} data-testid="pay-bar">
      {hint && onHintClick ? (
        <ActionButton variant="ghost" size="xsmall" className="pb__hint pb__hint--press" data-testid={hintTestId} onClick={onHintClick}>
          {hint}
        </ActionButton>
      ) : hint ? (
        <p className="pb__hint" data-testid={hintTestId}>{hint}</p>
      ) : null}
      <ActionButton variant="brandSolid" size="large" disabled={disabled} loading={pending} onClick={onClick} data-testid={testId} className="pb__button">
        {label}
      </ActionButton>
      {secondary ? (
        <ActionButton variant="ghost" size="medium" className="pay-other" data-testid={secondary.testId} onClick={secondary.onClick}>
          {secondary.label}
        </ActionButton>
      ) : null}
    </div>
  );
}
