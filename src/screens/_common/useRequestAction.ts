import { useAction } from "../../lib/useAction.ts";
import { useFailToast } from "./kit.tsx";

/**
 * 쓰기 요청 버튼 한 벌 — 진행 중 잠금(useAction) + 실패하면 토스트로 안내하고 [다시 시도] 로 같은 동작을 다시 한다.
 * key 를 주면 화면 고유 문구(content.json 키)를, 안 주면 공통 문구(common.error.request-failed.*)를 쓴다.
 */
export function useRequestAction<A extends unknown[]>(fn: (...args: A) => Promise<unknown>, key?: string | string[]) {
  const failed = useFailToast();
  const action = useAction<A>(fn, (_error, ...args) => failed({ key, onRetry: () => void action.run(...args) }));
  return action;
}
