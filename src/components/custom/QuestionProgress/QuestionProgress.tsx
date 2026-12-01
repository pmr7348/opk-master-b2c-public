import "./QuestionProgress.css";

type Props = { current: number; total: number; label: string; className?: string };

/** 앱 바 아래 칸 막대 — 전체 단계 수만큼 칸, 현재 단계까지 그린 (custom-registry: QuestionProgress) */
export function QuestionProgress({ current, total, label, className }: Props) {
  return (
    <div className={className ? `qp ${className}` : "qp"} data-testid="question-progress" role="progressbar" aria-label={label} aria-valuemin={1} aria-valuemax={total} aria-valuenow={current}>
      {Array.from({ length: total }, (_, i) => (
        <i key={i} className={i < current ? "qp__seg qp__seg--on" : "qp__seg"} />
      ))}
    </div>
  );
}
