import { Icon, NotificationBadge } from "@seed-design/react";
import { t } from "../../../lib/content.ts";
import { IcHome, IcMy, IcOrders } from "../../../lib/icons.tsx";
import { navigate } from "../../../lib/router.ts";
import type { ScreenId } from "../../../lib/types.ts";
import "./BottomTabBar.css";

type Tab = "home" | "orders" | "my";
const TABS: { key: Tab; screen: ScreenId; icon: React.ReactNode }[] = [
  { key: "home", screen: "home", icon: IcHome },
  { key: "orders", screen: "my-orders", icon: IcOrders },
  { key: "my", screen: "my", icon: IcMy },
];

/** 하단 탭 — 홈 · 내 주문 · 마이 3칸 · 라벨 항상 표시 · 현재 칸 그린 · 내 주문 할 일 숫자 배지 (custom-registry: BottomTabBar) */
export function BottomTabBar({ current, ordersBadge }: { current: Tab; ordersBadge?: number }) {
  return (
    <nav className="tabbar" aria-label={t("common.tab.aria")} data-testid="bottom-tab-bar">
      {TABS.map((tab) => {
        const label = t(`common.tab.${tab.key}`);
        const withBadge = tab.key === "orders" && ordersBadge ? ordersBadge : 0;
        return (
          <button
            key={tab.key}
            type="button"
            className="tabbar__tab"
            aria-current={current === tab.key ? "page" : undefined}
            aria-label={withBadge ? t("common.tab.orders-badge", { count: withBadge }) : undefined}
            data-testid={`tab-${tab.key}`}
            onClick={() => (current === tab.key ? undefined : void navigate(tab.screen))}
          >
            <span className="tabbar__icon">
              <Icon svg={tab.icon} size="x6" />
              {withBadge ? (
                <span className="tabbar__badge">
                  <NotificationBadge size="large">{withBadge}</NotificationBadge>
                </span>
              ) : null}
            </span>
            <span className="tabbar__label">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
