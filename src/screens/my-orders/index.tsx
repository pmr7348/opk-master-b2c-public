import { useState } from "react";
import { ActionButton, Badge, Box, Icon, ImageFrame, Skeleton, Tabs } from "@seed-design/react";
import { BottomTabBar } from "../../components/custom/BottomTabBar/BottomTabBar.tsx";
import { api } from "../../lib/api.ts";
import { NO_ALT, t } from "../../lib/content.ts";
import { doorIconSrc, doorPhoto } from "../../lib/doorIcons.ts";
import { dateLabel } from "../../lib/format.ts";
import { IcChevron } from "../../lib/icons.tsx";
import { nextLine, openOrderDetail, orderAction, runOrderAction } from "../../lib/orders.ts";
import { navigate } from "../../lib/router.ts";
import type { MyOrdersData, Order } from "../../lib/types.ts";
import { useResource } from "../../lib/useResource.ts";
import { LoginSheets } from "../_common/LoginSheets.tsx";
import { statusCard } from "../order-detail/status.ts";
import { ErrorScreen, ExceptionFill } from "../_common/ErrorBlock.tsx";
import { DoorLabel, Hero, TabAppBar, doorName } from "../_common/kit.tsx";
import { useRequestAction } from "../_common/useRequestAction.ts";
import { Bar, LoadingMessage } from "../_common/Loading.tsx";

const S = "screens.my-orders";
type Tab = "active" | "finished";

export default function MyOrders() {
  const { resource, retry } = useResource<MyOrdersData>("/api/my-orders");
  const bar = <TabAppBar title={t("common.appbar.my-orders")} />;
  if (resource.status === "loading") {
    return (
      <div className="page">
        {bar}
        <main className="main" data-testid="orders-loading">
          {/* 실제 배치 그대로(§20.3 ui-13): 탭 줄 → 진행 중 줄 3장(첫 줄은 할 일 버튼 자리 포함) */}
          <div className="skel-tabs" aria-hidden="true">
            <Bar w={2} lh="t5" />
            <Bar w={2} lh="t5" />
          </div>
          <div className="cards">
            {[0, 1, 2].map((i) => (
              <div className="card orderrow" key={i} aria-hidden="true" data-testid={i === 0 ? "row-skeleton" : undefined}>
                <div className="orderrow__open">
                  <span className="orderrow__head">
                    <Bar w={4} lh="t6" />
                  </span>
                  <span className="orderrow__body">
                    <Skeleton width="x14" height="x14" radius="16" tone="neutral" />
                    <span className="orderrow__text">
                      <Bar w={3} lh="t5" />
                      <Bar w={4} lh="t4" />
                    </span>
                  </span>
                </div>
                {i === 0 ? <Skeleton className="skel-full" height="x10" radius="16" tone="neutral" /> : null}
              </div>
            ))}
            <LoadingMessage text={t(`${S}.loading.loading-message`)} />
          </div>
        </main>
        <BottomTabBar current="orders" />
      </div>
    );
  }
  if (resource.status === "error") {
    return (
      <ErrorScreen bar={bar} title={t(`${S}.error.exception-title`)} callout={t(`${S}.error.error-callout`)} retryLabel={t(`${S}.error.retry`)} onRetry={retry} testId="retry" tabBar={<BottomTabBar current="orders" />} />
    );
  }
  return <Body data={resource.data} bar={bar} />;
}

function Body({ data, bar }: { data: MyOrdersData; bar: React.ReactNode }) {
  const [tab, setTab] = useState<Tab>(data.initialTab);
  const [loginOpen, setLoginOpen] = useState(false);
  const todo = data.active.filter((o) => orderAction(o)).length;
  const startEstimate = () => void navigate("measure-request");

  /* 로그인 전 */
  if (!data.loggedIn) {
    return (
      <div className="page">
        {bar}
        <main className="main">
          <ExceptionFill>
            <Hero file="my-profile" size={96} title={t(`${S}.logged-out.login-title`)} sub={t(`${S}.logged-out.login-sub`)} />
            <div className="cards">
              <ActionButton variant="brandSolid" size="large" className="full" data-testid="start-login" onClick={() => setLoginOpen(true)}>
                {t(`${S}.logged-out.start-login`)}
              </ActionButton>
            </div>
          </ExceptionFill>
        </main>
        <BottomTabBar current="orders" />
        <LoginSheets open={loginOpen} onClose={() => setLoginOpen(false)} onDone={() => void navigate("my-orders")} />
      </div>
    );
  }

  /* 주문이 하나도 없음 */
  if (data.active.length === 0 && data.finished.length === 0) {
    return (
      <div className="page">
        {bar}
        <main className="main">
          <ExceptionFill>
            <Hero file="empty-orders" size={96} title={t(`${S}.empty.empty-title`)} sub={t(`${S}.empty.empty-sub`)} />
            <div className="cards">
              <ActionButton variant="brandSolid" size="large" className="full" data-testid="start-estimate" onClick={startEstimate}>
                {t(`${S}.empty.start-estimate`)}
              </ActionButton>
              {/* 둘째 길 (ui-12) — 주 버튼 바로 아래 글자 버튼 하나 */}
              <ActionButton variant="ghost" size="medium" color="fg.neutralMuted" className="full" data-testid="view-cases" onClick={() => void navigate("case-list")}>
                {t(`${S}.empty.view-cases`)}
              </ActionButton>
            </div>
          </ExceptionFill>
        </main>
        <BottomTabBar current="orders" />
      </div>
    );
  }

  const key = tab === "active" ? "default" : "finished";
  return (
    <div className="page">
      {bar}
      <main className="main">
        <Tabs.Root value={tab} onValueChange={(v: string) => setTab(v as Tab)} className="ordertabs" data-testid="order-tabs">
          <Tabs.List>
            <Tabs.Trigger value="active" data-testid="order-tab-active">
              {t(`${S}.${key}.order-tab-active`)}
            </Tabs.Trigger>
            <Tabs.Trigger value="finished" data-testid="order-tab-finished">
              {t(`${S}.${key}.order-tab-finished`)}
            </Tabs.Trigger>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
        <div className="cards" data-tab={tab === data.initialTab ? undefined : tab}>
          {tab === "active" ? (
            data.active.length === 0 ? (
              <Box as="section" className="card" data-testid="no-active-card">
                <p className="card__text card__text--lead">{t(`${S}.default.no-active-note`)}</p>
                <ActionButton variant="brandSolid" size="large" className="full card__action" data-testid="start-estimate" onClick={startEstimate}>
                  {t(`${S}.default.start-estimate`)}
                </ActionButton>
              </Box>
            ) : (
              data.active.map((o, i) => <ActiveRow key={i} order={o} />)
            )
          ) : data.finished.length === 0 ? (
            <Box as="section" className="card" data-testid="no-finished-card">
              <p className="card__text card__text--lead">{t(`${S}.finished.finished-empty-note`)}</p>
            </Box>
          ) : (
            data.finished.map((o, i) => <FinishedRow key={i} order={o} />)
          )}
        </div>
      </main>
      <BottomTabBar current="orders" ordersBadge={todo} />
    </div>
  );
}

const Chev = () => (
  <span className="orderrow__chev" aria-hidden="true">
    <Icon svg={IcChevron} size="x5" />
  </span>
);

function Thumb({ order }: { order: Order }) {
  const door = doorName(order.request.doorType);
  const src = doorPhoto(order.request.doorType);
  return <div className="orderrow__thumb">{src ? <ImageFrame src={src} alt={t(`${S}.default.order-row-thumb-alt`, { door })} ratio={1} borderRadius="r3" /> : <img className="ico3d ico3d--56" src={doorIconSrc(order.request.doorType)} alt={NO_ALT} width={56} height={56} />}</div>;
}

/** 진행 중 줄 — 머리 상태 문장(1순위) → 몸 도어 사진 56 + 이름 + 다음 일정 → 발 할 일 보조 버튼(있을 때만) */
function ActiveRow({ order }: { order: Order }) {
  const open = useRequestAction(openOrderDetail);
  const run = useRequestAction(runOrderAction);
  const head = statusCard(order);
  const act = orderAction(order);
  const door = doorName(order.request.doorType);
  const urgent = ["quote-ready", "payment-pending", "confirm-pending"].includes(order.status);
  return (
    <Box as="section" className="card orderrow" data-testid="order-row" aria-label={t(`${S}.default.order-row-aria`, { door, status: head.title })}>
      <button type="button" className="orderrow__open" data-testid="open-order" onClick={() => void open.run(order)}>
        <span className="orderrow__head">
          <span className="orderrow__status">{head.title}</span>
          <Chev />
        </span>
        <span className="orderrow__body">
          <Thumb order={order} />
          <span className="orderrow__text">
            <DoorLabel id={order.request.doorType} className="orderrow__name" />
            <span className={`metaline${urgent ? " ordercard__due" : ""}`}>{nextLine(order, `${S}.default`)}</span>
          </span>
        </span>
      </button>
      {act ? (
        <ActionButton variant="neutralWeak" size="medium" className="full" data-testid="order-row-action" onClick={() => void run.run(order)}>
          {act.label}
        </ActionButton>
      ) : null}
    </Box>
  );
}

/** 끝난 줄 — 도어 종류 + 날짜가 첫 줄, 상태 라벨(Badge neutral weak)은 한 단계 낮게 */
function FinishedRow({ order }: { order: Order }) {
  const open = useRequestAction(openOrderDetail);
  const toReview = useRequestAction(async () => {
    await api("/api/orders/select", { method: "POST", body: { status: order.status } });
    await navigate("completion-review", { review: true });
  });
  const toAs = useRequestAction(async () => {
    await api("/api/orders/select", { method: "POST", body: { status: "done" } });
    await api("/api/as/select", { method: "POST", body: { phase: order.inWarranty === false ? "out-of-warranty" : "default" } });
    await navigate("as-request");
  });
  const door = doorName(order.request.doorType);
  const kind = order.status === "done" ? "done" : order.status === "cancelled" ? "canceled" : "ended";
  const badge = t(`${S}.finished.order-row-badge-${kind}`);
  const date = order.endedAt ? t(`${S}.finished.finished-date-line`, { date: dateLabel(order.endedAt) }) : "";
  const reviewTodo = order.status === "done" && order.reviewPending;
  const asTodo = order.status === "done" && !order.reviewPending;
  return (
    <Box as="section" className="card orderrow" data-testid="order-row" aria-label={t(`${S}.finished.order-row-aria`, { door, status: badge })}>
      <button type="button" className="orderrow__open" data-testid="open-order" onClick={() => void open.run(order)}>
        <span className="orderrow__head">
          <DoorLabel id={order.request.doorType} className="orderrow__status" />
          <Chev />
        </span>
        <span className="orderrow__body">
          <Thumb order={order} />
          <span className="orderrow__text">
            <span className="metaline">{date}</span>
          </span>
          <Badge tone="neutral" variant="weak" size="medium" className="orderrow__badge">
            {badge}
          </Badge>
        </span>
      </button>
      {reviewTodo ? (
        <ActionButton
          variant="neutralWeak"
          size="medium"
          className="full"
          data-testid="order-row-action-review"
          loading={toReview.busy}
          onClick={() => void toReview.run()}
        >
          {t(`${S}.finished.order-row-action-review`)}
        </ActionButton>
      ) : null}
      {asTodo ? (
        <ActionButton
          variant="neutralWeak"
          size="medium"
          className="full"
          data-testid="order-row-action-as"
          loading={toAs.busy}
          onClick={() => void toAs.run()}
        >
          {t(`${S}.finished.order-row-action-as`)}
        </ActionButton>
      ) : null}
    </Box>
  );
}
