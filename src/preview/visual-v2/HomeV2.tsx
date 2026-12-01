// 시안용 임시 문구 — home 개정 규칙(§29) 예시. 문구는 기존 content.json 키만 쓴다 (버리는 코드)
import { ActionButton, Badge, Icon, ImageFrame } from "@seed-design/react";
import { BottomTabBar } from "../../components/custom/BottomTabBar/BottomTabBar.tsx";
import { t } from "../../lib/content.ts";
import { doorIconSrc } from "../../lib/doorIcons.ts";
import { IcCheck } from "../../lib/icons.tsx";

const S = "screens.home.default";
const DOORS = ["one-sliding", "perfect-sliding", "two-sliding", "double-sliding", "pocket", "hanger", "folding", "pivot", "swing"] as const;
const dn = (id: string) => t(`common.option.door-type.${id}`);
const CASES = [
  { door: "perfect-sliding", region: "마포구", space: "거실-다이닝", photo: "/assets/photo/cases/case-perfect-sliding.webp", example: false },
  { door: "two-sliding", region: "성동구", space: "거실-주방", photo: "/assets/photo/cases/case-two-sliding.webp", example: true },
  { door: "swing", region: "송파구", space: "현관", photo: "/assets/photo/cases/case-swing.webp", example: true },
  { door: "folding", region: "강서구", space: "거실-발코니", photo: "/assets/photo/cases/case-folding.webp", example: true },
];

export function HomeV2() {
  return (
    <div className="page vv2">
      <header className="appbar appbar--tab">
        <img className="appbar__logo" src="/assets/brand/opk-master-logo.svg" alt={t("common.appbar.home-logo")} />
      </header>
      <main className="main">
        <div className="cards cards--tight-top vv-stack">
          {/* 주문 카드 — 머리(아이콘 + 글) 한 줄 + 주 행동 하나 */}
          <section className="card vv-card">
            <div className="vv-headrow vv-headrow--center">
              <img className="ico3d ico3d--48" src="/assets/3d-icon-gpt/status/quote.png" alt="" width={48} height={48} />
              <h2 className="vv-title vv-title--1 vv-title--flush">{t("screens.order-detail.quote-ready.status-title")}</h2>
            </div>
            <div className="vv-lines">
              <p className="vv-text">{t(`${S}.order-card-deadline`, { date: "11월 18일(수)" })}</p>
              <p className="vv-meta">{t(`${S}.order-card-master`, { master: "김도현" })}</p>
            </div>
            <ActionButton variant="brandSolid" size="large" className="full">
              {t("screens.order-detail.quote-ready.view-quote")}
            </ActionButton>
          </section>

          {/* 가격 알아보기 — 머리 한 줄(그림 + 제목) · 설명은 카드 폭 가득 + 보조 버튼 (주문 카드가 있어 주 행동은 위 하나) */}
          <section className="card vv-card">
            <div className="vv-headrow vv-headrow--center">
              <img className="ico3d ico3d--56" src="/assets/3d-icon-gpt/home-price.png" alt="" width={56} height={56} />
              <h2 className="vv-title vv-title--1 vv-title--flush">{t(`${S}.price-entry-title`)}</h2>
            </div>
            <p className="vv-text vv-text--muted">{t(`${S}.price-entry-sub`)}</p>
            <ActionButton variant="neutralWeak" size="large" className="full">
              {t(`${S}.start-estimate`)}
            </ActionButton>
          </section>
        </div>

        <h2 className="vv-section">{t(`${S}.door-grid-title`)}</h2>
        <div className="cards">
          <div className="doorgrid">
            {DOORS.map((id) => (
              <button type="button" key={id} className="doorcell">
                <img className="ico3d ico3d--56" src={doorIconSrc(id)} alt="" width={56} height={56} />
                <span className="doorcell__name">{dn(id)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="vv-section-row">
          <h2 className="vv-section vv-section--row">{t(`${S}.case-feed-title`)}</h2>
          <ActionButton variant="ghost" size="small" color="fg.neutralMuted" className="section-row__link">
            {t(`${S}.case-view-all`)}
          </ActionButton>
        </div>
        <div className="cards">
          <div className="casegrid">
            {CASES.map((c) => (
              <button type="button" className="casecell" key={c.door}>
                <span className="casecell__photo">
                  <ImageFrame src={c.photo} alt="" ratio={1} borderRadius="r3" />
                  {c.example ? (
                    <Badge tone="neutral" variant="solid" size="medium" className="casecell__badge">
                      {t(`${S}.case-example-badge`)}
                    </Badge>
                  ) : null}
                </span>
                <span className="casecell__title">{dn(c.door)}</span>
                <span className="casecell__cap">{t(`${S}.case-caption-sub`, { region: c.region, space: c.space })}</span>
              </button>
            ))}
          </div>

          {/* 3차 — 머리 한 줄(작은 3D + 제목 t6) + 목록. 표시는 중립색(초록은 상태에만) */}
          <section className="card vv-card vv-gap-group">
            <div className="vv-headrow vv-headrow--center">
              <img className="ico3d ico3d--48" src="/assets/3d-icon-gpt/home-trust.png" alt="" width={48} height={48} />
              <h2 className="vv-title vv-title--2 vv-title--flush">{t(`${S}.trust-title`)}</h2>
            </div>
            <ul className="vv-checks">
              {([1, 2, 3] as const).map((n) => (
                <li key={n}>
                  <span className="vv-checks__mark" aria-hidden="true">
                    <Icon svg={IcCheck} size="x3_5" />
                  </span>
                  <span>{t(`${S}.trust-row-${n}`)}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <BottomTabBar current="home" ordersBadge={1} />
    </div>
  );
}
