// 보증 내용 시트 — 읽는 시트라 주 행동이 없다(닫기 neutralWeak). 무료 / 방문비가 들어갈 수 있음 두 묶음은 같은 줄 모양 (design-rules §21.7)
import { ActionButton, Badge } from "@seed-design/react";
import { t } from "../../lib/content.ts";
import { won } from "../../lib/format.ts";
import { AppSheet } from "../_common/kit.tsx";

export const VISIT_FEE = 50000;

export function WarrantySheet({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <AppSheet
      open={open}
      onOpenChange={onOpenChange}
      testId="warranty-sheet"
      title={t("common.warranty.sheet-title")}
      description={t("common.warranty.period")}
      footer={
        <ActionButton variant="neutralWeak" size="large" className="full" data-testid="warranty-close" onClick={() => onOpenChange(false)}>
          {t("common.warranty.close")}
        </ActionButton>
      }
    >
      <div className="warranty" data-testid="warranty-content">
        {(["free", "paid"] as const).map((kind) => (
          <section key={kind} className="warranty__group" data-testid={`warranty-${kind}`}>
            <Badge tone={kind === "free" ? "positive" : "warning"} variant="weak" size="medium" className="warranty__badge">
              {t(`common.warranty.${kind}-title`)}
            </Badge>
            <ul className="warranty__list">
              {([1, 2] as const).map((n) => (
                <li key={n}>{t(`common.warranty.${kind}-item-${n}`)}</li>
              ))}
            </ul>
          </section>
        ))}
        <section className="warranty__out" data-testid="warranty-out">
          <h3 className="warranty__out-title">{t("common.warranty.out-title")}</h3>
          <p className="warranty__out-line">{t("common.warranty.out-line", { amount: won(VISIT_FEE) })}</p>
        </section>
      </div>
    </AppSheet>
  );
}
