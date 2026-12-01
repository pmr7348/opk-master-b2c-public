// 아주 작은 라우터 — /{screen-id}?state=… (state 는 시나리오 선택용 · 앱 안 이동에는 붙이지 않는다)
import { useSyncExternalStore } from "react";
import type { ScreenId } from "./types.ts";

export const SCREENS: ScreenId[] = ["measure-request", "measure-payment", "order-detail", "quote-checkout", "completion-review"];
const EVENT = "app:navigate";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}
const snapshot = () => location.pathname + location.search;

export function useLocationKey(): string {
  return useSyncExternalStore(subscribe, snapshot);
}

export function screenFromPath(pathname: string): ScreenId | null {
  const id = pathname.split("/").filter(Boolean)[0];
  return (SCREENS as string[]).includes(id) ? (id as ScreenId) : null;
}

/** 앱 안 이동. 개발 모드에서는 도착 화면의 기본 시나리오(default)로 응답을 바꾼 뒤 이동한다 */
export async function navigate(screen: ScreenId): Promise<void> {
  if (import.meta.env.DEV) {
    const mocks = await import("../mocks/browser.ts");
    await mocks.activateScenario(screen, "default");
  }
  history.pushState(null, "", `/${screen}`);
  window.dispatchEvent(new Event(EVENT));
  window.scrollTo(0, 0);
}

export function goBack(fallback: ScreenId) {
  if (history.length > 1) history.back();
  else void navigate(fallback);
}
