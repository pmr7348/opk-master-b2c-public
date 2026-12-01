import "./PageDots.css";

type Props = { current: number; total: number; label: string; testId?: string };

/** 온보딩 진행 점 (custom-registry: PageDots) — 현재 점만 길고 그린. 누르는 점이 아니다(이동은 [다음] · 스와이프) */
export function PageDots({ current, total, label, testId }: Props) {
  return (
    <div className="pdots" role="progressbar" aria-label={label} aria-valuemin={1} aria-valuemax={total} aria-valuenow={current + 1} data-testid={testId}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className="pdots__dot" data-current={i === current ? "" : undefined} />
      ))}
    </div>
  );
}
