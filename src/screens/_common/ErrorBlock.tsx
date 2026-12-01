import type { ReactNode } from "react";
import { ActionButton, Callout, Icon } from "@seed-design/react";
import { IcCheck } from "../../lib/icons.tsx";
import { NO_ALT } from "../../lib/content.ts";
import { statusIconUrl } from "../../lib/doorIcons.ts";
import { Sentences } from "../../lib/Sentences.tsx";
import { BottomActionArea } from "./BottomActionArea.tsx";

type IconName = "issue" | "network-error" | "pay-fail" | "expired" | "out-of-area-green" | "closed";

/** 예외 머리글 (design-rules §1 · §20.3 ui-12) — 3D 아이콘 → 큰 제목 t10(무슨 일 한 문장). 가운데 정렬.
 * 본문이 이어지지 않는 예외는 96(기본) · 본문이 이어지는 예외(quote-checkout.pay-error)는 64 */
export function ExceptionHeader({ icon = "network-error", title, size = 96, still }: { icon?: IconName; title: string; size?: 64 | 96; still?: boolean }) {
  return (
    <section className="hero hero--exception" data-testid="exception-header" data-mo={still ? undefined : "pop"} data-still={still ? "" : undefined}>
      <img className={`hero__icon3d${size === 96 ? " hero__icon3d--96" : ""}`} src={statusIconUrl(icon)} alt={NO_ALT} width={size} height={size} data-testid="exception-icon" />
      <h1 className="h1" data-testid="exception-title">
        {title}
      </h1>
    </section>
  );
}

type CalloutProps = { title?: string; lines: string[]; testId?: string; tone?: "critical" | "warning" };

/** 카드 바깥 Callout — 할 일 안내만 담는다 (무슨 일은 제목이 말한다) */
export function ErrorCallout({ title, lines, testId = "error-callout", tone = "critical" }: CalloutProps) {
  return (
    <div className="outer">
      <Callout.Root tone={tone} data-testid={testId}>
        <Callout.Content>
          {title ? <Callout.Title>{title}</Callout.Title> : null}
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

export function RetryArea({ retryLabel, onRetry, testId, secondary }: { retryLabel: string; onRetry: () => void; testId: string; secondary?: { label: string; onClick: () => void; testId: string } }) {
  return (
    <BottomActionArea>
      <ActionButton variant="brandSolid" size="large" className="full" onClick={onRetry} data-testid={testId}>
        {retryLabel}
      </ActionButton>
      {secondary ? (
        <ActionButton variant="ghost" size="medium" className="pay-other" data-testid={secondary.testId} onClick={secondary.onClick}>
          {secondary.label}
        </ActionButton>
      ) : null}
    </BottomActionArea>
  );
}

type ScreenProps = {
  bar: ReactNode;
  /** 무슨 일 — content `exception-title` */
  title: string;
  /** 할 일 — content `error-callout` */
  callout: string;
  retryLabel: string;
  onRetry: () => void;
  testId: string;
  /** 탭 화면 — 버튼을 본문 안에 두고 탭 바를 유지한다 */
  tabBar?: ReactNode;
  /** 하단 고정 대신 Callout 아래 본문 안에 버튼을 둔다(탭 바 없는 화면 · case-list error 와 같은 배치) */
  inlineRetry?: boolean;
};

/** 예외 · 빈 · logged-out 한 모양 — 본문 영역을 flex:1 로 잡고 안의 블록을 세로 가운데에 둔다(아래 보정 x16, design-rules §20.3 ui-12) */
export function ExceptionFill({ children }: { children: ReactNode }) {
  return (
    <div className="exception-fill" data-testid="exception-fill">
      {children}
    </div>
  );
}

/** 오류 화면 한 벌 — 앱 바(bar) → 예외 머리글 → 카드 바깥 Callout(할 일) → 하단 행동 영역(다시 시도). 탭 화면은 버튼이 본문 안 */
export function ErrorScreen({ bar, title, callout, retryLabel, onRetry, testId, tabBar, inlineRetry }: ScreenProps) {
  return (
    <div className="page">
      {bar}
      <main className="main">
        <ExceptionFill>
          <ExceptionHeader title={title} />
          <ErrorCallout lines={[callout]} />
          {tabBar || inlineRetry ? (
            <div className="cards cards--tight-top">
              <ActionButton variant="brandSolid" size="large" className="full" onClick={onRetry} data-testid={testId}>
                {retryLabel}
              </ActionButton>
            </div>
          ) : null}
        </ExceptionFill>
      </main>
      {tabBar ?? (inlineRetry ? null : <RetryArea retryLabel={retryLabel} onRetry={onRetry} testId={testId} />)}
    </div>
  );
}

/** 안심 한 줄 — 체크 + t5 중간 굵기 진녹 (결제 실패 뒤 "청구된 금액은 없어요") · 정보라 면 · 테두리 없음 (design-rules §21.5) */
export function NoChargeNote({ text }: { text: string }) {
  return (
    <div className="outer">
      <p className="no-charge" data-testid="no-charge-note">
        <Icon svg={IcCheck} size="x5" aria-hidden="true" />
        {text}
      </p>
    </div>
  );
}
