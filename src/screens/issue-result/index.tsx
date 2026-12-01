import { useState } from "react";
import { ActionButton, Badge, Callout, Field, ImageFrame, RadioGroup, RadioGroupField, Skeleton, TextField } from "@seed-design/react";
import { SelectTile } from "../../components/custom/SelectTile/SelectTile.tsx";
import { StageProgress } from "../../components/custom/StageProgress/StageProgress.tsx";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { dateLabel, won } from "../../lib/format.ts";
import { goBack, navigate } from "../../lib/router.ts";
import type { IssueData, IssueKind, Slot } from "../../lib/types.ts";
import { useAction } from "../../lib/useAction.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorScreen } from "../_common/ErrorBlock.tsx";
import { InfoList } from "../_common/InfoList.tsx";
import { AppSheet, Icon3d, useToast } from "../_common/kit.tsx";
import { SavingButton } from "../_common/SavingButton.tsx";
import { useRequestAction } from "../_common/useRequestAction.ts";
import { CustomerSupportSheet } from "../_common/SupportSheet.tsx";
import { Bar, HeroSkeleton, LoadingMessage } from "../_common/Loading.tsx";
import { Sentences } from "../../lib/Sentences.tsx";

const S = "screens.issue-result";
// 3D 아이콘 (design-rules §20.1) — 정상 접수는 서류 + 그린 체크(issue-received), 경고 삼각형은 쓰지 않는다. 보상 두 상태는 같은 아이콘
const ICON: Record<IssueKind, { status?: string; file?: string }> = {
  default: { file: "issue-received" },
  reviewing: { file: "issue-reviewing" },
  appeal: { file: "issue-reviewing" },
  revisit: { file: "issue-revisit" },
  compensation: { file: "issue-compensation" },
  "compensation-received": { file: "issue-compensation" },
  rejected: { file: "issue-rejected" },
  "appeal-rejected": { file: "issue-rejected" },
};

export default function IssueResult() {
  const { resource, retry } = useResource<IssueData>("/api/issue");
  const bar = <AppBar onBack={() => goBack("order-detail")} />;
  if (resource.status === "loading") {
    return (
      <div className="page">
        {bar}
        <main className="main" data-testid="issue-loading">
          {/* 실제 배치 그대로(§20.3 ui-13): 머리(아이콘 · 제목 · 보조 — 배지 없음) → 단계 카드(막대 4칸 + 이름 한 줄) → 접수 내용 카드(행 3 + 사진 3) → 자동 완료 안내 면 */}
          <HeroSkeleton badge={false} subLines={2} />
          <div className="cards">
            <div className="card" aria-hidden="true">
              <div className="skel-gap-x3">
                <Bar className="card__title" w={4} lh="t7" />
                <div className="skel-stagebars" data-testid="stage-skeleton">
                  {[0, 1, 2, 3].map((i) => (
                    <Skeleton key={i} height="x2" radius="full" tone="neutral" />
                  ))}
                </div>
                <div className="skel-stagenames">
                  {[0, 1, 2, 3].map((i) => (
                    <Skeleton key={i} height="lineHeight.t4" radius="8" tone="neutral" />
                  ))}
                </div>
              </div>
            </div>
            <div className="card" aria-hidden="true">
              <div className="skel-gap-x3">
                <Bar className="card__title" w={4} lh="t7" />
                {[0, 1, 2].map((i) => (
                  <div className="skel-split" key={i}>
                    <Bar w={2} lh="t5" />
                    <Bar w={4} lh="t5" />
                  </div>
                ))}
                <Bar w={2} lh="t5" />
                <div className="photos3">
                  {[0, 1, 2].map((i) => (
                    <Skeleton key={i} className="skel-square" radius="16" tone="neutral" />
                  ))}
                </div>
              </div>
            </div>
            <Skeleton className="skel-full skel-on-gray skel-h-x16" radius="16" tone="neutral" />
            <LoadingMessage text={t(`${S}.loading.loading-message`)} />
          </div>
        </main>
      </div>
    );
  }
  if (resource.status === "error") {
    return <ErrorScreen bar={bar} title={t(`${S}.error.exception-title`)} callout={t(`${S}.error.error-callout`)} retryLabel={t(`${S}.error.retry`)} onRetry={retry} testId="retry" />;
  }
  return <Result data={resource.data} bar={bar} />;
}

function Result({ data, bar }: { data: IssueData; bar: React.ReactNode }) {
  const [kind, setKind] = useState<IssueKind>(data.kind);
  const [revisit, setRevisit] = useState<Slot | undefined>(data.revisit);
  const [revisitOpen, setRevisitOpen] = useState(false);
  const [pick, setPick] = useState("");
  const [compOpen, setCompOpen] = useState(false);
  const [appealOpen, setAppealOpen] = useState(false);
  const [appealText, setAppealText] = useState("");
  const [revisitError, setRevisitError] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const toast = useToast();

  const K = (key: string, vars?: Record<string, string | number>) => t(`${S}.${kind}.${key}`, vars);
  const stage = kind === "appeal" ? 1 : kind === "compensation-received" ? 3 : data.stage;
  const steps: [string, string, string, string] = [K("stage-received"), K("stage-reviewing"), K("stage-result"), t(`${S}.default.stage-done`)];
  const result = kind === "revisit" || kind === "compensation" || kind === "compensation-received" || kind === "rejected" || kind === "appeal-rejected";
  const showAuto = kind === "default" || kind === "appeal" || kind === "rejected" || kind === "appeal-rejected";
  const autoDate = data.autoCompleteDate ? dateLabel(data.autoCompleteDate) : "";
  const icon = ICON[kind];

  const goCompletion = () => void navigate("completion-review");

  // 재방문 일정 확정 — 서버가 받은 뒤에만 확정으로 보이고 성공 토스트를 띄운다 (실패하면 시트 안에 안내, 일정은 확정 전 그대로)
  const revisitAction = useAction(
    async () => {
      setRevisitError(false);
      const slot = data.revisitSlots[Number(pick)];
      await api("/api/issue/revisit", { method: "POST", body: { slot } });
      setRevisit(slot);
      setRevisitOpen(false);
      toast(t(`${S}.revisit.revisit-confirmed-toast`), "revisit-confirmed-toast");
    },
    () => setRevisitError(true),
  );
  const confirmRevisit = () => void revisitAction.run();
  /* 보상 받기 — 지갑 환불금으로(바로 받음 → compensation-received) · 계좌로(지갑 계좌 시트로 이어짐, 신청 금액은 이번 보상금) */
  const amountText = data.compensation ? won(data.compensation.amount) : "";
  const receiveAction = useRequestAction(async () => {
    await api("/api/issue/compensation", { method: "POST", body: {} });
    setCompOpen(false);
    setKind("compensation-received");
    toast(t(`${S}.compensation.compensation-received-toast`), "compensation-received-toast");
  });
  const toAccountAction = useRequestAction(async () => {
    await api("/api/issue/compensation", { method: "POST", body: {} });
    await navigate("wallet", { filter: "compensation", openRefund: true, walletRefund: data.walletRefund });
  });
  const appealAction = useRequestAction(async () => {
    await api("/api/issue/appeal", { method: "POST", body: { text: appealText } });
    setAppealOpen(false);
    setKind("appeal");
    toast(t(`${S}.rejected.appeal-submitted-toast`), "appeal-submitted-toast");
  });
  const busy = receiveAction.busy || toAccountAction.busy || appealAction.busy;
  const receive = () => receiveAction.run();
  const receiveToAccount = () => toAccountAction.run();
  const submitAppeal = () => appealAction.run();

  /* 하단 행동 영역 — 상태마다 다른 주 버튼 한 개(+ 보조) */
  const actions = (() => {
    if (kind === "revisit" && !revisit)
      return (
        <ActionButton variant="brandSolid" size="large" className="full" data-testid="pick-revisit-slot" onClick={() => {
            setRevisitError(false);
            setRevisitOpen(true);
          }}>
          {t(`${S}.revisit.pick-revisit-slot`)}
        </ActionButton>
      );
    if (kind === "compensation")
      return (
        <ActionButton variant="brandSolid" size="large" className="full" data-testid="receive-compensation" onClick={() => setCompOpen(true)}>
          {t(`${S}.compensation.receive-compensation`)}
        </ActionButton>
      );
    if (kind === "compensation-received")
      return (
        <ActionButton variant="brandSolid" size="large" className="full" data-testid="view-wallet-compensation" onClick={() => void navigate("wallet", { filter: "compensation" })}>
          {t(`${S}.compensation-received.view-wallet-compensation`)}
        </ActionButton>
      );
    if (kind === "rejected")
      return (
        <>
          <ActionButton variant="brandSolid" size="large" className="full" data-testid="request-appeal" onClick={() => setAppealOpen(true)}>
            {t(`${S}.rejected.request-appeal`)}
          </ActionButton>
          <ActionButton variant="neutralWeak" size="medium" className="full" data-testid="go-completion-review" onClick={goCompletion}>
            {t(`${S}.rejected.go-completion-review`)}
          </ActionButton>
        </>
      );
    if (kind === "appeal-rejected")
      return (
        <>
          <ActionButton variant="brandSolid" size="large" className="full" data-testid="contact-support" onClick={() => setSupportOpen(true)}>
            {t(`${S}.appeal-rejected.contact-support`)}
          </ActionButton>
          <ActionButton variant="neutralWeak" size="medium" className="full" data-testid="go-completion-review" onClick={goCompletion}>
            {t(`${S}.appeal-rejected.go-completion-review`)}
          </ActionButton>
        </>
      );
    return null;
  })();

  /* OPK 판단 카드 — 결과가 나오면 단계 카드 바로 위(맨 위) */
  const decision = result ? (
    <Card title={K("decision-title")} testId="decision-card">
      {kind === "revisit" ? <p className="card__text">{K("decision-revisit")}</p> : null}
      {(kind === "compensation" || kind === "compensation-received") && data.compensation ? (
        <div className="stack stack--x2" data-testid="compensation-amount">
          <span className="card__cap card__cap--flush">{K("compensation-label")}</span>
          <span className="bignum">{amountText}</span>
          {kind === "compensation" ? (
            <span className="card__cap card__cap--flush">{K("compensation-source")}</span>
          ) : (
            <span className="card__text" data-testid="compensation-received-note">
              {K("compensation-received-note")}
            </span>
          )}
        </div>
      ) : null}
      {kind === "rejected" || kind === "appeal-rejected" ? (
        <div className="stack stack--x2" data-testid="reject-reason">
          <h3 className="reason__h">{K("reject-reason-title")}</h3>
          <p className="card__text">{data.rejectReason}</p>
          {kind === "rejected" ? <p className="card__cap card__cap--flush">{K("appeal-chance-note")}</p> : null}
        </div>
      ) : null}
    </Card>
  ) : null;

  return (
    <div className="page">
      {bar}
      <main className="main">
        <section className="hero" data-testid="state-header">
          <Icon3d file={icon.file} status={icon.status} size={64} className="hero__ico" />
          {revisit ? (
            <Badge tone="positive" variant="weak" size="large" className="badge--wrap" data-testid="visit-confirm-banner">
              {t(`${S}.revisit.visit-confirm-banner`, { date: `${dateLabel(revisit.date)} ${t(`common.format.ampm.${revisit.ampm}`)}` })}
            </Badge>
          ) : null}
          <h1 className="h1" data-testid="state-title">
            {K("state-title")}
          </h1>
          <p className="lead" data-testid="state-sub">
            {kind === "revisit" && revisit ? K("state-sub-confirmed") : K("state-sub", { amount: amountText })}
          </p>
        </section>

        <div className="cards">
          {decision}

          <Card testId="stage-card" label={K("stage-sentence")}>
            {/* LQ-027 — 「이의 신청 1회 사용」 배지는 제목 아래 줄(360 에서 제목이 두 줄로 꺾이지 않게) */}
            <div className={kind === "appeal" ? "card__head card__head--stack" : "card__head"}>
              <h2 className="card__title">{K("stage-sentence")}</h2>
              {kind === "appeal" ? (
                <Badge tone="neutral" variant="outline" size="medium" data-testid="appeal-used-badge">
                  {t(`${S}.appeal.appeal-used-badge`)}
                </Badge>
              ) : null}
            </div>
            <StageProgress steps={steps} current={stage} />
            {kind === "reviewing" ? <p className="card__cap">{t(`${S}.reviewing.eta-note`)}</p> : null}
          </Card>

          {kind === "revisit" && !revisit ? (
            <Card title={t(`${S}.revisit.slot-card-title`)} testId="slot-card">
              <InfoList
                testId="slot-list"
                rows={data.revisitSlots.map((s, i) => ({ key: String(i), label: dateLabel(s.date), value: t(`common.format.ampm.${s.ampm}`) }))}
              />
            </Card>
          ) : null}

          <Card title={K("summary-title")} testId="summary-card">
            <InfoList
              testId="summary-list"
              rows={[
                { key: "reason", label: K("summary-reason"), value: t(`common.issue.reason-${data.reason}`) },
                { key: "text", label: K("summary-text"), value: data.text, wide: true },
                { key: "at", label: K("summary-received-at"), value: dateLabel(data.receivedAt) },
              ]}
            />
            <p className="optlabel">{K("summary-photos")}</p>
            <div className="photos3" data-testid="summary-photos">
              {data.photos.map((src, i) => (
                <ImageFrame key={src} src={src} alt={t("common.alt.as-photo", { number: i + 1 })} ratio={1} borderRadius="r3" />
              ))}
            </div>
          </Card>

          {showAuto ? (
            <Callout.Root tone="warning" data-testid="auto-complete-note" data-still={kind === "rejected" || kind === "appeal-rejected" ? "" : undefined}>
              <Callout.Content>
                <Callout.Title>{K("auto-complete-note-title", { date: autoDate })}</Callout.Title>
                <Callout.Description>
                  <Sentences text={K("auto-complete-note-description")} />
                </Callout.Description>
              </Callout.Content>
            </Callout.Root>
          ) : null}
        </div>
      </main>

      {actions ? <BottomActionArea>{actions}</BottomActionArea> : null}

      {/* 재방문 일정 시트 */}
      <AppSheet
        open={revisitOpen}
        onOpenChange={setRevisitOpen}
        testId="revisit-slot-sheet"
        title={t(`${S}.revisit.revisit-slot-sheet-title`)}
        description={t(`${S}.revisit.revisit-slot-sheet-description`)}
        footer={
          revisitAction.busy ? (
            <SavingButton label={t(`${S}.revisit.confirm-revisit-slot-loading`)} testId="confirm-revisit-slot-loading" />
          ) : (
            <ActionButton variant="brandSolid" size="large" className="full" disabled={pick === ""} data-testid="confirm-revisit-slot" onClick={confirmRevisit}>
              {t(`${S}.revisit.confirm-revisit-slot`)}
            </ActionButton>
          )
        }
      >
        {revisitError ? (
          <Callout.Root tone="critical" data-testid="revisit-confirm-error">
            <Callout.Content>
              <Callout.Description>{t(`${S}.revisit.revisit-confirm-error`)}</Callout.Description>
            </Callout.Content>
          </Callout.Root>
        ) : null}
        <RadioGroupField.Root value={pick} onValueChange={setPick} data-testid="revisit-slot-options">
          <RadioGroup.Root className="tile-grid tile-grid--option2">
            {data.revisitSlots.map((s, i) => (
              <SelectTile key={i} surface="on-sheet" layout="choice" value={String(i)} title={dateLabel(s.date)} description={t(`common.format.ampm.${s.ampm}`)} testId={i === 0 ? "revisit-slot-option-first" : `revisit-slot-option-${i}`} />
            ))}
          </RadioGroup.Root>
        </RadioGroupField.Root>
      </AppSheet>

      {/* 보상 받을 곳 시트 — 두 선택지: 지갑 환불금으로(주 · 바로 받음) / 계좌로(보조) */}
      <AppSheet
        open={compOpen}
        onOpenChange={setCompOpen}
        testId="compensation-method-sheet"
        title={t(`${S}.compensation.compensation-method-sheet-title`, { amount: amountText })}
        iconFile="issue-compensation"
        footer={
          <>
            <ActionButton variant="brandSolid" size="large" className="full" loading={busy} data-testid="compensation-to-wallet" onClick={() => void receive()}>
              {t(`${S}.compensation.compensation-to-wallet`)}
            </ActionButton>
            <ActionButton variant="neutralWeak" size="large" className="full" disabled={busy} data-testid="compensation-to-account" onClick={() => void receiveToAccount()}>
              {t(`${S}.compensation.compensation-to-account`)}
            </ActionButton>
            <p className="sheet-reason" data-testid="compensation-account-note">
              {t(`${S}.compensation.compensation-to-account-caption`)}
            </p>
            {data.walletRefund ? (
              <p className="sheet-reason" data-testid="compensation-wallet-note">
                {t(`${S}.compensation.compensation-to-account-wallet-note`, { amount: won(data.walletRefund) })}
              </p>
            ) : null}
          </>
        }
      >
        <div className="refund-amount-box" data-testid="compensation-sheet-amount">
          <span className="metaline">{t(`${S}.compensation.compensation-label`)}</span>
          <p className="refund-amount-box__amount">{amountText}</p>
        </div>
      </AppSheet>

      <CustomerSupportSheet open={supportOpen} onOpenChange={setSupportOpen} />

      {/* 이의 신청 시트 */}
      <AppSheet
        open={appealOpen}
        onOpenChange={setAppealOpen}
        testId="appeal-sheet"
        title={t(`${S}.rejected.appeal-sheet-title`)}
        description={t(`${S}.rejected.appeal-sheet-description`)}
        footer={
          <ActionButton variant="brandSolid" size="large" className="full" disabled={!appealText.trim()} loading={busy} data-testid="submit-appeal" onClick={() => void submitAppeal()}>
            {t(`${S}.rejected.submit-appeal`)}
          </ActionButton>
        }
      >
        <Field.Root>
          <Field.Label>{t(`${S}.rejected.appeal-text-label`)}</Field.Label>
          <TextField.Root size="large" variant="outline" value={appealText} onValueChange={setAppealText}>
            <TextField.Textarea placeholder={t(`${S}.rejected.appeal-text-placeholder`)} data-testid="appeal-text-input" />
          </TextField.Root>
        </Field.Root>
      </AppSheet>
    </div>
  );
}
