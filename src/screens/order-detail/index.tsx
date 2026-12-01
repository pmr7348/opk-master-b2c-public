import { useState } from "react";
import { Sentences } from "../_common/Sentences.tsx";
import { ActionButton, Badge, BottomSheet, Box, Callout, Dialog, Icon, ImageFrame, InlineBanner, PrefixIcon, Skeleton } from "@seed-design/react";
import { AmountRows } from "../../components/custom/AmountRows/AmountRows.tsx";
import { MasterCard } from "../../components/custom/MasterCard/MasterCard.tsx";
import { StepProgress } from "../../components/custom/StepProgress/StepProgress.tsx";
import { api } from "../../lib/api.ts";
import { NO_ALT, has, t } from "../../lib/content.ts";
import { addDays, addYear, dateLabel, dateTimeLabel, slotLabel, won } from "../../lib/format.ts";
import { IcChevron, IcPhone } from "../../lib/icons.tsx";
import { doorPhoto } from "../../lib/doorIcons.ts";
import { goBack, navigate } from "../../lib/router.ts";
import { parseInstant } from "../../lib/kst.ts";
import { cancelDeadlineOf, cancelPlanOf } from "../../lib/refund.ts";
import { useAction } from "../../lib/useAction.ts";
import { useServerClock } from "../../lib/useServerClock.ts";
import { SHORT_SCREEN, useMediaQuery } from "../../lib/useMediaQuery.ts";
import type { Order, OrderStatus, Slot } from "../../lib/types.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorScreen } from "../_common/ErrorBlock.tsx";
import { ConfirmDialog, Icon3d, useFailToast, useToast } from "../_common/kit.tsx";
import { RefundInfo, RefundNone } from "../_common/RefundInfo.tsx";
import { CustomerSupportSheet } from "../_common/SupportSheet.tsx";
import { StarRating } from "../../components/custom/StarRating/StarRating.tsx";
import { StageProgress } from "../../components/custom/StageProgress/StageProgress.tsx";
import { InfoList, type InfoRow } from "../_common/InfoList.tsx";
import { Bar, HeroSkeleton, LoadingMessage } from "../_common/Loading.tsx";
import { SheetHeader } from "../_common/SheetHeader.tsx";
import { SlotPicker } from "../_common/SlotPicker.tsx";
import { optionLabel } from "../_common/SummaryList.tsx";
import { Celebrate } from "../_common/Celebrate.tsx";
import { CANCELABLE, WARN_LINE, WITH_MASTER, contentState, primaryOf, progress, scheduleFacts, screenPrimaryOf, statusCard, statusIconSrc } from "./status.ts";
import { InstallSheets } from "./InstallSheets.tsx";
import { WarrantySheet } from "./WarrantySheet.tsx";

const S = "screens.order-detail";
const DECLINE_KEY: Record<string, string> = { price: "price", design: "design", schedule: "schedule", other: "other" };

export default function OrderDetail() {
  const { resource, retry } = useResource<Order>("/api/orders/current");
  const bar = <AppBar onBack={() => goBack("home")} />;

  if (resource.status === "loading") {
    return (
      <div className="page">
        {bar}
        <main className="main" data-testid="order-loading">
          {/* 실제 배치 그대로(§20.3 ui-13): 상태 머리글 → 진행 카드(막대 5칸 두 묶음) → 일정 카드(2×2 칸) → 의뢰 내용 카드(행 + 사진 2) → 결제 카드 → 도움 행 카드 → 하단 행동 영역 */}
          <HeroSkeleton testId="status-skeleton" subLines={2} />
          <div className="cards">
            <div className="card" aria-hidden="true" data-testid="card-skeleton">
              <div className="skel-gap-x5">
                <Bar className="card__title" w={3} lh="t7" />
                {[0, 1].map((g) => (
                  <div className="skel-gap-x3" key={g}>
                    <Bar w={4} lh="t5" />
                    <div className="skel-stepbars">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Skeleton key={i} height="x2" radius="full" tone="neutral" />
                      ))}
                    </div>
                    <div className="skel-stepbars skel-stepnames">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Skeleton key={i} height="lineHeight.t4" radius="8" tone="neutral" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="card" aria-hidden="true">
              <div className="skel-gap-x3">
                <Bar className="card__title" w={3} lh="t7" />
                <div className="skel-tiles">
                  {[0, 1, 2, 3].map((i) => (
                    <Skeleton key={i} className="skel-h-x24" radius="16" tone="neutral" />
                  ))}
                </div>
              </div>
            </div>
            <div className="card" aria-hidden="true">
              <div className="skel-gap-x3">
                <Bar className="card__title" w={3} lh="t7" />
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <div className="skel-split" key={i}>
                    <Bar w={2} lh="t5" />
                    <Bar w={4} lh="t5" />
                  </div>
                ))}
                <div className="photos photos--two">
                  {[0, 1].map((i) => (
                    <Skeleton key={i} className="skel-ratio-43" radius="16" tone="neutral" />
                  ))}
                </div>
              </div>
            </div>
            <div className="card" aria-hidden="true">
              <div className="skel-gap-x3">
                <Bar className="card__title" w={3} lh="t7" />
                {[0, 1, 2].map((i) => (
                  <div className="skel-split skel-amountrow" key={i}>
                    <Bar w={3} lh="t5" />
                    <Bar w={2} lh="t5" />
                  </div>
                ))}
              </div>
            </div>
            <div className="card card--thin" aria-hidden="true">
              {[0, 1].map((i) => (
                <div className="skel-split skel-menurow" key={i}>
                  <Bar w={4} lh="t5" />
                  <Skeleton width="x5" height="x5" radius="full" tone="neutral" />
                </div>
              ))}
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
  return <Detail order={resource.data} reload={retry} bar={bar} />;
}

/** 취소 확인창 문구 키 — default 는 접두어 없음, 그 밖은 cancel-refund-dialog-{상태}-… */
const dialogKey = (status: OrderStatus, name: string, notifOff = false) => (notifOff ? `${S}.default-notif-off.cancel-refund-dialog-${name}` : status === "default" ? `${S}.default.cancel-refund-dialog-${name}` : `${S}.${status}.cancel-refund-dialog-${status}-${name}`);

function Detail({ order, reload, bar }: { order: Order; reload: () => void; bar: React.ReactNode }) {
  const s = order.status;
  const [cancelOpen, setCancelOpen] = useState(false);
  const [dateOpen, setDateOpen] = useState(false);
  const [refundOpen, setRefundOpen] = useState(false);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [cancelError, setCancelError] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const support = () => setSupportOpen(true);
  const [unpublishOpen, setUnpublishOpen] = useState(false);
  const [installOpen, setInstallOpen] = useState(false);
  const [changeOpen, setChangeOpen] = useState(false);
  const [warrantyOpen, setWarrantyOpen] = useState(false);
  const [stars, setStars] = useState(0);
  const short = useMediaQuery(SHORT_SCREEN);
  const toast = useToast();
  const failed = useFailToast();
  const cs = contentState(order);
  const review = order.review;
  // 시공 대금 취소 마감 — 서버 시각 기준으로 지금을 재고, 마감이 지나는 순간 한 번 다시 그린다 (lib/refund.ts)
  const deadlineMs = order.construction ? parseInstant(cancelDeadlineOf(order.construction.paidAt)).getTime() : undefined;
  const clock = useServerClock(order.serverNow, deadlineMs === undefined ? [] : [deadlineMs]);
  const unpublishAction = useAction(
    async () => {
      await api("/api/reviews/unpublish", { method: "POST", body: {} });
      setUnpublishOpen(false);
      toast(t(`${S}.${cs}.unpublished-toast`), "unpublished-toast");
      reload();
    },
    () => failed({ key: has(`${S}.${cs}.unpublish-error`) ? `${S}.${cs}.unpublish-error` : undefined, onRetry: () => void unpublishAction.run() }),
  );

  const head = statusCard(order);
  // LQ-056 — 머리글에서 뺀 「할 일 없음」류 보조 문장은 첫 카드 안 한 줄로 (키가 있는 6상태만)
  const firstNote = has(`${S}.${cs}.first-card-note`) ? t(`${S}.${cs}.first-card-note`, { weeks: order.weeks ?? 3 }) : undefined;
  const prog = progress(order);
  const primary = primaryOf(s);
  const screenPrimary = screenPrimaryOf(s);
  const matching = s === "default"; // 기사 찾는 중 — 안내 묶음 + [홈으로] 주 버튼
  const notifOff = matching && !!order.notifOff;
  const dk = (name: string) => dialogKey(s, name, notifOff);
  const enableAction = useAction(
    async () => {
      await api("/api/orders/current/notifications", { method: "POST", body: {} });
      reload();
    },
    () => failed({ key: has(`${S}.${cs}.enable-notifications-error`) ? `${S}.${cs}.enable-notifications-error` : undefined, onRetry: () => void enableAction.run() }),
  );
  // 취소 · 일정 변경 · 환불 신청 — 취소 확인창은 창 안 Callout 으로, 그 밖은 토스트로 알린다 (실패해도 주문 상태는 그대로)
  const act = useAction<[url: string, body?: unknown]>(
    async (url, body) => {
      await api(url, { method: "POST", body: body ?? {} });
      setCancelOpen(false);
      setDateOpen(false);
      setRefundOpen(false);
      reload();
    },
    (_error, url, body) => (url.endsWith("/cancel") ? setCancelError(true) : failed({ onRetry: () => void act.run(url, body) })),
  );
  const busy = act.busy;
  // A/S 화면으로 가기 전 단계 고르기 — 두 번 눌려도 한 번만
  const goAs = useAction(
    async (phase: string) => {
      await api("/api/as/select", { method: "POST", body: { phase } });
      await navigate("as-request");
    },
    (_error, phase) => failed({ onRetry: () => void goAs.run(phase) }),
  );

  const goPrimary = () => {
    if (primary === "pay-measure-fee") void navigate("measure-payment");
    if (primary === "view-quote") void navigate("quote-checkout");
    if (primary === "start-completion-check") void navigate("completion-review");
    if (primary === "call-master") void navigate("masked-call");
  };

  /* 하단 행동 영역 — 주 버튼은 항상 화면 아래 (머리글 안이 아니다) */
  const actions = (() => {
    if (s === "unassigned-24h") {
      return (
        <>
          <ActionButton variant="brandSolid" size="large" className="full" data-testid="change-date" onClick={() => setDateOpen(true)}>
            {t(`${S}.unassigned-24h.change-date`)}
          </ActionButton>
          <ActionButton variant="neutralWeak" size="large" className="full" data-testid="request-refund" onClick={() => setRefundOpen(true)}>
            {t(`${S}.unassigned-24h.request-refund`)}
          </ActionButton>
        </>
      );
    }
    if (matching) {
      const home = (variant: "brandSolid" | "neutralWeak") => (
        <ActionButton variant={variant} size="large" className="full" data-testid="go-home" onClick={() => void navigate("home")}>
          {t(`${S}.${cs}.go-home`)}
        </ActionButton>
      );
      return notifOff ? (
        <>
          <ActionButton variant="brandSolid" size="large" className="full" loading={enableAction.busy} data-testid="enable-notifications" onClick={() => void enableAction.run()}>
            {t(`${S}.${cs}.enable-notifications`)}
          </ActionButton>
          {home("neutralWeak")}
        </>
      ) : (
        home("brandSolid")
      );
    }
    if (screenPrimary === "pick-install-slot") {
      return (
        <ActionButton variant="brandSolid" size="large" className="full" data-testid="pick-install-slot" onClick={() => setInstallOpen(true)}>
          {t(`${S}.schedule-pick.pick-install-slot`)}
        </ActionButton>
      );
    }
    if (!primary) return null;
    return (
      <ActionButton variant="brandSolid" size="large" className="full" data-testid={primary} onClick={goPrimary}>
        {primary === "call-master" ? <PrefixIcon svg={IcPhone} /> : null}
        {t(`${S}.${s}.${primary}`, { amount: won(order.fee) })}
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
  const refunded = s === "cancelled" && order.closed?.refund === "full";
  const feeStatus = refunded ? "refunded" : order.feePaid ? "paid" : "pending";
  // 결제 수단을 항목 설명 줄로 함께 보인다 — 환불 받는 곳과 같은 말 (B-10 · C-06)
  const methodLabel = (m: "card" | "wallet") => t(`common.order.payment.method-${m}`);
  const paymentLines: { label: string; amount: string; accent?: boolean; desc?: string }[] = [
    { label: t("common.order.payment.measure-fee", { date: dateLabel(order.feeDate) }), amount: won(order.fee), desc: order.feePaid ? methodLabel(order.feeMethod ?? "card") : undefined },
    { label: t("common.order.payment.status"), amount: t(`common.order.payment.${feeStatus}`), accent: feeStatus === "paid" },
  ];
  if (order.construction) {
    paymentLines.push({ label: t("common.order.payment.construction", { date: dateLabel(order.construction.date) }), amount: won(order.construction.amount), accent: false, desc: methodLabel(order.constructionMethod ?? "card") });
    // 시공 대금을 낸 뒤 취소했으면 환불 결과(전액 · 일부)가 상태 줄이 된다
    const constructionRefund = order.closed?.refund === "construction-full" ? "refunded" : order.closed?.refund === "construction-partial" ? "partial-refunded" : null;
    paymentLines.push({
      label: t("common.order.payment.status"),
      amount: constructionRefund ? t(`${S}.closed.closed-payment-status-${constructionRefund}`) : t("common.order.payment.paid"),
      accent: !constructionRefund,
    });
  }
  const deductNote = s === "closed" || s === "cancelled" ? null : order.construction ? t("common.order.payment.deduct-note-after", { amount: won(order.fee) }) : t("common.order.payment.deduct-note-before", { amount: won(order.fee) });

  /* 닫힘 이유 (실측 종료 closed) · 취소 이유 (취소됨 cancelled) */
  const closed = order.closed;
  const feeMethod = order.feeMethod ?? "card";
  const reasonText = (() => {
    if (!closed) return "";
    if (s === "cancelled") {
      const c = `${S}.cancelled`;
      if (closed.kind === "unpaid") return t(`${c}.cancel-reason-unpaid`, { minutes: 30 });
      return t(`${c}.cancel-reason-${closed.kind === "unassigned" ? "unassigned" : "canceled"}`);
    }
    const c = `${S}.closed`;
    if (closed.kind === "expired") return t(`${c}.closed-reason-expired`, { date: dateLabel(order.quoteDue ?? order.feeDate) });
    return t(`${c}.closed-reason-${closed.kind}`);
  })();
  // 시공 대금 환불(전액 · 부분)은 취소 확인창에 보인 금액(closed.refundAmount) 그대로
  const refundPaid = closed?.refundAmount ?? order.construction?.amount ?? 0;
  const refundText = closed
    ? closed.refund === "full"
      ? t(`${S}.closed.closed-refund-full`, { amount: won(order.fee) })
      : closed.refund === "construction-full" || closed.refund === "construction-partial"
        ? t(`${S}.closed.closed-refund-${closed.refund}`, { amount: won(refundPaid) })
        : t(`${S}.closed.closed-refund-${closed.refund}`)
    : "";

  // 후기 카드 문구 키 — 시공 완료는 상태별 키 하나, A/S 접수는 공개 상태 접미어(-pending · -published · -private)
  const rvKey = (base: string) => (has(`${S}.${cs}.${base}`) ? `${S}.${cs}.${base}` : `${S}.${cs}.${base}-${review?.visibility ?? "published"}`);
  const showCancel = CANCELABLE.includes(s);
  // 환불 종류 · 마감 · 금액은 한 함수(cancelPlanOf)에서 — 확인창 · 제작 중 카드 · 목업 서버가 같은 값을 쓴다
  const plan = order.construction && order.cancelPlan && !closed ? cancelPlanOf(order.construction, order.cancelPlan, clock()) : null;
  const isAfterDone = s === "done" || s === "as-requested";
  const change = order.scheduleChange;
  // 변경 마감(시공 2일 전)이 지났거나 기사님 답이 없어 마감된 경우 [일정 바꾸기]를 두지 않는다
  const canChange = !change || change.result === "changed" || change.result === "declined";
  const contactMaster = (
    <ActionButton variant="neutralWeak" size="medium" className="full change-notes__contact" data-testid="contact-master" onClick={() => void navigate("chat")}>
      {t(`${S}.schedule-confirmed.contact-master`)}
    </ActionButton>
  );
  const showContact = true;
  const facts = scheduleFacts(order);
  const warnLine = WARN_LINE.includes(s);
  const chevron = (
    <span className="helprow__chevron" aria-hidden="true">
      <Icon svg={IcChevron} />
    </span>
  );

  /** C-09 · W-03 — 후기를 쓰지 않은 시공 완료: 별점을 바로 누르거나 [후기 남기기]. 높이 640 이하(§23.7)는 머리글 바로 아래 첫 카드로 — 렌더 순서를 바꾼다 */
  const reviewPrompt =
    s === "done" && !review?.visibility ? (
            <Card title={t(`${S}.done.review-prompt-title`)} testId="review-prompt-card">
              <p className="card__cap card__cap--flush card__cap--after-title">{t(`${S}.done.review-prompt-description`)}</p>
              <div className="review-prompt__stars">
                <StarRating
                  value={stars}
                  onChange={setStars}
                  hideLabel
                  labels={[1, 2, 3, 4, 5].map((n) => t(`${S}.done.review-prompt-stars-aria`, { stars: n }))}
                  groupLabel={t(`${S}.done.review-prompt-title`)}
                />
              </div>
              <ActionButton variant="brandSolid" size="large" className="full" data-testid="write-review" onClick={() => void navigate("completion-review", { review: true, stars })}>
                {t(`${S}.done.write-review`)}
              </ActionButton>
            </Card>
    ) : null;

  return (
    <div className="page">
      {bar}
      <main className="main">
        {/* 상태 머리글 — 가운데 정렬: 아이콘 타일 → 배지 → 큰 제목 → 보조 한 줄 → 기한 · 결과 한 줄 */}
        <section className="hero" data-testid="status-header" aria-label={head.title} data-mo={s === "cancelled" || s === "closed" ? undefined : s === "done" || s === "as-requested" ? "celebrate" : "pop"} data-still={s === "cancelled" || s === "closed" ? "" : undefined}>
          {s === "done" || s === "as-requested" ? (
            <Celebrate video={s === "done"} src={statusIconSrc(s)} size={64} className="hero__icon3d" testId="status-icon" />
          ) : (
            <img className="hero__icon3d" src={statusIconSrc(s)} alt={NO_ALT} width={256} height={256} data-testid="status-icon" />
          )}
          <Badge tone={s === "cancelled" ? "neutral" : head.tone === "neutral" || head.tone === "positive" ? "positive" : head.tone} variant={s === "cancelled" ? "outline" : "weak"} size="large" data-testid="status-badge">
            {head.badge}
          </Badge>
          <h1 className="h1" data-testid="status-title">
            {head.title}
          </h1>
          {!matching && head.lines[0] ? (
            <Sentences className="lead" testId="status-line-1" text={head.lines[0]} />
          ) : null}
          {head.lines[1] ? (
            <p className={warnLine ? "warnline" : "warnline warnline--neutral"} data-testid="status-line-2">
              {head.lines[1]}
            </p>
          ) : null}
          {/* 셋째 줄은 한 역할 · 한 모양 (t5 중간, 색만 구분) — 본문 검정 줄을 두지 않는다 (ui-09) */}
          {head.meta && s !== "schedule-change-requested" ? (
            <p className="warnline warnline--neutral" data-testid="status-meta">
              {head.meta}
            </p>
          ) : null}
          {/* C-04 · P-05 — 일정 줄 아래 가운데 보조 [일정 바꾸기] + 마감 한 줄 (주 행동이 아니다) */}
          {s === "schedule-confirmed" && canChange ? (
            <div className="hero__change" data-testid="change-install-area">
              <ActionButton
                variant="ghost"
                size="medium"
                color="fg.brandContrast"
                className="hero__change-btn"
                data-testid="change-install-date"
                onClick={() => setChangeOpen(true)}
              >
                {t(`${S}.schedule-confirmed.change-install-date`)}
                <Icon svg={IcChevron} size="x4" aria-hidden="true" />
              </ActionButton>
              <p className="hero__change-note" data-testid="change-deadline-note">
                {t(`${S}.schedule-confirmed.change-deadline-line`)}
              </p>
            </div>
          ) : null}
        </section>

        {/* 일정 변경 결과 노트 — 머리글 바로 아래 같은 자리 · 한 번에 하나 (수락 · 불가 · 무응답 · 마감 지남) */}
        {s === "schedule-confirmed" && change ? (
          <div className="outer change-notes" data-testid="change-notes">
            {change.result === "changed" ? (
              <Callout.Root tone="positive" data-testid="schedule-changed-note">
                <Callout.Content>
                  <Callout.Title>{t(`${S}.schedule-confirmed.schedule-changed-title`)}</Callout.Title>
                  <Callout.Description>
                    {t(`${S}.schedule-confirmed.schedule-changed-detail`, { from: change.from ? slotLabel(change.from) : "", to: change.to ? slotLabel(change.to) : "" })}
                  </Callout.Description>
                </Callout.Content>
              </Callout.Root>
            ) : change.result === "declined" ? (
              <>
              <Callout.Root tone="warning" data-testid="change-declined-note">
                <Callout.Content>
                  <Callout.Title>{t(`${S}.schedule-confirmed.change-declined-title`)}</Callout.Title>
                  <Callout.Description>{change.reason}</Callout.Description>
                  <Callout.Description>{t(`${S}.schedule-confirmed.change-declined-keep`)}</Callout.Description>
                </Callout.Content>
              </Callout.Root>
              {contactMaster}
              </>
            ) : (
              /* 무응답 · 마감 지남 — 중립 안내는 흰 카드 안에서만 (바탕과 같은 면 금지 rv-115) */
              <Card testId={change.result === "no-reply" ? "change-no-reply-card" : "change-closed-card"} label={t(`${S}.schedule-confirmed.${change.result === "no-reply" ? "change-no-reply-note" : "change-closed-note"}`)}>
                <Callout.Root tone="neutral" data-testid={change.result === "no-reply" ? "change-no-reply-note" : "change-closed-note"}>
                  <Callout.Content>
                    <Callout.Description>{t(`${S}.schedule-confirmed.${change.result === "no-reply" ? "change-no-reply-note" : "change-closed-note"}`)}</Callout.Description>
                  </Callout.Content>
                </Callout.Root>
                {contactMaster}
              </Card>
            )}
          </div>
        ) : null}

        {/* 일정 변경 요청 중 배너 — 기존 확정 일정 + 확정 전까지 기존 일정이 유효하다는 한 줄 (확정 일정이 없는 변형은 머리글이 말한다) */}
        {s === "schedule-change-requested" && order.changeRequest?.from ? (
          <div className="outer">
            <InlineBanner.Root variant="informativeWeak" data-testid="change-request-banner">
              <InlineBanner.Content>
                <InlineBanner.Title>
                  {t(`${S}.schedule-change-requested.existing-schedule-label`)} {slotLabel(order.changeRequest.from)}
                </InlineBanner.Title>
                <InlineBanner.Description>{t(`${S}.schedule-change-requested.status-meta`)}</InlineBanner.Description>
              </InlineBanner.Content>
            </InlineBanner.Root>
          </div>
        ) : null}

        {matching ? (
          <div className="outer match-guide" data-testid="match-guide">
            {notifOff ? (
              <Callout.Root tone="warning" data-testid="notif-off-notice">
                <Callout.Content>
                  <Callout.Description>{t(`${S}.${cs}.notif-off-notice`)}</Callout.Description>
                </Callout.Content>
              </Callout.Root>
            ) : null}
            <div className="match-notice-group" data-testid="match-notice-group">
              <p className="match-wait" data-testid="match-wait-notice">
                {t(`${S}.${cs}.match-wait-notice`)}
              </p>
            </div>
          </div>
        ) : null}

        {s === "issue-reported" ? (
          <div className="outer">
            <InlineBanner.Root variant="warningWeak" data-testid="dispute-banner">
              <InlineBanner.Content>
                <InlineBanner.Title>{t(`${S}.issue-reported.dispute-banner-title`)}</InlineBanner.Title>
                <InlineBanner.Description>{t(`${S}.issue-reported.dispute-banner-description`)}</InlineBanner.Description>
                <InlineBanner.Description>{t(`${S}.issue-reported.dispute-banner-contact`)}</InlineBanner.Description>
                {order.revisit ? <InlineBanner.Description data-testid="dispute-banner-revisit">{t(`${S}.issue-reported.dispute-banner-revisit`, { date: dateLabel(order.revisit.date) })}</InlineBanner.Description> : null}
                <ActionButton variant="neutralOutline" size="small" className="dispute-banner__btn" data-testid="view-issue-result" onClick={() => void navigate("issue-result")}>
                  {t(`${S}.issue-reported.view-issue-result`)}
                </ActionButton>
              </InlineBanner.Content>
            </InlineBanner.Root>
          </div>
        ) : null}

        <div className="cards">
          {short ? reviewPrompt : null}
          {/* C-01 · S-03 · P-04 — 제품 준비 중: 시공일을 누가 어떻게 정하는지 · 예상 시공 시기 · 전액 취소 기한 */}
          {s === "production" ? (
            <Card testId="production-info-card" note={firstNote} label={t(`${S}.production.install-eta-note`, { weeks: order.weeks ?? 3 })}>
              <div className="payinfo">
                <p className="payinfo__main" data-testid="install-eta-note">
                  {t(`${S}.production.install-eta-note`, { weeks: order.weeks ?? 3 })}
                </p>
                <Sentences className="payinfo__sub" testId="install-decide-note" text={t(`${S}.production.install-decide-note`)} />
                {plan?.kind === "full-24h" ? (
                  <Sentences className="payinfo__sub" testId="cancel-deadline-line" text={t(`${S}.production.cancel-deadline-line`, { date: dateTimeLabel(plan.deadline) })} />
                ) : null}
              </div>
            </Card>
          ) : null}

          {/* C-03 · S-02 — 시공 날 준비할 것 (상태 머리글 바로 아래 · 진행 카드보다 위) */}
          {s === "schedule-confirmed" || (s === "schedule-change-requested" && order.installSlot) ? (
            <Card title={t("common.order.prep.title")} testId="prep-card">
              <ul className="prep" data-testid="prep-list">
                <li className="prep__item prep__item--first" data-testid="prep-arrival">
                  <span className="prep__label">{t("common.order.prep.arrival-label")}</span>
                  <span className="prep__value">{t(`common.format.arrival-window.${order.installSlot?.ampm ?? "am"}`)}</span>
                </li>
                {(["duration", "presence", "clear", "noise", "apartment"] as const).map((key) => (
                  <li key={key} className="prep__item" data-testid={`prep-${key}`}>
                    {t(`common.order.prep.${key}`)}
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}

          {/* C-10 · P-07 — 시공 완료 이후: 무료 A/S 보증 한 줄 + 보조 버튼 둘 나란히(같은 모양) */}
          {isAfterDone && order.installSlot ? (
            <Card testId="warranty-card" label={t("common.warranty.view")}>
              <p className="warranty-card__line" data-testid="warranty-line">
                {t("common.warranty.line", { date: dateLabel(addYear(order.installSlot.date)) })}
              </p>
              <div className={`warranty-card__buttons${s === "as-requested" ? " warranty-card__buttons--single" : ""}`}>
                <ActionButton variant="neutralWeak" size="medium" className="full" data-testid="view-warranty" onClick={() => setWarrantyOpen(true)}>
                  {t("common.warranty.view")}
                </ActionButton>
                {s !== "as-requested" ? (
                  <ActionButton
                    variant="neutralWeak"
                    size="medium"
                    className="full"
                    data-testid="request-as"
                    loading={goAs.busy}
                    onClick={() => void goAs.run(order.inWarranty === false ? "out-of-warranty" : "default")}
                  >
                    {t(`${S}.done.request-as`)}
                  </ActionButton>
                ) : null}
              </div>
            </Card>
          ) : null}

          {/* 높이 641 이상은 원래 자리 — 640 이하는 머리글 바로 아래(§23.7) */}
          {short ? null : reviewPrompt}

          {(s === "done" || s === "as-requested") && order.installedPhotos?.length ? (
            <Card title={t(`${S}.done.installed-photos-title`)} testId="installed-photos">
              <div className="photos photos--two">
                {order.installedPhotos.map((src, i) => (
                  <ImageFrame key={src} src={src} alt={t("common.alt.after-photo", { number: i + 1 })} ratio={4 / 3} borderRadius="r3" />
                ))}
              </div>
            </Card>
          ) : null}

          {s === "as-requested" && order.as ? (
            <Card testId="as-progress-card" label={t(`${S}.as-requested.as-card-title`)}>
              <div className="card__titlerow">
                <Icon3d file="as-repair" size={40} />
                <h2 className="card__title card__title--inline">{t(`${S}.as-requested.as-card-title`)}</h2>
              </div>
              {/* C-13 · P-09 — A/S 일정: 확정 방문 일시가 1순위 · 담당 기사님 (배정 전에는 방문 일정 조율 중) */}
              <div className="as-visit" data-testid="as-visit-card">
                <h3 className="as-visit__title">{t(`${S}.as-requested.as-visit-title`)}</h3>
                {order.as.visit ? (
                  <>
                    <p className="as-visit__datetime" data-testid="as-visit-datetime">
                      {slotLabel(order.as.visit.slot)}
                    </p>
                    <p className="as-visit__master" data-testid="as-master-name">
                      <span className="as-visit__k">{t(`${S}.as-requested.as-master-label`)}</span>
                      <span className="as-visit__who">
                        <span className="as-visit__name">{order.as.visit.master}</span>
                        {order.as.visit.original ? (
                          <Badge tone="neutral" variant="weak" size="medium" data-testid="as-original-master-badge">
                            {t(`${S}.as-requested.as-master-original-badge`)}
                          </Badge>
                        ) : null}
                      </span>
                    </p>
                    {order.as.visit.original ? null : <p className="as-visit__note">{t(`${S}.as-requested.as-master-changed-note`)}</p>}
                  </>
                ) : (
                  <p className="as-visit__pending" data-testid="as-visit-pending">
                    {t(`${S}.as-requested.as-visit-pending`)}
                    {order.as.desired ? <span className="as-visit__k"> {slotLabel(order.as.desired)}</span> : null}
                  </p>
                )}
              </div>
              <p className="card__text card__text--strong" data-testid="as-stage-sentence">
                {t(`${S}.as-requested.stage-sentence-${(["received", "assigned", "scheduled", "done"] as const)[order.as.stage]}`)}
              </p>
              <StageProgress steps={[t("common.as.stage-received"), t("common.as.stage-assigned"), t("common.as.stage-scheduled"), t("common.as.stage-done")]} current={order.as.stage} testId="as-stage-progress" />
              <ActionButton
                variant="neutralWeak"
                size="medium"
                className="full card__action"
                data-testid="view-as-status"
                loading={goAs.busy}
                onClick={() => void goAs.run("status")}
              >
                {t(`${S}.as-requested.view-as-status`)}
              </ActionButton>
            </Card>
          ) : null}

          <Card title={t("common.order.section.progress")} titleSpace="x5" note={s === "production" ? undefined : firstNote} testId="step-progress">
            <StepProgress phase="measure" title={prog.measure.title} steps={prog.measure.steps} />
            <StepProgress phase="build" title={prog.build.title} steps={prog.build.steps} locked={prog.build.locked} />
          </Card>

          {order.master && WITH_MASTER.includes(s) ? (
            <Card title={t("common.order.section.master")} titleSpace="x4" testId="master-section">
              <MasterCard
                name={order.master.name}
                company={order.master.company}
                rating={order.master.rating}
                reviews={order.master.reviews}
                photo={order.master.photo}
                showCall={primary !== "call-master"}
                callTestId={s === "schedule-confirmed" ? "call-master-in-card" : "master-call"}
                onCall={() => void navigate("masked-call")}
                onChat={() => void navigate("chat")}
                note={has(`${S}.${s}.master-call-note`) ? t(`${S}.${s}.master-call-note`) : undefined}
              />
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
                  {closed.refund === "construction-partial" ? (
                    <p className="reason__p" data-testid="closed-refund-measure-fee-note">
                      {t(`${S}.closed.closed-refund-measure-fee-note`, { amount: won(order.fee) })}
                    </p>
                  ) : null}
                </div>
              </div>
            </Card>
          ) : s === "cancelled" && closed ? (
            <Card title={t(`${S}.cancelled.cancel-reason-title`)} testId="refund-info-card">
              <div data-testid="closed-reason">
                <div className="reason">
                  <p className="reason__p">{reasonText}</p>
                </div>
                <div className="reason">
                  <h3 className="reason__h">{t(`${S}.cancelled.cancel-refund-title`)}</h3>
                  {closed.refund === "full" ? (
                    <RefundInfo sentence={t(`${S}.cancelled.cancel-refund-full`, { amount: won(order.fee) })} method={feeMethod} done />
                  ) : closed.refund === "construction-full" || closed.refund === "construction-partial" ? (
                    <RefundInfo
                      sentence={t(`${S}.cancelled.cancel-refund-${closed.refund}`, { amount: won(refundPaid) })}
                      method={order.constructionMethod ?? "card"}
                      done
                      extra={
                        closed.refund === "construction-partial" ? (
                          <ul className="refund-breakdown" data-testid="refund-breakdown">
                            <li>{t(`${S}.cancelled.cancel-refund-construction-product-excluded`, { amount: won(closed.productExcluded ?? 0) })}</li>
                            <li data-testid="cancel-refund-measure-fee-note">{t(`${S}.cancelled.cancel-refund-measure-fee-note`, { amount: won(order.fee) })}</li>
                          </ul>
                        ) : null
                      }
                    />
                  ) : (
                    <RefundNone text={t(`${S}.cancelled.cancel-refund-${closed.refund}`)} />
                  )}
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
                {order.request.photos.map((src, i) => (
                  <ImageFrame key={src} src={src} alt={t("common.alt.site-photo", { number: i + 1 })} ratio={4 / 3} borderRadius="r3" />
                ))}
              </div>
            ) : null}
          </Card>

          <Card title={t("common.order.section.payment")} testId="payment-card">
            <AmountRows lines={paymentLines} testId="payment-list" />
            {deductNote ? <Sentences className="card__cap card__cap--x2 card__cap--judge" text={deductNote} /> : null}
            {/* C-06 · P-06 — 시공 단계에서만: 시공 대금은 모두 냈고 추가 작업은 동의 뒤에만 */}
            {order.construction && !order.closed ? (
              <Sentences className="card__cap card__cap--x2 card__cap--judge" testId="extra-work-note" text={t("common.order.payment.extra-work-note")} />
            ) : null}
          </Card>

          {/* rv-103 — 시공 완료 · A/S 접수 둘 다 같은 후기 카드(머리 줄 · 공개 배지 · 안내 줄 · 별 · 태그 · 글 · 사진). 공개 그만하기는 시공 완료에서만 (LQ-035) */}
          {(s === "done" || s === "as-requested") && review?.visibility ? (
            <Box as="section" className="card" data-testid="my-review-card" aria-label={t(`${S}.${cs}.my-review-title`)}>
              <div className="myreview">
                <div className="myreview__head">
                  <h2 className="myreview__title">{t(`${S}.${cs}.my-review-title`)}</h2>
                  <Badge tone={review.visibility === "pending" ? "warning" : review.visibility === "published" ? "positive" : "neutral"} variant="weak" size="medium" className="myreview__badge" data-testid="review-visibility-badge">
                    {t(rvKey("review-visibility-badge"))}
                  </Badge>
                </div>
                {review.visibility === "private" ? (
                  <p className="myreview__note" data-testid="review-private-reason">
                    {t(`${S}.${cs}.review-private-reason-${review.privateReason ?? "rejected"}`)}
                  </p>
                ) : (
                  <p className="myreview__note" data-testid="review-visibility-note">
                    {t(rvKey("review-visibility-note"))}
                  </p>
                )}
                <div className="stack stack--x2" data-testid="my-review">
                  <StarRating readOnly value={review.stars} groupLabel={t(`${S}.${cs}.my-review-stars`, { stars: review.stars })} />
                  {review.tags?.length ? (
                    <div className="review-tags" data-testid="my-review-tags">
                      {review.tags.map((tag) => (
                        <Badge key={tag} tone="neutral" variant="weak" size="medium">
                          {t(`screens.completion-review.review.benefit-tag-${tag}`)}
                        </Badge>
                      ))}
                    </div>
                  ) : null}
                </div>
                {review.text ? (
                  <p className="myreview__text" data-testid="my-review-text">
                    {review.text}
                  </p>
                ) : null}
                {review.photos?.length ? (
                  <div className="myreview__photos" data-testid="my-review-photos">
                    {review.photos.map((src, i) => (
                      <div className="myreview__photo" key={src}>
                        <ImageFrame src={src} alt={t("common.alt.after-photo", { number: i + 1 })} ratio={1} borderRadius="r3" />
                      </div>
                    ))}
                  </div>
                ) : null}
                {review.visibility !== "private" && s === "done" ? (
                  <div className="myreview__foot">
                    <ActionButton variant="ghost" size="small" color="fg.neutralMuted" className="myreview__unpublish" data-testid="unpublish-case" onClick={() => setUnpublishOpen(true)}>
                      {t(`${S}.${cs}.unpublish-case`)}
                    </ActionButton>
                  </div>
                ) : null}
              </div>
            </Box>
          ) : null}

          {showCancel || showContact ? (
            <Card thin label={t("common.order.contact")} testId="help-card">
              {showContact ? (
                <button type="button" className="helprow" data-testid="contact-support" onClick={support}>
                  <span>{t("common.order.contact")}</span>
                  {chevron}
                </button>
              ) : null}
              {showCancel ? (
                <button type="button" className="helprow" data-testid="cancel-order" onClick={() => {
                    setCancelError(false);
                    setCancelOpen(true);
                  }}>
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
      <CustomerSupportSheet open={supportOpen} onOpenChange={setSupportOpen} />
      <WarrantySheet open={warrantyOpen} onOpenChange={setWarrantyOpen} />
      {s === "schedule-pick" ? <InstallSheets mode="pick" open={installOpen} onOpenChange={setInstallOpen} order={order} onDone={reload} /> : null}
      {s === "schedule-confirmed" ? <InstallSheets mode="change" open={changeOpen} onOpenChange={setChangeOpen} order={order} onDone={reload} /> : null}

      {/* 주문 취소 확인창 — 지금 상태 기준 환불 금액을 먼저 보여 준다 */}
      {showCancel ? (
        <Dialog.Root open={cancelOpen} onOpenChange={setCancelOpen}>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content className="dialog-opk" data-testid="cancel-refund-dialog">
              <Dialog.Header>
                <Dialog.Title>{t(dk("title"))}</Dialog.Title>
                <Dialog.Description>
                  {s === "measure-scheduled" && order.visitDayCancel
                    ? t(dialogKey(s, "description-visit-day"))
                    : plan?.kind === "full-24h"
                      ? t(dk("description-within-24h"), { date: dateTimeLabel(plan.deadline) })
                      : t(dk("description"), { date: order.measureSlot ? dateLabel(addDays(order.measureSlot.date, -1)) : "" })}
                </Dialog.Description>
              </Dialog.Header>
              <div className="dialog-body">
                <div className="dialog-amount">
                  {plan ? (
                    // P-04 — 결제 뒤 24시간 안이면 전액 · 그 뒤 제작이 시작되면 시공비 + 추가 작업비만 (제품가는 환불 불가). 받는 곳은 결제한 수단(카드 → 카드)
                    <RefundInfo
                      amountLabel={t(dk("amount-label"))}
                      amount={won(plan.refund)}
                      reason={t(`${S}.${s}.${plan.kind === "full-24h" ? "refund-full-line-within-24h" : "refund-partial-line"}`)}
                      method={order.constructionMethod ?? "card"}
                      extra={
                        plan.kind === "partial" ? (
                          <>
                            <ul className="refund-breakdown" data-testid="refund-breakdown">
                              <li>{t(`${S}.${s}.refund-labor-line`, { amount: won(plan.labor) })}</li>
                              <li>{t(`${S}.${s}.refund-extra-line`, { amount: won(plan.extra) })}</li>
                              <li>{t(`${S}.${s}.refund-product-excluded-line`, { amount: won(plan.product) })}</li>
                            </ul>
                            {/* R-01 — 환불액 + 제외 제품가가 결제 금액보다 실측비만큼 큰 이유 (실측비는 order.fee 한 곳) */}
                            <p className="dialog-note" data-testid="refund-measure-fee-line">
                              {t(`${S}.${s}.refund-partial-measure-fee-line`, { amount: won(order.fee) })}
                            </p>
                          </>
                        ) : null
                      }
                    />
                  ) : order.cancelRefund ? (
                    <RefundInfo amountLabel={t(dk("amount-label"))} amount={won(order.cancelRefund)} method={feeMethod} />
                  ) : (
                    <RefundNone amountLabel={t(dk("amount-label"))} amount={won(0)} text={t(`${S}.${s}.refund-none-line${s === "measure-scheduled" ? "-visit-day" : ""}`)} />
                  )}
                </div>
                {s === "measure-scheduled" ? <p className="dialog-note">{t(dk("rule"))}</p> : null}
                {cancelError ? (
                  <Callout.Root tone="critical" data-testid="cancel-error-callout">
                    <Callout.Content>
                      <Callout.Description>{t(`${S}.default.cancel-error`)}</Callout.Description>
                    </Callout.Content>
                  </Callout.Root>
                ) : null}
                {plan ? (
                  <p className="dialog-note" data-testid="cancel-refund-help">
                    {t(dk("help"))}
                  </p>
                ) : null}
                <p className="dialog-note dialog-note--warn">{t(dk("note"))}</p>
              </div>
              <Dialog.Footer>
                <div className="dialog-actions">
                  <ActionButton variant="neutralWeak" size="large" data-testid="cancel-refund-dismiss" onClick={() => setCancelOpen(false)}>
                    {t(dk("dismiss"))}
                  </ActionButton>
                  <ActionButton variant="criticalSolid" size="large" loading={busy} data-testid="cancel-refund-confirm" onClick={() => void act.run("/api/orders/current/cancel")}>
                    {t(dk("confirm"))}
                  </ActionButton>
                </div>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog.Positioner>
        </Dialog.Root>
      ) : null}

      {/* 공개 그만하기 확인창 — 세로 쌓기(위 취소 · 아래 확정 neutralSolid · 글은 남아 파괴적이지 않다) */}
      {s === "done" && review?.visibility && review.visibility !== "private" ? (
        <ConfirmDialog
          open={unpublishOpen}
          onOpenChange={setUnpublishOpen}
          testId="unpublish-confirm-dialog"
          title={t(`${S}.${cs}.unpublish-confirm-dialog-title`)}
          description={t(`${S}.${cs}.unpublish-confirm-dialog-description`)}
          dismissLabel={t(`${S}.${cs}.unpublish-confirm-dialog-dismiss`)}
          confirmLabel={t(`${S}.${cs}.unpublish-confirm`)}
          tone="neutralSolid"
          dismissId="unpublish-cancel"
          confirmId="unpublish-confirm"
          busy={unpublishAction.busy}
          onConfirm={() => void unpublishAction.run()}
        />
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
                    <ActionButton variant="brandSolid" size="large" className="full" disabled={slots.length === 0} loading={busy} data-testid="change-date-submit" onClick={() => void act.run("/api/orders/current/reschedule", { slots })}>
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
                    <RefundInfo amountLabel={t(`${S}.unassigned-24h.refund-confirm-dialog-amount-label`)} amount={won(order.fee)} method={feeMethod} testId="refund-confirm-amount" />
                  </div>
                  <p className="dialog-note dialog-note--warn">{t(`${S}.unassigned-24h.refund-confirm-dialog-note`)}</p>
                </div>
                <Dialog.Footer>
                  <div className="dialog-actions">
                    <ActionButton variant="neutralWeak" size="large" onClick={() => setRefundOpen(false)}>
                      {t(`${S}.unassigned-24h.refund-confirm-dialog-dismiss`)}
                    </ActionButton>
                    <ActionButton variant="criticalSolid" size="large" loading={busy} onClick={() => void act.run("/api/orders/current/refund")}>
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
