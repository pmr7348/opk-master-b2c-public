import { useState } from "react";
import { ActionButton, Box, Icon, Skeleton } from "@seed-design/react";
import { PageDots } from "../../components/custom/PageDots/PageDots.tsx";
import { BottomTabBar } from "../../components/custom/BottomTabBar/BottomTabBar.tsx";
import { NO_ALT, t } from "../../lib/content.ts";
import { doorIconSrc } from "../../lib/doorIcons.ts";
import { dateLabel, remaining } from "../../lib/format.ts";
import { IcCheck, IcChevron } from "../../lib/icons.tsx";
import { openOrderDetail, orderAction, runOrderAction } from "../../lib/orders.ts";
import { navigate } from "../../lib/router.ts";
import type { HomeCase, HomeData, Order } from "../../lib/types.ts";
import { useResource } from "../../lib/useResource.ts";
import { LoginSheets } from "../_common/LoginSheets.tsx";
import { useRequestAction } from "../_common/useRequestAction.ts";
import { statusCard, statusIconSrc } from "../order-detail/status.ts";
import { ErrorScreen } from "../_common/ErrorBlock.tsx";
import { Icon3d, TabAppBar, doorName } from "../_common/kit.tsx";
import { CaseCard } from "../_common/CaseCard.tsx";
import { CaseDetailSheet } from "./CaseDetailSheet.tsx";
import { Bar, LoadingMessage } from "../_common/Loading.tsx";

const S = "screens.home";
const DOORS = ["one-sliding", "perfect-sliding", "two-sliding", "double-sliding", "pocket", "hanger", "folding", "pivot", "swing"] as const;
type Kind = "default" | "multiple" | "no-order" | "logged-out";

export default function Home() {
  const { resource, retry } = useResource<HomeData>("/api/home");
  const bar = <TabAppBar logo />;
  if (resource.status === "loading") return <HomeLoading bar={bar} />;
  if (resource.status === "error") {
    return (
      <ErrorScreen
        bar={bar}
        title={t(`${S}.error.exception-title`)}
        callout={t(`${S}.error.error-callout`)}
        retryLabel={t(`${S}.error.retry`)}
        onRetry={retry}
        testId="retry"
        tabBar={<BottomTabBar current="home" />}
      />
    );
  }
  return <HomeBody data={resource.data} bar={bar} />;
}

function HomeLoading({ bar }: { bar: React.ReactNode }) {
  // 실제 배치 그대로 낱개 뼈대 (design-rules §20.3 ui-13): 주문 카드(아이콘 48 + 제목 · 줄 둘 · 버튼) → 가격 카드(아이콘 56 + 제목 · 설명 · 버튼) → 제목 줄 → 도어 칸 9개 → 제목 줄 → 사례 카드 4개 → 안심 카드
  return (
    <div className="page">
      {bar}
      <main className="main" data-testid="home-loading">
        <div className="cards cards--tight-top">
          <div className="card ordercard" aria-hidden="true" data-testid="order-skeleton">
            <span className="hd-row">
              <Skeleton width="x12" height="x12" radius="16" tone="neutral" />
              <Bar className="hd-row__title" w={4} lh="t8" />
            </span>
            <span className="ordercard__lines">
              <Bar w={3} lh="t4" />
              <Bar w={2} lh="t4" />
            </span>
            <Skeleton className="skel-full" height="x13" radius="16" tone="neutral" />
          </div>
          <div className="card" aria-hidden="true" data-testid="price-skeleton">
            <div className="hd-row">
              <Skeleton width="x14" height="x14" radius="16" tone="neutral" />
              <Bar className="hd-row__title" w={4} lh="t8" />
            </div>
            <div className="skel-lines">
              <Bar w="full" lh="t5" />
            </div>
            <Skeleton className="skel-full" height="x13" radius="16" tone="neutral" />
          </div>
        </div>
        <h2 className="section-title section-title--skel" aria-hidden="true">
          <Bar w={3} lh="t7" />
        </h2>
        <div className="cards">
          <div className="doorgrid" aria-hidden="true" data-testid="door-skeleton">
            {Array.from({ length: 9 }, (_, i) => (
              <div key={i} className="doorcell doorcell--skel">
                <Skeleton className="doorcell-skel-icon" radius="16" tone="neutral" />
                <span className="doorcell__name">
                  <Skeleton className="skel-w1" height="x4" radius="8" tone="neutral" />
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="section-row" aria-hidden="true">
          <h2 className="section-title section-title--skel">
            <Bar w={3} lh="t7" />
          </h2>
        </div>
        <div className="cards">
          <div className="casegrid" aria-hidden="true" data-testid="case-skeleton">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="casecell casecell-skel-wrap">
                <Skeleton className="casecell-skel" radius="16" tone="neutral" />
                <Skeleton className="skel-w2" height="x4" radius="8" tone="neutral" />
                <Skeleton className="skel-w1" height="x4" radius="8" tone="neutral" />
              </div>
            ))}
          </div>
          <div className="card" aria-hidden="true" data-testid="trust-skeleton">
            <div className="hd-row">
              <Skeleton width="x12" height="x12" radius="16" tone="neutral" />
              <Bar className="hd-row__title" w={4} lh="t6" />
            </div>
            <ul className="facts-list">
              {[0, 1, 2].map((i) => (
                <li key={i}>
                  <Skeleton className="facts-skel-check" width="x5" height="x5" radius="full" tone="neutral" />
                  <Bar className="skel-grow" lh="t5" />
                </li>
              ))}
            </ul>
          </div>
          <LoadingMessage text={t(`${S}.loading.loading-message`)} />
        </div>
      </main>
      <BottomTabBar current="home" />
    </div>
  );
}

/** 진행 중 주문 카드 — 아이콘 48 + 상태 문장(1순위) + 날짜 · 기사님 두 줄 + 주 버튼(없는 상태는 카드 전체가 주문 상세로) */
function OrderCard({ order, kind }: { order: Order; kind: Kind }) {
  const open = useRequestAction(openOrderDetail);
  const run = useRequestAction(runOrderAction);
  const head = statusCard(order);
  const act = orderAction(order);
  const s = order.status;
  const deadline =
    s === "quote-ready" && order.quoteDue
      ? t(`${S}.${kind}.order-card-deadline`, { date: dateLabel(order.quoteDue) })
      : s === "confirm-pending" && order.autoConfirmDue
        ? t(`${S}.${kind}.order-card-deadline-confirm`, { date: dateLabel(order.autoConfirmDue) })
        : s === "payment-pending"
          ? t(`${S}.${kind}.order-card-deadline-pay`, { remaining: remaining(order.unpaidRemainingSec ?? 0) })
          : null;
  const lines =
    deadline || order.master ? (
      <span className="ordercard__lines">
        {deadline ? <span className={`ordercard__line${s === "quote-ready" || s === "payment-pending" || s === "confirm-pending" ? " ordercard__due" : ""}`}>{deadline}</span> : null}
        {order.master ? <span className="metaline">{t(`${S}.${kind}.order-card-master`, { master: order.master.name })}</span> : null}
      </span>
    ) : null;
  const icon = <img className="ico3d ico3d--48" src={statusIconSrc(s)} alt={NO_ALT} width={48} height={48} />;
  const headRow = (
    <span className="hd-row">
      {icon}
      <span className="hd-row__title hd-row__title--1">{head.title}</span>
    </span>
  );
  return (
    <Box as="section" className="card ordercard" data-testid="order-card" aria-label={head.title}>
      {act ? (
        <>
          {headRow}
          {lines}
          <ActionButton variant="brandSolid" size="large" className="full" data-testid="order-card-action" onClick={() => void run.run(order)}>
            {act.label}
          </ActionButton>
        </>
      ) : (
        <button type="button" className="ordercard__open" aria-label={t(`${S}.${kind}.order-card-open`)} data-testid="order-card-open" onClick={() => void open.run(order)}>
          <span className="ordercard__headline">
            {headRow}
            <span className="ordercard__chev" aria-hidden="true">
              <Icon svg={IcChevron} size="x5" />
            </span>
          </span>
          {lines}
        </button>
      )}
    </Box>
  );
}

function HomeBody({ data, bar }: { data: HomeData; bar: React.ReactNode }) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [cardPage, setCardPage] = useState(0);
  const [openCase, setOpenCase] = useState<HomeCase | null>(null);
  const kind: Kind = !data.loggedIn ? "logged-out" : data.orders.length === 0 ? "no-order" : data.orders.length === 1 ? "default" : "multiple";
  const todo = data.orders.filter((o) => orderAction(o)).length;
  const hasOrder = data.orders.length > 0;
  const startEstimate = () => void navigate("measure-request");

  return (
    <div className="page">
      {bar}
      <main className="main">
        <div className="cards cards--tight-top">
          {hasOrder ? (
            kind === "multiple" ? (
              <>
                <div
                  className="carousel"
                  role="region"
                  aria-label={t(`${S}.multiple.carousel-aria`, { count: data.orders.length })}
                  tabIndex={0}
                  data-testid="order-carousel"
                  onScroll={(e) => {
                    const el = e.currentTarget;
                    const first = el.firstElementChild as HTMLElement | null;
                    const step = first ? first.offsetWidth + 12 : el.clientWidth;
                    setCardPage(Math.min(data.orders.length - 1, Math.max(0, Math.round(el.scrollLeft / step))));
                  }}
                >
                  {data.orders.map((o, i) => (
                    <OrderCard key={i} order={o} kind={kind} />
                  ))}
                </div>
                <div className="carousel-dots">
                  <PageDots current={cardPage} total={data.orders.length} label={t(`${S}.multiple.carousel-aria`, { count: data.orders.length })} testId="order-card-dots" />
                </div>
              </>
            ) : (
              <OrderCard order={data.orders[0]} kind={kind} />
            )
          ) : null}

          {kind === "logged-out" ? (
            <Box as="section" className="card" data-testid="intro-card" aria-label={t(`${S}.logged-out.intro-title`)}>
              <div className="hd-row">
                <Icon3d file="onboarding/login-hero" size={56} />
                <h2 className="hd-row__title hd-row__title--1">{t(`${S}.logged-out.intro-title`)}</h2>
              </div>
              <p className="card__text card__text--muted">{t(`${S}.logged-out.intro-sub`)}</p>
              <ActionButton variant="brandSolid" size="large" className="full" data-testid="start-estimate" onClick={startEstimate}>
                {t(`${S}.logged-out.start-estimate`)}
              </ActionButton>
              <p className="service-area-note service-area-note--before-link" data-testid="service-area-note">
                {t(`${S}.logged-out.service-area-note`)}
              </p>
              <ActionButton variant="ghost" size="medium" color="fg.neutralMuted" className="card__ghost" data-testid="login-link" onClick={() => setLoginOpen(true)}>
                {t(`${S}.logged-out.login-link`)}
              </ActionButton>
            </Box>
          ) : (
            <Box as="section" className="card" data-testid="price-entry-card" aria-label={t(`${S}.${kind}.price-entry-title`)}>
              <div className="hd-row">
                <Icon3d file="home-price" size={56} />
                <h2 className="hd-row__title hd-row__title--1">{t(`${S}.${kind}.price-entry-title`)}</h2>
              </div>
              <p className="card__text card__text--muted">{t(`${S}.${kind}.price-entry-sub`)}</p>
              <ActionButton variant={hasOrder ? "neutralWeak" : "brandSolid"} size="large" className="full" data-testid="start-estimate" onClick={startEstimate}>
                {t(`${S}.${kind}.start-estimate`)}
              </ActionButton>
              {kind === "no-order" ? (
                <p className="service-area-note" data-testid="service-area-note">
                  {t(`${S}.no-order.service-area-note`)}
                </p>
              ) : null}
            </Box>
          )}
        </div>

        <h2 className="section-title" data-testid="door-grid-title">
          {t(`${S}.${kind}.door-grid-title`)}
        </h2>
        <div className="cards">
          <div className="doorgrid" data-testid="door-grid">
            {DOORS.map((id) => (
              <Box
                as="button"
                key={id}
                className="doorcell"
                aria-label={t(`${S}.${kind}.door-cell-aria`, { door: doorName(id) })}
                data-testid={`door-type-${id}`}
                onClick={() => void navigate("door-detail", { door: id })}
              >
                <img className="ico3d ico3d--56" src={doorIconSrc(id)} alt={NO_ALT} width={56} height={56} />
                <span className="doorcell__name">{doorName(id)}</span>
              </Box>
            ))}
          </div>
        </div>

        <div className="section-row">
          <h2 className="section-title" data-testid="case-feed-title">
            {t(`${S}.${kind}.case-feed-title`)}
          </h2>
          <ActionButton
            variant="ghost"
            size="small"
            color="fg.neutralMuted"
            className="section-row__link"
            aria-label={t(`${S}.${kind}.case-view-all-aria`)}
            data-testid="case-view-all"
            onClick={() => void navigate("case-list")}
          >
            {t(`${S}.${kind}.case-view-all`)}
          </ActionButton>
        </div>
        <div className="cards">
          <div className="casegrid" data-testid="case-feed">
            {data.cases.map((c) => (
              <CaseCard key={c.id} item={c} scope={`${S}.${kind}`} testId={c.id} onOpen={setOpenCase} />
            ))}
          </div>

          <Box as="section" className="card" data-testid="trust-card" aria-label={t(`${S}.${kind}.trust-title`)}>
            <div className="hd-row">
              <Icon3d file="home-trust" size={48} />
              <h2 className="hd-row__title hd-row__title--2">{t(`${S}.${kind}.trust-title`)}</h2>
            </div>
            <ul className="facts-list">
              {([1, 2, 3] as const).map((n) => (
                <li key={n}>
                  <span className="facts-list__check" aria-hidden="true">
                    <Icon svg={IcCheck} size="x3_5" />
                  </span>
                  <span>{t(`${S}.${kind}.trust-row-${n}`)}</span>
                </li>
              ))}
            </ul>
          </Box>
        </div>
      </main>
      <BottomTabBar current="home" ordersBadge={todo} />
      <CaseDetailSheet
        item={openCase}
        scope={`${S}.${kind}`}
        onClose={() => setOpenCase(null)}
        onStart={(c) => {
          setOpenCase(null);
          void navigate("measure-request", { door: c.doorType, via: "sheet" });
        }}
      />
      <LoginSheets open={loginOpen} onClose={() => setLoginOpen(false)} onDone={() => void navigate("home")} />
    </div>
  );
}
