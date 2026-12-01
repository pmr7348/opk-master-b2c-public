// 시안용 임시 문구 — B안 새 화면 4개(home · my-orders · my · chat)가 함께 쓰는 조각 (버리는 코드)
import type { ReactNode } from "react";
import { NotificationBadge } from "@seed-design/react";
import { IcChevron } from "../shared/icons";

/** 3D 아이콘 — 투명 PNG · 장식(alt 빈 값) · 정사각 칸 · contain · 보정 없음 (design-rules §14) */
export const ico = (name: string) => `/src/preview/shared/3d-v3/${name}.png`;
/** 상태 아이콘은 Codex 판이 들어오기 전이라 Blender 판 경로를 쓴다 (경로는 이 상수 한 곳) */
export const STATUS_ICON_BASE = "/src/preview/shared/3d-v3/status";
export const Icon3d = ({ src, size }: { src: string; size: 40 | 48 | 56 | 64 | 72 }) => (
  <img className="tn-ico" src={src} alt="" width={size} height={size} style={{ width: size, height: size }} />
);

const sv = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
const TabHome = () => <svg {...sv}><path d="M4 11l8-7 8 7v9a1 1 0 01-1 1h-4v-6h-6v6H5a1 1 0 01-1-1z" /></svg>;
const TabOrders = () => <svg {...sv}><rect x="5" y="3.5" width="14" height="17" rx="2.5" /><path d="M9 8.5h6M9 12.5h6M9 16.5h3" /></svg>;
const TabMy = () => <svg {...sv}><circle cx="12" cy="8.5" r="3.8" /><path d="M4.5 20c1-3.8 4-5.5 7.5-5.5s6.5 1.7 7.5 5.5" /></svg>;

/** 하단 탭 (Custom BottomTabBar) — 라벨 항상 표시 · 현재 칸 진녹 · 내 주문 할 일 배지 */
export function TabBar({ current, badge }: { current: "home" | "orders" | "my"; badge?: number }) {
  const items: ["home" | "orders" | "my", string, ReactNode][] = [["home", "홈", <TabHome />], ["orders", "내 주문", <TabOrders />], ["my", "마이", <TabMy />]];
  return (
    <nav className="tn-tabbar" aria-label="하단 탭">
      {items.map(([k, label, icon]) => (
        <button key={k} className="tn-tab" aria-current={current === k ? "page" : undefined}>
          <span className="tn-tab__icon">{icon}{k === "orders" && badge ? <span className="tn-tab__badge"><NotificationBadge size="large">{badge}</NotificationBadge></span> : null}</span>
          <span className="tn-tab__label">{label}</span>
        </button>
      ))}
    </nav>
  );
}

/** 메뉴 줄 — 아이콘 칸 40 (칸 왼쪽 끝 = 카드 안쪽 시작선) + 제목 + › */
export function MenuRow({ icon, title, muted, value }: { icon?: string; title: string; muted?: boolean; value?: string }) {
  return (
    <button className="tn-row" data-muted={muted ? "" : undefined}>
      {icon ? <Icon3d src={ico(icon)} size={40} /> : null}
      <span className="tn-row__title">{title}</span>
      {value ? <span className="tn-row__value">{value}</span> : null}
      <IcChevron size={20} />
    </button>
  );
}
