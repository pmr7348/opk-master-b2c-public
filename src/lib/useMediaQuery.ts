import { useEffect, useState } from "react";

/** CSS 미디어쿼리 결과를 렌더 구조 바꿀 때 쓴다 (예: "(max-height: 640px)") — DOM 에는 한쪽만 그린다 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const on = () => setMatches(mql.matches);
    on();
    mql.addEventListener("change", on);
    return () => mql.removeEventListener("change", on);
  }, [query]);
  return matches;
}

/** 작은 화면 높이 기준 (design-rules §23) */
const SHORT_SCREEN_HEIGHT = 640;
export const SHORT_SCREEN = `(max-height: ${SHORT_SCREEN_HEIGHT}px)`;
