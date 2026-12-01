import { useEffect, useRef, useState } from "react";

/**
 * 비동기 버튼 동작 한 벌 — 진행 중에는 다시 실행되지 않고(클릭 즉시 잠금 · 렌더를 기다리지 않는다),
 * 실패는 onError 로 모아 안내하고, 화면을 떠난 뒤에는 상태를 바꾸지 않는다.
 * run 은 성공하면 true · 실패하거나 이미 진행 중이면 false 를 돌려준다.
 */
export function useAction<A extends unknown[]>(fn: (...args: A) => Promise<unknown>, onError?: (error: unknown, ...args: A) => void) {
  const [busy, setBusy] = useState(false);
  const locked = useRef(false);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  const run = async (...args: A): Promise<boolean> => {
    if (locked.current) return false;
    locked.current = true;
    setBusy(true);
    try {
      await fn(...args);
      return true;
    } catch (error) {
      onError?.(error, ...args);
      return false;
    } finally {
      locked.current = false;
      if (alive.current) setBusy(false);
    }
  };
  return { run, busy };
}
