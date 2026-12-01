// 시공 사례 상세 시트 (design-rules §20.13) — 사진 가로 넘김 + 점 · 별점 · 후기 한 줄 · 정보 3줄 · [이 문으로 가격 알아보기]
import { useState } from "react";
import { ActionButton, Badge, ImageFrame } from "@seed-design/react";
import { PageDots } from "../../components/custom/PageDots/PageDots.tsx";
import { StarRating } from "../../components/custom/StarRating/StarRating.tsx";
import { t } from "../../lib/content.ts";
import type { HomeCase } from "../../lib/types.ts";
import { AppSheet, doorName } from "../_common/kit.tsx";
import { optionLabel } from "../_common/SummaryList.tsx";

/** scope = 문구 키 앞부분(예: screens.home.default) · pick = 실측 의뢰에서 열린 맥락 — 푸터 버튼이 [이 문으로 고르기](case-detail-pick) 하나 */
export function CaseDetailSheet({ item, scope, pick, onClose, onStart }: { item: HomeCase | null; scope: string; pick?: boolean; onClose: () => void; /** 없으면 닫기만 있는 시트 (door-detail 안 — 화면 주 행동과 겹치지 않게) */ onStart?: (item: HomeCase) => void }) {
  const [page, setPage] = useState(0);
  const key = scope;
  const door = item ? doorName(item.doorType) : "";
  return (
    <AppSheet
      open={item !== null}
      onOpenChange={(o) => {
        if (!o) {
          onClose();
          setPage(0);
        }
      }}
      testId="case-detail-sheet"
      title={t(`${key}.case-detail-sheet-title`)}
      footer={
        item && onStart ? (
          <ActionButton variant="brandSolid" size="large" className="full" data-testid={pick ? "case-detail-pick" : "case-detail-start"} onClick={() => onStart(item)}>
            {t(`${key}.${pick ? "case-detail-pick" : "case-detail-start"}`)}
          </ActionButton>
        ) : null
      }
    >
      {item ? (
        <div className="casedetail">
          <div className="casedetail__photos-wrap">
            <div
              className="casedetail__photos"
              role="region"
              tabIndex={0}
              aria-label={t(`${key}.case-detail-photos-aria`)}
              data-testid="case-detail-photos"
              onScroll={(e) => {
                const el = e.currentTarget;
                const first = el.firstElementChild as HTMLElement | null;
                const step = first ? first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth;
                setPage(Math.min(item.photos.length - 1, Math.max(0, Math.round(el.scrollLeft / step))));
              }}
            >
              {item.photos.map((src) => (
                <div className="casedetail__photo" key={src}>
                  <ImageFrame src={src} alt={t(`${key}.case-photo-alt`, { door })} ratio={4 / 3} borderRadius="r4" />
                  {item.example ? (
                    <Badge tone="neutral" variant="solid" size="medium" className="casecell__badge">
                      {t(`${key}.case-example-badge`)}
                    </Badge>
                  ) : null}
                </div>
              ))}
            </div>
            {item.photos.length > 1 ? (
              <div className="casedetail__dots">
                <PageDots current={page} total={item.photos.length} label={t(`${key}.case-detail-photos-aria`)} testId="case-detail-page-dots" />
              </div>
            ) : null}
          </div>

          {item.example ? (
            <p className="casedetail__note" data-testid="case-detail-example-note">
              {t(`${key}.case-detail-example-note`)}
            </p>
          ) : (
            <>
              <div className="casedetail__rating" data-testid="case-detail-rating">
                <StarRating readOnly value={item.stars} groupLabel={t(`${key}.case-detail-stars`, { stars: item.stars })} />
                <span className="casedetail__score">{item.stars}</span>
              </div>

              <p className="casedetail__quote" data-testid="case-detail-quote">
                {item.review ?? t(`${key}.case-detail-review-empty`)}
              </p>
            </>
          )}

          <dl className="casedetail__facts" data-testid="case-detail-facts">
            {(
              [
                [t(`${key}.case-detail-door-label`), optionLabel("door-type", item.doorType)],
                [t(`${key}.case-detail-region-label`), item.region],
                [t(`${key}.case-detail-space-label`), item.space],
              ] as const
            ).map(([label, value]) => (
              <div className="casedetail__fact" key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}
    </AppSheet>
  );
}
