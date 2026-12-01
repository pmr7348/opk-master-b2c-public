import { useEffect, useRef, useState } from "react";
import { Sentences } from "../_common/Sentences.tsx";
import { ActionButton, Badge, BottomSheet, Callout, Checkbox, Icon, ImageFrame, ProgressCircle, RadioGroup, RadioGroupField, Skeleton } from "@seed-design/react";
import { AmountRows } from "../../components/custom/AmountRows/AmountRows.tsx";
import { PayBar } from "../../components/custom/PayBar/PayBar.tsx";
import { SelectTile } from "../../components/custom/SelectTile/SelectTile.tsx";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { dateLabel, dateTimeLabel, mm, num, range, slotLabel, won, wonMinus } from "../../lib/format.ts";
import { IcCheck, IcChevron, IcClock } from "../../lib/icons.tsx";
import { goBack, navigate } from "../../lib/router.ts";
import { cancelDeadlineOf } from "../../lib/refund.ts";
import { clearSession, readSession, writeSession } from "../../lib/sessionStore.ts";
import { useAction } from "../../lib/useAction.ts";
import { usePaymentWatch } from "../../lib/usePaymentWatch.ts";
import type { PayMethod, Quote } from "../../lib/types.ts";
import { SHORT_SCREEN, useMediaQuery } from "../../lib/useMediaQuery.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorCallout, ErrorScreen, ExceptionFill, ExceptionHeader, NoChargeNote } from "../_common/ErrorBlock.tsx";
import { ChargeSheet, PaymentMethodRow, PaymentMethodSheet } from "../_common/pay.tsx";
import { optionLabel } from "../_common/SummaryList.tsx";
import { Bar, LoadingMessage, Processing } from "../_common/Loading.tsx";
import { WalletMethodRadio } from "../_common/WalletMethodRadio.tsx";
import { useFailToast } from "../_common/kit.tsx";
import { SheetHeader } from "../_common/SheetHeader.tsx";

const S = "screens.quote-checkout";
const REASONS = ["price", "design", "schedule", "other"] as const;

export default function QuoteCheckout() {
  const { resource, retry } = useResource<Quote>("/api/quote");
  const bar = <AppBar onBack={() => goBack("order-detail")} />;

  if (resource.status === "loading") {
    return (
      <div className="page page--skel-fit">
        {bar}
        <main className="main">
          {/* 실제 배치 그대로(§20.3 ui-13): 큰 총액 머리 → 실측 결과 카드(수치 칸 2 + 사진 2) → 제품 · 옵션 카드 — 첫 화면 높이까지만 */}
          <section className="hero hero--quote" aria-hidden="true">
            <Bar w={2} lh="t5" />
            <Bar w={6} lh="t10" data-testid="quote-skeleton" />
            <Skeleton className="skel-w2" height="x6" radius="full" tone="neutral" />
            <Skeleton className="skel-w5" height="x8" radius="full" tone="neutral" />
            <Bar w={6} lh="t6" />
            <Bar w={4} lh="t4" />
          </section>
          <div className="cards">
            <div className="card" aria-hidden="true">
              <div className="skel-gap-x3">
                <Bar className="card__title" w={3} lh="t7" />
                <div className="skel-tiles">
                  {[0, 1].map((i) => (
                    <Skeleton key={i} className="skel-h-x20" radius="16" tone="neutral" />
                  ))}
                </div>
                <div className="skel-tiles">
                  {[0, 1].map((i) => (
                    <Skeleton key={i} className="skel-ratio-43" radius="16" tone="neutral" />
                  ))}
                </div>
                <Bar w="full" lh="t5" />
                <Bar w="full" lh="t5" />
                <Bar w="last" lh="t5" />
              </div>
            </div>
            <div className="card" aria-hidden="true">
              <div className="skel-gap-x3">
                <Bar className="card__title" w={4} lh="t7" />
                {[0, 1, 2].map((g) => (
                  <div className="skel-gap-x3" key={g}>
                    <Bar w={2} lh="t5" />
                    <div className="skel-tiles skel-tiles--3">
                      {[0, 1, 2].map((i) => (
                        <Skeleton key={i} className="skel-h-x20" radius="16" tone="neutral" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
        {/* 첫 화면 높이까지만 그리고(§20.3) 실제 하단 결제 영역(.pb) 자리에 뼈대 버튼 — 안내 문장은 그 바로 위, 첫 화면 안 (R2-04) */}
        <div className="pb" data-testid="pay-bar-skeleton">
          <LoadingMessage text={t(`${S}.loading.loading-message`)} />
          <Skeleton className="skel-full" height="x13" radius="16" tone="neutral" aria-hidden="true" />
        </div>
      </div>
    );
  }
  if (resource.status === "error") {
    return <ErrorScreen bar={bar} title={t(`${S}.error.exception-title`)} callout={t(`${S}.error.error-callout`)} retryLabel={t(`${S}.error.retry`)} onRetry={retry} testId="retry" />;
  }
  return <Checkout quote={resource.data} bar={bar} />;
}

type Phase = Quote["status"];

/** 숫자와 단위를 나눠 단위만 작게 — 값은 common.format.mm 에서 나온다 */
function MmValue({ value }: { value: number }) {
  const [, n, unit] = mm(value).match(/^([\d,]+)(.*)$/) ?? ["", mm(value), ""];
  return (
    <span className="fact__num">
      {n}
      {unit ? <small>{unit}</small> : null}
    </span>
  );
}

/** 기사님께 물어보기(채팅)로 갔다가 돌아올 때 옵션 선택 · 동의 체크를 잇는다 — 탭 저장소(sessionStorage)에 두고 돌아오면 비운다.
 * 금액은 저장하지 않는다 — 돌아와서 고른 옵션으로 다시 계산해 옵션과 금액이 어긋나지 않게 한다 */
type Keep = { options: { color: string; glass: string }; agreed: boolean };
const KEEP_KEY = "opk.quote-checkout.keep";
type Options = { color: string; glass: string };
type Price = { lines: Quote["lines"]; deduct: number; total: number };

function Checkout({ quote, bar }: { quote: Quote; bar: React.ReactNode }) {
  const initialTotal = useRef(quote.total);
  const [phase, setPhase] = useState<Phase>(quote.status);
  const failed = useFailToast();
  const [kept] = useState<Keep | null>(() => (quote.status === "ready" ? readSession<Keep>(KEEP_KEY) : null));
  const original = useRef<{ options: Options; price: Price }>({ options: { color: quote.options.color, glass: quote.options.glass }, price: { lines: quote.lines, deduct: quote.deduct, total: quote.total } });
  // 옵션과 금액은 항상 함께 바뀐다 — 재계산이 끝난 값(settled)만 결제에 쓴다
  const [options, setOptions] = useState<Options>(original.current.options);
  const [price, setPrice] = useState<Price>(original.current.price);
  const [agreed, setAgreed] = useState(kept?.agreed ?? false);
  const [declineError, setDeclineError] = useState(false);
  const [declineOpen, setDeclineOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [method, setMethod] = useState<PayMethod>(quote.method);
  const [balance, setBalance] = useState(quote.wallet.balance);
  const short = useMediaQuery(SHORT_SCREEN);
  const [methodOpen, setMethodOpen] = useState(false);
  const [chargeOpen, setChargeOpen] = useState(false);

  /** §23.5 — 환불 동의 카드가 하단 행동 영역 윗선 위에 오도록 한 번에 이동하고 체크박스에 포커스 */
  const goToRefundConsent = () => {
    const card = document.querySelector<HTMLElement>('[data-testid="refund-card"]');
    const bar = document.querySelector<HTMLElement>('[data-testid="pay-bar"]');
    if (!card) return;
    const limit = (bar?.getBoundingClientRect().top ?? window.innerHeight) - 12;
    const over = card.getBoundingClientRect().bottom - limit;
    if (over !== 0) window.scrollBy({ top: over, behavior: "instant" });
    document.querySelector<HTMLInputElement>('[data-testid="refund-checkbox"] input')?.focus({ preventScroll: true });
  };

  /** 고른 옵션으로 금액을 다시 계산한다 — 실패하면 직전 옵션 · 금액으로 되돌리고 안내한다 (옵션과 금액이 어긋난 채 결제되지 않게) */
  async function recalc(next: Options, back: { options: Options; price: Price }) {
    setOptions(next);
    setPhase("recalculating");
    try {
      const res = await api<Price>("/api/quote/price", { method: "POST", body: next });
      setPrice(res);
      setPhase("ready");
    } catch {
      setOptions(back.options);
      setPrice(back.price);
      setPhase("ready");
      failed({ onRetry: () => void recalc(next, back) });
    }
  }
  const payAction = useAction(async () => {
    setPhase("paying");
    try {
      await api("/api/quote/pay", { method: "POST", body: { ...options, total: price.total } });
      await navigate("order-detail");
    } catch {
      setPhase("pay-error");
    }
  });
  const pay = () => payAction.run();
  const declineAction = useAction(
    async () => {
      setDeclineError(false);
      await api("/api/quote/decline", { method: "POST", body: { reason } });
      await navigate("order-detail");
    },
    () => setDeclineError(true),
  );
  const busy = declineAction.busy;

  // 이미 결제 처리 중으로 열린 견적 — 결제를 다시 보내지 않고 결과만 조회해 기다린다
  const [watching, setWatching] = useState(quote.status === "paying");
  usePaymentWatch(watching, "/api/quote/pay/status", (result) => {
    setWatching(false);
    if (result === "paid") void navigate("order-detail");
    else setPhase("pay-error");
  });

  // 처음 한 번만 — 응답이 이미 재계산 중인 견적(금액 계산은 몇 번 해도 안전)이거나, 채팅에서 돌아와 고른 옵션이 서버 값과 다르면 그 옵션으로 금액을 다시 받는다
  useEffect(() => {
    clearSession(KEEP_KEY);
    if (quote.status === "recalculating") void recalc(options, original.current);
    else if (kept && (kept.options.color !== original.current.options.color || kept.options.glass !== original.current.options.glass)) void recalc(kept.options, original.current);
  }, []);

  /* 견적 기한 만료 — 결제 버튼 없이 돌아가는 길만 */
  if (phase === "expired") {
    return (
      <div className="page">
        {bar}
        <main className="main">
          <ExceptionFill>
            <ExceptionHeader icon="expired" still title={t(`${S}.expired.exception-title`)} />
            <ErrorCallout tone="warning" testId="expired-callout" lines={[t(`${S}.expired.expired-callout`)]} />
          </ExceptionFill>
        </main>
        <BottomActionArea>
          <ActionButton variant="brandSolid" size="large" className="full" data-testid="back-to-order" onClick={() => void navigate("order-detail")}>
            {t(`${S}.expired.back-to-order`)}
          </ActionButton>
        </BottomActionArea>
      </div>
    );
  }

  /* 시공 대금 결제 처리 중 */
  if (phase === "paying") {
    return (
      <div className="page">
        {bar}
        <main className="main">
          <Processing message={t(`${S}.paying.paying-message`)} caption={t(`${S}.paying.paying-caption`)} />
        </main>
      </div>
    );
  }

  const doorLabel = optionLabel("door-type", quote.product.doorType);
  const shortfall = method === "wallet" ? Math.max(0, price.total - balance) : 0;
  const insufficient = shortfall > 0 && phase !== "recalculating";
  const deposit = Math.round(price.total / 10);
  const recalculating = phase === "recalculating";
  const payError = phase === "pay-error";
  // 처음 본 예상 가격대(제품 + 시공비 + 부가세 · 실측비 차감 전)와 견적 비교
  const grossTotal = price.lines.reduce((sum, l) => sum + l.amount, 0);
  const compare: "in" | "over" | "under" = grossTotal > quote.estimate.max ? "over" : grossTotal < quote.estimate.min ? "under" : "in";

  const amountRows = (
    <div className="mo-changed" data-changed={price.total !== initialTotal.current}>
    <AmountRows
      testId="amount-rows"
      recalculating={recalculating}
      lines={[
        ...price.lines.map((l) => ({
          label: t(`common.quote.amount.${l.label}`),
          amount: won(l.amount),
          // B-15 · P-01 — 항목마다 설명 한 줄 (추가 작업 = 무엇)
          desc: t(`${S}.default.amount-item-desc-${l.label}`, { item: quote.extraItem }),
        })),
        { label: t("common.quote.amount.deduct"), amount: wonMinus(price.deduct), minus: true, desc: t(`${S}.default.amount-item-desc-deduct`) },
      ]}
      total={{ label: t("common.quote.amount.total"), amount: won(price.total) }}
    />
    </div>
  );

  /* 맨 위 가운데 한 블록 — 총 결제 금액(화면에서 유일하게 큰 숫자) → 기한 알약 → 도착일 · 기한 후 결과 한 줄 */
  const hero = (
    <section className="hero hero--quote" data-testid="quote-total-hero" aria-label={t("common.quote.total-label")}>
      <div className="total" data-testid="total-hero-label">
        <span>{t("common.quote.total-label")}</span>
        <Badge tone="neutral" variant="outline" size="large" data-testid="total-hero-vat-badge">
          {t("common.quote.vat-included")}
        </Badge>
      </div>
      {recalculating ? (
        <>
          <Skeleton className="skel-w6" height="x12" radius="8" tone="neutral" data-testid="total-hero-skeleton" />
          <div className="row" data-testid="total-recalc-indicator">
            <ProgressCircle.Root size="24" className="spin-positive" aria-label={t(`${S}.recalculating.total-recalc-caption`)}>
              <ProgressCircle.Track />
              <ProgressCircle.Range />
            </ProgressCircle.Root>
            <span className="metaline" data-testid="total-recalc-caption">
              {t(`${S}.recalculating.total-recalc-caption`)}
            </span>
          </div>
        </>
      ) : (
        <p className="total__num" data-testid="total-hero-amount">
          {won(price.total)}
        </p>
      )}
      {payError ? null : (
        <div className="due">
          <Badge tone="warning" variant="weak" size="large" data-testid="deadline-callout">
            <span className="badge-icon">
              <Icon svg={IcClock} />
              {t(`${S}.default.deadline-callout-title`, { days: quote.daysLeft, date: dateLabel(quote.dueDate) })}
            </span>
          </Badge>
          <p className="due__desc" data-testid="deadline-desc">
            {t(`${S}.default.deadline-desc`, { date: dateLabel(quote.arrivalDate) })}
          </p>
        </div>
      )}
    </section>
  );

  /* 결제 실패 — 오류 안내 → 총액 → 금액 내역 → 결제 바(다시 결제하기) */
  if (payError) {
    return (
      <div className="page">
        {bar}
        <main className="main">
          <ExceptionHeader icon="pay-fail" size={64} title={t(`${S}.pay-error.pay-error-title`)} />
          <ErrorCallout testId="pay-error-callout" lines={[t(method === "wallet" ? `${S}.pay-error.pay-error-guide-wallet` : `${S}.pay-error.pay-error-guide`, { date: dateLabel(quote.dueDate) })]} />
          <NoChargeNote text={t(`${S}.pay-error.no-charge-note`)} />
          {hero}
          <div className="cards">
            <Card title={t(`${S}.default.amount-rows-title`)}>{amountRows}</Card>
          </div>
        </main>
        <PayBar
          label={t(`${S}.pay-error.retry-payment`)}
          testId="retry-payment"
          pending={payAction.busy}
          onClick={() => void pay()}
          secondary={{ label: t(`${S}.pay-error.pay-other-method`), onClick: () => setMethodOpen(true), testId: "pay-other-method" }}
        />
        <PaymentMethodSheet S={`${S}.pay-error`} open={methodOpen} onOpenChange={setMethodOpen} value={method} balance={balance} onSelect={setMethod} />
      </div>
    );
  }

  /* 지갑 잔액 부족 — 부족 금액 Callout → 총액 · 기한(계속 보임) → 결제 수단 카드 → [지갑 충전하기](주 행동) + 회색 결제 버튼 */
  if (insufficient) {
    const W = `${S}.wallet-insufficient`;
    return (
      <div className="page">
        {bar}
        <main className="main">
          <div className="outer outer--first">
            <Callout.Root tone="warning" data-testid="wallet-insufficient-callout">
              <Callout.Content>
                <Callout.Title>{t(`${W}.wallet-insufficient-callout-title`, { amount: won(shortfall) })}</Callout.Title>
                <Callout.Description>{t(`${W}.wallet-insufficient-callout-description`, { date: dateLabel(quote.dueDate) })}</Callout.Description>
              </Callout.Content>
            </Callout.Root>
          </div>
          {hero}
          <div className="cards">
            <Card title={t(`${W}.pay-method-title`)} testId="pay-method-card">
              <div className="paymethod">
                <div className="paymethod__row" data-testid="pay-method-wallet">
                  <WalletMethodRadio label={t(`${W}.pay-method-wallet`)} />
                  <ActionButton variant="neutralWeak" size="xsmall" data-testid="payment-method-select" onClick={() => setMethodOpen(true)}>
                    {t(`${S}.default.payment-method-change`)}
                  </ActionButton>
                </div>
                <AmountRows testId="wallet-balance-rows" lines={[{ label: t(`${W}.wallet-balance-label`), amount: won(balance) }]} />
                <div className="ar__row ar__row--shortfall" data-testid="shortfall-row">
                  <span className="ar__label">{t(`${W}.shortfall-label`)}</span>
                  <span className="ar__value">{wonMinus(shortfall)}</span>
                </div>
                {short ? (
                  <div className="paymethod__pay" data-testid="pay-disabled-in-card">
                    <p className="paymethod__pay-hint">{t(`${W}.pay-disabled-hint`)}</p>
                    <ActionButton variant="brandSolid" size="large" className="full" disabled data-testid="pay-disabled">
                      {t(`${W}.pay-disabled`, { amount: won(price.total) })}
                    </ActionButton>
                  </div>
                ) : null}
              </div>
            </Card>
            <Card title={t(`${S}.default.amount-rows-title`)} testId="amount-card">
              {amountRows}
            </Card>
          </div>
        </main>
        <BottomActionArea>
          {short ? null : <p className="bottom-action-area__hint">{t(`${W}.pay-disabled-hint`)}</p>}
          <ActionButton variant="brandSolid" size="large" className="full" data-testid="charge-wallet" onClick={() => setChargeOpen(true)}>
            {t(`${W}.charge-wallet`)}
          </ActionButton>
          {short ? null : (
            <ActionButton variant="brandSolid" size="large" className="full" disabled data-testid="pay-disabled">
              {t(`${W}.pay-disabled`, { amount: won(price.total) })}
            </ActionButton>
          )}
        </BottomActionArea>
        <PaymentMethodSheet S={`${S}.default`} open={methodOpen} onOpenChange={setMethodOpen} value={method} balance={balance} onSelect={setMethod} />
        <ChargeSheet S={W} open={chargeOpen} onOpenChange={setChargeOpen} shortfall={shortfall} onCharged={(next) => setBalance(next)} />
      </div>
    );
  }

  const payLabel = recalculating ? t(`${S}.recalculating.pay-locked`) : t(`${S}.default.pay-construction`, { amount: won(price.total) });
  const choose = (field: "color" | "glass", id: string) => {
    if (options[field] === id || recalculating) return;
    void recalc({ ...options, [field]: id }, { options, price });
  };
  // 재계산 중에는 돌아와서 어긋날 수 있어 채팅으로 가지 않는다 (버튼도 잠근다)
  const askMaster = () => {
    if (recalculating) return;
    writeSession(KEEP_KEY, { options, agreed } satisfies Keep);
    void navigate("chat");
  };
  // B-20 — 차액 = 그 칩 − 지금 고른 칩(같은 그룹). 0 이하이면 글자 없음 · 그룹에 차액이 하나라도 있으면 모든 칸에 줄 자리
  const tiles = (field: "color" | "glass", list: { id: string; label: string; extra?: number }[]) => {
    const current = list.find((o) => o.id === options[field])?.extra ?? 0;
    const deltas = list.map((o) => (o.extra ?? 0) - current);
    const hasDelta = deltas.some((d) => d !== 0);
    return (
      <RadioGroupField.Root value={options[field]} onValueChange={(id: string) => choose(field, id)} data-testid="option-chips">
        <RadioGroup.Root className="tile-grid tile-grid--option">
          {list.map((o, i) => {
            const d = deltas[i];
            const deltaId = `option-delta-${field}-${o.id}`;
            return (
              <div className="option-cell" key={o.id}>
                <SelectTile
                  surface="on-sheet"
                  layout="option"
                  density="compact"
                  value={o.id}
                  title={o.label}
                  testId={`option-${field}-${o.id}`}
                  describedBy={d !== 0 ? deltaId : undefined}
                />
                {hasDelta ? (
                  <p className="option-price-delta" id={deltaId} data-testid="option-price-delta">
                    {d !== 0 ? t(d > 0 ? `${S}.default.option-price-delta` : `${S}.default.option-price-delta-minus`, { amount: num(Math.abs(d)) }) : null}
                  </p>
                ) : null}
              </div>
            );
          })}
        </RadioGroup.Root>
      </RadioGroupField.Root>
    );
  };

  return (
    <div className="page">
      {bar}
      <main className="main">
        {hero}
        <div className="cards">
          <Card title={t(`${S}.default.measure-result-title`)} testId="measure-result">
            <div className="facts facts--spaced">
              {(
                [
                  [t(`${S}.default.measure-result-width`), quote.width],
                  [t(`${S}.default.measure-result-height`), quote.height],
                ] as const
              ).map(([label, value]) => (
                <div className="fact" key={label}>
                  <span className="fact__k">{label}</span>
                  <MmValue value={value} />
                </div>
              ))}
            </div>
            <div className="photos photos--flush">
              {quote.photos.map((src, i) => (
                <ImageFrame key={src} src={src} alt={t(`${S}.default.measure-photo-alt`, { number: i + 1 })} ratio={4 / 3} borderRadius="r3" />
              ))}
            </div>
            <div className="memo">
              <span className="memo__k">{t(`${S}.default.measure-result-memo-title`, { slot: slotLabel(quote.measuredSlot), master: quote.master })}</span>
              <span className="memo__v">{quote.memo}</span>
            </div>
            <div className="ask-master">
              <ActionButton variant="ghost" size="medium" color="fg.neutralMuted" aria-label={t(`${S}.default.ask-master-aria`)} data-testid="ask-master" disabled={recalculating} onClick={askMaster}>
                {t(`${S}.default.ask-master`)}
                <Icon svg={IcChevron} size="x4" aria-hidden="true" />
              </ActionButton>
            </div>
          </Card>

          <Card title={t(`${S}.default.product-card-title`)} testId="product-card">
            <div className="product">
              <div className="product__thumb">
                <ImageFrame src={quote.product.image} alt={doorLabel} ratio={1} borderRadius="r3" />
              </div>
              <div className="product__body">
                <span className="product__name">{doorLabel}</span>
                <span className="metaline">{t(`${S}.default.product-lead-time`, { weeks: quote.product.weeks })}</span>
              </div>
            </div>
            <p className="optlabel">{t(`${S}.default.option-color-label`)}</p>
            {tiles("color", quote.options.colors)}
            <p className="optlabel">{t(`${S}.default.option-glass-label`)}</p>
            {tiles("glass", quote.options.glasses)}
            <p className="card__cap">{t(`${S}.default.option-recalc-hint`)}</p>
          </Card>

          <Card title={t(`${S}.default.amount-rows-title`)} testId="amount-card">
            {/* B-14 · P-01 — 처음 본 예상 가격대와 견적 비교 (범위 안이면 positive · 넘으면 warning + 이유) */}
            <div className="estimate-compare" data-testid="estimate-compare">
              <div className="estimate-compare__row">
                <span className="estimate-compare__label">
                  <span>{t(`${S}.default.estimate-compare-title`)}</span>
                  <span className="estimate-compare__range">{range(quote.estimate.min, quote.estimate.max)}</span>
                </span>
                <Badge tone={compare === "over" ? "warning" : "positive"} variant="weak" size="medium" data-testid="estimate-compare-badge">
                  {t(`${S}.default.estimate-compare-${compare === "in" ? "in-range" : compare}`)}
                </Badge>
              </div>
              {compare === "over" ? <p className="estimate-compare__reason">{t(`${S}.default.estimate-compare-over-reason`, { reason: quote.extraItem })}</p> : null}
            </div>
            {amountRows}
            <Sentences className="card__cap card__cap--x2 card__cap--judge" testId="extra-work-note" text={t(`${S}.default.extra-work-note`)} />
            <PaymentMethodRow S={`${S}.default`} method={method} balance={balance} onChange={() => setMethodOpen(true)} />
          </Card>

          {/* 돈 · 환불 이야기는 결제 버튼 바로 위 — 결제 전 확인 카드(시공 시기 · 품질보증금 · 보증) → 환불 동의 */}
          <Card testId="pay-info-card" label={t(`${S}.default.install-eta-note`, { weeks: quote.product.weeks })}>
            <div className="payinfo">
              <p className="payinfo__main" data-testid="install-eta-note">
                {t(`${S}.default.install-eta-note`, { weeks: quote.product.weeks })}
              </p>
              <Sentences className="payinfo__sub" testId="install-eta-sub" text={t(`${S}.default.install-eta-sub`)} />
              <Sentences className="payinfo__sub" testId="deposit-note" text={`${t(`${S}.default.deposit-note`, { amount: won(deposit) })} ${t(`${S}.default.deposit-note-paid`)}`} />
              <Sentences className="payinfo__sub" testId="warranty-note" text={t(`${S}.default.warranty-line`)} />
            </div>
          </Card>

          <Card title={t(`${S}.default.refund-notice-title`)} testId="refund-card">
            <div className="refund" data-testid="refund-notice">
              {/* B-16 · P-04 — 날짜가 이 카드의 1순위 */}
              <p className="refund__deadline" data-testid="cancel-deadline-line">
                {t(`${S}.default.cancel-deadline-line`, { date: dateTimeLabel(cancelDeadlineOf(quote.serverNow)) })}
              </p>
              <p>{t(`${S}.default.refund-notice-line-1`)}</p>
              <p aria-label={t(`${S}.default.refund-notice-line-2`)}>
                <span className="refund__part" aria-hidden="true">
                  {t(`${S}.default.refund-notice-line-2-head`)}
                </span>
                <span className="refund__part" aria-hidden="true">
                  {t(`${S}.default.refund-notice-line-2-tail`)}
                </span>
              </p>
              <p data-testid="cancel-after-line">{t(`${S}.default.cancel-after-line`)}</p>
            </div>
            <div className="consent">
              <Checkbox.Root size="large" className="touch-row" checked={agreed} onCheckedChange={setAgreed} data-testid="refund-checkbox">
                <Checkbox.HiddenInput />
                <Checkbox.Control>
                  <Checkbox.Indicator checked={<Icon svg={IcCheck} />} />
                </Checkbox.Control>
                <Checkbox.Label>
                  <span className="consent__label">
                    <Badge tone="neutral" variant="outline" size="medium">
                      {t("common.label.required")}
                    </Badge>
                    {t(`${S}.default.refund-checkbox`)}
                  </span>
                </Checkbox.Label>
              </Checkbox.Root>
            </div>
          </Card>

          <div className="textrow">
            <ActionButton variant="ghost" size="medium" color="fg.neutralMuted" data-testid="decline-quote" onClick={() => {
                setDeclineError(false);
                setDeclineOpen(true);
              }}>
              {t(`${S}.default.decline-quote`)}
            </ActionButton>
          </div>
        </div>
      </main>

      <PaymentMethodSheet S={`${S}.default`} open={methodOpen} onOpenChange={setMethodOpen} value={method} balance={balance} onSelect={setMethod} />
      <PayBar
        label={payLabel}
        disabled={!agreed || recalculating}
        hint={recalculating ? t(`${S}.recalculating.pay-locked-reason`) : !agreed ? t(`${S}.default.pay-disabled-hint`) : undefined}
        hintTestId={recalculating ? "pay-locked-reason" : !agreed ? "pay-disabled-hint" : undefined}
        onHintClick={!recalculating && !agreed ? goToRefundConsent : undefined}
        testId={recalculating ? "pay-locked" : "pay-construction"}
        pending={payAction.busy}
        onClick={() => void pay()}
      />

      <BottomSheet.Root open={declineOpen} onOpenChange={setDeclineOpen}>
        <BottomSheet.Backdrop />
        <BottomSheet.Positioner>
          <BottomSheet.Content className="sheet-opk" data-testid="decline-reason-sheet">
            <SheetHeader title={t(`${S}.default.decline-reason-sheet-title`)} description={t(`${S}.default.decline-reason-sheet-warning`)} />
            <BottomSheet.Body>
              <div className="sheet-body">
                {/* B-19 · P-03 — 거절하면 실측비는 돌려받지 못한다는 사실 + 30일 안 재의뢰 면제 */}
                <Callout.Root tone="warning" data-testid="decline-fee-note">
                  <Callout.Content>
                    <Callout.Title>{t(`${S}.default.decline-no-refund-note`)}</Callout.Title>
                    <Callout.Description>{t(`${S}.default.decline-waiver-note`)}</Callout.Description>
                  </Callout.Content>
                </Callout.Root>
                {declineError ? (
                  <Callout.Root tone="critical" data-testid="decline-error-callout">
                    <Callout.Content>
                      <Callout.Description>{t(`${S}.default.decline-error`)}</Callout.Description>
                    </Callout.Content>
                  </Callout.Root>
                ) : null}
                <RadioGroupField.Root value={reason} onValueChange={setReason} data-testid="decline-reasons">
                  <RadioGroup.Root className="stack">
                    {REASONS.map((r) => (
                      <RadioGroup.Item key={r} value={r} size="large" className="touch-row" data-testid={`decline-reason-${r}`}>
                        <RadioGroup.ItemHiddenInput />
                        <RadioGroup.ItemControl><RadioGroup.ItemIndicator /></RadioGroup.ItemControl>
                        <RadioGroup.ItemLabel>{t(`${S}.default.decline-reason-${r}`)}</RadioGroup.ItemLabel>
                      </RadioGroup.Item>
                    ))}
                  </RadioGroup.Root>
                </RadioGroupField.Root>
                {/* 대안 둘 — 거절 확정보다 약하게 */}
                <div className="decline-alt" data-testid="decline-alternatives">
                  <p className="decline-alt__title">{t(`${S}.default.decline-alt-title`)}</p>
                  <ActionButton
                    variant="neutralWeak"
                    size="medium"
                    className="full"
                    data-testid="decline-change-option"
                    onClick={() => {
                      setDeclineOpen(false);
                      document.querySelector('[data-testid="product-card"]')?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                  >
                    {t(`${S}.default.decline-change-option`)}
                  </ActionButton>
                  <ActionButton variant="neutralWeak" size="medium" className="full" data-testid="decline-ask-master" disabled={recalculating} onClick={askMaster}>
                    {t(`${S}.default.decline-ask-master`)}
                  </ActionButton>
                </div>
              </div>
            </BottomSheet.Body>
            <BottomSheet.Footer>
              <div className="sheet-footer">
                <ActionButton variant="criticalSolid" size="large" className="full" disabled={!reason} loading={busy} data-testid="decline-submit" onClick={() => void declineAction.run()}>
                  {t(`${S}.default.decline-submit`)}
                </ActionButton>
                <ActionButton variant="neutralWeak" size="large" className="full" data-testid="decline-dismiss" onClick={() => setDeclineOpen(false)}>
                  {t(`${S}.default.decline-dismiss`)}
                </ActionButton>
              </div>
            </BottomSheet.Footer>
          </BottomSheet.Content>
        </BottomSheet.Positioner>
      </BottomSheet.Root>
    </div>
  );
}
