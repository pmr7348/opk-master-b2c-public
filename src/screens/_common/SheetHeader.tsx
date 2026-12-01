import type { ReactNode } from "react";
import { BottomSheet, Icon } from "@seed-design/react";
import { NO_ALT, t } from "../../lib/content.ts";
import { iconUrl, statusIconUrl } from "../../lib/doorIcons.ts";
import { IcClose } from "../../lib/icons.tsx";
import { splitSentences } from "./Sentences.tsx";

/** 바텀시트 머리 — 손잡이 · 닫기 버튼 · (3D 아이콘 64) · 제목 · 설명 (모든 시트 공통, 가림막 말고도 빠져나갈 길)
 *  step = 로그인 · 가입 시트의 단계 표시(손잡이 바로 아래)
 *  icon = 상태 아이콘 이름(status/) · iconFile = 3d-icon-gpt 바로 아래 파일 이름 */
export function SheetHeader({ title, description, icon, iconFile, step, sentences }: { title: string; description?: string; icon?: string; iconFile?: string; step?: ReactNode; sentences?: boolean }) {
  const src = iconFile ? iconUrl(iconFile) : icon ? statusIconUrl(icon) : null;
  return (
    <BottomSheet.Header className="sheet-header">
      <BottomSheet.Handle />
      <BottomSheet.CloseButton aria-label={t("common.action.close")} data-testid="sheet-close">
        <Icon svg={IcClose} />
      </BottomSheet.CloseButton>
      {step}
      {src ? <img className="sheet-header__icon" src={src} alt={NO_ALT} width={64} height={64} /> : null}
      <BottomSheet.Title>{title}</BottomSheet.Title>
      {description ? (
        <BottomSheet.Description>
          {sentences
            ? splitSentences(description).map((sentence) => (
                <span key={sentence} className="sent sent--block">
                  {sentence}
                </span>
              ))
            : description}
        </BottomSheet.Description>
      ) : null}
    </BottomSheet.Header>
  );
}
