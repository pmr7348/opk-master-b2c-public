import { useEffect, useState } from "react";
import { ActionButton, Badge, BottomSheet, Checkbox, Icon, ImageFrame, ProgressCircle, RadioGroup, RadioGroupField, Skeleton } from "@seed-design/react";
import { AmountRows } from "../../components/custom/AmountRows/AmountRows.tsx";
import { PayBar } from "../../components/custom/PayBar/PayBar.tsx";
import { SelectTile } from "../../components/custom/SelectTile/SelectTile.tsx";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { dateLabel, mm, slotLabel, won, wonMinus } from "../../lib/format.ts";
import { IcCheck, IcClock } from "../../lib/icons.tsx";
import { goBack, navigate } from "../../lib/router.ts";
import type { Quote } from "../../lib/types.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorCallout, ErrorScreen, StateIcon } from "../_common/ErrorBlock.tsx";
import { CardSkeleton, LoadingMessage, Processing } from "../_common/Loading.tsx";
import { SheetHeader } from "../_common/SheetHeader.tsx";

const S = "screens.quote-checkout";
const REASONS = ["price", "design", "schedule", "other"] as const;

export default function QuoteCheckout() {
  const { resource, retry } = useResource<Quote>("/api/quote");
  const bar = <AppBar onBack={() => goBack("order-detail")} />;

  if (resource.status === "loading") {
    return (
      <div className="page">
        {bar}
        <main className="main">
          <section className="hero hero--quote" aria-hidden="true">
            <Skeleton className="skel-w2" height="x5" radius="8" tone="neutral" />
            <Skeleton className="skel-w6" height="x12" radius="8" tone="neutral" data-testid="quote-skeleton" />
            <Skeleton className="skel-w5" height="x8" radius="full" tone="neutral" />
          </section>
          <div className="cards">
            <CardSkeleton rows={4} />
            <div className="card" aria-hidden="true">
              <div className="skel-stack">
                <Skeleton className="skel-w2" height="x5" radius="8" tone="neutral" />
                <Skeleton className="skel-full" height="x4" radius="8" tone="neutral" data-testid="amount-skeleton" />
                <Skeleton className="skel-full" height="x4" radius="8" tone="neutral" />
                <Skeleton className="skel-full" height="x4" radius="8" tone="neutral" />
              </div>
            </div>
            <LoadingMessage text={t(`${S}.loading.loading-message`)} />
          </div>
        </main>
      </div>
    );
  }
  if (resource.status === "error") {
    return <ErrorScreen bar={bar} title={t(`${S}.error.error-title`)} lines={[t(`${S}.error.error-description`)]} retryLabel={t(`${S}.error.retry`)} onRetry={retry} testId="retry" />;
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

function Checkout({ quote, bar }: { quote: Quote; bar: React.ReactNode }) {
  const [phase, setPhase] = useState<Phase>(quote.status);
  const [options, setOptions] = useState({ color: quote.options.color, glass: quote.options.glass });
  const [price, setPrice] = useState({ lines: quote.lines, deduct: quote.deduct, total: quote.total });
  const [agreed, setAgreed] = useState(false);
  const [declineOpen, setDeclineOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);

  const recalc = async (next: { color: string; glass: string }) => {
    setPhase("recalculating");
    try {
      const res = await api<typeof price>("/api/quote/price", { method: "POST", body: next });
      setPrice(res);
      setPhase("ready");
    } catch {
      setPhase("ready");
    }
  };
  const pay = async () => {
    setPhase("paying");
    try {
      await api("/api/quote/pay", { method: "POST", body: { ...options } });
      await navigate("order-detail");
    } catch {
      setPhase("pay-error");
    }
  };
  const decline = async () => {
    setBusy(true);
    try {
      await api("/api/quote/decline", { method: "POST", body: { reason } });
      await navigate("order-detail");
    } finally {
      setBusy(false);
    }
  };

  // 응답이 이미 재계산 · 결제 처리 중인 견적은 이어서 처리한다
  useEffect(() => {
    if (quote.status === "recalculating") void recalc(options);
    if (quote.status === "paying") void pay();
    // 처음 한 번만
  }, []);

  /* 견적 기한 만료 — 결제 버튼 없이 돌아가는 길만 */
  if (phase === "expired") {
    return (
      <div className="page">
        {bar}
        <main className="main">
          <StateIcon name="expired" />
          <ErrorCallout testId="expired-callout" title={t(`${S}.expired.expired-callout-title`)} lines={[t(`${S}.expired.expired-callout-body`, { date: dateLabel(quote.dueDate) })]} />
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

  const recalculating = phase === "recalculating";
  const payError = phase === "pay-error";

  const amountRows = (
    <AmountRows
      testId="amount-rows"
      recalculating={recalculating}
      lines={[...price.lines.map((l) => ({ label: t(`common.quote.amount.${l.label}`), amount: won(l.amount) })), { label: t("common.quote.amount.deduct"), amount: wonMinus(price.deduct), minus: true }]}
      total={{ label: t("common.quote.amount.total"), amount: won(price.total) }}
    />
  );

  /* 맨 위 가운데 한 블록 — 총 결제 금액(화면에서 유일하게 큰 숫자) → 기한 알약 → 도착일 · 기한 후 결과 한 줄 */
  const hero = (
    <section className="hero hero--quote" data-testid="quote-total-hero" aria-label={t("common.quote.total-label")}>
      <div className="total" data-testid="total-hero-label">
        <span>{t("common.quote.total-label")}</span>
        <Badge tone="neutral" variant="outline" size="medium" data-testid="total-hero-vat-badge">
          {t("common.quote.vat-included")}
        </Badge>
      </div>
      {recalculating ? (
        <>
          <Skeleton className="skel-w6" height="x12" radius="8" tone="neutral" data-testid="total-hero-skeleton" />
          <div className="row" data-testid="total-recalc-indicator">
            <ProgressCircle.Root size="24" aria-label={t(`${S}.recalculating.total-recalc-caption`)}>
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
          <StateIcon name="pay-fail" />
          <ErrorCallout testId="pay-error-callout" title={t(`${S}.pay-error.pay-error-title`)} lines={[t(`${S}.pay-error.pay-error-guide`, { date: dateLabel(quote.dueDate) })]} />
          {hero}
          <div className="cards">
            <Card title={t(`${S}.default.amount-rows-title`)}>{amountRows}</Card>
          </div>
        </main>
        <PayBar label={t(`${S}.pay-error.retry-payment`)} testId="retry-payment" onClick={() => void pay()} />
      </div>
    );
  }

  const payLabel = recalculating ? t(`${S}.recalculating.pay-locked`) : t(`${S}.default.pay-construction`, { amount: won(price.total) });
  const choose = (field: "color" | "glass", id: string) => {
    if (options[field] === id || recalculating) return;
    const next = { ...options, [field]: id };
    setOptions(next);
    void recalc(next);
  };
  const tiles = (field: "color" | "glass", list: { id: string; label: string }[]) => (
    <RadioGroupField.Root value={options[field]} onValueChange={(id: string) => choose(field, id)} data-testid="option-chips">
      <RadioGroup.Root className="tile-grid tile-grid--option">
        {list.map((o) => (
          <SelectTile key={o.id} layout="option" value={o.id} title={o.label} testId={`option-${field}-${o.id}`} />
        ))}
      </RadioGroup.Root>
    </RadioGroupField.Root>
  );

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
          </Card>

          <Card title={t(`${S}.default.product-card-title`)} testId="product-card">
            <div className="product">
              <div className="product__thumb">
                <ImageFrame src={quote.product.image} alt={quote.product.name} ratio={1} borderRadius="r3" />
              </div>
              <div className="product__body">
                <span className="product__name">{quote.product.name}</span>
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
            {amountRows}
          </Card>

          {/* 돈 · 환불 이야기는 결제 버튼 바로 위 */}
          <Card title={t(`${S}.default.refund-notice-title`)} testId="refund-card">
            <div className="refund" data-testid="refund-notice">
              <p>{t(`${S}.default.refund-notice-line-1`)}</p>
              <p aria-label={t(`${S}.default.refund-notice-line-2`)}>
                <span className="refund__part" aria-hidden="true">
                  {t(`${S}.default.refund-notice-line-2-head`)}
                </span>
                <span className="refund__part" aria-hidden="true">
                  {t(`${S}.default.refund-notice-line-2-tail`)}
                </span>
              </p>
            </div>
            <div className="consent">
              <Checkbox.Root size="large" className="touch-row" checked={agreed} onCheckedChange={setAgreed} data-testid="refund-checkbox">
                <Checkbox.HiddenInput />
                <Checkbox.Control>
                  <Checkbox.Indicator checked={<Icon svg={IcCheck} />} />
                </Checkbox.Control>
                <Checkbox.Label>{t(`${S}.default.refund-checkbox`)}</Checkbox.Label>
              </Checkbox.Root>
            </div>
          </Card>

          <div className="textrow">
            <button type="button" className="textlink" data-testid="decline-quote" onClick={() => setDeclineOpen(true)}>
              {t(`${S}.default.decline-quote`)}
            </button>
          </div>
        </div>
      </main>

      <PayBar
        label={payLabel}
        disabled={!agreed || recalculating}
        hint={!agreed && !recalculating ? t(`${S}.default.pay-disabled-hint`) : undefined}
        testId={recalculating ? "pay-locked" : "pay-construction"}
        onClick={() => void pay()}
      />

      <BottomSheet.Root open={declineOpen} onOpenChange={setDeclineOpen}>
        <BottomSheet.Backdrop />
        <BottomSheet.Positioner>
          <BottomSheet.Content className="sheet-opk" data-testid="decline-reason-sheet">
            <SheetHeader title={t(`${S}.default.decline-reason-sheet-title`)} description={t(`${S}.default.decline-reason-sheet-warning`)} />
            <BottomSheet.Body>
              <div className="sheet-body">
                <RadioGroupField.Root value={reason} onValueChange={setReason} data-testid="decline-reasons">
                  <RadioGroup.Root className="stack">
                    {REASONS.map((r) => (
                      <RadioGroup.Item key={r} value={r} size="large" className="touch-row" data-testid={`decline-reason-${r}`}>
                        <RadioGroup.ItemHiddenInput />
                        <RadioGroup.ItemControl />
                        <RadioGroup.ItemLabel>{t(`${S}.default.decline-reason-${r}`)}</RadioGroup.ItemLabel>
                      </RadioGroup.Item>
                    ))}
                  </RadioGroup.Root>
                </RadioGroupField.Root>
              </div>
            </BottomSheet.Body>
            <BottomSheet.Footer>
              <div className="sheet-footer">
                <ActionButton variant="criticalSolid" size="large" className="full" disabled={!reason} loading={busy} data-testid="decline-submit" onClick={() => void decline()}>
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
