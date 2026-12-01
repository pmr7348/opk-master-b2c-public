// 결제 수단 · 지갑 충전 — 실측비 결제 · 견적 결제 · 지갑 화면이 같이 쓰는 SEED 조합 (design-rules §16.6 · §18)
import { useEffect, useState } from "react";
import { ActionButton, Callout, Chip, ProgressCircle, RadioGroup, RadioGroupField, TextField } from "@seed-design/react";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { won } from "../../lib/format.ts";
import type { PayMethod } from "../../lib/types.ts";
import { AppSheet } from "./kit.tsx";

const UNIT = 10000;
const PRESETS = [10000, 30000, 50000, 100000];
/** 부족 금액 이상인 가장 작은 1만 원 단위 */
export const roundUpUnit = (n: number) => Math.max(UNIT, Math.ceil(n / UNIT) * UNIT);
const man = (amount: number) => t("common.format.won-man", { n: amount / UNIT });

/* ───────── 결제 수단 줄 · 시트 ───────── */
export function PaymentMethodRow({ S, method, balance, onChange }: { S: string; method: PayMethod; balance: number; onChange: () => void }) {
  return (
    <div className="pmrow" data-testid="payment-method-row">
      <span className="pmrow__label" data-testid="payment-method-label">
        {t(`${S}.payment-method-label`)}
      </span>
      <span className="pmrow__current">
        <span className="pmrow__name" data-testid={`payment-method-${method}`}>
          {t(`${S}.payment-method-${method}`)}
        </span>
        {method === "wallet" ? (
          <span className="pmrow__sub" data-testid="payment-method-wallet-balance">
            {t(`${S}.payment-method-wallet-balance`, { amount: won(balance) })}
          </span>
        ) : null}
      </span>
      <ActionButton variant="neutralWeak" size="xsmall" data-testid="payment-method-select" onClick={onChange}>
        {t(`${S}.payment-method-change`)}
      </ActionButton>
    </div>
  );
}

export function PaymentMethodSheet({ S, open, onOpenChange, value, balance, onSelect }: { S: string; open: boolean; onOpenChange: (open: boolean) => void; value: PayMethod; balance: number; onSelect: (m: PayMethod) => void }) {
  const [draft, setDraft] = useState<PayMethod>(value);
  useEffect(() => {
    if (open) setDraft(value);
  }, [open, value]);
  return (
    <AppSheet
      open={open}
      onOpenChange={onOpenChange}
      testId="payment-method-sheet"
      title={t(`${S}.payment-method-sheet-title`)}
      footer={
        <ActionButton
          variant="brandSolid"
          size="large"
          className="full"
          data-testid="payment-method-confirm"
          onClick={() => {
            onSelect(draft);
            onOpenChange(false);
          }}
        >
          {t(`${S}.payment-method-sheet-confirm`)}
        </ActionButton>
      }
    >
      <RadioGroupField.Root value={draft} onValueChange={(v: string) => setDraft(v as PayMethod)} data-testid="payment-method-options">
        <RadioGroup.Root className="stack">
          {(["wallet", "card"] as const).map((m) => (
            <RadioGroup.Item key={m} value={m} size="large" className="touch-row touch-row--method" data-testid={`payment-method-option-${m}`}>
              <RadioGroup.ItemHiddenInput />
              <RadioGroup.ItemControl><RadioGroup.ItemIndicator /></RadioGroup.ItemControl>
              <RadioGroup.ItemLabel>
                <span className="pmopt">
                  <span>{t(`${S}.payment-method-${m}`)}</span>
                  {m === "wallet" ? <span className="pmopt__sub">{t(`${S}.payment-method-wallet-balance`, { amount: won(balance) })}</span> : null}
                </span>
              </RadioGroup.ItemLabel>
            </RadioGroup.Item>
          ))}
        </RadioGroup.Root>
      </RadioGroupField.Root>
    </AppSheet>
  );
}

/* ───────── 충전 시트 ───────── */
type ChargeProps = {
  /** content 접두어 — charge-sheet-title · charge-input-* · charge-submit 이 있는 곳 */
  S: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** 부족 금액 — 있으면 그 이상인 가장 작은 1만 원 단위를 미리 고른다 */
  shortfall?: number;
  /** 화면이 처리 중 · 실패 상태로 열렸을 때 */
  phase?: "idle" | "processing" | "failed";
  onCharged: (balance: number, amount: number) => void;
};

/** 충전 중 · 충전 실패 문구는 지갑 화면의 charging · charge-error 키를 모든 충전 시트가 같이 쓴다 */
const CHARGING_S = "screens.wallet.charging";
const CHARGE_ERROR_S = "screens.wallet.charge-error";

export function ChargeSheet({ S, open, onOpenChange, shortfall, phase = "idle", onCharged }: ChargeProps) {
  const initial = shortfall ? roundUpUnit(shortfall) : UNIT;
  const [amount, setAmount] = useState<number>(initial);
  const [text, setText] = useState(String(initial));
  const [busy, setBusy] = useState(false);
  const [view, setView] = useState(phase);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (open) {
      setView(phase);
      setFailed(false);
    }
  }, [open, phase]);

  const chips = Array.from(new Set([...PRESETS, ...(shortfall ? [roundUpUnit(shortfall)] : [])])).sort((a, b) => a - b);
  const valid = amount > 0 && amount % UNIT === 0;
  const pick = (n: number) => {
    setAmount(n);
    setText(String(n));
  };

  const submit = async () => {
    setBusy(true);
    setFailed(false);
    try {
      const res = await api<{ balance: number }>("/api/wallet/charge", { method: "POST", body: { amount } });
      onOpenChange(false);
      onCharged(res.balance, amount);
    } catch {
      setFailed(true);
      setView("failed");
    } finally {
      setBusy(false);
    }
  };

  /* 처리 중 — 버튼 잠금 + ProgressCircle + 한 줄 */
  if (view === "processing" || busy) {
    const P = CHARGING_S;
    return (
      <AppSheet
        open={open}
        onOpenChange={onOpenChange}
        testId="charge-sheet"
        title={t(`${P}.charge-sheet-title`)}
        iconFile="wallet-charge"
        footer={
          <ActionButton variant="brandSolid" size="large" className="full" disabled data-testid="confirm-charge">
            {t(`${P}.charge-submit-locked`)}
          </ActionButton>
        }
      >
        <div className="center-block center-block--sheet" role="status" data-testid="charging-indicator">
          <ProgressCircle.Root size="40" className="spin-positive" aria-label={t(`${P}.charging-note`)}>
            <ProgressCircle.Track />
            <ProgressCircle.Range />
          </ProgressCircle.Root>
          <p className="center-block__msg">{t(`${P}.charging-note`)}</p>
          <p className="center-block__cap">{t(`${P}.charging-caption`)}</p>
        </div>
      </AppSheet>
    );
  }

  /* 충전 실패 — 아이콘 pay-fail · 이유 + 잔액은 그대로예요 · 다시 시도 */
  if (view === "failed" || failed) {
    const P = CHARGE_ERROR_S;
    return (
      <AppSheet
        open={open}
        onOpenChange={onOpenChange}
        testId="charge-sheet"
        title={t(`${P}.charge-error-title`)}
        icon="pay-fail"
        fit
        footer={
          <ActionButton
            variant="brandSolid"
            size="large"
            className="full"
            data-testid="retry-charge"
            onClick={() => {
              setView("idle");
              setFailed(false);
            }}
          >
            {t(`${P}.retry-charge`)}
          </ActionButton>
        }
      >
        <Callout.Root tone="critical" data-testid="charge-error-callout">
          <Callout.Content>
            <Callout.Description>{t(`${P}.charge-error-description`)}</Callout.Description>
          </Callout.Content>
        </Callout.Root>
      </AppSheet>
    );
  }

  return (
    <AppSheet
      open={open}
      onOpenChange={onOpenChange}
      testId="charge-sheet"
      title={t(`${S}.charge-sheet-title`)}
      description={t(`${S}.charge-sheet-description`)}
      iconFile="wallet-charge"
      footer={
        <>
          <ActionButton variant="brandSolid" size="large" className="full" disabled={!valid} data-testid="confirm-charge" onClick={() => void submit()}>
            {t(`${S}.charge-submit`, { amount: won(amount) })}
          </ActionButton>
          {S.includes("wallet-insufficient") ? <p className="sheet-note hint-center">{t(`${S}.charge-return-hint`)}</p> : null}
        </>
      }
    >
      <div className="chips" data-testid="charge-amount-chips">
        {chips.map((n) => (
          <Chip.Root key={n} variant="outlineWeak" size="large" className="chip-pick" data-checked={amount === n ? "" : undefined} aria-pressed={amount === n} data-testid={`charge-amount-${n}`} onClick={() => pick(n)}>
            <Chip.Label>{man(n)}</Chip.Label>
          </Chip.Root>
        ))}
      </div>
      {shortfall ? (
        <p className="sheet-note" data-testid="charge-shortfall-hint">
          {t(`${S}.charge-shortfall-hint`, { amount: won(shortfall) })}
        </p>
      ) : null}
      <div className="sheet-field sheet-field--charge">
        <p className="field-label">{t(`${S}.charge-input-label`)}</p>
        <TextField.Root
          size="large"
          variant="outline"
          value={text === "" ? "" : won(Number(text))}
          invalid={text !== "" && !valid}
          onValueChange={(v: string) => {
            const digits = v.replace(/\D/g, "");
            setText(digits);
            setAmount(digits ? Number(digits) : 0);
          }}
        >
          <TextField.Input inputMode="numeric" aria-label={t(`${S}.charge-input-label`)} placeholder={t(`${S}.charge-input-placeholder`)} data-testid="charge-input" />
        </TextField.Root>
        {text !== "" && !valid ? <p className="field-error">{t(`${S}.charge-input-error`)}</p> : null}
      </div>
    </AppSheet>
  );
}
