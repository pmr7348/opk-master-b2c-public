import { useEffect, useRef } from "react";

/** 토스트가 보이는 시간 — 완료 토스트를 읽을 만큼 기다렸다가 다음 화면으로 간다 */
export const TOAST_MS = 3200;

/** active 가 되면 ms 뒤에 go 를 한 번 부른다. 화면을 먼저 떠나면(또는 active 가 풀리면) 타이머를 지워 뜬금없이 끌려가지 않는다 */
export function useLeaveAfter(active: boolean, go: () => void, ms: number = TOAST_MS) {
  const latest = useRef(go);
  useEffect(() => {
    latest.current = go;
  });
  useEffect(() => {
    if (!active) return;
    const id = window.setTimeout(() => latest.current(), ms);
    return () => window.clearTimeout(id);
  }, [active, ms]);
}
