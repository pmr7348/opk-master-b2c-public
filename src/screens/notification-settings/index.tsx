import { useEffect, useRef, useState } from "react";
import { Skeleton, Switch } from "@seed-design/react";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { goBack } from "../../lib/router.ts";
import type { NotificationData } from "../../lib/types.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorScreen } from "../_common/ErrorBlock.tsx";
import { Hero, useToast } from "../_common/kit.tsx";
import { Bar, HeroSkeleton, LoadingMessage } from "../_common/Loading.tsx";

const S = "screens.notification-settings";

export default function NotificationSettings() {
  const { resource, retry } = useResource<NotificationData>("/api/notifications");
  const bar = <AppBar onBack={() => goBack("my")} />;
  if (resource.status === "loading") {
    return (
      <div className="page">
        {bar}
        <main className="main" data-testid="notification-loading">
          {/* 실제 배치 그대로(§20.3 ui-13): 머리(아이콘 + 제목) → 카드 2장(제목 + 줄 1개 · 제목 + 줄 2개, 줄마다 글 둘 + 스위치 자리) */}
          <HeroSkeleton badge={false} sub={false} />
          <div className="cards">
            {[1, 2].map((rows, i) => (
              <div className="card" key={i} aria-hidden="true">
                <div className="skel-gap-x3">
                  <Bar className="card__title" w={3} lh="t7" />
                  {Array.from({ length: rows }, (_, r) => (
                    <div className="skel-split skel-setrow" key={r}>
                      <span className="skel-lines skel-grow">
                        <Bar w={4} lh="t5" />
                        <Bar w={6} lh="t4" />
                      </span>
                      <Skeleton width="x10" height="x6" radius="full" tone="neutral" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <LoadingMessage text={t(`${S}.loading.loading-message`)} />
          </div>
        </main>
      </div>
    );
  }
  if (resource.status === "error") {
    return <ErrorScreen bar={bar} title={t(`${S}.error.exception-title`)} callout={t(`${S}.error.error-callout`)} retryLabel={t(`${S}.error.retry`)} onRetry={retry} testId="retry" />;
  }
  return <Settings data={resource.data} />;
}

type Row = { key: "order" | "benefit" | "night"; title: string; description: string; testId: string };

function Settings({ data }: { data: NotificationData }) {
  const [state, setState] = useState(data);
  const [shake, setShake] = useState(false);
  const shakeTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(shakeTimer.current), []);
  const toast = useToast();
  const rows: Record<"order" | "extra", Row[]> = {
    order: [{ key: "order", title: t(`${S}.default.order-notice-title`), description: t(state.order ? `${S}.default.order-notice-description` : `${S}.default.order-notice-off-description`), testId: "toggle-order-notify" }],
    extra: [
      { key: "benefit", title: t(`${S}.default.benefit-notice-title`), description: t(`${S}.default.benefit-notice-description`), testId: "toggle-benefit-notify" },
      { key: "night", title: t(`${S}.default.night-notice-title`), description: t(`${S}.default.night-notice-description`), testId: "toggle-night-notify" },
    ],
  };

  const toggle = async (row: Row, next: boolean) => {
    if (row.key === "order") {
      // 주문 진행 알림은 켜진 채로는 끌 수 없다 — 눌러도 꺼지지 않고 이유 토스트
      if (state.order) {
        toast(t(`${S}.default.order-notice-toast`), "order-notify-locked-toast");
        return;
      }
      // 꺼져 있으면(주문 상세의 [알림 켜기] 와 같은 상태) 여기서도 같은 요청으로 켠다 — 한 번 켜면 다시 잠긴다
      setState((prev) => ({ ...prev, order: true }));
      try {
        await api("/api/orders/current/notifications", { method: "POST", body: {} });
      } catch {
        setState((prev) => ({ ...prev, order: false }));
        toast(t(`${S}.save-error.toggle-save-error-toast`), "toggle-save-error-toast");
      }
      return;
    }
    setState((prev) => ({ ...prev, [row.key]: next }));
    try {
      await api("/api/notifications", { method: "POST", body: { key: row.key, value: next } });
    } catch {
      setState((prev) => ({ ...prev, [row.key]: !next }));
      toast(t(`${S}.save-error.toggle-save-error-toast`), "toggle-save-error-toast");
    }
  };

  const group = (title: string, list: Row[]) => (
    <Card title={title} testId={`group-${list[0].key}`}>
      <div className="setlist">
        {list.map((row) => {
          const locked = row.key === "order" && state.order;
          return (
            // 줄 전체가 스위치 라벨 — 줄 어디를 눌러도 켜고 끈다 (줄 높이 x14). 잠긴 줄은 켜짐 + 비활성, 누르면 이유 토스트
            <Switch.Root
              key={row.key}
              className="setrow"
              size="24"
              checked={state[row.key]}
              data-locked={locked ? "" : undefined}
              // 잠긴 줄은 누름(onClick) 한 곳에서만 반응한다 — 스위치 변경 이벤트까지 받으면 토스트가 두 번 뜬다
              onCheckedChange={locked ? undefined : (next: boolean) => void toggle(row, next)}
              onClick={
                locked
                  ? () => {
                      // 흔들리는 동안(400ms)의 같은 누름은 한 번으로 친다 — 줄(라벨)을 누르면 스위치 입력까지 누름이 한 번 더 전달된다
                      if (shakeTimer.current !== undefined) return;
                      setShake(true);
                      shakeTimer.current = window.setTimeout(() => {
                        setShake(false);
                        shakeTimer.current = undefined;
                      }, 400);
                      void toggle(row, true);
                    }
                  : undefined
              }
              data-shake={locked && shake ? "" : undefined}
              data-testid={row.testId}
            >
              <span className="setrow__text">
                <span className="setrow__title">{row.title}</span>
                <span className="setrow__desc">{row.description}</span>
              </span>
              <Switch.HiddenInput aria-label={row.title} aria-readonly={locked ? "true" : undefined} />
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
            </Switch.Root>
          );
        })}
      </div>
    </Card>
  );

  return (
    <div className="page">
      <AppBar onBack={() => goBack("my")} />
      <main className="main">
        <Hero file="my-notification" title={t(`${S}.default.state-title`)} />
        <div className="cards">
          {group(t(`${S}.default.section-order-title`), rows.order)}
          {group(t(`${S}.default.section-extra-title`), rows.extra)}
        </div>
      </main>
    </div>
  );
}
