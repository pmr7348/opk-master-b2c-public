import { ActionButton, Icon } from "@seed-design/react";
import { t } from "../../lib/content.ts";
import { IcBack } from "../../lib/icons.tsx";

/** 앱 바 — 높이 --seed-dimension-x14 · 뒤로 가기만, 가운데 제목 없음 · 바탕과 같은 연회색 (design-rules §1) */
export function AppBar({ onBack }: { onBack?: () => void }) {
  return (
    <header className="appbar" data-testid="app-bar">
      <ActionButton variant="ghost" size="medium" layout="iconOnly" aria-label={t("common.action.back")} onClick={onBack}>
        <Icon svg={IcBack} size="x6" />
      </ActionButton>
    </header>
  );
}
