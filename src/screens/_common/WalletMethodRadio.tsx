import { RadioGroup, RadioGroupField } from "@seed-design/react";

/** 결제 수단 카드의 「지갑」 줄 — 누를 수 없는 고른 상태. 직접 그린 고리 대신 SEED 라디오(고른 모양)를 그대로 쓴다 (LQ-026 · custom-registry 미등록) */
export function WalletMethodRadio({ label }: { label: string }) {
  return (
    <RadioGroupField.Root value="wallet" onValueChange={() => undefined}>
      <RadioGroup.Root className="paymethod__group">
        <RadioGroup.Item value="wallet" size="large" className="paymethod__item">
          <RadioGroup.ItemHiddenInput tabIndex={-1} />
          <RadioGroup.ItemControl>
            <RadioGroup.ItemIndicator />
          </RadioGroup.ItemControl>
          <RadioGroup.ItemLabel>{label}</RadioGroup.ItemLabel>
        </RadioGroup.Item>
      </RadioGroup.Root>
    </RadioGroupField.Root>
  );
}
