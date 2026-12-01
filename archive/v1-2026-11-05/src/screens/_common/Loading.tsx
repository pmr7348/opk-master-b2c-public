import { ProgressCircle, Skeleton } from "@seed-design/react";

/** 상단 가운데 블록 자리를 지키는 뼈대 (아이콘 타일 · 배지 · 제목 · 보조 한 줄) */
export function HeroSkeleton({ testId }: { testId?: string }) {
  return (
    <section className="hero" aria-hidden="true" data-testid={testId}>
      <Skeleton width="x16" height="x16" radius="16" tone="neutral" />
      <Skeleton className="skel-w1" height="x6" radius="full" tone="neutral" />
      <Skeleton className="skel-w6" height="x8" radius="8" tone="neutral" />
      <Skeleton className="skel-w4" height="x4" radius="8" tone="neutral" />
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

export function LoadingMessage({ text, testId = "loading-message" }: { text: string; testId?: string }) {
  return (
    <p className="loading-caption" role="status" data-testid={testId}>
      {text}
    </p>
  );
}

/** 처리 중 — ProgressCircle + 문구 (버튼 없음) */
export function Processing({ message, caption, testId = "paying-indicator", messageTestId = "paying-message" }: { message: string; caption: string; testId?: string; messageTestId?: string }) {
  return (
    <div className="center-block" role="status" data-testid={testId}>
      <ProgressCircle.Root size="40" aria-label={message}>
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
