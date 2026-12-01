// 품질보증금 안내 시트 본문 — completion-review · deposit 이 같은 모양 (design-rules §14 · privacy-guide-sheet 와 같은 문장 목록)
// 문장 목록(진녹 체크 + t5) → (있으면) 금액 · 날짜 두 행: 왼쪽 라벨(보조색) · 오른쪽 값(굵게) — LQ-011 · LQ-014
import { Icon } from "@seed-design/react";
import { t } from "../../lib/content.ts";
import { IcCheck } from "../../lib/icons.tsx";

export function DepositInfoLines({ amount, due }: { amount?: string; due?: string }) {
  return (
    <>
      <ul className="privrows" data-testid="deposit-info-rows">
        {([1, 2, 3] as const).map((n) => (
          <li key={n}>
            <span className="privrows__check" aria-hidden="true">
              <Icon svg={IcCheck} size="x4" />
            </span>
            <span className="privrows__text">
              <span className="privrows__desc">{t(`common.deposit.info-line-${n}`)}</span>
            </span>
          </li>
        ))}
      </ul>
      {amount && due ? (
        <div className="dialog-amount dialog-amount--lines" data-testid="deposit-info-amounts">
          <div className="depamt">
            <span className="depamt__label">{t("common.deposit.info-amount-label")}</span>
            <span className="depamt__value">{amount}</span>
          </div>
          <div className="depamt">
            <span className="depamt__label">{t("common.deposit.info-due-label")}</span>
            <span className="depamt__value">{due}</span>
          </div>
        </div>
      ) : null}
    </>
  );
}
