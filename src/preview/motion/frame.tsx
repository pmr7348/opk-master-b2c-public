// 시안용 임시 문구 — 모션 데모 틀 (버리는 코드)
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ActionButton } from "@seed-design/react";

/** 이 카드의 "모션 있음" 여부 · 전체 "모션 줄이기" 여부 */
export const MotionCtx = createContext(true);
export const RmCtx = createContext(false);
export const useMotion = () => useContext(MotionCtx);
export const useRm = () => useContext(RmCtx);

/** 언마운트 때 정리되는 setTimeout */
export function useLater() {
  const ids = useRef<number[]>([]);
  useEffect(() => () => ids.current.forEach((id) => clearTimeout(id)), []);
  return (fn: () => void, ms: number) => {
    ids.current.push(window.setTimeout(fn, ms));
  };
}

/** 숫자 카운트업 — 모션 없음 · 모션 줄이기면 바로 끝값 */
export function useCountUp(target: number, opts: { initial?: number; ms?: number } = {}) {
  const on = useMotion();
  const rm = useRm();
  const ms = opts.ms ?? 500;
  const [value, setValue] = useState(opts.initial ?? target);
  const from = useRef(opts.initial ?? target);
  useEffect(() => {
    if (!on || rm) {
      setValue(target);
      from.current = target;
      return;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = Math.round(a + (target - a) * eased);
      setValue(next);
      from.current = next;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, on, rm, ms]);
  return value;
}

type Props = {
  id: string;
  name: string;
  prio: "필수" | "권장";
  desc: string;
  /** SEED 기본 동작을 그대로 보여 주는 카드 — 전/후 토글 없음 */
  noToggle?: boolean;
  children: ReactNode;
};

/** 데모 카드 — mo-id · 이름 · 설명 · 전/후 토글 · 다시 재생. 화면에 처음 보일 때 재생을 시작한다 */
export function MoCard({ id, name, prio, desc, noToggle, children }: Props) {
  const [on, setOn] = useState(true);
  const [run, setRun] = useState(0);
  const [seen, setSeen] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="mo-card" id={id} data-testid={`card-${id}`}>
      <div className="mo-card__head">
        <div className="mo-card__meta">
          <span className="mo-id">{id}</span>
          <span className="mo-prio" data-p={prio}>
            {prio}
          </span>
        </div>
        <h3>{name}</h3>
        <p className="mo-card__desc">{desc}</p>
      </div>
      <div className="mo-ctrl">
        {noToggle ? null : (
          <div className="mo-seg" role="group" aria-label="전후 비교">
            <button type="button" aria-pressed={!on} onClick={() => setOn(false)}>
              모션 없음
            </button>
            <button type="button" aria-pressed={on} onClick={() => setOn(true)}>
              모션 있음
            </button>
          </div>
        )}
        <ActionButton variant="neutralWeak" size="xsmall" onClick={() => setRun((n) => n + 1)} data-testid={`replay-${id}`}>
          다시 재생
        </ActionButton>
      </div>
      <div ref={stage} className="mo-stage" data-motion={on ? "on" : "off"}>
        {seen ? (
          <MotionCtx.Provider value={on} key={`${run}-${on}`}>
            {children}
          </MotionCtx.Provider>
        ) : null}
      </div>
    </section>
  );
}
