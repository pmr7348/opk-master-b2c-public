// 고객센터 연결 시트 — 고객센터로 가는 모든 진입점(10곳)이 같은 컴포넌트 · 같은 testid (design-rules §20.7 · §20.7b)
import { useEffect, useState } from "react";
import { ActionButton, Dialog } from "@seed-design/react";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { dateLabel } from "../../lib/format.ts";
import { AppSheet } from "./kit.tsx";

type Hours = { open: boolean; nextOpenDate?: string };

export function CustomerSupportSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [hours, setHours] = useState<Hours | null>(null);
  // 프로토타입은 실제로 연결하지 않는다 — 누르면 안내 Dialog (P-15 · C-16)
  const [notice, setNotice] = useState(false);
  useEffect(() => {
    if (!open) return;
    let alive = true;
    api<Hours>("/api/support/hours")
      .then((h) => alive && setHours(h))
      .catch(() => alive && setHours({ open: true }));
    return () => {
      alive = false;
    };
  }, [open]);
  if (!hours) return null;
  const after = !hours.open;
  return (
    <>
    <AppSheet
      open={open}
      onOpenChange={onOpenChange}
      testId="customer-support-sheet"
      title={t("common.support.sheet-title")}
      description={after ? undefined : t("common.support.hours")}
      iconFile="my-support"
      fit
      footer={
        <>
          {after ? (
            <div className="sheet-reason support-hours-note" data-testid="support-hours-note">
              <p>{t("common.support.hours-note")}</p>
              <p>{t("common.support.hours-next", { day: hours.nextOpenDate ? dateLabel(hours.nextOpenDate) : "" })}</p>
            </div>
          ) : null}
          <ActionButton variant="brandSolid" size="large" className="full" data-testid="support-kakao" onClick={() => setNotice(true)}>
            {t("common.support.kakao")}
          </ActionButton>
          <ActionButton variant="neutralWeak" size="large" className="full support-call" disabled={after} data-testid="support-call" onClick={() => setNotice(true)}>
            {after ? t("common.support.call-disabled-label") : t("common.support.call")}
          </ActionButton>
          <p className="sheet-reason" data-testid="support-masked-hint">
            {t("common.support.masked-hint")}
          </p>
        </>
      }
    />
    <Dialog.Root open={notice} onOpenChange={setNotice}>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content className="dialog-opk" data-testid="support-test-notice">
          <Dialog.Header>
            <Dialog.Title>{t("common.support.test-notice")}</Dialog.Title>
            <Dialog.Description>{t("common.support.test-notice-detail")}</Dialog.Description>
          </Dialog.Header>
          <Dialog.Footer>
            <div className="dialog-actions">
              <ActionButton variant="neutralWeak" size="large" data-testid="support-test-notice-confirm" onClick={() => setNotice(false)}>
                {t("common.action.close")}
              </ActionButton>
            </div>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
    </>
  );
}
