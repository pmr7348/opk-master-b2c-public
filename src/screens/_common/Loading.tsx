import { ProgressCircle, Skeleton } from "@seed-design/react";

export type Lh = "t2" | "t3" | "t4" | "t5" | "t6" | "t7" | "t8" | "t9" | "t10";

/** 글 한 줄 자리 막대 — 실제 글 줄과 같은 줄 높이(lineHeight 토큰) · 폭은 skel-w1~6 · full · last (LQ-015 · §20.3 ui-13) */
export function Bar({ w, lh = "t5", className }: { w?: 1 | 2 | 3 | 4 | 5 | 6 | "full" | "last"; lh?: Lh; className?: string }) {
  const wc = w === undefined ? "" : w === "full" ? " skel-full" : w === "last" ? " skel-last" : ` skel-w${w}`;
  return <Skeleton className={`skel-bar${wc}${className ? ` ${className}` : ""}`} height={`lineHeight.${lh}`} radius="8" tone="neutral" />;
}

/** 상단 가운데 블록 자리를 지키는 뼈대 (아이콘 타일 · 배지 · 제목 · 보조 한 줄) — 실제 머리글이 배지 · 보조 줄이 없으면 prop 으로 끈다 (LQ-015 · 공통 알약은 지우지 않는다) */
export function HeroSkeleton({ testId, badge = true, sub = true, subLines = 1 }: { testId?: string; badge?: boolean; sub?: boolean; subLines?: 1 | 2 }) {
  return (
    <section className="hero" aria-hidden="true" data-testid={testId}>
      <Skeleton width="x16" height="x16" radius="16" tone="neutral" />
      {badge ? <Skeleton className="skel-w1" height="x6" radius="full" tone="neutral" /> : null}
      <Bar w={6} lh="t10" />
      {sub ? <Bar w={4} lh="t6" /> : null}
      {sub && subLines === 2 ? <Bar w={3} lh="t6" /> : null}
    </section>
  );
}

/** 카드 모양 뼈대 — 흰 카드(모서리 r6) 안에 줄 모양 */
export function CardSkeleton({ rows = 3, testId }: { rows?: number; testId?: string }) {
  return (
    <div className="card" aria-hidden="true" data-testid={testId}>
      <div className="skel-stack">
        <Skeleton className="skel-w2" height="x5" radius="8" tone="neutral" />
        {Array.from({ length: rows }, (_, i) => (
          <Skeleton key={i} className={i === rows - 1 ? "skel-last" : "skel-full"} height="x4" radius="8" tone="neutral" />
        ))}
      </div>
    </div>
  );
}

export function LoadingMessage({ text, testId = "loading-message", className }: { text: string; testId?: string; className?: string }) {
  return (
    <p className={`loading-caption${className ? ` ${className}` : ""}`} role="status" data-testid={testId}>
      {text}
    </p>
  );
}

/** 처리 중 — ProgressCircle + 문구 (버튼 없음) */
export function Processing({ message, caption, testId = "paying-indicator", messageTestId = "paying-message" }: { message: string; caption: string; testId?: string; messageTestId?: string }) {
  return (
    <div className="center-block" role="status" data-testid={testId}>
      <ProgressCircle.Root size="40" className="spin-positive" aria-label={message}>
        <ProgressCircle.Track />
        <ProgressCircle.Range />
      </ProgressCircle.Root>
      <p className="center-block__msg" data-testid={messageTestId}>
        {message}
      </p>
      <p className="center-block__cap">{caption}</p>
    </div>
  );
}
