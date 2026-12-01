import { useEffect, useState } from "react";
import { ActionButton, Callout, Field, RadioGroup, RadioGroupField, Skeleton, Snackbar, TextField, useSnackbarAdapter } from "@seed-design/react";
import { QuestionProgress } from "../../components/custom/QuestionProgress/QuestionProgress.tsx";
import { SelectTile } from "../../components/custom/SelectTile/SelectTile.tsx";
import { api } from "../../lib/api.ts";
import { has, t } from "../../lib/content.ts";
import { range, won } from "../../lib/format.ts";
import { goBack, navigate } from "../../lib/router.ts";
import type { Answers, Draft, Estimate, Slot, Step } from "../../lib/types.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorScreen, StateIcon } from "../_common/ErrorBlock.tsx";
import { LoadingMessage } from "../_common/Loading.tsx";
import { PhotoPicker } from "../_common/PhotoPicker.tsx";
import { SlotPicker } from "../_common/SlotPicker.tsx";
import { SummaryList, type Kind } from "../_common/SummaryList.tsx";

const S = "screens.measure-request";
const STEPS: Step[] = ["door", "place", "width", "existing", "estimate", "address", "schedule", "extra", "confirm"];
/** 진행 막대는 6칸 — 반드시 답하는 질문 여섯(도어 · 설치할 곳 · 폭 · 기존 문 · 주소 · 희망 일시)이 한 칸씩. 결과 · 선택 · 확인 화면은 앞 칸을 이어 받는다 */
const PROGRESS_TOTAL = 6;
const PROGRESS_AT = new Map<Step, number>([
  ["door", 1],
  ["place", 2],
  ["width", 3],
  ["existing", 4],
  ["estimate", 4],
  ["address", 5],
  ["schedule", 6],
  ["extra", 6],
  ["confirm", 6],
]);
const OPTIONS = {
  "door-type": ["perfect-sliding", "two-sliding", "double-sliding", "pocket", "hanger", "folding", "pivot", "swing"],
  place: ["entrance-living", "living-kitchen", "dressroom", "other"],
  width: ["under-1-2m", "1-2m", "2-3m", "over-3m"],
  "existing-door": ["yes", "no"],
  residence: ["apartment", "villa", "house", "other"],
} as const;
const DONT_KNOW = "dont-know";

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
      title={t(`${S}.error.error-title`)}
      lines={[t(`${S}.error.error-description`)]}
      retryLabel={t(`${S}.error.retry`)}
      onRetry={onRetry}
      testId="retry"
    />
  );
}

/** 질문 머리글 — 가운데 정렬: 단계 글자(진녹 t5 굵게) → 굵은 큰 질문 t10 → 보조 한 줄 */
function QuestionHead({ label, title, hint }: { label?: string; title: string; hint?: string }) {
  return (
    <header className="qhead" data-testid="question-head">
      {label ? (
        <p className="qhead__step" data-testid="question-step-label">
          {label}
        </p>
      ) : null}
      <h1 className="h1" data-testid="question-title">
        {title}
      </h1>
      {hint ? <p className="lead">{hint}</p> : null}
    </header>
  );
}

/** 제목의 괄호 보충(예 `있어요(철거가 필요해요)`)은 제목 아래 보조 줄로 뗀다 — 줄이 괄호에서 꺾이지 않게 */
const splitAlias = (text: string): [string, string | undefined] => {
  const m = text.match(/^(.*?)\((.*)\)$/);
  return m ? [m[1], m[2]] : [text, undefined];
};

function Flow({ draft }: { draft: Draft }) {
  const [step, setStep] = useState<Step>(draft.step);
  const [answers, setAnswers] = useState<Answers>(draft.answers);
  const [outside, setOutside] = useState(draft.areaCheck === "outside");
  const [checking, setChecking] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const toast = useSnackbarAdapter();

  const index = STEPS.indexOf(step);
  const at = PROGRESS_AT.get(step) ?? 1;
  const progressLabel = t(`${S}.${step === "schedule" ? "schedule" : "default"}.progress-label`, { total: PROGRESS_TOTAL, current: at });
  const progress = <QuestionProgress current={at} total={PROGRESS_TOTAL} label={progressLabel} />;
  const patch = (next: Partial<Answers>) => setAnswers((prev) => ({ ...prev, ...next }));
  const go = (next: Step) => {
    setStep(next);
    window.scrollTo(0, 0);
    void api("/api/measure-request/draft", { method: "POST", body: { step: next, answers } }).catch(() => undefined);
  };
  const back = () => {
    if (outside) return setOutside(false);
    if (index > 0) return go(STEPS[index - 1]);
    goBack("measure-request");
  };
  const next = () => go(STEPS[index + 1]);

  /** 질문 단계 화면 — 앱 바 → 진행 막대 → 본문 → 하단 행동 영역(주 버튼 1개) */
  const frame = (children: React.ReactNode, action?: React.ReactNode, withProgress = true) => (
    <div className="page">
      <AppBar onBack={back} />
      {withProgress ? progress : null}
      <main className="main">{children}</main>
      {action ? <BottomActionArea>{action}</BottomActionArea> : null}
    </div>
  );

  /* 서비스 지역 밖 */
  if (outside) {
    const typed = [answers.address, answers.addressDetail].filter(Boolean).join(" ");
    return frame(
      <>
        <StateIcon name="out-of-area" />
        <div className="outer">
          <Callout.Root tone="warning" data-testid="out-of-area-notice">
            <Callout.Content>
              <Callout.Title>{t(`${S}.out-of-area.out-of-area-notice-title`)}</Callout.Title>
              <Callout.Description>{t(`${S}.out-of-area.out-of-area-notice-description`)}</Callout.Description>
            </Callout.Content>
          </Callout.Root>
        </div>
        <div className="cards">
          <Card testId="out-of-area-address" label={t(`${S}.out-of-area.out-of-area-address-label`)}>
            <div className="stack stack--x1">
              <span className="metaline">{t(`${S}.out-of-area.out-of-area-address-label`)}</span>
              <span className="card__text card__text--strong">{typed}</span>
            </div>
          </Card>
        </div>
      </>,
      <>
        <ActionButton
          variant="brandSolid"
          size="large"
          className="full"
          data-testid="get-open-alert"
          onClick={() => {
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
        <ActionButton variant="ghost" size="medium" className="full" data-testid="edit-address" onClick={() => setOutside(false)}>
          {t(`${S}.out-of-area.edit-address`)}
        </ActionButton>
      </>,
      false,
    );
  }

  /* 질문 4개 (모르겠어요로 넘어갈 수 있다) */
  const questions: Partial<Record<Step, { kind: Kind; field: keyof Answers; title: string; hint?: string }>> = {
    door: { kind: "door-type", field: "doorType", title: t(`${S}.default.question-door-title`) },
    place: { kind: "place", field: "place", title: t(`${S}.default.question-place-title`) },
    width: { kind: "width", field: "width", title: t(`${S}.default.question-width-title`), hint: t(`${S}.default.question-width-hint`) },
    existing: { kind: "existing-door", field: "existingDoor", title: t(`${S}.default.question-existing-title`) },
  };
  const q = questions[step];
  if (q) {
    const current = answers[q.field] as string | null | undefined;
    const value = current === null ? DONT_KNOW : (current ?? "");
    const isDoor = q.kind === "door-type";
    return frame(
      <>
        <QuestionHead label={progressLabel} title={q.title} hint={q.hint} />
        <div className="cards">
          <RadioGroupField.Root value={value} onValueChange={(v: string) => patch({ [q.field]: v === DONT_KNOW ? null : v })} data-testid="option-tiles">
            <RadioGroup.Root className="tile-grid" aria-label={q.title}>
              {OPTIONS[q.kind].map((id) => {
                const [title, alias] = isDoor ? [t(`common.option.door-type.${id}`), has(`common.option.door-type.${id}.alias`) ? t(`common.option.door-type.${id}.alias`) : undefined] : splitAlias(t(`common.option.${q.kind}.${id}`));
                return (
                  <SelectTile
                    key={id}
                    layout="choice"
                    value={id}
                    iconId={isDoor ? id : q.kind === "place" ? `place-${id}` : q.kind === "existing-door" ? `existing-${id}` : undefined}
                    title={title}
                    alias={alias}
                    description={isDoor ? t(`common.option.door-type.${id}.desc`) : undefined}
                    testId={`option-${id}`}
                  />
                );
              })}
              <SelectTile layout="wide" value={DONT_KNOW} iconId={isDoor ? "unknown" : undefined} title={t(`${S}.default.dont-know`)} testId="dont-know" />
            </RadioGroup.Root>
          </RadioGroupField.Root>
        </div>
      </>,
      <ActionButton variant="brandSolid" size="large" className="full" disabled={current === undefined} data-testid="next-step" onClick={next}>
        {t(`${S}.default.next-step`)}
      </ActionButton>,
    );
  }

  /* 예상 가격대 (계산 중 · 실패 · 결과) */
  if (step === "estimate") {
    return <EstimateView answers={answers} progress={progress} onBack={back} onBook={next} />;
  }

  /* 주소 */
  if (step === "address") {
    const ready = Boolean(answers.address?.trim() && answers.addressDetail?.trim() && answers.residence);
    return frame(
      <>
        <QuestionHead label={progressLabel} title={t(`${S}.default.question-address-title`)} />
        <div className="cards">
          <Card testId="address-card" label={t(`${S}.default.question-address-title`)}>
            <div className="stack stack--x5">
              <TextField.Root size="large" variant="outline" value={answers.address ?? ""} onValueChange={(v) => patch({ address: v })}>
                <TextField.Input aria-label={t(`${S}.default.address-search-placeholder`)} placeholder={t(`${S}.default.address-search-placeholder`)} data-testid="address-search" />
              </TextField.Root>
              <Field.Root>
                <Field.Label>{t(`${S}.default.address-detail-label`)}</Field.Label>
                <TextField.Root size="large" variant="outline" value={answers.addressDetail ?? ""} onValueChange={(v) => patch({ addressDetail: v })}>
                  <TextField.Input placeholder={t(`${S}.default.address-detail-placeholder`)} data-testid="address-detail" />
                </TextField.Root>
              </Field.Root>
              <div>
                <p className="optlabel optlabel--first">{t(`${S}.default.residence-type-label`)}</p>
                <RadioGroupField.Root value={answers.residence ?? ""} onValueChange={(v: string) => patch({ residence: v })}>
                  <RadioGroup.Root className="tile-grid tile-grid--option2" aria-label={t(`${S}.default.residence-type-label`)}>
                    {OPTIONS.residence.map((id) => (
                      <SelectTile key={id} layout="option" value={id} title={t(`common.option.residence.${id}`)} testId={`residence-${id}`} />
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
        loading={checking}
        data-testid="next-step"
        onClick={async () => {
          setChecking(true);
          try {
            const res = await api<{ serviceable: boolean }>("/api/address/check", { method: "POST", body: { address: answers.address } });
            if (res.serviceable) next();
            else setOutside(true);
          } catch {
            setOutside(false);
          } finally {
            setChecking(false);
          }
        }}
      >
        {t(`${S}.default.next-step`)}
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
        <QuestionHead label={progressLabel} title={t(`${S}.default.question-extra-title`)} />
        <div className="cards">
          <Card testId="extra-card" label={t(`${S}.default.question-extra-title`)}>
            <div className="stack stack--x5">
              <PhotoPicker maxFiles={5} label={t(`${S}.default.photo-upload-label`)} hint={t(`${S}.default.photo-upload-hint`)} onCountChange={(n) => patch({ photos: n })} testId="photo-upload" />
              <Field.Root>
                <Field.Label>{t(`${S}.default.memo-label`)}</Field.Label>
                <TextField.Root size="large" variant="outline" value={answers.memo ?? ""} onValueChange={(v) => patch({ memo: v })}>
                  <TextField.Textarea placeholder={t(`${S}.default.memo-placeholder`)} data-testid="memo" />
                </TextField.Root>
              </Field.Root>
            </div>
          </Card>
        </div>
      </>,
      <ActionButton variant="brandSolid" size="large" className="full" data-testid="next-step" onClick={next}>
        {t(`${S}.default.next-step`)}
      </ActionButton>,
    );
  }

  /* 제출 전 확인 */
  return frame(
    <>
      <QuestionHead title={t(`${S}.confirm.title`)} />
      <div className="cards">
        <Card testId="request-summary-card" label={t(`${S}.confirm.title`)}>
          <SummaryList answers={answers} testId="request-summary" />
          <div className="card__notice">
            <Callout.Root tone="neutral" data-testid="submit-notice">
              <Callout.Content>
                <Callout.Title>{t(`${S}.confirm.submit-notice-title`)}</Callout.Title>
                <Callout.Description>{t(`${S}.confirm.submit-notice-description`, { amount: won(30000) })}</Callout.Description>
              </Callout.Content>
            </Callout.Root>
          </div>
        </Card>
      </div>
    </>,
    <ActionButton
      variant="brandSolid"
      size="large"
      className="full"
      loading={submitting}
      data-testid="submit-request"
      onClick={async () => {
        setSubmitting(true);
        try {
          await api("/api/measure-request/submit", { method: "POST", body: { answers } });
          await navigate("measure-payment");
        } finally {
          setSubmitting(false);
        }
      }}
    >
      {t(`${S}.confirm.submit-request`)}
    </ActionButton>,
  );
}

/* ───────── 예상 가격대 ───────── */
function EstimateView({ answers, progress, onBack, onBook }: { answers: Answers; progress: React.ReactNode; onBack: () => void; onBook: () => void }) {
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

  const bar = <AppBar onBack={onBack} />;
  if (estimate === "error") {
    return (
      <ErrorScreen
        bar={bar}
        title={t(`${S}.error.error-title`)}
        lines={[t(`${S}.error.error-description`)]}
        retryLabel={t(`${S}.error.retry`)}
        onRetry={() => setRound((n) => n + 1)}
        testId="retry"
      />
    );
  }

  return (
    <div className="page">
      {bar}
      {progress}
      <main className="main">
        {estimate === "loading" ? (
          <>
            <section className="estimate" data-testid="estimate-loading" aria-hidden="true">
              <Skeleton className="skel-w2" height="x5" radius="8" tone="neutral" />
              <Skeleton className="skel-w6" height="x10" radius="8" tone="neutral" data-testid="price-skeleton" />
              <Skeleton className="skel-w4" height="x4" radius="8" tone="neutral" />
            </section>
            <div className="cards">
              <div className="card" aria-hidden="true">
                <div className="skel-stack">
                  <Skeleton className="skel-w2" height="x5" radius="8" tone="neutral" />
                  <Skeleton className="skel-full" height="x4" radius="8" tone="neutral" />
                  <Skeleton className="skel-full" height="x4" radius="8" tone="neutral" />
                </div>
              </div>
              <LoadingMessage text={t(`${S}.loading.loading-message`)} />
            </div>
          </>
        ) : (
          <>
            <section className="estimate" aria-label={t(`${S}.estimate.price-label`)}>
              <span className="estimate__label">{t(`${S}.estimate.price-label`)}</span>
              <p className="estimate__price" data-testid="price-range">
                {range(estimate.min, estimate.max)}
              </p>
              <p className="estimate__basis">{t(`${S}.estimate.price-basis`)}</p>
            </section>
            <div className="cards">
              <Card title={t(`${S}.estimate.estimate-summary-title`)} testId="estimate-summary-card">
                <SummaryList answers={answers} testId="estimate-summary" only={["door", "place", "width", "existing"]} />
                <div className="card__notice">
                  <Callout.Root tone="neutral" data-testid="price-note">
                    <Callout.Content>
                      <Callout.Title>{t(`${S}.estimate.price-note-title`)}</Callout.Title>
                      <Callout.Description>{t(`${S}.estimate.price-note-description`)}</Callout.Description>
                    </Callout.Content>
                  </Callout.Root>
                </div>
              </Card>
              <p className="card__cap card__cap--center">{t(`${S}.estimate.fee-deduct-note`, { amount: won(30000) })}</p>
            </div>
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
  return frame(
    <>
      <QuestionHead label={label} title={t(`${S}.schedule.question-title`)} hint={t(`${S}.schedule.schedule-hint`)} />
      <div className="cards">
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
