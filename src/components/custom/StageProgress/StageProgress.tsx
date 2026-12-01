import "./StageProgress.css";

type Props = {
  steps: [string, string, string, string];
  current: 0 | 1 | 2 | 3;
  testId?: string;
};

/** 가로 4칸 막대 한 묶음 + 칸마다 단계 이름 — 문제 처리 단계 · A/S 단계 (custom-registry: StageProgress) */
export function StageProgress({ steps, current, testId = "stage-progress" }: Props) {
  return (
    <ol className="stg" data-testid={testId}>
      {steps.map((label, i) => (
        <li key={label} className="stg__col" data-state={i < current ? "done" : i === current ? "current" : "todo"} aria-current={i === current ? "step" : undefined}>
          <span className="stg__bar" />
          <span className="stg__name">{label}</span>
        </li>
      ))}
    </ol>
  );
}
