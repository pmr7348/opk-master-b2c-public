import { BottomSheet, Icon } from "@seed-design/react";
import { NO_ALT, t } from "../../lib/content.ts";
import { IcClose } from "../../lib/icons.tsx";

/** 바텀시트 머리 — 손잡이 · 닫기 버튼 · 제목 · 설명 (모든 시트 공통, 가림막 말고도 빠져나갈 길) */
export function SheetHeader({ title, description, icon }: { title: string; description?: string; icon?: string }) {
  return (
    <BottomSheet.Header className="sheet-header">
      <BottomSheet.Handle />
      <BottomSheet.CloseButton aria-label={t("common.action.close")} data-testid="sheet-close">
        <Icon svg={IcClose} />
      </BottomSheet.CloseButton>
      {icon ? <img className="sheet-header__icon" src={`/assets/3d-blender/status-icons/${icon}.png`} alt={NO_ALT} width={256} height={256} /> : null}
      <BottomSheet.Title>{title}</BottomSheet.Title>
      {description ? <BottomSheet.Description>{description}</BottomSheet.Description> : null}
    </BottomSheet.Header>
  );
}
