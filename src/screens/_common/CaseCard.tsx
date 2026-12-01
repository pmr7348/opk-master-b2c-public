// 시공 사례 카드 — 홈 시공 사례 구간과 시공 사례 목록이 같이 쓴다 (design-rules §20.13 · §20.20)
// button 한 덩어리 (누르면 사례 상세 시트) · 예시는 사진 왼쪽 위 배지. 문구는 scope(예: screens.home.default) 아래 키
import { Badge, ImageFrame } from "@seed-design/react";
import { t } from "../../lib/content.ts";
import type { HomeCase } from "../../lib/types.ts";
import { doorName } from "./kit.tsx";

export function CaseCard({ item, scope, testId, onOpen }: { item: HomeCase; scope: string; testId: string; onOpen: (item: HomeCase) => void }) {
  const door = doorName(item.doorType);
  return (
    <button type="button" className="casecell" data-testid={testId} onClick={() => onOpen(item)}>
      <span className="casecell__photo">
        <ImageFrame src={item.photo} alt={t(`${scope}.case-photo-alt`, { door })} ratio={1} borderRadius="r3" />
        {item.example ? (
          <Badge tone="neutral" variant="solid" size="medium" className="casecell__badge" data-testid={`case-example-badge-${item.id}`}>
            {t(`${scope}.case-example-badge`)}
          </Badge>
        ) : null}
      </span>
      <span className="casecell__title">{door}</span>
      <span className="casecell__cap">{t(`${scope}.case-caption-sub`, { region: item.region, space: item.space })}</span>
    </button>
  );
}
