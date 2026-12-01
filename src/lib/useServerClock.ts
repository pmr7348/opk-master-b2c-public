import { useCallback, useEffect, useReducer, useRef } from "react";
import { parseInstant } from "./kst.ts";

/** 서버가 내려 준 현재 시각(serverNow)을 기준으로 지금을 잰다 — 응답을 받은 뒤 흐른 시간을 더한다. 없으면 기기 시각 */
export function useServerClock(serverNow: string | undefined, wakeAt: number[] = []): () => number {
  const base = useRef({ server: serverNow ? parseInstant(serverNow).getTime() : null, local: Date.now() });
  const now = useCallback(() => (base.current.server === null ? Date.now() : base.current.server + (Date.now() - base.current.local)), []);
  const [, bump] = useReducer((n: number) => n + 1, 0);
  const key = wakeAt.join(",");
  useEffect(() => {
    // 마감 시각이 지나는 순간 한 번 다시 그려 전액 → 부분 환불로 바꾼다
    const timers = (key ? key.split(",").map(Number) : []).map((at) => {
      const wait = at - now() + 50;
      return wait > 0 && wait < 2 ** 31 - 1 ? window.setTimeout(bump, wait) : undefined;
    });
    return () => timers.forEach((id) => id !== undefined && window.clearTimeout(id));
  }, [key, now]);
  return now;
}
