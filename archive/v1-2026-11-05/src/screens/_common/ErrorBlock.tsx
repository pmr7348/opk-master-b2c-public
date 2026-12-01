import type { ReactNode } from "react";
import { NO_ALT } from "../../lib/content.ts";
import { Sentences } from "../../lib/Sentences.tsx";
import { ActionButton, Callout } from "@seed-design/react";
import { BottomActionArea } from "./BottomActionArea.tsx";

type Props = {
  title: string;
  lines: string[];
  retryLabel: string;
  onRetry: () => void;
  testId: string;
};

/** 오류 — 카드 바깥 Callout critical(무슨 일 → 할 일), 주 버튼 다시 시도 1개는 화면 아래 하단 행동 영역 */
/** 오류 · 만료 · 지역 밖 · 결제 실패 화면 맨 위 3D 아이콘 (상황마다 전용 그림) */
export function StateIcon({ name }: { name: "issue" | "network-error" | "pay-fail" | "expired" | "out-of-area" }) {
  return (
    <div className="state-icon">
      <img className="hero__icon3d" src={`/assets/3d-blender/status-icons/${name}.png`} alt={NO_ALT} width={256} height={256} />
    </div>
  );
}

export function ErrorCallout({ title, lines, testId = "error-callout" }: Pick<Props, "title" | "lines"> & { testId?: string }) {
  return (
    <div className="outer">
      <Callout.Root tone="critical" data-testid={testId}>
        <Callout.Content>
          <Callout.Title>{title}</Callout.Title>
          {lines.map((line) => (
            <Callout.Description key={line}>
              <Sentences text={line} />
            </Callout.Description>
          ))}
        </Callout.Content>
      </Callout.Root>
    </div>
  );
}

export function RetryArea({ retryLabel, onRetry, testId }: Pick<Props, "retryLabel" | "onRetry" | "testId">) {
  return (
    <BottomActionArea>
      <ActionButton variant="brandSolid" size="large" className="full" onClick={onRetry} data-testid={testId}>
        {retryLabel}
      </ActionButton>
    </BottomActionArea>
  );
}

/** 오류 화면 한 벌 — 앱 바(bar) 아래 Callout + 하단 행동 영역 */
export function ErrorScreen({ bar, ...props }: Props & { bar: ReactNode }) {
  return (
    <div className="page">
      {bar}
      <main className="main">
        <StateIcon name="network-error" />
        <ErrorCallout title={props.title} lines={props.lines} />
      </main>
      <RetryArea retryLabel={props.retryLabel} onRetry={props.onRetry} testId={props.testId} />
    </div>
  );
}
