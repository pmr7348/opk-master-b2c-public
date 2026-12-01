import { ActionButton, Icon } from "@seed-design/react";
import { t } from "../../lib/content.ts";
import { IcBack, IcClose } from "../../lib/icons.tsx";

/** 앱 바 — 높이 --seed-dimension-x14 · 뒤로 가기만, 가운데 제목 없음 · 바탕과 같은 연회색 (design-rules §1) · onExit 가 있으면 오른쪽에 나가기 ✕ (§28.2) */
export function AppBar({ onBack, onExit }: { onBack?: () => void; onExit?: () => void }) {
  return (
    <header className={onExit ? "appbar appbar--exit" : "appbar"} data-testid="app-bar">
      <ActionButton variant="ghost" size="medium" layout="iconOnly" aria-label={t("common.action.back")} onClick={onBack} data-testid="back-button">
        <Icon svg={IcBack} size="x6" />
      </ActionButton>
      {onExit ? (
        <ActionButton variant="ghost" size="medium" layout="iconOnly" className="appbar__exit" aria-label={t("common.exit.close-aria")} onClick={onExit} data-testid="exit-flow">
          <Icon svg={IcClose} size="x6" />
        </ActionButton>
      ) : null}
    </header>
  );
}
