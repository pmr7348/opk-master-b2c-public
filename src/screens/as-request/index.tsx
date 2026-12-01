import { useState } from "react";
import { Sentences } from "../_common/Sentences.tsx";
import { ActionButton, Badge, Callout, Field, ImageFrame, RadioGroup, RadioGroupField, Skeleton, TextField } from "@seed-design/react";
import { AmountRows } from "../../components/custom/AmountRows/AmountRows.tsx";
import { StageProgress } from "../../components/custom/StageProgress/StageProgress.tsx";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { dateLabel, slotLabel, won, wonMinus } from "../../lib/format.ts";
import { goBack, navigate } from "../../lib/router.ts";
import { useAction } from "../../lib/useAction.ts";
import { usePaymentWatch } from "../../lib/usePaymentWatch.ts";
import type { AsData, PayMethod, Slot } from "../../lib/types.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorScreen, ExceptionFill, ExceptionHeader, ErrorCallout, RetryArea } from "../_common/ErrorBlock.tsx";
import { InfoList } from "../_common/InfoList.tsx";
import { AppSheet, ConfirmDialog, Hero } from "../_common/kit.tsx";
import { useRequestAction } from "../_common/useRequestAction.ts";
import { Bar, HeroSkeleton, LoadingMessage } from "../_common/Loading.tsx";
import { WalletMethodRadio } from "../_common/WalletMethodRadio.tsx";
import { ChargeSheet, PaymentMethodRow, PaymentMethodSheet } from "../_common/pay.tsx";
import { PhotoPicker } from "../_common/PhotoPicker.tsx";
import { RefundInfo } from "../_common/RefundInfo.tsx";
import { SavingButton } from "../_common/SavingButton.tsx";
import { SlotPicker } from "../_common/SlotPicker.tsx";

const S = "screens.as-request";
const P = `${S}.out-of-warranty`;
const REASONS = ["malfunction", "noise", "gap", "damage", "other"] as const;
const MAX_PHOTOS = 5;
const MAX_SLOTS = 3;

export default function AsRequest() {
  const { resource, retry } = useResource<AsData>("/api/as");
  const bar = <AppBar onBack={() => goBack("order-detail")} />;
  if (resource.status === "loading") {
    return (
      <div className="page">
        {bar}
        <main className="main" data-testid="as-loading">
          {/* 실제 배치 그대로(§20.3 ui-13): 머리(아이콘 · 제목 · 보조 — 배지 없음) → 사유 카드(라디오 5줄) → 내용 카드 → 사진 카드 → 일정 카드 → 하단 행동 영역 */}
          <HeroSkeleton badge={false} />
          <div className="cards">
            <div className="card" aria-hidden="true">
              <div className="skel-gap-x3">
                <Bar className="card__title" w={4} lh="t7" />
                <div className="stack">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div className="skel-row skel-row--touch" key={i}>
                      <Skeleton width="x6" height="x6" radius="full" tone="neutral" />
                      <Bar w={4} lh="t5" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="card" aria-hidden="true">
              <div className="skel-gap-x3">
                <Bar className="card__title" w={3} lh="t7" />
                <Skeleton className="skel-full skel-h-x24" radius="16" tone="neutral" />
              </div>
            </div>
            <div className="card" aria-hidden="true">
              <div className="skel-gap-x3">
                <Bar className="card__title" w={4} lh="t7" />
                <Skeleton className="skel-h-x20 skel-w1" radius="16" tone="neutral" />
                <Bar w={5} lh="t4" />
              </div>
            </div>
            <div className="card" aria-hidden="true">
              <div className="skel-gap-x3">
                <Bar className="card__title" w={4} lh="t7" />
                <Bar w="full" lh="t4" />
                <Skeleton className="skel-full" height="x10" radius="16" tone="neutral" />
                <Skeleton className="skel-full skel-h-x24" radius="16" tone="neutral" />
              </div>
            </div>
            <LoadingMessage text={t(`${S}.loading.loading-message`)} />
          </div>
        </main>
        <BottomActionArea>
          <Skeleton className="skel-full" height="x13" radius="16" tone="neutral" />
        </BottomActionArea>
      </div>
    );
  }
  if (resource.status === "error") {
    return <ErrorScreen bar={bar} title={t(`${S}.error.exception-title`)} callout={t(`${S}.error.error-callout`)} retryLabel={t(`${S}.error.retry`)} onRetry={retry} testId="retry" />;
  }
  return <Flow data={resource.data} />;
}

type View = "default" | "out-of-warranty" | "wallet-insufficient" | "paying" | "pay-error" | "submitted" | "submitted-paid" | "status";

/** 화면 상태 한 곳 — 작성한 내용은 결제 중 · 실패 · 충전 뒤에도 그대로 남는다 (pc-55) */
function Flow({ data }: { data: AsData }) {
  const paidPhase = data.phase === "out-of-warranty" || data.phase === "wallet-insufficient" || data.phase === "paying" || data.phase === "pay-error" || data.phase === "submitted-paid";
  const [phase, setPhase] = useState<"form" | "paying" | "pay-error" | "submitted" | "submitted-paid" | "status">(
    data.phase === "paying" || data.phase === "pay-error" || data.phase === "submitted" || data.phase === "submitted-paid" || data.phase === "status" ? data.phase : "form",
  );
  const paid = paidPhase;
  const [method, setMethod] = useState<PayMethod>(data.method);
  const [balance, setBalance] = useState(data.wallet.balance);
  const [methodOpen, setMethodOpen] = useState(false);
  const [chargeOpen, setChargeOpen] = useState(false);

  // 작성 내용 (결제 중 · 실패 · 충전을 거쳐도 유지)
  const draft = data.draft;
  const [reason, setReason] = useState(draft?.reason ?? "");
  const [text, setText] = useState(draft?.text ?? "");
  const [photos, setPhotos] = useState(draft?.photos.length ?? 0);
  const [slots, setSlots] = useState<Slot[]>(draft?.slots ?? []);

  const fee = data.paidVisitFee;
  const shortfall = paid && method === "wallet" ? Math.max(0, fee - balance) : 0;
  const view: View = phase === "form" ? (paid ? (shortfall > 0 ? "wallet-insufficient" : "out-of-warranty") : "default") : phase;

  // 결제 요청 — 두 번 눌려도 한 번만 (진행 중 잠금)
  const payAction = useAction(async () => {
    setPhase("paying");
    try {
      await api("/api/as/pay", { method: "POST", body: { method, reason, text, slots } });
      setPhase("submitted-paid");
    } catch {
      setPhase("pay-error");
    }
  });
  const pay = () => payAction.run();
  // 이미 결제 처리 중으로 열린 접수 — 결제를 다시 보내지 않고 결과만 조회해 기다린다
  const [watching, setWatching] = useState(data.phase === "paying");
  usePaymentWatch(watching, "/api/as/pay/status", (result) => {
    setWatching(false);
    setPhase(result === "paid" ? "submitted-paid" : "pay-error");
  });

  if (view === "submitted") return <Submitted />;
  if (view === "submitted-paid") return <SubmittedPaid fee={fee} method={method} />;
  if (view === "status") return <Status data={data} />;

  const bar = <AppBar onBack={() => goBack("order-detail")} />;

  /* 결제 실패 — 예외 머리글(96) → Callout(할 일) → 다시 결제하기 */
  if (view === "pay-error") {
    return (
      <div className="page">
        {bar}
        <main className="main">
          <ExceptionFill>
            <ExceptionHeader icon="pay-fail" title={t(`${S}.pay-error.pay-error-title`)} />
            <ErrorCallout testId="pay-error-callout" lines={[t(`${S}.pay-error.${method === "wallet" ? "pay-error-description-wallet" : "pay-error-description"}`)]} />
          </ExceptionFill>
        </main>
        <RetryArea retryLabel={t(`${S}.pay-error.retry-payment`)} onRetry={() => void pay()} testId="retry-payment" />
      </div>
    );
  }

  /* 지갑 잔액 부족 — 부족 금액 Callout → 방문비 카드 → 결제 수단 카드 → [지갑 충전하기] + 회색 [방문비 결제하기] */
  if (view === "wallet-insufficient") {
    const W = `${S}.wallet-insufficient`;
    return (
      <div className="page">
        {bar}
        <main className="main">
          <div className="outer outer--first">
            <Callout.Root tone="warning" data-testid="wallet-insufficient-callout">
              <Callout.Content>
                <Callout.Title>{t(`${W}.wallet-insufficient-callout-title`, { amount: won(shortfall) })}</Callout.Title>
                <Callout.Description>{t(`${W}.wallet-insufficient-callout-description`)}</Callout.Description>
              </Callout.Content>
            </Callout.Root>
          </div>
          <div className="cards">
            <Card testId="visit-fee-card" label={t(`${P}.visit-fee-label`)}>
              <AmountRows lines={[{ label: t(`${P}.visit-fee-label`), amount: won(fee) }]} />
            </Card>
            <Card title={t(`${W}.pay-method-title`)} testId="pay-method-card">
              <div className="paymethod">
                <div className="paymethod__row" data-testid="pay-method-wallet">
                  <WalletMethodRadio label={t(`${W}.pay-method-wallet`)} />
                  <ActionButton variant="neutralWeak" size="xsmall" data-testid="payment-method-select" onClick={() => setMethodOpen(true)}>
                    {t(`${P}.payment-method-change`)}
                  </ActionButton>
                </div>
                <AmountRows testId="wallet-balance-rows" lines={[{ label: t(`${W}.wallet-balance-label`), amount: won(balance) }]} />
                <div className="ar__row ar__row--shortfall" data-testid="shortfall-row">
                  <span className="ar__label">{t(`${W}.shortfall-label`)}</span>
                  <span className="ar__value">{wonMinus(shortfall)}</span>
                </div>
              </div>
            </Card>
          </div>
        </main>
        <BottomActionArea>
          <p className="bottom-action-area__hint">{t(`${W}.pay-disabled-hint`)}</p>
          <ActionButton variant="brandSolid" size="large" className="full" data-testid="charge-wallet" onClick={() => setChargeOpen(true)}>
            {t(`${W}.charge-wallet`)}
          </ActionButton>
          <ActionButton variant="brandSolid" size="large" className="full" disabled data-testid="pay-disabled">
            {t(`${W}.pay-disabled`, { amount: won(fee) })}
          </ActionButton>
        </BottomActionArea>
        <PaymentMethodSheet S={P} open={methodOpen} onOpenChange={setMethodOpen} value={method} balance={balance} onSelect={setMethod} />
        <ChargeSheet S={W} open={chargeOpen} onOpenChange={setChargeOpen} shortfall={shortfall} onCharged={(next) => setBalance(next)} />
      </div>
    );
  }

  return (
    <Form
      data={data}
      paid={paid}
      locked={view === "paying"}
      method={method}
      balance={balance}
      onMethod={setMethod}
      methodOpen={methodOpen}
      setMethodOpen={setMethodOpen}
      state={{ reason, setReason, text, setText, photos, setPhotos, slots, setSlots }}
      onFree={() => setPhase("submitted")}
      onPay={() => void pay()}
    />
  );
}

type FormState = {
  reason: string;
  setReason: (v: string) => void;
  text: string;
  setText: (v: string) => void;
  photos: number;
  setPhotos: (n: number) => void;
  slots: Slot[];
  setSlots: (s: Slot[]) => void;
};

/* ───────── 접수 (default · out-of-warranty · paying) ───────── */
function Form({
  data,
  paid,
  locked,
  method,
  balance,
  onMethod,
  methodOpen,
  setMethodOpen,
  state,
  onFree,
  onPay,
}: {
  data: AsData;
  paid: boolean;
  locked: boolean;
  method: PayMethod;
  balance: number;
  onMethod: (m: PayMethod) => void;
  methodOpen: boolean;
  setMethodOpen: (open: boolean) => void;
  state: FormState;
  onFree: () => void;
  onPay: () => void;
}) {
  const K = paid ? "out-of-warranty" : "default";
  const { reason, setReason, text, setText, photos, setPhotos, slots, setSlots } = state;
  const [slotDraft, setSlotDraft] = useState<Slot[]>([]);
  const [slotOpen, setSlotOpen] = useState(false);
  const [leaveOpen, setLeaveOpen] = useState(false);

  const dirty = Boolean(reason || text || photos || slots.length);
  const ready = Boolean(reason) && photos >= 1;
  const submitAction = useRequestAction(async () => {
    await api("/api/as", { method: "POST", body: { reason, text, slots } });
    onFree();
  });
  const busy = submitAction.busy;
  const submit = () => submitAction.run();
  const U = "screens.order-detail.unassigned-24h";
  const fee = won(data.paidVisitFee);
  // paying 은 결제 처리 중 화면 — 문구는 paying 묶음(제목 · 방문비 안내)을 쓴다
  const T = locked ? "paying" : K;
  const draftPhotos = data.draft?.photos ?? [];

  return (
    <div className="page">
      <AppBar onBack={() => (dirty && !locked ? setLeaveOpen(true) : goBack("order-detail"))} />
      <main className="main">
        <Hero file="as-repair" title={t(`${S}.${T}.state-title`)} sub={t(`${S}.${T}.state-sub`)} />
        <div className="cards">
          <Card title={t(`${S}.${K}.reason-title`)} titleSpace="x3" testId="reason-card">
            <RadioGroupField.Root value={reason} onValueChange={setReason} disabled={locked} data-testid="as-reasons">
              <RadioGroup.Root className="stack">
                {REASONS.map((r) => (
                  <RadioGroup.Item key={r} value={r} size="large" className="touch-row" disabled={locked} data-testid={`as-reason-${r}`}>
                    <RadioGroup.ItemHiddenInput />
                    <RadioGroup.ItemControl><RadioGroup.ItemIndicator /></RadioGroup.ItemControl>
                    <RadioGroup.ItemLabel>{t(`${S}.${K}.reason-${r}`)}</RadioGroup.ItemLabel>
                  </RadioGroup.Item>
                ))}
              </RadioGroup.Root>
            </RadioGroupField.Root>
          </Card>

          <Card testId="detail-card" label={t(`${S}.${K}.as-detail-label`)}>
            <Field.Root>
              <Field.Label>{t(`${S}.${K}.as-detail-label`)}</Field.Label>
              <TextField.Root size="large" variant="outline" value={text} onValueChange={setText} readOnly={locked} className={locked ? "name-field--saving" : undefined}>
                <TextField.Textarea placeholder={t(`${S}.${K}.as-detail-placeholder`)} readOnly={locked} data-testid="as-text-input" />
              </TextField.Root>
            </Field.Root>
          </Card>

          {/* 사진 카드 — 0/5 는 추가 칸 안 하나만(카드 머리 숫자 없음 · ui-38) */}
          <Card testId="photo-card" label={t(`${S}.${K}.as-photo-label`)}>
            <h2 className="card__title">{t(`${S}.${K}.as-photo-label`)}</h2>
            {draftPhotos.length > 0 ? (
              <>
                <div className="photos3" data-testid="as-draft-photos">
                  {draftPhotos.map((src, i) => (
                    <ImageFrame key={src} src={src} alt={t("common.alt.as-photo", { number: i + 1 })} ratio={1} borderRadius="r3" />
                  ))}
                </div>
                <p className="field-hint">{t(`${S}.${K}.as-photo-hint`)}</p>
              </>
            ) : (
              <PhotoPicker maxFiles={MAX_PHOTOS} hint={t(`${S}.${K}.as-photo-hint`)} onCountChange={setPhotos} testId="as-photo-upload" />
            )}
          </Card>

          <Card title={t(`${S}.${K}.as-schedule-title`)} testId="schedule-card">
            <p className="card__cap card__cap--flush card__cap--after-title">{t(`${S}.${K}.as-schedule-hint`)}</p>
            {slots.length > 0 ? (
              <ul className="slotlist" data-testid="as-slots">
                {slots.map((s) => (
                  <li key={`${s.date}-${s.ampm}`}>{slotLabel(s)}</li>
                ))}
              </ul>
            ) : null}
            <ActionButton
              variant="neutralWeak"
              size="medium"
              className="full"
              disabled={locked || slots.length >= MAX_SLOTS}
              data-testid="add-slot"
              onClick={() => {
                setSlotDraft(slots);
                setSlotOpen(true);
              }}
            >
              {t(`${S}.${K}.as-add-slot`)}
            </ActionButton>
            {/* 무료 · 유료 안내 — 제출 버튼 바로 위 · 카드 안 */}
            <div className="card__notice">
              <Callout.Root tone={paid ? "warning" : "neutral"} data-testid={paid ? "paid-visit-note" : "warranty-note"}>
                <Callout.Content>
                  <Callout.Title>{paid ? t(`${S}.${T}.paid-visit-note-title`) : t(`${S}.default.warranty-note-title`)}</Callout.Title>
                  <Callout.Description>{paid ? t(`${S}.${T}.paid-visit-note-description`, { amount: fee }) : t(`${S}.default.warranty-note-description`, { date: dateLabel(data.warrantyUntil) })}</Callout.Description>
                </Callout.Content>
              </Callout.Root>
            </div>
          </Card>

          {/* 방문비 · 결제 수단 · 전액 환불 안내 — 제출(결제) 버튼 바로 위 (wr-01 · pc-56) */}
          {paid ? (
            <Card testId="visit-fee-card" label={t(`${P}.visit-fee-label`)}>
              <AmountRows lines={[{ label: t(`${P}.visit-fee-label`), amount: fee }]} />
              {/* C-12 · P-08 — 방문비는 점검 비용 · 수리 · 부품비는 금액을 먼저 알리고 동의 뒤에만 */}
              <Sentences className="card__cap card__cap--flush card__cap--judge" testId="inspection-fee-note" text={t(`${P}.inspection-fee-note`)} />
              <PaymentMethodRow S={P} method={method} balance={balance} onChange={() => setMethodOpen(true)} />
              <div className="card__notice">
                <RefundInfo sentence={t(`${P}.visit-refund-note`, { amount: fee })} method={method} testId="visit-refund-amount" />
              </div>
            </Card>
          ) : null}
        </div>
      </main>

      <BottomActionArea>
        {locked ? (
          <SavingButton label={t(`${S}.paying.pay-progress`)} testId="pay-progress" />
        ) : (
          <>
            {!ready ? <p className="bottom-action-area__hint">{t(`${S}.${K}.submit-as-hint`)}</p> : null}
            <ActionButton
              variant="brandSolid"
              size="large"
              className="full"
              disabled={!ready}
              loading={busy}
              data-testid="submit-as"
              onClick={() => (paid ? onPay() : void submit())}
            >
              {t(`${S}.${K}.submit-as`, { amount: fee })}
            </ActionButton>
          </>
        )}
      </BottomActionArea>

      <PaymentMethodSheet S={P} open={methodOpen} onOpenChange={setMethodOpen} value={method} balance={balance} onSelect={onMethod} />

      <AppSheet
        open={slotOpen}
        onOpenChange={setSlotOpen}
        testId="as-slot-sheet"
        title={t(`${S}.${K}.as-slot-sheet-title`)}
        footer={
          <ActionButton
            variant="brandSolid"
            size="large"
            className="full"
            disabled={slotDraft.length === 0}
            data-testid="as-slot-confirm"
            onClick={() => {
              setSlots(slotDraft);
              setSlotOpen(false);
            }}
          >
            {t(`${S}.${K}.as-slot-sheet-confirm`)}
          </ActionButton>
        }
      >
        <SlotPicker
          slots={slotDraft}
          onChange={setSlotDraft}
          onOverLimit={() => undefined}
          labels={{
            disabledNote: t(`${U}.change-date-picker-note`),
            selected: t(`${U}.change-date-slots-label`),
            pickHint: t(`${U}.change-date-slot-pick-hint`),
            ampm: t(`${U}.change-date-ampm-label`),
            count: (count, max) => t(`${U}.change-date-slot-count`, { count, max }),
          }}
        />
      </AppSheet>

      <ConfirmDialog
        open={leaveOpen}
        onOpenChange={setLeaveOpen}
        testId="as-leave-dialog"
        title={t(`${S}.${K}.as-leave-dialog-title`)}
        description={t(`${S}.${K}.as-leave-dialog-description`)}
        dismissLabel={t(`${S}.${K}.as-leave-dialog-dismiss`)}
        confirmLabel={t(`${S}.${K}.as-leave-dialog-confirm`)}
        onConfirm={() => goBack("order-detail")}
      />
    </div>
  );
}

/* ───────── 접수 완료 (submitted) ───────── */
function Submitted() {
  return (
    <div className="page">
      <AppBar onBack={() => void navigate("order-detail")} />
      <main className="main">
        <Hero status="celebrate" celebrate title={t(`${S}.submitted.state-title`)} sub={t(`${S}.submitted.state-sub`)} />
        <div className="cards">
          <Card title={t(`${S}.submitted.next-steps-title`)} testId="next-steps-card">
            <div className="refund">
              <p>{t(`${S}.submitted.next-step-1`)}</p>
              <p>{t(`${S}.submitted.next-step-2`)}</p>
            </div>
          </Card>
        </div>
      </main>
      <BottomActionArea>
        <ActionButton variant="brandSolid" size="large" className="full" data-testid="back-to-order" onClick={() => void navigate("order-detail")}>
          {t(`${S}.submitted.back-to-order`)}
        </ActionButton>
      </BottomActionArea>
    </div>
  );
}

/* ───────── 보증 밖 접수 완료 (submitted-paid) — 결제한 방문비 · 결제 수단 · 환불 안내 ───────── */
function SubmittedPaid({ fee, method }: { fee: number; method: PayMethod }) {
  const R = `${S}.submitted-paid`;
  return (
    <div className="page">
      <AppBar onBack={() => void navigate("order-detail")} />
      <main className="main">
        <Hero status="celebrate" celebrate title={t(`${R}.state-title`)} sub={t(`${R}.state-sub`)} />
        <div className="cards">
          <Card testId="paid-summary-card" label={t(`${R}.paid-fee-label`)}>
            <AmountRows
              testId="paid-summary-rows"
              lines={[
                { label: t(`${R}.paid-method-label`), amount: t(`${P}.payment-method-${method}`) },
                { label: t(`${R}.paid-fee-label`), amount: won(fee) },
              ]}
            />
            <div className="card__notice">
              <RefundInfo sentence={t(`${R}.visit-refund-note`, { amount: won(fee) })} method={method} testId="visit-refund-amount" />
            </div>
          </Card>
          <Card title={t(`${R}.next-steps-title`)} testId="next-steps-card">
            <div className="refund">
              <p>{t(`${R}.next-step-1`)}</p>
              <p>{t(`${R}.next-step-2`)}</p>
            </div>
          </Card>
        </div>
      </main>
      <BottomActionArea>
        <ActionButton variant="brandSolid" size="large" className="full" data-testid="back-to-order" onClick={() => void navigate("order-detail")}>
          {t(`${R}.back-to-order`)}
        </ActionButton>
      </BottomActionArea>
    </div>
  );
}

/* ───────── 접수된 A/S 보기 (status) ───────── */
const STAGE_KEY = ["received", "assigned", "scheduled", "done"] as const;
function Status({ data }: { data: AsData }) {
  const stage = data.stage;
  const steps: [string, string, string, string] = [t("common.as.stage-received"), t("common.as.stage-assigned"), t("common.as.stage-scheduled"), t("common.as.stage-done")];
  return (
    <div className="page">
      <AppBar onBack={() => goBack("order-detail")} />
      <main className="main">
        <Hero file="as-repair" title={t(`${S}.status.state-title-${STAGE_KEY[stage]}`)} sub={t(`${S}.status.state-sub`)} />
        <div className="cards">
          <Card testId="as-stage-card" label={t(`${S}.status.state-title-${STAGE_KEY[stage]}`)}>
            {/* C-13 · P-09 — A/S 일정: 확정 방문 일시가 1순위 · 담당 기사님 (정해지기 전에는 방문 일정 조율 중) */}
            <div className="as-visit" data-testid="as-visit-card">
              <h3 className="as-visit__title">{t(`${S}.status.as-visit-title`)}</h3>
              {data.visit ? (
                <>
                  <p className="as-visit__datetime" data-testid="as-visit-datetime">
                    {slotLabel(data.visit.slot)}
                  </p>
                  <p className="as-visit__master" data-testid="as-master-name">
                    <span className="as-visit__k">{t(`${S}.status.as-master-label`)}</span>
                    <span className="as-visit__who">
                      <span className="as-visit__name">{data.visit.master}</span>
                      {data.visit.original ? (
                        <Badge tone="neutral" variant="weak" size="medium" data-testid="as-original-master-badge">
                          {t(`${S}.status.as-master-original-badge`)}
                        </Badge>
                      ) : null}
                    </span>
                  </p>
                  {data.visit.original ? null : <p className="as-visit__note">{t(`${S}.status.as-master-changed-note`)}</p>}
                </>
              ) : (
                <p className="as-visit__pending" data-testid="as-visit-pending">
                  {t(`${S}.status.as-visit-pending`)}
                </p>
              )}
            </div>
            <h2 className="card__title">{t(`${S}.status.stage-sentence-${STAGE_KEY[stage]}`)}</h2>
            <StageProgress steps={steps} current={stage} />
          </Card>
          <Card title={t(`${S}.status.content-title`)} testId="as-content-card">
            <InfoList
              testId="as-content-list"
              rows={[
                { key: "reason", label: t(`${S}.status.content-reason`), value: t(`${S}.default.reason-${data.content.reason}`) },
                { key: "text", label: t(`${S}.status.content-text`), value: data.content.text, wide: true },
                { key: "slots", label: t(`${S}.status.content-slots`), value: data.content.slots.map(slotLabel).join(", "), wide: true },
                ...(data.paidVisit ? [{ key: "paid-fee", label: t(`${S}.status.content-paid-fee`), value: won(data.paidVisitFee) }] : []),
              ]}
            />
            {data.paidVisit ? (
              <div className="card__notice">
                <RefundInfo sentence={t(`${S}.status.visit-refund-note`, { amount: won(data.paidVisitFee) })} method={data.method} testId="visit-refund-amount" />
              </div>
            ) : null}
            <p className="optlabel">{t(`${S}.status.content-photos`)}</p>
            <div className="photos3" data-testid="as-content-photos">
              {data.content.photos.map((src, i) => (
                <ImageFrame key={src} src={src} alt={t("common.alt.as-photo", { number: i + 1 })} ratio={1} borderRadius="r3" />
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
