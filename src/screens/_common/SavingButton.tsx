// 처리 중 버튼 — 같은 자리 · 같은 크기에서 ProgressCircle 24 + 한 줄, 눌림 없음 (design-rules §19.4 name-saving · §20.7 paying · refund-requesting)
import { ActionButton, ProgressCircle } from "@seed-design/react";

export function SavingButton({ label, testId }: { label: string; testId: string }) {
  return (
    <span className="sheet-saving" data-testid={testId}>
      <ActionButton variant="brandSolid" size="large" className="full" loading aria-disabled="true" tabIndex={-1}>
        <span className="sheet-saving__inner">
          <ProgressCircle.Root size="24" tone="inherit" className="sheet-saving__spin" aria-label={label}>
            <ProgressCircle.Track />
            <ProgressCircle.Range />
          </ProgressCircle.Root>
          <span className="sheet-saving__text">{label}</span>
        </span>
      </ActionButton>
    </span>
  );
}
