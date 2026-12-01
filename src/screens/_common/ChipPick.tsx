import { Chip, Icon } from "@seed-design/react";
import { IcCheck } from "../../lib/icons.tsx";

type Props = {
  checked: boolean;
  onToggle: () => void;
  label: string;
  testId?: string;
};

/** 여러 개 고르기 칩 — SEED Chip(outlineWeak · large) + 선택 시 체크 (design-rules §20.15) */
export function ChipPick({ checked, onToggle, label, testId }: Props) {
  return (
    <Chip.Root variant="outlineWeak" size="large" className="chip-pick chip-pick--multi" data-checked={checked ? "" : undefined} aria-pressed={checked} data-testid={testId} onClick={onToggle}>
      {checked ? (
        <Chip.PrefixIcon>
          <span className="chip-pick__check" aria-hidden="true">
            <Icon svg={IcCheck} size="x4" />
          </span>
        </Chip.PrefixIcon>
      ) : null}
      <Chip.Label>{label}</Chip.Label>
    </Chip.Root>
  );
}
