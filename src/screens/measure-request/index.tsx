import { useEffect, useRef, useState } from "react";
import { ActionButton, Badge, Callout, Chip, Field, Icon, ImageFrame, RadioGroup, RadioGroupField, Skeleton, Snackbar, TextField, useSnackbarAdapter } from "@seed-design/react";
import { QuestionProgress } from "../../components/custom/QuestionProgress/QuestionProgress.tsx";
import { SelectTile } from "../../components/custom/SelectTile/SelectTile.tsx";
import { api } from "../../lib/api.ts";
import { NO_ALT, has, t } from "../../lib/content.ts";
import { alternativesFor, fitResult, installUnsure, keptHardDoor, needsWallwork, sortDoors, doorFit } from "../../lib/doorFit.ts";
import { doorIconSrc } from "../../lib/doorIcons.ts";
import { range, won } from "../../lib/format.ts";
import { IcCheck, IcChevron } from "../../lib/icons.tsx";
import { goBack, navigate, peekNavParams, takeNavParams } from "../../lib/router.ts";
import type { Answers, Draft, Estimate, Slot, Step } from "../../lib/types.ts";
import { useAction } from "../../lib/useAction.ts";
import { SHORT_SCREEN } from "../../lib/useMediaQuery.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorCallout, ErrorScreen, ExceptionFill, ExceptionHeader } from "../_common/ErrorBlock.tsx";
import { FeeNote } from "../_common/FeeNote.tsx";
import { ConfirmDialog, doorName, useFailToast } from "../_common/kit.tsx";
import { Bar, LoadingMessage } from "../_common/Loading.tsx";
import { PhotoPicker, type PhotoEntries } from "../_common/PhotoPicker.tsx";
import { SlotPicker } from "../_common/SlotPicker.tsx";
import { SummaryList, optionLabel, type Kind } from "../_common/SummaryList.tsx";
import "./measure-request.css";

const S = "screens.measure-request";
/** 진행 표시 두 구간 (design-rules §28.1) — 가격 알아보기 6칸 · 가격 결과(estimate) 막대 없음 · 실측 예약 3칸 · confirm 막대 없음. 벽 공사 질문은 천장의 꼬리 질문이라 칸을 늘리지 않는다 (4/6 유지) */
const PRICE_TOTAL = 6;
const BOOKING_TOTAL = 3;
const PROGRESS_AT = new Map<Step, { total: number; current: number }>([
  ["place", { total: PRICE_TOTAL, current: 1 }],
  ["width", { total: PRICE_TOTAL, current: 2 }],
  ["sidewall", { total: PRICE_TOTAL, current: 3 }],
  ["ceiling", { total: PRICE_TOTAL, current: 4 }],
  ["wallwork", { total: PRICE_TOTAL, current: 4 }],
  ["door", { total: PRICE_TOTAL, current: 5 }],
  ["fit", { total: PRICE_TOTAL, current: 5 }],
  ["existing", { total: PRICE_TOTAL, current: 6 }],
  ["address", { total: BOOKING_TOTAL, current: 1 }],
  ["schedule", { total: BOOKING_TOTAL, current: 2 }],
  ["extra", { total: BOOKING_TOTAL, current: 3 }],
]);
const BOOKING_STEPS: Step[] = ["address", "schedule", "extra", "confirm"];
/** 답이 하나라도 있는가 — 진입 B 에서 미리 고른 문(doorType)만 있으면 답 없음. null(모르겠어요)도 답이다 */
function hasAnswer(answers: Answers, entryB: boolean, photos: number): boolean {
  if (photos > 0) return true;
  return (Object.entries(answers) as [string, unknown][]).some(([key, v]) => {
    if (key === "photos") return false;
    if (key === "doorType" && entryB) return false;
    if (v === undefined) return false;
    if (typeof v === "string") return v.trim() !== "";
    if (Array.isArray(v)) return v.length > 0;
    return true;
  });
}
/** 질문 순서 — 진입 A(구조 먼저): 도어 종류 · 진입 B(도어 먼저): 설치 가능 결과. 벽 공사는 조건부 (Q-09 가) */
function sequence(answers: Answers, entryB: boolean): Step[] {
  const seq: Step[] = ["place", "width", "sidewall", "ceiling"];
  if (needsWallwork(answers, entryB)) seq.push("wallwork");
  seq.push(entryB ? "fit" : "door", "existing", "estimate", "address", "schedule", "extra", "confirm");
  return seq;
}
const OPTIONS = {
  place: ["entrance-living", "living-kitchen", "dressroom", "other"],
  width: ["under-1-2m", "1-2m", "2-3m", "over-3m"],
  sidewall: ["both", "one", "none"],
  ceiling: ["plaster", "solid", "recess-molding"],
  wallwork: ["yes", "no"],
  "existing-door": ["yes", "no"],
  residence: ["apartment", "villa", "house", "other"],
} as const;
const FIGURE: Record<string, string> = {
  both: "sidewall-both",
  one: "sidewall-one",
  none: "sidewall-none",
  plaster: "ceiling-flat",
  solid: "ceiling-solid",
  "recess-molding": "ceiling-coffered",
};
const DONT_KNOW = "dont-know";
const QIMG = "/assets/3d-icon-gpt/question";

export default function MeasureRequest() {
  const { resource, retry } = useResource<Draft>("/api/measure-request/draft");
  if (resource.status === "loading") {
    return (
      <div className="page">
        <AppBar onBack={() => goBack("measure-request")} />
        <main className="main">
          <div className="cards cards--tight-top">
            <div className="card" aria-hidden="true">
              <div className="skel-stack">
                <Skeleton className="skel-w2" height="x5" radius="8" tone="neutral" />
                <Skeleton className="skel-full" height="x16" radius="8" tone="neutral" />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }
  if (resource.status === "error") return <ErrorView onRetry={retry} />;
  return <Flow draft={resource.data} />;
}

function ErrorView({ onRetry }: { onRetry: () => void }) {
  return (
    <ErrorScreen
      bar={<AppBar onBack={() => goBack("measure-request")} />}
      title={t(`${S}.error.exception-title`)}
      callout={t(`${S}.error.error-callout`)}
      retryLabel={t(`${S}.error.retry`)}
      onRetry={onRetry}
      testId="retry"
    />
  );
}

/** 질문 머리글 — 가운데 정렬: 단계 글자(그린 t5 굵게) → 굵은 큰 질문 t10 → 보조 한 줄 */
function QuestionHead({ label, title, hint, hintExtra, className }: { label?: string; title: string; hint?: string; hintExtra?: string; className?: string }) {
  return (
    <header className={className ? `qhead ${className}` : "qhead"} data-testid="question-head">
      {label ? (
        <p className="qhead__step" data-testid="question-step-label">
          {label}
        </p>
      ) : null}
      <h1 className="h1" data-testid="question-title">
        {title}
      </h1>
      {hint ? <p className="lead">{hint}</p> : null}
      {hintExtra ? <p className="lead">{hintExtra}</p> : null}
    </header>
  );
}

/** 제목의 괄호 보충(예 `있어요(철거가 필요해요)`)은 제목 아래 보조 줄로 뗀다 — 줄이 괄호에서 꺾이지 않게 */
const splitAlias = (text: string): [string, string | undefined] => {
  const m = text.match(/^(.*?)\((.*)\)$/);
  return m ? [m[1], m[2]] : [text, undefined];
};

function Flow({ draft }: { draft: Draft }) {
  // 홈 도어 그리드에서 종류를 골라 들어오면 그 종류를 고른 채 다음 단계(설치할 곳)부터 시작한다
  const nav = peekNavParams();
  // 진입 B(도어 먼저) — door-detail 의 [우리 집에 달 수 있는지 확인] · 사례 시트의 [이 문으로 가격 알아보기]로 오면 그 문이 미리 골라져 있다. 진입 A(구조 먼저)는 문 없이 설치할 곳부터
  const [entryB] = useState(Boolean(nav.door) || draft.entry === "B");
  const [via] = useState<"detail" | "sheet">(nav.via ?? draft.via ?? "detail");
  useEffect(() => {
    takeNavParams();
    // 시공 사례 목록을 다녀온 뒤 이어 가는 임시 저장은 한 번 읽으면 비운다 (새로 시작할 때 이전 답이 섞이지 않게)
    void api("/api/measure-request/draft/resume", { method: "DELETE" }).catch(() => undefined);
  }, []);
  const [step, setStep] = useState<Step>(nav.door ? "place" : draft.step);
  const [answers, setAnswers] = useState<Answers>(nav.door ? { ...draft.answers, doorType: nav.door } : draft.answers);
  const [outside, setOutside] = useState(draft.areaCheck === "outside" || draft.areaCheck === "outside-applied");
  const [alertRequested, setAlertRequested] = useState(draft.areaCheck === "outside-applied");
  // 현장 사진은 단계를 오가도 남도록 이 화면(Flow)이 들고 있다 — 사진 칸은 보여 주기만 한다
  const [photoEntries, setPhotoEntries] = useState<PhotoEntries>([]);
  const toast = useSnackbarAdapter();
  const failed = useFailToast();
  // 지금 올린 사진 수를 요약 · 제출에 쓴다 (임시 저장된 옛 개수가 아니라)
  const current: Answers = { ...answers, photos: photoEntries.length };
  const checkAddress = useAction(
    async () => {
      const res = await api<{ serviceable: boolean }>("/api/address/check", { method: "POST", body: { address: answers.address } });
      if (res.serviceable) next();
      else setOutside(true);
    },
    () => failed({ key: `${S}.step-address.address-check-error`, onRetry: () => void checkAddress.run() }),
  );
  const submit = useAction(
    async () => {
      // 목업 서버는 사진 파일 대신 이름 · 크기만 받는다 (실제 연동에서는 업로드 id)
      const photos = photoEntries.map((e) => ({ name: e.file.name, size: e.file.size, type: e.file.type }));
      await api("/api/measure-request/submit", { method: "POST", body: { answers: current, photos } });
      await navigate("measure-payment");
    },
    () => failed({ key: [`${S}.confirm.submit-error-title`, `${S}.confirm.submit-error-description`], onRetry: () => void submit.run() }),
  );

  const seq = sequence(answers, entryB);
  const index = seq.indexOf(step);
  // 질문 단계 이동 방향 (mo-24) — 다음 질문은 오른쪽에서, 이전은 왼쪽에서. 처음 열 때는 움직이지 않는다
  const prevIndex = useRef(index);
  const stepDir = useRef<"fwd" | "back" | undefined>(undefined);
  if (prevIndex.current !== index) {
    stepDir.current = index > prevIndex.current ? "fwd" : "back";
    prevIndex.current = index;
  }
  const bar = PROGRESS_AT.get(step);
  // 질문 단계마다 자기 상태의 문구 키를 쓴다 — 첫 질문은 default(진입 B 는 door-preselected) · 도어 고르기는 door-recommended / door-picked · 설치 가능 결과는 door-fit-*
  const picked = typeof answers.doorType === "string";
  const ns =
    step === "place"
      ? entryB
        ? "door-preselected"
        : "default"
      : step === "door"
        ? picked
          ? "door-picked"
          : "door-recommended"
        : step === "fit"
          ? `door-fit-${fitResult(answers)}`
          : step === "schedule"
            ? "schedule"
            : step === "confirm" || step === "estimate"
              ? "default"
              : `step-${step}`;
  const progressLabel = bar ? t(`${S}.${ns}.progress-label`, { total: bar.total, current: bar.current }) : "";
  const progress = bar ? <QuestionProgress current={bar.current} total={bar.total} label={progressLabel} /> : null;
  // 나가기 ✕ (§28.2) — 답이 없으면 바로 홈, 있으면 확인. 진입 B 는 홈으로 나가도 이어 하지 않는다(다음에 새로 시작)
  const [exitOpen, setExitOpen] = useState(false);
  const exitNow = async () => {
    if (!entryB) await api("/api/measure-request/draft", { method: "POST", body: { step, answers, resume: true, entry: "A", via } }).catch(() => undefined);
    await navigate("home");
  };
  const exitFlow = () => (hasAnswer(answers, entryB, photoEntries.length) ? setExitOpen(true) : void exitNow());
  const exitDialog = (
    <ConfirmDialog
      open={exitOpen}
      onOpenChange={setExitOpen}
      testId="exit-confirm-dialog"
      title={t(BOOKING_STEPS.includes(step) ? "common.exit.dialog-title-booking" : "common.exit.dialog-title-price")}
      description={t("common.exit.dialog-body")}
      dismissLabel={t("common.exit.cancel")}
      confirmLabel={t("common.exit.home")}
      tone="brandSolid"
      confirmFirst
      confirmId="exit-home"
      dismissId="exit-cancel"
      onConfirm={() => void exitNow()}
    />
  );
  const patch = (next: Partial<Answers>) => setAnswers((prev) => ({ ...prev, ...next }));
  const go = (next: Step) => {
    setStep(next);
    window.scrollTo(0, 0);
    void api("/api/measure-request/draft", { method: "POST", body: { step: next, answers, entry: entryB ? "B" : "A", via } }).catch(() => undefined);
  };
  const back = () => {
    if (outside) return setOutside(false);
    if (index > 0) return go(seq[index - 1]);
    goBack("measure-request");
  };
  const next = () => go(seq[index + 1]);

  /** 고른 문 칩(진입 B) — 질문 · 결과 단계 모두 같은 자리. door-detail 로 갈 수 있으면 누르는 칩, 사례 시트에서 왔으면 눌리지 않는 표시 (design-rules §24.4) */
  const doorChip = () => {
    if (!entryB || typeof answers.doorType !== "string" || step === "door") return null;
    const id = answers.doorType;
    const name = doorName(id);
    return (
      <div className="selchip" data-testid="selected-door-chip-row">
        {via === "sheet" ? (
          <Badge tone="neutral" variant="weak" size="large" data-testid="selected-door-chip" aria-label={t("common.install.selected-door-chip-static-aria", { door: name })}>
            <img className="selchip__icon" src={doorIconSrc(id)} alt={NO_ALT} width={24} height={24} />
            {name}
          </Badge>
        ) : (
          <Chip.Root
            variant="outlineWeak"
            size="small"
            data-testid="selected-door-chip"
            aria-label={t("common.install.selected-door-chip-aria", { door: name })}
            onClick={async () => {
              await api("/api/measure-request/draft", { method: "POST", body: { step, answers, resume: true, entry: "B", via } }).catch(() => undefined);
              await navigate("door-detail", { door: id, inQuestion: true });
            }}
          >
            <Chip.PrefixIcon>
              <img className="selchip__icon" src={doorIconSrc(id)} alt={NO_ALT} width={24} height={24} />
            </Chip.PrefixIcon>
            <Chip.Label>{name}</Chip.Label>
            <Chip.SuffixIcon>
              <Icon svg={IcChevron} size="x4" />
            </Chip.SuffixIcon>
          </Chip.Root>
        )}
      </div>
    );
  };

  /** 질문 단계 화면 — 앱 바 → 진행 막대 → 본문 → 하단 행동 영역(주 버튼 1개) */
  const frame = (children: React.ReactNode, action?: React.ReactNode, withProgress = true) => (
    <div className="page">
      <AppBar onBack={back} onExit={withProgress ? exitFlow : undefined} />
      {withProgress ? progress : null}
      <main key={step} className="main" data-step-dir={stepDir.current}>
        {withProgress ? doorChip() : null}
        {children}
      </main>
      {action ? <BottomActionArea>{action}</BottomActionArea> : null}
      {withProgress ? exitDialog : null}
    </div>
  );

  /* 서비스 지역 밖 — 예외 한 모양: 아이콘 96 → 제목 → 안내 → 행동 (신청 전 out-of-area · 신청 뒤 out-of-area-applied) */
  if (outside) {
    const typed = [answers.address, answers.addressDetail].filter(Boolean).join(" ");
    if (alertRequested) {
      return frame(
        <ExceptionFill>
          <ExceptionHeader icon="out-of-area-green" title={t(`${S}.out-of-area-applied.exception-title`)} />
          <p className="applied-notice" data-testid="applied-notice">
            <span className="applied-notice__check" aria-hidden="true">
              <Icon svg={IcCheck} size="x5" />
            </span>
            {t(`${S}.out-of-area-applied.open-alert-applied-notice`)}
          </p>
        </ExceptionFill>,
        <ActionButton variant="brandSolid" size="large" className="full" data-testid="edit-address" onClick={() => {
          setOutside(false);
          setAlertRequested(false);
        }}>
          {t(`${S}.out-of-area-applied.edit-address`)}
        </ActionButton>,
        false,
      );
    }
    return frame(
      <ExceptionFill>
        <ExceptionHeader icon="out-of-area-green" title={t(`${S}.out-of-area.exception-title`)} />
        <ErrorCallout tone="warning" testId="out-of-area-notice" lines={[t(`${S}.out-of-area.out-of-area-notice`)]} />
        <div className="cards">
          <Card testId="out-of-area-address" label={t(`${S}.out-of-area.out-of-area-address-label`)}>
            <div className="stack stack--x1">
              <span className="metaline">{t(`${S}.out-of-area.out-of-area-address-label`)}</span>
              <span className="card__text card__text--strong">{typed}</span>
            </div>
          </Card>
        </div>
      </ExceptionFill>,
      <>
        <ActionButton
          variant="brandSolid"
          size="large"
          className="full"
          data-testid="get-open-alert"
          onClick={() => {
            setAlertRequested(true);
            void api("/api/open-alerts", { method: "POST", body: { address: answers.address } }).catch(() => undefined);
            toast.create({
              render: () => (
                <Snackbar.Root variant="default" data-testid="open-alert-toast">
                  <Snackbar.Content>
                    <Snackbar.Message>{t(`${S}.out-of-area.open-alert-toast`)}</Snackbar.Message>
                  </Snackbar.Content>
                </Snackbar.Root>
              ),
            });
          }}
        >
          {t(`${S}.out-of-area.get-open-alert`)}
        </ActionButton>
        <ActionButton variant="ghost" size="medium" className="full" data-testid="edit-address" onClick={() => {
          setOutside(false);
          setAlertRequested(false);
        }}>
          {t(`${S}.out-of-area.edit-address`)}
        </ActionButton>
      </>,
      false,
    );
  }

  /* 설치 가능 결과 (진입 B) — door-fit-ok · door-fit-hard · door-fit-unsure */
  if (step === "fit") {
    return (
      <FitStep
        frame={frame}
        label={progressLabel}
        answers={answers}
        result={fitResult(answers)}
        onNext={next}
        onSwap={(door) => {
          // 대안은 이미 '가능' 문이라 판정 화면을 반복하지 않고 기존 문 단계로 간다 (pc-81)
          const swapped = { ...answers, doorType: door };
          setAnswers(swapped);
          setStep("existing");
          window.scrollTo(0, 0);
          void api("/api/measure-request/draft", { method: "POST", body: { step: "existing", answers: swapped, entry: "B", via } }).catch(() => undefined);
        }}
        onKeep={() => go("existing")}
      />
    );
  }

  /* 질문 단계 (모르겠어요로 넘어갈 수 있다) — 설치할 곳 · 폭 · 옆벽 · 천장 · 벽 공사 · 도어 종류 · 기존 문 */
  const summary = () => t(`${S}.door-recommended.door-summary`, { sidewall: t(`common.option.sidewall.${answers.sidewall ?? "unknown"}.summary`), ceiling: t(`common.option.ceiling.${answers.ceiling ?? "unknown"}.summary`) });
  const questions: Partial<Record<Step, { kind: Kind; field: keyof Answers; title: string; hint?: string; hintExtra?: string }>> = {
    place: { kind: "place", field: "place", title: t(`${S}.${ns}.question-place-title`), hint: t(`${S}.${ns}.question-place-hint`) },
    width: { kind: "width", field: "width", title: t(`${S}.step-width.question-width-title`), hint: t(`${S}.step-width.question-width-hint`), hintExtra: t(`${S}.step-width.question-width-hint-extra`) },
    sidewall: { kind: "sidewall", field: "sidewall", title: t(`${S}.step-sidewall.question-sidewall-title`), hint: t(`${S}.step-sidewall.question-sidewall-hint`), hintExtra: t(`${S}.step-sidewall.question-sidewall-hint-extra`) },
    ceiling: { kind: "ceiling", field: "ceiling", title: t(`${S}.step-ceiling.question-ceiling-title`), hint: t(`${S}.step-ceiling.question-ceiling-hint`) },
    wallwork: { kind: "wallwork", field: "wallwork", title: t(`${S}.step-wallwork.question-wallwork-title`), hint: t(`${S}.step-wallwork.question-wallwork-hint`) },
    door: { kind: "door-type", field: "doorType", title: t(`${S}.${ns}.question-door-title`), hint: summary(), hintExtra: answers.sidewall === null ? t(`${S}.${ns}.door-unsure-note`) : undefined },
    existing: { kind: "existing-door", field: "existingDoor", title: t(`${S}.step-existing.question-existing-title`) },
  };
  const q = questions[step];
  if (q) {
    const current = answers[q.field] as string | null | undefined;
    const value = current === null ? DONT_KNOW : (current ?? "");
    const isDoor = q.kind === "door-type";
    const isWidth = q.kind === "width";
    const isInstall = q.kind === "sidewall" || q.kind === "ceiling";
    const hardDoor = isDoor && typeof current === "string" && doorFit(current, answers.sidewall, answers.wallwork).status === "hard";
    const doorTile = (id: string, fit: ReturnType<typeof doorFit>) => {
      const door = t(`common.option.door-type.${id}`);
      const reason = fit.status === "hard" && fit.reason ? t(`${S}.${ns}.door-hard-reason-${fit.reason}`) : undefined;
      return (
        <SelectTile
          key={id}
          layout="choice"
          value={id}
          iconId={id}
          title={door}
          alias={has(`common.option.door-type.${id}.alias`) ? t(`common.option.door-type.${id}.alias`) : undefined}
          description={reason ?? t(`common.option.door-type.${id}.desc`)}
          tone={reason ? "hard" : "default"}
          ariaLabel={fit.status === "ok" ? t(`${S}.${ns}.door-card-recommended-aria`, { door }) : reason ? t(`${S}.${ns}.door-card-hard-aria`, { door, reason }) : undefined}
          badge={
            fit.status === "ok" ? (
              <Badge tone="positive" variant="weak" size="medium" data-testid="door-recommended-badge">
                {t(`${S}.${ns}.door-recommended-badge`)}
              </Badge>
            ) : undefined
          }
          testId={`option-${id}`}
        />
      );
    };
    return frame(
      <>
        <QuestionHead label={progressLabel} title={q.title} hint={q.hint} hintExtra={q.hintExtra} className={isDoor ? "qhead--summary" : undefined} />
        {isDoor && typeof current === "string" ? (
          // door-picked — 도어 종류를 하나 고른 뒤에만 (모르겠어요는 그리지 않는다). 고르던 답을 맡겨 두고 사례 목록으로 간다
          <div className="qhead__link">
            <ActionButton
              variant="ghost"
              size="medium"
              color="fg.neutralMuted"
              data-testid="view-door-cases"
              onClick={async () => {
                await api("/api/measure-request/draft", { method: "POST", body: { step, answers, resume: true, entry: "A" } }).catch(() => undefined);
                await navigate("case-list", { from: "measure", door: current });
              }}
            >
              {t(`${S}.door-picked.view-door-cases`)}
              <Icon svg={IcChevron} size="x4" aria-hidden="true" />
            </ActionButton>
          </div>
        ) : null}
        {isWidth ? (
          // A-09 · D-02 — 어디서 어디까지 재는지 그림(글자 없음) + 아래 캡션 한 문장. 질문 제목 바로 아래 · 선택지 위
          <div className="cards cards--figure">
            <Card testId="width-guide-card" label={t(`${S}.step-width.width-guide-title`)}>
              <div className="wg__img">
                <ImageFrame src={`${QIMG}/width-guide.png`} alt={t(`${S}.step-width.width-guide-alt`)} ratio={3 / 2} loading="eager" />
              </div>
              <p className="wg__cap">{t(`${S}.step-width.width-guide-caption`)}</p>
            </Card>
          </div>
        ) : null}
        <div className="cards">
          <RadioGroupField.Root value={value} onValueChange={(v: string) => patch({ [q.field]: v === DONT_KNOW ? null : v })} data-testid="option-tiles">
            <RadioGroup.Root className={`tile-grid${isWidth ? " tile-grid--width" : ""}${isInstall ? " tile-grid--install" : ""}${isDoor ? " tile-grid--door" : ""}`} aria-label={q.title}>
              {isDoor
                ? sortDoors(answers).map(({ id, fit }) => doorTile(id, fit))
                : OPTIONS[q.kind as keyof typeof OPTIONS].map((id) => {
                    const [title, alias] = splitAlias(t(`common.option.${q.kind}.${id}`));
                    const hint = has(`common.option.${q.kind}.${id}.hint`) ? t(`common.option.${q.kind}.${id}.hint`) : undefined;
                    return (
                      <SelectTile
                        key={id}
                        layout={isWidth || isInstall || q.kind === "wallwork" ? "wide" : "choice"}
                        value={id}
                        iconId={q.kind === "place" ? `place-${id}` : q.kind === "existing-door" ? `existing-${id}` : undefined}
                        figure={isInstall ? <ImageFrame src={`${QIMG}/${FIGURE[id]}.png`} alt={title} ratio={9 / 7} loading="eager" /> : undefined}
                        title={title}
                        alias={q.kind === "existing-door" ? undefined : alias}
                        description={hint ?? (q.kind === "existing-door" ? alias : undefined)}
                        testId={isWidth ? `width-tile-${id}` : isInstall ? `${q.kind}-tile-${id}` : `option-${id}`}
                      />
                    );
                  })}
              <SelectTile layout="wide" value={DONT_KNOW} iconId={isDoor || q.kind === "place" || q.kind === "existing-door" ? "unknown" : undefined} figure={isInstall ? <img className="stile__figure-img" src={doorIconSrc("unknown", true)} alt={NO_ALT} /> : undefined} title={t(`${S}.${ns}.dont-know`)} testId="dont-know" />
            </RadioGroup.Root>
          </RadioGroupField.Root>
          {isWidth ? <p className="qpage-cap">{t(`${S}.step-width.width-guide-no-tape`)}</p> : null}
          {step === "existing" ? <p className="qpage-cap">{t(`${S}.step-existing.existing-hint`)}</p> : null}
        </div>
      </>,
      <>
        {hardDoor ? (
          // 어려운 문을 골라도 막지 않는다 — 안내만 (door-check-notice · tone neutral)
          <Callout.Root tone="neutral" data-testid="door-check-notice">
            <Callout.Content>
              <Callout.Description>{t(`${S}.${ns}.door-check-notice`)}</Callout.Description>
            </Callout.Content>
          </Callout.Root>
        ) : null}
        <ActionButton variant="brandSolid" size="large" className="full" disabled={current === undefined} data-testid="next-step" onClick={next}>
          {t(`${S}.${ns}.next-step`)}
        </ActionButton>
      </>,
    );
  }

  /* 예상 가격대 (계산 중 · 실패 · 결과) */
  if (step === "estimate") {
    return <EstimateView answers={answers} entryB={entryB} chip={doorChip()} onBack={back} onExit={exitFlow} exitDialog={exitDialog} onBook={next} />;
  }

  /* 주소 */
  if (step === "address") {
    const ready = Boolean(answers.address?.trim() && answers.addressDetail?.trim() && answers.residence);
    return frame(
      <>
        <QuestionHead label={progressLabel} title={t(`${S}.step-address.question-address-title`)} />
        <div className="cards">
          <Card testId="address-card" label={t(`${S}.step-address.question-address-title`)}>
            <div className="stack stack--x5">
              {/* LQ-048 — 첫 입력칸에도 상세 주소와 같은 Field 라벨 */}
              <Field.Root>
                <Field.Label>{t(`${S}.step-address.address-search-label`)}</Field.Label>
                <TextField.Root size="large" variant="outline" value={answers.address ?? ""} onValueChange={(v) => patch({ address: v })}>
                  <TextField.Input placeholder={t(`${S}.step-address.address-search-placeholder`)} data-testid="address-search" />
                </TextField.Root>
              </Field.Root>
              <Field.Root>
                <Field.Label>{t(`${S}.step-address.address-detail-label`)}</Field.Label>
                <TextField.Root size="large" variant="outline" value={answers.addressDetail ?? ""} onValueChange={(v) => patch({ addressDetail: v })}>
                  <TextField.Input placeholder={t(`${S}.step-address.address-detail-placeholder`)} data-testid="address-detail" />
                </TextField.Root>
              </Field.Root>
              <div>
                <p className="optlabel optlabel--first optlabel--ink">{t(`${S}.step-address.residence-type-label`)}</p>
                <RadioGroupField.Root value={answers.residence ?? ""} onValueChange={(v: string) => patch({ residence: v })}>
                  <RadioGroup.Root className="tile-grid tile-grid--option2" aria-label={t(`${S}.step-address.residence-type-label`)}>
                    {OPTIONS.residence.map((id) => (
                      <SelectTile key={id} surface="on-sheet" layout="option" density="compact" value={id} title={t(`common.option.residence.${id}`)} testId={`residence-${id}`} />
                    ))}
                  </RadioGroup.Root>
                </RadioGroupField.Root>
              </div>
            </div>
          </Card>
        </div>
      </>,
      <ActionButton
        variant="brandSolid"
        size="large"
        className="full"
        disabled={!ready}
        loading={checkAddress.busy}
        data-testid="next-step"
        onClick={() => void checkAddress.run()}
      >
        {t(`${S}.step-address.next-step`)}
      </ActionButton>,
    );
  }

  /* 희망 일시 */
  if (step === "schedule") {
    return <ScheduleStep frame={frame} label={progressLabel} slots={answers.slots ?? []} onChange={(slots) => patch({ slots })} onNext={next} />;
  }

  /* 현장 사진 · 요청사항 (선택) */
  if (step === "extra") {
    return frame(
      <>
        <QuestionHead label={progressLabel} title={t(`${S}.step-extra.question-extra-title`)} hint={t(`${S}.step-extra.extra-optional-hint`)} />
        <div className="cards">
          <Card testId="extra-card" label={t(`${S}.step-extra.question-extra-title`)}>
            <div className="stack stack--x5">
              <PhotoPicker entries={photoEntries} onEntriesChange={(next) => { setPhotoEntries(next); patch({ photos: next.length }); }} maxFiles={5} label={t(`${S}.step-extra.photo-upload-label`)} hint={t(`${S}.step-extra.photo-upload-hint`)} testId="photo-upload" />
              <Field.Root>
                <Field.Label>{t(`${S}.step-extra.memo-label`)}</Field.Label>
                <TextField.Root size="large" variant="outline" value={answers.memo ?? ""} onValueChange={(v) => patch({ memo: v })}>
                  <TextField.Textarea placeholder={t(`${S}.step-extra.memo-placeholder`)} data-testid="memo" />
                </TextField.Root>
              </Field.Root>
            </div>
          </Card>
        </div>
      </>,
      <ActionButton variant="brandSolid" size="large" className="full" data-testid="next-step" onClick={next}>
        {t(`${S}.step-extra.next-step`)}
      </ActionButton>,
    );
  }

  /* 제출 전 확인 */
  return frame(
    <>
      <QuestionHead title={t(`${S}.confirm.title`)} />
      <div className="cards">
        <Card testId="request-summary-card" label={t(`${S}.confirm.title`)}>
          <SummaryList answers={current} testId="request-summary" />
          <div className="card__notice">
            <Callout.Root tone="neutral" data-testid="submit-notice">
              <Callout.Content>
                <Callout.Title>{t(`${S}.confirm.submit-notice-title`)}</Callout.Title>
                <Callout.Description>{t(`${S}.confirm.submit-notice-description`, { amount: won(30000) })}</Callout.Description>
              </Callout.Content>
            </Callout.Root>
          </div>
        </Card>
        {/* B-02 · P-03 — [실측 요청 보내기] 바로 위. 견적 화면 measure-fee-note 와 같은 모양 · 같은 정책 */}
        <FeeNote
          testId="confirm-fee-note"
          title={t(`${S}.confirm.confirm-fee-note-title`, { amount: won(30000) })}
          lines={[t(`${S}.confirm.confirm-fee-note-no-refund`), t(`${S}.confirm.confirm-fee-note-waiver`)]}
        />
      </div>
    </>,
    <ActionButton
      variant="brandSolid"
      size="large"
      className="full"
      loading={submit.busy}
      data-testid="submit-request"
      onClick={() => void submit.run()}
    >
      {t(`${S}.confirm.submit-request`)}
    </ActionButton>,
  );
}

/* ───────── 예상 가격대 ───────── */
function EstimateView({ answers, entryB, chip, onBack, onExit, exitDialog, onBook }: { answers: Answers; entryB: boolean; chip: React.ReactNode; onBack: () => void; onExit: () => void; exitDialog: React.ReactNode; onBook: () => void }) {
  const [estimate, setEstimate] = useState<Estimate | "loading" | "error">("loading");
  const [round, setRound] = useState(0);

  useEffect(() => {
    let alive = true;
    setEstimate("loading");
    api<Estimate>("/api/estimates", { method: "POST", body: { answers } })
      .then((res) => alive && setEstimate(res))
      .catch(() => alive && setEstimate("error"));
    return () => {
      alive = false;
    };
    // 같은 고른 내용으로 계산을 다시 부를 때만 (round)
  }, [round]);

  // 계산 중 · 실패에는 나가기 ✕ 가 없다 (§28.2)
  const ready = estimate !== "loading" && estimate !== "error";
  const bar = <AppBar onBack={onBack} onExit={ready ? onExit : undefined} />;
  if (estimate === "error") {
    return (
      <ErrorScreen
        bar={bar}
        title={t(`${S}.error.exception-title`)}
        callout={t(`${S}.error.error-callout`)}
        retryLabel={t(`${S}.error.retry`)}
        onRetry={() => setRound((n) => n + 1)}
        testId="retry"
      />
    );
  }

  return (
    <div className="page">
      {bar}
      <main className="main">
        {estimate === "loading" ? (
          <>
            {/* 실제 배치 그대로(§20.3 ui-13): 예상 가격대 머리(라벨 · 큰 가격 · 안내 두 줄) → 고른 내용 카드(제목 + 6행 + 안내 상자) → 실측비 카드(제목 + 문장 3) */}
            <section className="estimate" data-testid="estimate-loading" aria-hidden="true">
              <Bar w={2} lh="t5" />
              <Bar w={6} lh="t9" className="skel-price" />
              <Bar w={6} lh="t4" />
            </section>
            <div className="cards cards--estimate">
              <div className="card" aria-hidden="true">
                <div className="skel-gap-x3">
                  <Bar className="card__title" w={3} lh="t7" />
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <div className="skel-split skel-kvrow" key={i}>
                      <Bar w={2} lh="t5" />
                      <Bar w={4} lh="t5" />
                    </div>
                  ))}
                  <Skeleton className="skel-full skel-h-x16 skel-on-white-gray" radius="16" tone="neutral" />
                </div>
              </div>
              <div className="fee-note" aria-hidden="true">
                <div className="skel-gap-x3">
                  <Bar w={6} lh="t5" />
                  <Bar w="full" lh="t5" />
                  <Bar w="full" lh="t5" />
                  <Bar w="last" lh="t5" />
                </div>
              </div>
              <LoadingMessage text={t(`${S}.loading.loading-message`)} />
            </div>
          </>
        ) : (
          <>
            {chip}
            <EstimateResult estimate={estimate} answers={answers} entryB={entryB} />
          </>
        )}
      </main>
      {estimate === "loading" ? null : (
        <BottomActionArea>
          <ActionButton variant="brandSolid" size="large" className="full" data-testid="book-measure" onClick={onBook}>
            {t(`${S}.estimate.book-measure`)}
          </ActionButton>
        </BottomActionArea>
      )}
      {ready ? exitDialog : null}
    </div>
  );
}

/* ───────── 희망 일시 ───────── */
function ScheduleStep({
  frame,
  label,
  slots,
  onChange,
  onNext,
}: {
  frame: (children: React.ReactNode, action?: React.ReactNode) => React.ReactElement;
  label: string;
  slots: Slot[];
  onChange: (slots: Slot[]) => void;
  onNext: () => void;
}) {
  const [overLimit, setOverLimit] = useState(false);
  // §23.4 작은 화면(높이 640 이하): 첫 선택 가능한 주가 하단 행동 영역 위에 오도록 들어올 때 한 번만 맞춘다
  useEffect(() => {
    if (!window.matchMedia(SHORT_SCREEN).matches) return;
    const id = window.setTimeout(() => {
      if (window.scrollY > 0) return;
      const first = document.querySelector<HTMLElement>('[data-testid="schedule-card"] .seed-date-picker__dateButton:not([disabled]):not([data-disabled]):not([data-unavailable])');
      const bar = document.querySelector<HTMLElement>(".bottom-action-area");
      if (!first || !bar) return;
      const limit = bar.getBoundingClientRect().top - parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--seed-dimension-x3") || "12");
      const over = first.getBoundingClientRect().bottom - limit;
      if (over > 0) window.scrollBy({ top: over, behavior: "instant" });
    }, 60);
    return () => window.clearTimeout(id);
  }, []);
  return frame(
    <>
      <QuestionHead className="qhead--schedule" label={label} title={t(`${S}.schedule.question-title`)} hint={t(`${S}.schedule.schedule-hint`)} />
      <div className="cards cards--schedule">
        <Card testId="schedule-card" label={t(`${S}.schedule.question-title`)}>
          <div className="stack stack--x5">
            <SlotPicker
              slots={slots}
              onChange={onChange}
              onOverLimit={setOverLimit}
              labels={{
                disabledNote: t(`${S}.schedule.date-picker-disabled-note`),
                selected: t(`${S}.schedule.selected-slots-label`),
                pickHint: t(`${S}.schedule.slot-pick-hint`),
                ampm: t(`${S}.schedule.slot-ampm-label`),
                count: (count, max) => t(`${S}.schedule.slot-count`, { count, max }),
              }}
            />
          </div>
        </Card>
      </div>
      {overLimit ? (
        <div className="outer">
          <Callout.Root tone="warning" data-testid="slot-limit-notice">
            <Callout.Content>
              <Callout.Title>{t(`${S}.schedule.slot-limit-notice-title`)}</Callout.Title>
              <Callout.Description>{t(`${S}.schedule.slot-limit-notice-description`)}</Callout.Description>
            </Callout.Content>
          </Callout.Root>
        </div>
      ) : null}
    </>,
    <ActionButton variant="brandSolid" size="large" className="full" disabled={slots.length === 0} data-testid="next-step" onClick={onNext}>
      {t(`${S}.schedule.next-step`)}
    </ActionButton>,
  );
}

/* ───────── 예상 가격대 결과 — estimate · estimate-unsure (모르겠어요가 섞이면 후자) ───────── */
function EstimateResult({ estimate, answers, entryB }: { estimate: Estimate; answers: Answers; entryB: boolean }) {
  const unsure = estimate.unsure ?? [];
  const E = `${S}.${unsure.length > 0 ? "estimate-unsure" : "estimate"}`;
  const reason = unsure.length === 0 ? null : unsure.length > 1 ? "multi" : unsure[0];
  // 답 요약 카드 마지막 안내 — 추가 작업 안내는 가격대 아래 price-scope-extra 한 줄로 합침(rv-162 · design-rules §24.8). 가격대는 넓히지 않는다 (pc-80)
  const installUn = installUnsure(answers, entryB);
  const notes: { id: string; text: string }[] = [];
  if (keptHardDoor(answers)) notes.push({ id: "door-check-note", text: t(`${E}.door-check-note`) });
  if (installUn.length > 0) notes.push({ id: "install-check-note", text: t(`${E}.install-check-note-${installUn.length > 1 ? "multi" : installUn[0]}`) });
  return (
    <>
      <section className="estimate" data-ready="" aria-label={t(`${E}.price-label`)}>
        {reason ? (
          <Callout.Root tone="warning" className="unsure-note" data-testid="unsure-reason-note">
            <Callout.Content>
              <Callout.Description>{t(`${E}.unsure-reason-${reason}`)}</Callout.Description>
            </Callout.Content>
          </Callout.Root>
        ) : null}
        <span className="estimate__label">{t(`${E}.price-label`)}</span>
        <p className="estimate__price" data-testid="price-range">
          {range(estimate.min, estimate.max)}
        </p>
        {/* A-12 · P-01 — 가격대에 무엇이 들어가는지 (가격대보다 작고 약하게) */}
        <div className="estimate__scope" data-testid="price-scope-note">
          <p>{t(`${E}.price-scope-note`)}</p>
          <p>{t(`${E}.price-scope-extra`)}</p>
        </div>
      </section>
      <div className="cards cards--estimate">
        <Card title={t(`${E}.estimate-summary-title`)} testId="estimate-summary-card">
          <SummaryList
            answers={answers}
            testId="estimate-summary"
            only={["door", "place", "width", "existing"]}
            structureLabels={{ sidewall: t(`${E}.summary-sidewall-label`), ceiling: t(`${E}.summary-ceiling-label`) }}
          />
          {notes.slice(0, 2).map((n) => (
            <p key={n.id} className="est-note" data-testid={n.id}>
              {n.text}
            </p>
          ))}
          <div className="card__notice">
            <Callout.Root tone="neutral" data-testid="price-note">
              <Callout.Content>
                <Callout.Title>{t(`${E}.price-note-title`)}</Callout.Title>
                <Callout.Description>{t(`${E}.price-note-description`)}</Callout.Description>
              </Callout.Content>
            </Callout.Root>
          </div>
        </Card>
        {/* A-13 · P-03 — [실측 예약하기] 바로 위 실측비 안내 */}
        <FeeNote
          testId="measure-fee-note"
          title={t(`${E}.measure-fee-note-title`, { amount: won(30000) })}
          lines={[t(`${E}.measure-fee-note-cancel`), t(`${E}.measure-fee-note-no-refund`), t(`${E}.fee-deduct-note`, { amount: won(30000) })]}
        />
      </div>
    </>
  );
}

/* ───────── 설치 가능 결과 (진입 B) — 결과 카드 한 장 + (어려우면) 대안 문 카드 ───────── */
function FitStep({
  frame,
  label,
  answers,
  result,
  onNext,
  onSwap,
  onKeep,
}: {
  frame: (children: React.ReactNode, action?: React.ReactNode) => React.ReactElement;
  label: string;
  answers: Answers;
  result: "ok" | "hard" | "unsure";
  onNext: () => void;
  onSwap: (door: string) => void;
  onKeep: () => void;
}) {
  const F = `${S}.door-fit-${result}`;
  const door = answers.doorType as string;
  const alts = result === "hard" ? alternativesFor(answers) : [];
  const [alt, setAlt] = useState(alts[0] ?? "");
  const fit = doorFit(door, answers.sidewall, answers.wallwork);
  const summary = t(`${F}.door-summary`, { sidewall: t(`common.option.sidewall.${answers.sidewall ?? "unknown"}.summary`), ceiling: t(`common.option.ceiling.${answers.ceiling ?? "unknown"}.summary`) });
  const badgeText = t(`${F}.${result === "ok" ? "fit-ok-title" : result === "hard" ? "fit-hard-title" : "fit-unsure-title"}`);
  return frame(
    <>
      <header className="qhead qhead--summary" data-testid="question-head">
        <p className="qhead__step" data-testid="question-step-label">
          {label}
        </p>
        <p className="lead" data-testid="install-summary">
          {summary}
        </p>
      </header>
      <div className="cards">
        <section className="card fit-card" data-testid="fit-result-card" aria-label={optionLabel("door-type", door)}>
          <img className="ico3d ico3d--72" src={doorIconSrc(door)} alt={NO_ALT} width={72} height={72} />
          <h2 className="fit-card__name" data-testid="fit-door-name">
            {optionLabel("door-type", door)}
          </h2>
          <Badge tone={result === "ok" ? "positive" : result === "hard" ? "warning" : "neutral"} variant="weak" size="large" className="fit-card__badge" data-testid="fit-badge">
            {badgeText}
          </Badge>
          {result === "hard" && fit.reason ? (
            <p className="fit-card__sentence" data-testid="fit-sentence">
              {t(`${F}.door-hard-reason-${fit.reason}`)}
            </p>
          ) : null}
          {result === "unsure" ? (
            <p className="fit-card__sentence" data-testid="fit-sentence">
              {t(`${F}.fit-unsure-description`)}
            </p>
          ) : null}
          {result !== "unsure" ? (
            <p className="fit-card__note" data-testid="fit-reference-note">
              {t(`${F}.fit-reference-note`)}
            </p>
          ) : null}
        </section>
        {result === "hard" ? (
          <>
            <p className="optlabel optlabel--first optlabel--bare">{t(`${F}.fit-alt-title`)}</p>
            <RadioGroupField.Root value={alt} onValueChange={(v: string) => setAlt(v)} data-testid="door-alt-list">
              <RadioGroup.Root className="tile-grid" aria-label={t(`${F}.fit-alt-title`)}>
                {alts.map((id) => (
                  <SelectTile
                    key={id}
                    layout="wide"
                    value={id}
                    iconId={id}
                    title={optionLabel("door-type", id)}
                    description={t(`${F}.fit-alt-reason-${id}`)}
                    descriptionId={`${F}.fit-alt-reason-${id}`}
                    ariaLabel={t(`${F}.fit-alt-card-aria`, { door: optionLabel("door-type", id) })}
                    describedBy={`${F}.fit-alt-reason-${id}`}
                    testId={`door-alt-${id}`}
                  />
                ))}
              </RadioGroup.Root>
            </RadioGroupField.Root>
          </>
        ) : null}
      </div>
    </>,
    result === "hard" ? (
      <>
        <ActionButton variant="brandSolid" size="large" className="full" disabled={!alt} data-testid="pick-alternative" onClick={() => onSwap(alt)}>
          {t(`${F}.pick-alternative`)}
        </ActionButton>
        <p className="bottom-action-area__hint fit-keep-note" data-testid="fit-keep-door-note">
          {t(`${F}.fit-keep-door-note`)}
        </p>
        <ActionButton variant="ghost" size="medium" color="fg.neutralMuted" className="full" data-testid="keep-door" onClick={onKeep}>
          {t(`${F}.keep-door`)}
        </ActionButton>
      </>
    ) : (
      <ActionButton variant="brandSolid" size="large" className="full" data-testid="next-step" onClick={onNext}>
        {t(`${F}.next-step`)}
      </ActionButton>
    ),
  );
}
