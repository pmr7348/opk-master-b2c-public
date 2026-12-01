import "./StepProgress.css";

export type StepState = "done" | "current" | "todo";
type Props = {
  phase: "measure" | "build";
  title: string;
  steps: { label: string; state: StepState }[];
  /** 아직 시작하지 않은 묶음 — 제목을 보조색으로, 칸은 모두 대기색 */
  locked?: boolean;
};

/** 가로 5칸 막대 한 묶음 + 칸마다 단계 이름 (custom-registry: StepProgress) */
export function StepProgress({ phase, title, steps, locked }: Props) {
  return (
    <div className={`sp sp--${phase}${locked ? " sp--locked" : ""}`} data-testid={`step-progress-${phase}`}>
      <p className="sp__title">{title}</p>
      <ol className="sp__bars">
        {steps.map((step) => (
          <li key={step.label} className="sp__col" data-state={step.state} aria-current={step.state === "current" ? "step" : undefined}>
            <span className="sp__bar" />
            <span className="sp__name">{step.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
