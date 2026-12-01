import "./QuestionProgress.css";

type Props = { current: number; total: number; label: string };

/** 앱 바 아래 칸 막대 — 전체 단계 수만큼 칸, 현재 단계까지 진녹 (custom-registry: QuestionProgress) */
export function QuestionProgress({ current, total, label }: Props) {
  return (
    <div className="qp" data-testid="question-progress" role="progressbar" aria-label={label} aria-valuemin={1} aria-valuemax={total} aria-valuenow={current}>
      {Array.from({ length: total }, (_, i) => (
        <i key={i} className={i < current ? "qp__seg qp__seg--on" : "qp__seg"} />
      ))}
    </div>
  );
}
