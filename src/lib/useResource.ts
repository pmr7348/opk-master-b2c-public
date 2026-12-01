import { useCallback, useEffect, useState } from "react";
import { api } from "./api.ts";

/** 불러오기가 끝나 뼈대가 내용으로 바뀌는 순간 표시 (mo-06) — 내용이 페이드로 들어온다 */
let loadTimer: number | undefined;
function markAfterLoad() {
  const root = document.documentElement;
  if (document.querySelector(".route[data-dir]")) return; // 화면 이동 모션(mo-02) 중에는 켜지 않는다 — 두 번 페이드 방지
  root.setAttribute("data-after-load", "");
  window.clearTimeout(loadTimer);
  loadTimer = window.setTimeout(() => root.removeAttribute("data-after-load"), 400);
}

export type Resource<T> = { status: "loading" } | { status: "error" } | { status: "ready"; data: T };

/** GET 응답을 읽는다 — 오래 걸리면 loading · 실패하면 error · retry 로 다시 부른다 */
export function useResource<T>(url: string): { resource: Resource<T>; retry: () => void; setData: (data: T) => void } {
  const [resource, setResource] = useState<Resource<T>>({ status: "loading" });
  const [round, setRound] = useState(0);

  useEffect(() => {
    let alive = true;
    setResource({ status: "loading" });
    api<T>(url)
      .then((data) => {
        if (!alive) return;
        markAfterLoad();
        setResource({ status: "ready", data });
      })
      .catch(() => alive && setResource({ status: "error" }));
    return () => {
      alive = false;
    };
  }, [url, round]);

  const retry = useCallback(() => setRound((n) => n + 1), []);
  const setData = useCallback((data: T) => setResource({ status: "ready", data }), []);
  return { resource, retry, setData };
}
