import { useCallback, useEffect, useState } from "react";
import { api } from "./api.ts";

export type Resource<T> = { status: "loading" } | { status: "error" } | { status: "ready"; data: T };

/** GET 응답을 읽는다 — 오래 걸리면 loading · 실패하면 error · retry 로 다시 부른다 */
export function useResource<T>(url: string): { resource: Resource<T>; retry: () => void; setData: (data: T) => void } {
  const [resource, setResource] = useState<Resource<T>>({ status: "loading" });
  const [round, setRound] = useState(0);

  useEffect(() => {
    let alive = true;
    setResource({ status: "loading" });
    api<T>(url)
      .then((data) => alive && setResource({ status: "ready", data }))
      .catch(() => alive && setResource({ status: "error" }));
    return () => {
      alive = false;
    };
  }, [url, round]);

  const retry = useCallback(() => setRound((n) => n + 1), []);
  const setData = useCallback((data: T) => setResource({ status: "ready", data }), []);
  return { resource, retry, setData };
}
