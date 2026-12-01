import { ActionButton } from "@seed-design/react";
import "./PayBar.css";

type Props = {
  label: string;
  disabled?: boolean;
  pending?: boolean;
  /** 비활성 이유 · 돈 이야기를 버튼 바로 위에 */
  hint?: string;
  onClick?: () => void;
  testId: string;
  regionLabel?: string;
};

/** 하단 sticky 결제 바 — 흰 면 · 위 모서리만 r6 · 위 구분선 없음 (custom-registry: PayBar) */
export function PayBar({ label, disabled, pending, hint, onClick, testId, regionLabel }: Props) {
  return (
    <div className="pb" role="region" aria-label={regionLabel} data-testid="pay-bar">
      {hint ? <p className="pb__hint">{hint}</p> : null}
      <ActionButton variant="brandSolid" size="large" disabled={disabled} loading={pending} onClick={onClick} data-testid={testId} className="pb__button">
        {label}
      </ActionButton>
    </div>
  );
}
