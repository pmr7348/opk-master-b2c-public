import { lazy } from "react";
import type { ScreenId } from "./types.ts";

type ScreenComponent = () => React.ReactNode;
type Loader = () => Promise<{ default: ScreenComponent }>;

const loaders: Record<ScreenId, Loader> = {
  "measure-request": () => import("../screens/measure-request/index.tsx"),
  "measure-payment": () => import("../screens/measure-payment/index.tsx"),
  "door-detail": () => import("../screens/door-detail/index.tsx"),
  "order-detail": () => import("../screens/order-detail/index.tsx"),
  "quote-checkout": () => import("../screens/quote-checkout/index.tsx"),
  "completion-review": () => import("../screens/completion-review/index.tsx"),
  home: () => import("../screens/home/index.tsx"),
  "case-list": () => import("../screens/case-list/index.tsx"),
  "my-orders": () => import("../screens/my-orders/index.tsx"),
  "issue-result": () => import("../screens/issue-result/index.tsx"),
  "as-request": () => import("../screens/as-request/index.tsx"),
  chat: () => import("../screens/chat/index.tsx"),
  "masked-call": () => import("../screens/masked-call/index.tsx"),
  my: () => import("../screens/my/index.tsx"),
  "profile-edit": () => import("../screens/profile-edit/index.tsx"),
  "notification-settings": () => import("../screens/notification-settings/index.tsx"),
  wallet: () => import("../screens/wallet/index.tsx"),
  deposit: () => import("../screens/deposit/index.tsx"),
  withdraw: () => import("../screens/withdraw/index.tsx"),
  splash: () => import("../screens/splash/index.tsx"),
  onboarding: () => import("../screens/onboarding/index.tsx"),
  "login-start": () => import("../screens/login-start/index.tsx"),
};

/** 불러온 화면 — 이동 전에 chunk 를 미리 받아 두면 렌더 때 lazy 를 거치지 않는다(빈 프레임 없음) */
const loaded: Partial<Record<ScreenId, ScreenComponent>> = {};
const pending: Partial<Record<ScreenId, Promise<ScreenComponent>>> = {};

export function preloadScreen(id: ScreenId): Promise<ScreenComponent> {
  return (pending[id] ??= loaders[id]().then((m) => (loaded[id] = m.default)));
}
export const getLoadedScreen = (id: ScreenId) => loaded[id];
export const lazyScreens = Object.fromEntries((Object.keys(loaders) as ScreenId[]).map((id) => [id, lazy(() => preloadScreen(id).then((c) => ({ default: c })))])) as Record<ScreenId, React.LazyExoticComponent<ScreenComponent>>;

/** 첫 화면이 뜬 뒤 한가할 때 나머지 화면 chunk 를 받아 둔다 — 뒤로 가기·처음 가는 화면도 바로 열린다 */
export function preloadAllScreens() {
  const ids = Object.keys(loaders) as ScreenId[];
  const run = () => ids.forEach((id) => void preloadScreen(id).catch(() => undefined));
  if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(run, { timeout: 2000 });
  else window.setTimeout(run, 500);
}
