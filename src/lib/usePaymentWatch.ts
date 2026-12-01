import { useEffect, useRef } from "react";
import { api } from "./api.ts";

export type PaymentResult = "paid" | "failed";
const POLL_MS = 2000;

/**
 * 이미 결제 처리 중인 채로 열린 화면 — 결제를 다시 요청하지 않고 결과만 조회(GET)해 기다린다.
 * 결과가 나올 때까지 주기적으로 묻고, 화면을 떠나거나 StrictMode 로 effect 가 다시 돌면 이전 조회는 멈춘다 (조회는 몇 번 해도 안전).
 */
export function usePaymentWatch(active: boolean, statusUrl: string, onResult: (result: PaymentResult) => void) {
  const latest = useRef(onResult);
  useEffect(() => {
    latest.current = onResult;
  });
  useEffect(() => {
    if (!active) return;
    let alive = true;
    let timer: number | undefined;
    const poll = async () => {
      try {
        const res = await api<{ status: "processing" | PaymentResult }>(statusUrl);
        if (!alive) return;
        if (res.status !== "processing") {
          latest.current(res.status);
          return;
        }
      } catch {
        // 조회가 잠깐 실패해도 결제를 다시 보내지 않는다 — 다음 주기에 다시 묻는다
      }
      if (alive) timer = window.setTimeout(() => void poll(), POLL_MS);
    };
    void poll();
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [active, statusUrl]);
}
