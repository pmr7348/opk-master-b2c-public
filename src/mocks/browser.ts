import type { RequestHandler } from "msw";
import { setupWorker } from "msw/browser";
import { resetFlow } from "./data/flow.ts";
import { handlers } from "./handlers.ts";
import { scenarios } from "./scenarios.ts";

export const worker = setupWorker(...handlers);

const table: Partial<Record<string, Partial<Record<string, RequestHandler[]>>>> = scenarios;

/** 화면×상태의 시나리오를 건다. 없는 조합이면 콘솔 오류 + default */
export async function activateScenario(screen: string, state: string): Promise<void> {
  const byScreen = table[screen];
  worker.resetHandlers();
  if (!byScreen) return;
  let chosen = byScreen[state];
  if (!chosen) {
    console.error(`[msw] 시나리오 없음: ${screen}.${state} — default 로 엽니다`);
    chosen = byScreen.default ?? [];
  }
  worker.use(...chosen);
}

/** 현재 경로의 screen id 와 ?state= 로 시나리오를 건 뒤 워커를 켠다 */
export async function startMocking() {
  await worker.start({ onUnhandledRequest: "bypass", quiet: true });
  resetFlow();
  // 앱 첫 진입 경로 / 는 스플래시다
  const screen = location.pathname.split("/").filter(Boolean)[0] ?? "splash";
  const state = new URLSearchParams(location.search).get("state") ?? "default";
  await activateScenario(screen, state);
}
