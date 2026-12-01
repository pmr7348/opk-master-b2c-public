import { useState } from "react";
import { ActionButton, Badge, BottomSheet, Dialog, Icon, ImageFrame, InlineBanner, PrefixIcon } from "@seed-design/react";
import { AmountRows } from "../../components/custom/AmountRows/AmountRows.tsx";
import { MasterCard } from "../../components/custom/MasterCard/MasterCard.tsx";
import { StepProgress } from "../../components/custom/StepProgress/StepProgress.tsx";
import { api } from "../../lib/api.ts";
import { NO_ALT, t } from "../../lib/content.ts";
import { addDays, dateLabel, won } from "../../lib/format.ts";
import { IcChevron, IcPhone } from "../../lib/icons.tsx";
import { doorPhoto } from "../../lib/doorIcons.ts";
import { goBack, navigate } from "../../lib/router.ts";
import type { Order, OrderStatus, Slot } from "../../lib/types.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorScreen } from "../_common/ErrorBlock.tsx";
import { InfoList, type InfoRow } from "../_common/InfoList.tsx";
import { CardSkeleton, HeroSkeleton, LoadingMessage } from "../_common/Loading.tsx";
import { SheetHeader } from "../_common/SheetHeader.tsx";
import { SlotPicker } from "../_common/SlotPicker.tsx";
import { optionLabel } from "../_common/SummaryList.tsx";
import { CANCELABLE, WARN_LINE, WITH_MASTER, primaryOf, progress, scheduleFacts, statusCard, statusIconSrc } from "./status.ts";

const S = "screens.order-detail";
const DECLINE_KEY: Record<string, string> = { price: "price", design: "design", schedule: "schedule", other: "other" };

export default function OrderDetail() {
  const { resource, retry } = useResource<Order>("/api/orders/current");
  const bar = <AppBar onBack={() => goBack("measure-request")} />;

  if (resource.status === "loading") {
    return (
      <div className="page">
        {bar}
        <main className="main" data-testid="order-loading">
          <HeroSkeleton testId="status-skeleton" />
          <div className="cards">
            <CardSkeleton rows={4} testId="card-skeleton" />
            <CardSkeleton rows={3} />
            <CardSkeleton rows={3} />
            <LoadingMessage text={t(`${S}.loading.loading-message`)} />
          </div>
        </main>
      </div>
    );
  }
  if (resource.status === "error") {
    return <ErrorScreen bar={bar} title={t(`${S}.error.error-title`)} lines={[t(`${S}.error.error-description`)]} retryLabel={t(`${S}.error.retry`)} onRetry={retry} testId="retry" />;
  }
  return <Detail order={resource.data} reload={retry} bar={bar} />;
}

/** 취소 확인창 문구 키 — default 는 접두어 없음, 그 밖은 cancel-refund-dialog-{상태}-… */
const dialogKey = (status: OrderStatus, name: string) => (status === "default" ? `${S}.default.cancel-refund-dialog-${name}` : `${S}.${status}.cancel-refund-dialog-${status}-${name}`);

function Detail({ order, reload, bar }: { order: Order; reload: () => void; bar: React.ReactNode }) {
  const s = order.status;
  const [cancelOpen, setCancelOpen] = useState(false);
  const [dateOpen, setDateOpen] = useState(false);
  const [refundOpen, setRefundOpen] = useState(false);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [busy, setBusy] = useState(false);

  const head = statusCard(order);
  const prog = progress(order);
  const primary = primaryOf(s);
  const act = async (url: string, body?: unknown) => {
    setBusy(true);
    try {
      await api(url, { method: "POST", body: body ?? {} });
      setCancelOpen(false);
      setDateOpen(false);
      setRefundOpen(false);
      reload();
    } finally {
      setBusy(false);
    }
  };

  const goPrimary = () => {
    if (primary === "pay-measure-fee") void navigate("measure-payment");
    if (primary === "view-quote") void navigate("quote-checkout");
    if (primary === "start-completion-check") void navigate("completion-review");
  };

  /* 하단 행동 영역 — 주 버튼은 항상 화면 아래 (머리글 안이 아니다) */
  const actions = (() => {
    if (s === "unassigned-24h") {
      return (
        <>
          <ActionButton variant="brandSolid" size="large" className="full" data-testid="change-date" onClick={() => setDateOpen(true)}>
            {t(`${S}.unassigned-24h.change-date`)}
          </ActionButton>
          <ActionButton variant="neutralWeak" size="medium" className="full" data-testid="request-refund" onClick={() => setRefundOpen(true)}>
            {t(`${S}.unassigned-24h.request-refund`)}
          </ActionButton>
        </>
      );
    }
    if (!primary) return null;
    return (
      <ActionButton variant="brandSolid" size="large" className="full" data-testid={primary} onClick={goPrimary}>
        {primary === "call-master" ? <PrefixIcon svg={IcPhone} /> : null}
        {t(`${S}.${s}.${primary}`)}
      </ActionButton>
    );
  })();

  const requestRows: InfoRow[] = [
    { key: "door", label: t("common.request.label.door-type"), value: optionLabel("door-type", order.request.doorType), thumb: doorPhoto(order.request.doorType, order.request.doorPhotoSecond) },
    { key: "place", label: t("common.request.label.place"), value: optionLabel("place", order.request.place) },
    { key: "width", label: t("common.request.label.width"), value: optionLabel("width", order.request.width) },
    { key: "existing", label: t("common.request.label.existing-door"), value: optionLabel("existing-door", order.request.existingDoor) },
    { key: "address", label: t("common.request.label.address"), value: order.request.address, wide: true },
    { key: "photos", label: t("common.request.label.photos"), value: order.request.photos?.length ? t("common.request.photo-count", { n: order.request.photos.length }) : t("common.value.none"), dim: !order.request.photos?.length },
  ];
  if (order.request.memo) requestRows.push({ key: "memo", label: t("common.request.label.memo"), value: order.request.memo, wide: true });

  /* 결제 내역 */
  const refunded = s === "closed" && order.closed?.refund === "full";
  const feeStatus = refunded ? "refunded" : order.feePaid ? "paid" : "pending";
  const paymentLines = [
    { label: t("common.order.payment.measure-fee", { date: dateLabel(order.feeDate) }), amount: won(order.fee) },
    { label: t("common.order.payment.status"), amount: t(`common.order.payment.${feeStatus}`), accent: feeStatus === "paid" },
  ];
  if (order.construction) {
    paymentLines.push({ label: t("common.order.payment.construction", { date: dateLabel(order.construction.date) }), amount: won(order.construction.amount), accent: false });
    paymentLines.push({ label: t("common.order.payment.status"), amount: t("common.order.payment.paid"), accent: true });
  }
  const deductNote = s === "closed" ? null : order.construction ? t("common.order.payment.deduct-note-after", { amount: won(order.fee) }) : t("common.order.payment.deduct-note-before", { amount: won(order.fee) });

  /* 닫힘 이유 */
  const closed = order.closed;
  const reasonText = (() => {
    if (!closed) return "";
    const c = `${S}.closed`;
    if (closed.kind === "unpaid") return t(`${c}.closed-reason-unpaid`, { minutes: 30 });
    if (closed.kind === "expired") return t(`${c}.closed-reason-expired`, { date: dateLabel(order.quoteDue ?? order.feeDate) });
    return t(`${c}.closed-reason-${closed.kind}`);
  })();
  const refundText = closed ? (closed.refund === "full" ? t(`${S}.closed.closed-refund-full`, { amount: won(order.fee) }) : t(`${S}.closed.closed-refund-${closed.refund}`)) : "";

  const showCancel = CANCELABLE.includes(s);
  const showContact = true;
  const facts = scheduleFacts(order);
  const warnLine = WARN_LINE.includes(s);
  const chevron = (
    <span className="helprow__chevron" aria-hidden="true">
      <Icon svg={IcChevron} />
    </span>
  );

  return (
    <div className="page">
      {bar}
      <main className="main">
        {/* 상태 머리글 — 가운데 정렬: 아이콘 타일 → 배지 → 큰 제목 → 보조 한 줄 → 기한 · 결과 한 줄 */}
        <section className="hero" data-testid="status-header" aria-label={head.badge}>
          <img className="hero__icon3d" src={statusIconSrc(s)} alt={NO_ALT} width={256} height={256} data-testid="status-icon" />
          <Badge tone={head.tone === "neutral" ? "brand" : head.tone} variant="weak" size="medium" data-testid="status-badge">
            {head.badge}
          </Badge>
          <h1 className="h1" data-testid="status-title">
            {head.title}
          </h1>
          {head.lines[0] ? (
            <p className="lead" data-testid="status-line-1">
              {head.lines[0]}
            </p>
          ) : null}
          {head.lines[1] ? (
            <p className={warnLine ? "warnline" : "warnline warnline--neutral"} data-testid="status-line-2">
              {head.lines[1]}
            </p>
          ) : null}
          {head.meta ? (
            <p className="resultline" data-testid="status-meta">
              {head.meta}
            </p>
          ) : null}
        </section>

        {s === "issue-reported" ? (
          <div className="outer">
            <InlineBanner.Root variant="warningWeak" data-testid="dispute-banner">
              <InlineBanner.Content>
                <InlineBanner.Title>{t(`${S}.issue-reported.dispute-banner-title`)}</InlineBanner.Title>
                <InlineBanner.Description>{t(`${S}.issue-reported.dispute-banner-description`)}</InlineBanner.Description>
                <InlineBanner.Description>{t(`${S}.issue-reported.dispute-banner-contact`)}</InlineBanner.Description>
              </InlineBanner.Content>
            </InlineBanner.Root>
          </div>
        ) : null}

        <div className="cards">
          {s === "done" && order.installedPhotos?.length ? (
            <Card testId="installed-photos">
              <div className="photos photos--two">
                {order.installedPhotos.map((src) => (
                  <ImageFrame key={src} src={src} alt={NO_ALT} ratio={4 / 3} borderRadius="r3" />
                ))}
              </div>
            </Card>
          ) : null}

          <Card title={t("common.order.section.progress")} titleSpace="x5" testId="step-progress">
            <StepProgress phase="measure" title={prog.measure.title} steps={prog.measure.steps} />
            <StepProgress phase="build" title={prog.build.title} steps={prog.build.steps} locked={prog.build.locked} />
          </Card>

          {order.master && WITH_MASTER.includes(s) ? (
            <Card title={t("common.order.section.master")} titleSpace="x4" testId="master-section">
              <MasterCard name={order.master.name} company={order.master.company} rating={order.master.rating} reviews={order.master.reviews} showCall={primary !== "call-master"} callTestId={s === "schedule-confirmed" ? "call-master-in-card" : "master-call"} />
            </Card>
          ) : null}

          {s === "closed" && closed ? (
            <Card title={t(`${S}.closed.closed-reason-title`)} testId="closed-reason-card">
              <div data-testid="closed-reason">
                <div className="reason">
                  <p className="reason__p">{reasonText}</p>
                  {closed.kind === "declined" && closed.declineReason ? (
                    <p className="reason__p">{t(`${S}.closed.closed-reason-declined-detail`, { reason: t(`screens.quote-checkout.default.decline-reason-${DECLINE_KEY[closed.declineReason] ?? "other"}`) })}</p>
                  ) : null}
                </div>
                <div className="reason">
                  <h3 className="reason__h">{t(`${S}.closed.closed-refund-title`)}</h3>
                  <p className="reason__p">{refundText}</p>
                </div>
              </div>
            </Card>
          ) : (
            <Card title={t("common.order.section.schedule")} testId="schedule-card">
              <div className="facts" data-testid="schedule-list">
                {facts.map((f) => (
                  <div className="fact" key={f.key} data-tone={f.tone} data-testid={`schedule-${f.key}`}>
                    <span className="fact__k">{f.label}</span>
                    <span className="fact__v">{f.value}</span>
                    <span className="fact__sub">{f.sub}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}

          <Card title={t("common.order.section.request")} testId="request-card">
            <InfoList rows={requestRows} testId="request-list" />
            {order.request.photos?.length ? (
              <div className="photos">
                {order.request.photos.map((src) => (
                  <ImageFrame key={src} src={src} alt={NO_ALT} ratio={4 / 3} borderRadius="r3" />
                ))}
              </div>
            ) : null}
          </Card>

          <Card title={t("common.order.section.payment")} testId="payment-card">
            <AmountRows lines={paymentLines} testId="payment-list" />
            {deductNote ? <p className="card__cap card__cap--x2">{deductNote}</p> : null}
          </Card>

          {s === "done" && order.review ? (
            <Card title={t(`${S}.done.my-review-title`)} testId="my-review-card">
              <div className="stack stack--x2" data-testid="my-review">
                <p className="card__text">{t(`${S}.done.my-review-stars`, { stars: order.review.stars })}</p>
                {order.review.showcase ? <p className="card__text card__text--muted">{t(`${S}.done.my-review-showcase`)}</p> : null}
              </div>
            </Card>
          ) : null}

          {showCancel || showContact ? (
            <Card thin label={t("common.order.contact")} testId="help-card">
              {showContact ? (
                <button type="button" className="helprow" data-testid="contact-support">
                  <span>{t("common.order.contact")}</span>
                  {chevron}
                </button>
              ) : null}
              {showCancel ? (
                <button type="button" className="helprow" data-testid="cancel-order" onClick={() => setCancelOpen(true)}>
                  <span>{t("common.order.cancel")}</span>
                  {chevron}
                </button>
              ) : null}
            </Card>
          ) : null}
        </div>
        <p className="orderno" data-testid="order-number">
          {t("common.order.number", { number: order.number })}
        </p>
      </main>

      {actions ? <BottomActionArea>{actions}</BottomActionArea> : null}

      {/* 주문 취소 확인창 — 지금 상태 기준 환불 금액을 먼저 보여 준다 */}
      {showCancel ? (
        <Dialog.Root open={cancelOpen} onOpenChange={setCancelOpen}>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content className="dialog-opk" data-testid="cancel-refund-dialog">
              <Dialog.Header>
                <Dialog.Title>{t(dialogKey(s, "title"))}</Dialog.Title>
                <Dialog.Description>
                  {s === "measure-scheduled" && order.visitDayCancel
                    ? t(dialogKey(s, "description-visit-day"))
                    : t(dialogKey(s, "description"), { date: order.measureSlot ? dateLabel(addDays(order.measureSlot.date, -1)) : "" })}
                </Dialog.Description>
              </Dialog.Header>
              <div className="dialog-body">
                {order.cancelRefund !== null ? (
                  <div className="dialog-amount">
                    <AmountRows lines={[{ label: t(dialogKey(s, "amount-label")), amount: won(order.cancelRefund) }]} testId="cancel-refund-amount" />
                  </div>
                ) : null}
                {s === "measure-scheduled" ? <p className="dialog-note">{t(dialogKey(s, "rule"))}</p> : null}
                {s === "production" || s === "schedule-confirmed" ? (
                  <p className="dialog-note" data-testid="cancel-refund-help">
                    {t(dialogKey(s, "help"))}
                  </p>
                ) : null}
                <p className="dialog-note dialog-note--warn">{t(dialogKey(s, "note"))}</p>
              </div>
              <Dialog.Footer>
                <div className="dialog-footer-pair">
                  <ActionButton variant="neutralWeak" size="large" data-testid="cancel-refund-dismiss" onClick={() => setCancelOpen(false)}>
                    {t(dialogKey(s, "dismiss"))}
                  </ActionButton>
                  <ActionButton variant="criticalSolid" size="large" loading={busy} data-testid="cancel-refund-confirm" onClick={() => void act("/api/orders/current/cancel")}>
                    {t(dialogKey(s, "confirm"))}
                  </ActionButton>
                </div>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog.Positioner>
        </Dialog.Root>
      ) : null}

      {/* 미배정 24시간 — 날짜 변경 시트 · 환불 확인창 */}
      {s === "unassigned-24h" ? (
        <>
          <BottomSheet.Root open={dateOpen} onOpenChange={setDateOpen}>
            <BottomSheet.Backdrop />
            <BottomSheet.Positioner>
              <BottomSheet.Content className="sheet-opk" data-testid="change-date-sheet">
                <SheetHeader title={t(`${S}.unassigned-24h.change-date-sheet-title`)} description={t(`${S}.unassigned-24h.change-date-sheet-description`)} />
                <BottomSheet.Body>
                  <div className="sheet-body" data-testid="change-date-picker">
                    <SlotPicker
                      slots={slots}
                      onChange={setSlots}
                      onOverLimit={() => undefined}
                      labels={{
                        disabledNote: t(`${S}.unassigned-24h.change-date-picker-note`),
                        selected: t(`${S}.unassigned-24h.change-date-slots-label`),
                        pickHint: t(`${S}.unassigned-24h.change-date-slot-pick-hint`),
                        ampm: t(`${S}.unassigned-24h.change-date-ampm-label`),
                        count: (count, max) => t(`${S}.unassigned-24h.change-date-slot-count`, { count, max }),
                      }}
                    />
                  </div>
                </BottomSheet.Body>
                <BottomSheet.Footer>
                  <div className="sheet-footer">
                    <ActionButton variant="brandSolid" size="large" className="full" disabled={slots.length === 0} loading={busy} data-testid="change-date-submit" onClick={() => void act("/api/orders/current/reschedule", { slots })}>
                      {t(`${S}.unassigned-24h.change-date-submit`)}
                    </ActionButton>
                  </div>
                </BottomSheet.Footer>
              </BottomSheet.Content>
            </BottomSheet.Positioner>
          </BottomSheet.Root>

          <Dialog.Root open={refundOpen} onOpenChange={setRefundOpen}>
            <Dialog.Backdrop />
            <Dialog.Positioner>
              <Dialog.Content className="dialog-opk" data-testid="refund-confirm-dialog">
                <Dialog.Header>
                  <Dialog.Title>{t(`${S}.unassigned-24h.refund-confirm-dialog-title`)}</Dialog.Title>
                  <Dialog.Description>{t(`${S}.unassigned-24h.refund-confirm-dialog-description`)}</Dialog.Description>
                </Dialog.Header>
                <div className="dialog-body">
                  <div className="dialog-amount">
                    <AmountRows lines={[{ label: t(`${S}.unassigned-24h.refund-confirm-dialog-amount-label`), amount: won(order.fee) }]} />
                  </div>
                  <p className="dialog-note dialog-note--warn">{t(`${S}.unassigned-24h.refund-confirm-dialog-note`)}</p>
                </div>
                <Dialog.Footer>
                  <div className="dialog-footer-pair">
                    <ActionButton variant="neutralWeak" size="large" onClick={() => setRefundOpen(false)}>
                      {t(`${S}.unassigned-24h.refund-confirm-dialog-dismiss`)}
                    </ActionButton>
                    <ActionButton variant="criticalSolid" size="large" loading={busy} onClick={() => void act("/api/orders/current/refund")}>
                      {t(`${S}.unassigned-24h.refund-confirm-dialog-confirm`)}
                    </ActionButton>
                  </div>
                </Dialog.Footer>
              </Dialog.Content>
            </Dialog.Positioner>
          </Dialog.Root>
        </>
      ) : null}
    </div>
  );
}
