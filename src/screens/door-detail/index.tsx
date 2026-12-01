// 도어 종류 상세 (door-detail) — design-rules §24.5 · §29. 홈 도어 타일로 들어와 이 문이 어떤 문인지 알고 '우리 집에 달 수 있는지' 확인하러 간다 (진입 B 의 시작).
// 문 종류는 주소의 door(없으면 원슬라이딩) · 글은 content.json · 가격대 · 사례는 /api/door-detail 응답
import { Fragment, useEffect, useState } from "react";
import { ActionButton, Badge, Icon, ImageFrame, Skeleton } from "@seed-design/react";
import { api } from "../../lib/api.ts";
import { NO_ALT, has, t } from "../../lib/content.ts";
import { DOOR_IDS } from "../../lib/doorFit.ts";
import { doorIconSrc, doorOpenIconSrc, doorTopSrc } from "../../lib/doorIcons.ts";
import { won } from "../../lib/format.ts";
import { IcBack, IcChevron } from "../../lib/icons.tsx";
import { goBack, navigate, peekNavParams, takeNavParams } from "../../lib/router.ts";
import type { DoorDetailData, HomeCase } from "../../lib/types.ts";
import { useAction } from "../../lib/useAction.ts";
import { useResource } from "../../lib/useResource.ts";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { CaseCard } from "../_common/CaseCard.tsx";
import { ErrorScreen } from "../_common/ErrorBlock.tsx";
import { DoorLabel, doorName, useFailToast } from "../_common/kit.tsx";
import { Bar, LoadingMessage } from "../_common/Loading.tsx";
import { CaseDetailSheet } from "../home/CaseDetailSheet.tsx";
import "./door-detail.css";

const S = "screens.door-detail";
const OPTION_KEYS = ["frame-color", "glass", "handle", "grille", "pattern", "smart"] as const;
const CASES_SHOWN = 3;
// 두 문장 이상은 문장마다 한 줄 (design-rules §29.3)
const sentenceLines = (text: string) => text.split(/(?<=\.)[ \t\n]+/);

export default function DoorDetail() {
  // 문 종류: 이동 때 넘긴 값 → 주소의 door → 원슬라이딩. 주소에 새겨 두면 뒤로 돌아와도 같은 문이다
  const [nav] = useState(() => peekNavParams());
  const [door] = useState(() => {
    const fromUrl = new URLSearchParams(location.search).get("door");
    const picked = nav.door ?? fromUrl ?? "one-sliding";
    return (DOOR_IDS as readonly string[]).includes(picked) ? picked : "one-sliding";
  });
  useEffect(() => {
    takeNavParams();
    const q = new URLSearchParams(location.search);
    q.set("door", door);
    history.replaceState(history.state, "", `${location.pathname}?${q.toString()}`);
  }, [door]);
  const inQuestion = Boolean(nav.inQuestion);
  const { resource, retry } = useResource<DoorDetailData>(`/api/door-detail?door=${door}`);
  const [openCase, setOpenCase] = useState<HomeCase | null>(null);
  // 문 아이콘 열림 · 닫힘 — 들어올 때는 닫힘(?state=icon-open 이면 열린 모습으로 시작) · 누를 때만 바뀌고 사례 시트 · 스크롤로는 유지.
  // 모션 줄이기(OS 설정)면 CSS 가 전환 없이 즉시 교체한다
  const [iconOpen, setIconOpen] = useState(() => new URLSearchParams(location.search).get("state") === "icon-open");
  const failed = useFailToast();

  // [우리 집에 달 수 있는지 확인] — 질문 중 칩으로 왔으면 앞 답을 유지한 채 문만 바꿔 질문으로 돌아가고, 홈에서 왔으면 도어 먼저 질문을 새로 시작한다
  const checkFit = useAction(
    async () => {
      if (inQuestion) {
        await api("/api/measure-request/draft/pick", { method: "POST", body: { doorType: door, refit: true, entry: "B", via: "detail" } });
        goBack("measure-request");
      } else {
        await navigate("measure-request", { door, via: "detail" });
      }
    },
    () => failed({ onRetry: () => void checkFit.run() }),
  );

  const header = (
    <header className="appbar cl-appbar" data-testid="app-bar">
      <ActionButton variant="ghost" size="medium" layout="iconOnly" className="cl-back" aria-label={t("common.action.back")} data-testid="door-detail-back" onClick={() => goBack("home")}>
        <Icon svg={IcBack} size="x6" />
      </ActionButton>
      <h1 className="cl-appbar__title" data-testid="door-detail-title">
        {doorName(door)}
      </h1>
      <span />
    </header>
  );

  if (resource.status === "error") {
    // [다시 시도] 는 case-list error 와 같이 Callout 아래 본문 안 (LQ-042)
    return <ErrorScreen bar={header} title={t(`${S}.error.exception-title`)} callout={t(`${S}.error.error-callout`)} retryLabel={t(`${S}.error.retry`)} onRetry={retry} testId="retry" inlineRetry />;
  }

  if (resource.status === "loading") {
    return (
      <div className="page">
        {header}
        <main className="main">
          {/* 실제 배치 그대로(§20.3 ui-13 · §29.1): 머리 카드(그림 면 · 이름 · 한 줄 · 칩) → 설치 조건(3행 + 3:2 그림 + 문장) → 가격대 → [x8] → 움직임 → 장점/단점 → 바탕 위 제목 + 사례 칸 → 옵션 카드 */}
          <div className="cards cards--tight-top dd-stack" aria-hidden="true" data-testid="door-skeleton">
            <div className="card dd-card">
              <div className="dd-head__media dd-head__media--skel">
                <Skeleton className="dd-skel-icon" radius="16" tone="neutral" data-testid="door-icon-skeleton" />
                <Bar w={3} lh="t4" />
              </div>
              <div className="skel-lines">
                <Bar w={5} lh="t10" />
                <Bar w="full" lh="t6" />
              </div>
              <div className="dd-chips">
                {[0, 1, 2].map((i) => (
                  <Skeleton key={i} className="skel-w1 skel-chip" radius="full" tone="neutral" />
                ))}
              </div>
            </div>
            <div className="card dd-card">
              <Bar className="dd-title" w={3} lh="t8" />
              <div className="dd-kv">
                {[0, 1, 2].map((i) => (
                  <div className="dd-kv__row" key={i}>
                    <Bar w={2} lh="t5" />
                    <Bar w="full" lh="t5" />
                  </div>
                ))}
              </div>
              <div>
                <Bar className="dd-skel-toplabel" w={3} lh="t4" />
                <Skeleton className="skel-ratio-32" radius="16" tone="neutral" />
              </div>
              <hr className="dd-divider" />
              <div className="dd-lines">
                <Bar w="full" lh="t5" />
                <Bar w="last" lh="t5" />
              </div>
            </div>
            <div className="card dd-card">
              <Bar className="dd-title" w={3} lh="t8" />
              <Bar w={6} lh="t9" />
              <div className="dd-lines">
                <Bar w="full" lh="t5" />
                <Bar w="last" lh="t5" />
              </div>
            </div>
            <div className="card dd-card dd-gap-group">
              <Bar className="dd-title" w={3} lh="t6" />
              <div className="dd-items">
                {[0, 1, 2].map((i) => (
                  <div className="dd-item" key={i}>
                    <Bar w={4} lh="t5" />
                    <Bar w="full" lh="t5" />
                  </div>
                ))}
              </div>
            </div>
            <div className="card dd-card">
              <Bar className="dd-title" w={3} lh="t6" />
              <div className="dd-items">
                {[0, 1].map((i) => (
                  <div className="dd-item" key={i}>
                    <Bar w={3} lh="t5" />
                    <Bar w="full" lh="t5" />
                  </div>
                ))}
              </div>
            </div>
            <div className="dd-bare">
              <Bar className="dd-title dd-title--bare skel-on-gray" w={4} lh="t6" />
              <div className="dd-cases">
                {[0, 1].map((i) => (
                  <div className="casecell casecell-skel-wrap" key={i}>
                    <Skeleton className="skel-square" radius="16" tone="neutral" />
                    <Bar w={3} lh="t5" />
                    <Bar w={2} lh="t4" />
                  </div>
                ))}
              </div>
            </div>
            <div className="card dd-card">
              <Bar className="dd-title" w={4} lh="t6" />
              <div className="dd-options">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <Bar key={i} w="full" lh="t5" />
                ))}
              </div>
              <hr className="dd-divider" />
              <div className="dd-item">
                <Bar w={4} lh="t5" />
                <Bar w="full" lh="t5" />
                <Bar w="last" lh="t5" />
              </div>
            </div>
            <LoadingMessage text={t(`${S}.loading.loading-message`)} />
          </div>
        </main>
        <BottomActionArea>
          <Skeleton className="skel-full" height="x13" radius="16" tone="neutral" />
        </BottomActionArea>
      </div>
    );
  }

  const data = resource.data;
  // 사례가 4개 이상이면 3장 + 끝에 사례 더 보기 카드 (§27.1)
  const many = data.cases.length > CASES_SHOWN;
  const I = `common.door-info.${door}`;
  const spaces = t(`${I}.spaces`)
    .split("·")
    .map((x) => x.trim())
    .filter(Boolean);
  // 「2,630,000원~ / 3,380,000원」 — 범위 기호는 앞 금액에 붙여 한 덩어리로 (LQ-045 · §29.3)
  const rangeText = t(`${S}.default.door-price-range`, { min: won(data.priceMin), max: won(data.priceMax) });
  const priceRange = rangeText.includes("~") ? [rangeText.slice(0, rangeText.indexOf("~") + 1), rangeText.slice(rangeText.indexOf("~") + 1)] : [rangeText];
  const features = [1, 2].map((n) => `${I}.feature-${n}`).filter((k) => has(k));
  return (
    <div className="page">
      {header}
      <main className="main">
        <div className="cards cards--tight-top dd-stack">
          {/* 머리 카드 — 큰 3D 그림 · 이름(별칭) · 한 줄 · 공간 칩을 한 덩어리로 (1차 · §29.1) */}
          <section className="card dd-card" data-testid="door-card" aria-label={doorName(door)}>
            <button type="button" className="dd-head__media" aria-pressed={iconOpen} data-testid="door-icon-toggle" onClick={() => setIconOpen((v) => !v)}>
              <span className={`dd-icon dd-icon--${door}${iconOpen ? " dd-icon--open" : ""}`}>
                <img className="dd-icon__img dd-icon__img--closed" src={doorIconSrc(door)} alt={iconOpen ? NO_ALT : t(`${S}.default.door-icon-alt-closed`, { door: doorName(door) })} aria-hidden={iconOpen} data-testid="door-icon" />
                <img className="dd-icon__img dd-icon__img--open" src={doorOpenIconSrc(door)} alt={iconOpen ? t(`${S}.default.door-icon-alt-open`, { door: doorName(door) }) : NO_ALT} aria-hidden={!iconOpen} data-testid="door-icon-open" />
              </span>
              <span className="dd-meta" data-testid={iconOpen ? "door-icon-hint-open" : "door-icon-hint"}>
                {t(`${S}.default.${iconOpen ? "door-icon-hint-open" : "door-icon-hint"}`)}
              </span>
            </button>
            <div className="dd-head__text">
              <h2 className="dd-name" data-testid="door-name">
                <DoorLabel id={door} />
              </h2>
              <p className="dd-oneline" data-testid="door-oneline">
                {t(`common.option.door-type.${door}.desc`)}
              </p>
            </div>
            <div className="dd-chips" role="list" aria-label={t(`${S}.default.door-spaces-title`)} data-testid="door-spaces-card">
              {spaces.map((sp) => (
                <Badge key={sp} tone="neutral" variant="outline" size="large" role="listitem" data-testid="door-space-chip">
                  {sp}
                </Badge>
              ))}
            </div>
          </section>

          {/* 설치 조건 (1차) */}
          <section className="card dd-card" data-testid="door-requirements">
            <h2 className="dd-title dd-title--1">{t(`${S}.default.door-requirements-title`)}</h2>
            <dl className="dd-kv">
              {(["space", "floor", "work"] as const).map((k) => (
                <div className="dd-kv__row" key={k} data-testid={`door-requirements-${k}`}>
                  <dt>{t(`${S}.default.door-requirements-${k}-label`)}</dt>
                  <dd>{t(`${I}.need-${k}`)}</dd>
                </div>
              ))}
            </dl>
            <div>
              <p className="dd-top-label" data-testid="door-requirements-top-label">
                {t(`${S}.default.door-requirements-top-label`)}
              </p>
              <div className="dd-top" data-testid="door-requirements-top">
                <ImageFrame src={doorTopSrc(door)} alt={t(`${S}.default.door-top-alt-${door}`)} ratio={3 / 2} borderRadius="r3" />
              </div>
            </div>
            <hr className="dd-divider" />
            <div className="dd-lines">
              <div className="dd-lines" data-testid="door-requirements-check">
                {sentenceLines(t(`${I}.requirement`)).map((x) => (
                  <p className="dd-text" key={x}>
                    {x}
                  </p>
                ))}
              </div>
              <p className="dd-text dd-text--muted">{t(`${S}.default.door-requirements-note`)}</p>
            </div>
          </section>

          {/* 대략 가격대 (1차) */}
          <section className="card dd-card" data-testid="door-price">
            <h2 className="dd-title dd-title--1">{t(`${S}.default.door-price-title`)}</h2>
            <p className="dd-price" data-testid="door-price-range">
              {priceRange.map((part, i) => (
                <Fragment key={part}>
                  {i > 0 ? <wbr /> : null}
                  <span className="nb">{part}</span>
                </Fragment>
              ))}
            </p>
            <div className="dd-lines">
              {sentenceLines(t(`${S}.default.door-price-note`)).map((x) => (
                <p className="dd-text" key={x}>
                  {x}
                </p>
              ))}
            </div>
          </section>

          {/* 2차 — 움직임 · 장점/단점 · 사례 (1차와 x8 간격) */}
          <section className="card dd-card dd-gap-group" data-testid="door-mechanism">
            <h2 className="dd-title dd-title--2">{t(`${S}.default.door-moves-title`)}</h2>
            <div className="dd-items">
              {[1, 2, 3].map((n) => (
                <div className="dd-item" key={n}>
                  <h3 className="dd-item__title" data-testid="door-move-title">
                    {t(`${I}.move-${n}-title`)}
                  </h3>
                  <p className="dd-text dd-text--muted" data-testid="door-move-body">
                    {t(`${I}.move-${n}-body`)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="card dd-card" data-testid="door-pros-cons">
            <h2 className="dd-title dd-title--2">{t(`${S}.default.door-pros-cons-title`)}</h2>
            <div className="dd-items">
              <div className="dd-item">
                <h3 className="dd-item__title">
                  <span className="dd-sign dd-sign--plus" aria-hidden="true" />
                  {t(`${S}.default.door-pros-label`)}
                </h3>
                <p className="dd-text">{t(`${I}.pro`)}</p>
              </div>
              <div className="dd-item">
                <h3 className="dd-item__title">
                  <span className="dd-sign dd-sign--minus" aria-hidden="true" />
                  {t(`${S}.default.door-cons-label`)}
                </h3>
                <p className="dd-text">{t(`${I}.con`)}</p>
              </div>
            </div>
          </section>

          {data.cases.length > 0 ? (
            <section className="dd-bare" data-testid="door-cases">
              <h2 className="dd-title dd-title--2 dd-title--bare">{t(`${S}.default.door-cases-title`)}</h2>
              {data.cases.length === 1 ? (
                <div className="dd-case-single" data-testid="door-case-single">
                  <CaseCard item={data.cases[0]} scope={`${S}.default`} testId="door-case-1" onOpen={setOpenCase} />
                </div>
              ) : (
                <div className="dd-cases" data-testid="door-cases-scroll">
                  {(many ? data.cases.slice(0, CASES_SHOWN) : data.cases).map((c, i) => (
                    <CaseCard key={c.id} item={c} scope={`${S}.default`} testId={`door-case-${i + 1}`} onOpen={setOpenCase} />
                  ))}
                  {many ? (
                    <button type="button" className="dd-cases-more" data-testid="door-cases-more" onClick={() => void navigate("case-list", { from: "door", door })}>
                      {t(`${S}.default.door-cases-more`)}
                      <Icon svg={IcChevron} size="x4" />
                    </button>
                  ) : null}
                </div>
              )}
            </section>
          ) : null}

          {/* 3차 — 맞춤 옵션 + 이 문의 특징 한 카드 (선 아이콘 없음) */}
          <section className="card dd-card" data-testid="door-options-card">
            <h2 className="dd-title dd-title--2">{t(`${S}.default.door-options-title`)}</h2>
            <ul className="dd-options" data-testid="door-option-list">
              {OPTION_KEYS.map((k) => (
                <li key={k}>{t(`common.door-option.${k}`)}</li>
              ))}
            </ul>
            {features.length > 0 ? (
              <>
                <hr className="dd-divider" />
                <div className="dd-item" data-testid="door-features-card">
                  <h3 className="dd-item__title">{t(`${S}.default.door-features-title`)}</h3>
                  <ul className="dd-features" data-testid="door-features">
                    {features.map((k) => (
                      <li className="dd-text" key={k}>
                        {t(k)}
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : null}
          </section>
        </div>
      </main>
      <BottomActionArea>
        <ActionButton variant="brandSolid" size="large" className="full" loading={checkFit.busy} data-testid="check-fit" onClick={() => void checkFit.run()}>
          {t(`${S}.default.check-fit`)}
        </ActionButton>
      </BottomActionArea>
      {/* 이 맥락의 사례 시트는 닫기만 있다 — [이 문으로 가격 알아보기]는 화면 주 행동과 겹치지 않게 그리지 않는다 */}
      <CaseDetailSheet item={openCase} scope={`${S}.default`} onClose={() => setOpenCase(null)} />
    </div>
  );
}
