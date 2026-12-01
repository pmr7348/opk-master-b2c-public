// 아주 작은 라우터 — /{screen-id}?state=… (state 는 시나리오 선택용 · 앱 안 이동에는 붙이지 않는다)
import { useSyncExternalStore } from "react";
import { preloadScreen } from "./screenLoaders.ts";
import type { NavParams, ScreenId } from "./types.ts";

export const SCREENS: ScreenId[] = [
  "measure-request",
  "measure-payment",
  "door-detail",
  "order-detail",
  "quote-checkout",
  "completion-review",
  "home",
  "case-list",
  "my-orders",
  "issue-result",
  "as-request",
  "chat",
  "masked-call",
  "my",
  "profile-edit",
  "notification-settings",
  "wallet",
  "deposit",
  "withdraw",
  "splash",
  "onboarding",
  "login-start",
];
const EVENT = "app:navigate";

/** 화면 이동 방향 (mo-02) — 앞으로 = fwd(오른쪽에서) · 뒤로 = back(왼쪽에서) · 첫 진입 = 없음 */
let navDir: "fwd" | "back" | null = null;
export const getNavDir = () => navDir;
const markBack = () => {
  navDir = "back";
};

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", markBack);
  window.addEventListener("popstate", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", markBack);
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}
/** 같은 화면으로 다시 이동해도(예: 로그인 뒤 같은 탭) 화면을 새로 열도록 이동마다 올리는 번호 */
let navNonce = 0;
const snapshot = () => `${location.pathname}${location.search}#${navNonce}`;

export function useLocationKey(): string {
  return useSyncExternalStore(subscribe, snapshot);
}

export function screenFromPath(pathname: string): ScreenId | null {
  const id = pathname.split("/").filter(Boolean)[0];
  if (id === undefined) return "splash"; // 앱 첫 진입 경로 /
  return (SCREENS as string[]).includes(id) ? (id as ScreenId) : null;
}

/** 이동할 때 넘기는 값 — 도착 화면이 한 번 읽는다 (주소에는 상태 · 값을 싣지 않는다) */
let pending: NavParams = {};
export const takeNavParams = (): NavParams => {
  const p = pending;
  pending = {};
  return p;
};
export const peekNavParams = (): NavParams => pending;

/** 앱 안 이동. 개발 모드에서는 도착 화면의 기본 시나리오(default)로 응답을 바꾼 뒤 이동한다 */
export async function navigate(screen: ScreenId, params?: NavParams, opts?: { replaceWith?: ScreenId }): Promise<void> {
  pending = params ?? {};
  const chunk = preloadScreen(screen).catch(() => undefined); // 도착 화면 chunk 를 먼저 받아 둔다 (빈 프레임 방지)
  if (import.meta.env.DEV) {
    const mocks = await import("../mocks/browser.ts");
    await mocks.activateScenario(screen, "default");
  }
  await chunk;
  // 결제 직후처럼 지금 화면을 기록에서 지우고 싶을 때 — 지금 기록을 replaceWith 로 바꾼 뒤 도착 화면을 쌓아, 뒤로 가기가 replaceWith 로 간다
  if (opts?.replaceWith) history.replaceState(null, "", `/${opts.replaceWith}`);
  history.pushState(null, "", `/${screen}`);
  navDir = "fwd";
  navNonce += 1;
  window.dispatchEvent(new Event(EVENT));
  window.scrollTo(0, 0);
}

export function goBack(fallback: ScreenId) {
  if (history.length > 1) history.back();
  else void navigate(fallback);
}
