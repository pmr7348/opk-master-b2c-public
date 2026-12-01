// 환불 계좌 입력 한 부품 — wallet.refund-account-sheet · withdraw.refund-account 가 같은 부품 · 같은 testid (design-rules §20.7b)
import { Field, Icon, TextField } from "@seed-design/react";
import { t } from "../../lib/content.ts";
import { IcChevronDown } from "../../lib/icons.tsx";

const R = "common.refund-account";

export type RefundAccountValue = { bank: string; account: string; holder: string };

/** 은행 · 계좌번호 · 예금주 — 세 입력이 같은 outline large 모양 (흰 면 · 1px · r3 · 높이 x14), 사이 x3 */
export function RefundAccountFields({ value, onChange, onOpenBank, readOnly }: { value: RefundAccountValue; onChange: (next: RefundAccountValue) => void; onOpenBank: () => void; readOnly?: boolean }) {
  return (
    <div className="form form--refund" data-testid="refund-account-fields" data-readonly={readOnly ? "" : undefined}>
      <div>
        <p className="field-label">{t(`${R}.bank-label`)}</p>
        <button type="button" className="selectfield selectfield--outline" data-empty={value.bank ? undefined : ""} disabled={readOnly} data-testid="select-bank" onClick={onOpenBank}>
          <span>{value.bank || t(`${R}.bank-select-placeholder`)}</span>
          <Icon svg={IcChevronDown} size="x5" />
        </button>
      </div>
      <Field.Root>
        <Field.Label>{t(`${R}.account-label`)}</Field.Label>
        <TextField.Root size="large" variant="outline" value={value.account} readOnly={readOnly} className={readOnly ? "name-field--saving" : undefined} onValueChange={(v: string) => onChange({ ...value, account: v.replace(/\D/g, "") })}>
          <TextField.Input inputMode="numeric" placeholder={t(`${R}.account-placeholder`)} data-testid="account-number-input" />
        </TextField.Root>
      </Field.Root>
      <Field.Root>
        <Field.Label>{t(`${R}.holder-label`)}</Field.Label>
        <TextField.Root size="large" variant="outline" value={value.holder} readOnly={readOnly} className={readOnly ? "name-field--saving" : undefined} onValueChange={(v: string) => onChange({ ...value, holder: v })}>
          <TextField.Input placeholder={t(`${R}.holder-placeholder`)} data-testid="account-holder-input" />
        </TextField.Root>
      </Field.Root>
    </div>
  );
}

/** 은행 목록 — RadioGroup 대신 줄 버튼 목록(시트 안 목록) */
export function BankList({ banks, onPick }: { banks: string[]; onPick: (bank: string) => void }) {
  return (
    <ul className="addresslist" data-testid="bank-options">
      {banks.map((b, i) => (
        <li key={b}>
          <button type="button" className="addresslist__item" data-testid={i === 0 ? "bank-option-first" : `bank-option-${i}`} onClick={() => onPick(b)}>
            {b}
          </button>
        </li>
      ))}
    </ul>
  );
}

export const accountReady = (v: RefundAccountValue) => Boolean(v.bank) && v.account.replace(/\D/g, "").length >= 10 && v.holder.trim().length > 0;
export const last4 = (account: string) => account.replace(/\D/g, "").slice(-4);
