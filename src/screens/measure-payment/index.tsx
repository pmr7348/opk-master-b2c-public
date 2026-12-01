import { Fragment, useState } from "react";
import { Sentences } from "../_common/Sentences.tsx";
import { ActionButton, Callout, Skeleton } from "@seed-design/react";
import { AmountRows } from "../../components/custom/AmountRows/AmountRows.tsx";
import { PayBar } from "../../components/custom/PayBar/PayBar.tsx";
import { api } from "../../lib/api.ts";
import { NO_ALT, t } from "../../lib/content.ts";
import { statusIconUrl } from "../../lib/doorIcons.ts";
import { range, remaining, slotLabel, won, wonMinus } from "../../lib/format.ts";
import { goBack, navigate } from "../../lib/router.ts";
import { useAction } from "../../lib/useAction.ts";
import { usePaymentWatch } from "../../lib/usePaymentWatch.ts";
import type { PayMethod, PaymentSummary } from "../../lib/types.ts";
import { SHORT_SCREEN, useMediaQuery } from "../../lib/useMediaQuery.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorCallout, ErrorScreen, ExceptionFill, ExceptionHeader, NoChargeNote, RetryArea } from "../_common/ErrorBlock.tsx";
import { useFailToast } from "../_common/kit.tsx";
import { Processing } from "../_common/Loading.tsx";
import { WalletMethodRadio } from "../_common/WalletMethodRadio.tsx";
import { ChargeSheet, PaymentMethodRow, PaymentMethodSheet } from "../_common/pay.tsx";
import { optionLabel } from "../_common/SummaryList.tsx";
import { LoginSheets } from "../_common/LoginSheets.tsx";

const S = "screens.measure-payment";

export default function MeasurePayment() {
  const { resource, retry } = useResource<PaymentSummary>("/api/measure-payment");
  const bar = <AppBar onBack={() => goBack("measure-request")} />;
  if (resource.status === "loading") {
    return (
      <div className="page">
        {bar}
        <main className="main">
          <div className="cards cards--tight-top">
            <div className="card" aria-hidden="true">
              <div className="skel-stack">
                <Skeleton className="skel-full" height="x4" radius="8" tone="neutral" />
                <Skeleton className="skel-full" height="x10" radius="8" tone="neutral" />
                <Skeleton className="skel-last" height="x4" radius="8" tone="neutral" />
              </div>
            </div>
            <div className="card" aria-hidden="true">
              <div className="skel-stack">
                <Skeleton className="skel-w2" height="x5" radius="8" tone="neutral" />
                <Skeleton className="skel-full" height="x4" radius="8" tone="neutral" />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }
  if (resource.status === "error") {
    return <ErrorScreen bar={bar} title={t("common.toast.error-generic")} callout={t("common.toast.offline")} retryLabel={t(`${S}.error.retry-payment`)} onRetry={retry} testId="retry" />;
  }
  return <Payment summary={resource.data} bar={bar} />;
}

/** 실측비에 포함된 것 3줄 — 항목마다 다른 3D 아이콘 (방문 · 추천 · 견적) */
const INCLUDED_ICON = { 1: "visit", 2: "recommend", 3: "quote" } as const;

function Payment({ summary, bar }: { summary: PaymentSummary; bar: React.ReactNode }) {
  const [status, setStatus] = useState(summary.payment.status);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [methodOpen, setMethodOpen] = useState(false);
  const [chargeOpen, setChargeOpen] = useState(false);
  const [method, setMethod] = useState<PayMethod>(summary.method);
  const [balance, setBalance] = useState(summary.wallet.balance);
  const short = useMediaQuery(SHORT_SCREEN);
  const feeText = won(summary.fee);
  const shortfall = method === "wallet" ? Math.max(0, summary.fee - balance) : 0;
  const insufficient = shortfall > 0;

  const failed = useFailToast();
  const goOrder = () => navigate("order-detail", undefined, { replaceWith: "home" }); // 결제 화면은 기록에서 지운다 — 뒤로 가기 = 홈 (중복 결제 · 재진입 없음)

  // 이미 결제 처리 중으로 열린 주문 — 결제를 다시 보내지 않고 결과만 조회해 기다린다
  const [watching, setWatching] = useState(summary.payment.status === "processing");
  usePaymentWatch(watching, "/api/payments/status", (result) => {
    setWatching(false);
    if (result === "paid") void goOrder();
    else setStatus("failed");
  });

  // 결제 버튼 한 벌 — 세션 확인부터 결제 요청까지 한 번에 잠근다 (두 번 눌러도 한 번만 · 실패는 안내)
  const payFlow = useAction<[checkSession: boolean]>(
    async (checkSession) => {
      if (checkSession) {
        const session = await api<{ loggedIn: boolean }>("/api/session");
        if (!session.loggedIn) {
          setSheetOpen(true);
          return;
        }
      }
      setSheetOpen(false);
      setStatus("processing");
      try {
        await api("/api/payments", { method: "POST", body: { method } });
        await goOrder();
      } catch {
        setStatus("failed");
      }
    },
    (_error, checkSession) => failed({ onRetry: () => void payFlow.run(checkSession) }),
  );
  const pay = () => payFlow.run(false);
  const onPayClick = () => payFlow.run(true);

  /* 의뢰 요약 — 바로 앞 확인 단계에서 본 내용이라 값만 가운데점으로 이은 한 줄(최대 2줄) */
  const req = summary.request;
  const summaryItems = [optionLabel("door-type", req.doorType), optionLabel("place", req.place), optionLabel("width", req.width), req.address].filter(Boolean) as string[];
  // 가운뎃점 앞뒤에서 줄이 꺾이지 않게 항목(묶음) 단위로 끊는다 — 점은 앞 항목에 붙인다. 긴 주소만 어절에서 꺾인다
  const summaryLine = summaryItems.map((item, i) => (
    <Fragment key={item}>
      <span className="nb">{i === summaryItems.length - 1 ? item : `${item} ·`}</span>{" "}
    </Fragment>
  ));
  const remainingText = remaining(summary.autoCancelRemainingSec);
  const timer = (key: "default" | "error") => (
    <div className="outer">
      <Callout.Root tone="warning" data-testid="auto-cancel-timer">
        <Callout.Content>
          <Callout.Title>{t(`${S}.${key}.auto-cancel-timer-title`, { remaining: remainingText })}</Callout.Title>
          <Callout.Description>{t(`${S}.${key}.auto-cancel-timer-description`)}</Callout.Description>
        </Callout.Content>
      </Callout.Root>
    </div>
  );

  /* 결제 처리 중 */
  if (status === "processing") {
    return (
      <div className="page">
        <AppBar />
        <main className="main">
          <div className="outer">
            <p className="metaline summary-line" data-testid="request-summary" aria-label={t(`${S}.default.request-summary-title`)}>
              {summaryLine}
            </p>
          </div>
          <Processing message={t(`${S}.loading.paying-message`)} caption={t(`${S}.loading.paying-caption`)} />
        </main>
      </div>
    );
  }

  /* 결제 실패 — 예외 머리글(무슨 일) → Callout(할 일) → 자동 취소 남은 시간 → 다시 결제하기 */
  if (status === "failed") {
    return (
      <div className="page">
        {bar}
        <main className="main">
          <ExceptionFill>
            <ExceptionHeader icon="pay-fail" title={t(`${S}.error.exception-title`)} />
            <ErrorCallout testId="pay-error-callout" lines={[t(`${S}.error.${method === "wallet" ? "pay-error-callout-wallet" : "pay-error-callout"}`)]} />
            {/* B-06 — 청구된 금액이 없다는 안심 한 줄 */}
            <NoChargeNote text={t(`${S}.error.no-charge-note`)} />
            {timer("error")}
          </ExceptionFill>
        </main>
        <RetryArea
          retryLabel={t(`${S}.error.retry-payment`)}
          onRetry={() => void pay()}
          testId="retry-payment"
          secondary={{ label: t(`${S}.error.pay-other-method`), onClick: () => setMethodOpen(true), testId: "pay-other-method" }}
        />
        <PaymentMethodSheet S={`${S}.error`} open={methodOpen} onOpenChange={setMethodOpen} value={method} balance={balance} onSelect={setMethod} />
      </div>
    );
  }

  const W = `${S}.wallet-insufficient`;
  const feeCard = (
    <Card testId="fee-card" label={t(`${S}.default.fee-amount-label`)}>
      <p className="card__summary" data-testid="request-summary" aria-label={t(`${S}.default.request-summary-title`)}>
        {summaryLine}
      </p>
      {/* B-04 — 요약에 희망 일시 · 예상 가격대 (라벨 t4 보조색 + 값 t5 중간 굵기 · 가격대를 크게 키우지 않는다) */}
      <dl className="pay-summary" data-testid="request-summary-extra">
        <div className="pay-summary__row" data-testid="request-summary-schedule">
          <dt>{t(`${S}.default.summary-slots-label`)}</dt>
          <dd>
            <span className="pay-summary__value">{(req.slots ?? []).map(slotLabel).join(", ")}</span>
            <span className="pay-summary__hint">{t(`${S}.default.summary-slots-hint`)}</span>
          </dd>
        </div>
        <div className="pay-summary__row" data-testid="request-summary-estimate">
          <dt>{t(`${S}.default.summary-estimate-label`)}</dt>
          <dd>
            <span className="pay-summary__value">{range(summary.estimate.min, summary.estimate.max)}</span>
            <span className="pay-summary__hint">{t(`${S}.default.summary-estimate-hint`)}</span>
          </dd>
        </div>
      </dl>
      <div className="card__rule" data-testid="fee-amount">
        <AmountRows lines={[{ label: t(`${S}.default.fee-amount-label`), amount: feeText }]} />
        <Sentences className="card__cap card__cap--x2 card__cap--judge" testId="measure-fee-why" text={t(`${S}.default.measure-fee-why`)} />
        <Sentences className="card__cap card__cap--x2 card__cap--judge" text={t(`${S}.default.fee-amount-caption`)} />
      </div>
      <div className="card__rule" data-testid="fee-included">
        <h2 className="card__subtitle">{t(`${S}.default.fee-included-title`)}</h2>
        <ul className="incl">
          {([1, 2, 3] as const).map((n) => (
            <li key={n}>
              <img className="incl__icon" src={statusIconUrl(INCLUDED_ICON[n])} alt={NO_ALT} width={40} height={40} />
              <span>{t(`${S}.default.fee-included-item-${n}`)}</span>
            </li>
          ))}
        </ul>
      </div>
      {insufficient ? null : <PaymentMethodRow S={`${S}.default`} method={method} balance={balance} onChange={() => setMethodOpen(true)} />}
    </Card>
  );
  const cancelCard = (
    <Card title={t(`${S}.default.cancel-rule-title`)} testId="cancel-rule">
      <div data-testid="cancel-refund-table">
        <AmountRows
          mode="when-amount"
          head={[t(`${S}.default.cancel-table-head-when`), t(`${S}.default.cancel-table-head-refund`)]}
          lines={(["before-assign", "before-visit", "visit-day", "no-build"] as const).map((row) => ({
            label: t(`${S}.default.cancel-table-row-${row}-when`),
            amount: t(`${S}.default.cancel-table-row-${row}-refund`),
            warn: row === "visit-day" || row === "no-build",
          }))}
        />
      </div>
      <Sentences className="card__cap card__cap--judge" testId="cancel-table-footnote" text={t(`${S}.default.cancel-table-footnote`, { amount: feeText })} />
    </Card>
  );

  /* 지갑 잔액 부족 — 부족 금액 · 남은 시간 Callout → 결제 수단 카드 → [지갑 충전하기](주 행동) + 회색 결제 버튼 */
  if (insufficient) {
    return (
      <div className="page">
        {bar}
        <main className="main">
          <div className="outer outer--first">
            <Callout.Root tone="warning" data-testid="wallet-insufficient-callout">
              <Callout.Content>
                <Callout.Title>{t(`${W}.wallet-insufficient-callout-title`, { amount: won(shortfall) })}</Callout.Title>
                <Callout.Description>{t(`${W}.wallet-insufficient-callout-description`, { remaining: remainingText })}</Callout.Description>
              </Callout.Content>
            </Callout.Root>
          </div>
          <div className="cards">
            <Card title={t(`${W}.pay-method-title`)} testId="pay-method-card">
              <div className="paymethod">
                <div className="paymethod__row" data-testid="pay-method-wallet">
                  <WalletMethodRadio label={t(`${W}.pay-method-wallet`)} />
                  <ActionButton variant="neutralWeak" size="xsmall" data-testid="payment-method-select" onClick={() => setMethodOpen(true)}>
                    {t(`${S}.default.payment-method-change`)}
                  </ActionButton>
                </div>
                <AmountRows
                  testId="wallet-balance-rows"
                  lines={[{ label: t(`${W}.wallet-balance-label`), amount: won(balance) }]}
                />
                <div className="ar__row ar__row--shortfall" data-testid="shortfall-row">
                  <span className="ar__label">{t(`${W}.shortfall-label`)}</span>
                  <span className="ar__value">{wonMinus(shortfall)}</span>
                </div>
                {short ? (
                  <div className="paymethod__pay" data-testid="pay-disabled-in-card">
                    <p className="paymethod__pay-hint">{t(`${W}.pay-disabled-hint`)}</p>
                    <ActionButton variant="brandSolid" size="large" className="full" disabled data-testid="pay-disabled">
                      {t(`${W}.pay-disabled`, { amount: feeText })}
                    </ActionButton>
                  </div>
                ) : null}
              </div>
            </Card>
            {feeCard}
            {cancelCard}
          </div>
        </main>
        <BottomActionArea>
          {short ? null : <p className="bottom-action-area__hint">{t(`${W}.pay-disabled-hint`)}</p>}
          <ActionButton variant="brandSolid" size="large" className="full" data-testid="charge-wallet" onClick={() => setChargeOpen(true)}>
            {t(`${W}.charge-wallet`)}
          </ActionButton>
          {short ? null : (
            <ActionButton variant="brandSolid" size="large" className="full" disabled data-testid="pay-disabled">
              {t(`${W}.pay-disabled`, { amount: feeText })}
            </ActionButton>
          )}
        </BottomActionArea>
        <PaymentMethodSheet S={`${S}.default`} open={methodOpen} onOpenChange={setMethodOpen} value={method} balance={balance} onSelect={setMethod} />
        <ChargeSheet
          S={W}
          open={chargeOpen}
          onOpenChange={setChargeOpen}
          shortfall={shortfall}
          onCharged={(next) => setBalance(next)}
        />
      </div>
    );
  }

  return (
    <div className="page">
      {bar}
      <main className="main">
        {timer("default")}
        <div className="cards">
          {feeCard}
          {cancelCard}
        </div>
      </main>
      <PayBar label={t(`${S}.default.pay-and-find-master`, { amount: feeText })} regionLabel={t(`${S}.default.pay-bar-label`)} testId="pay-and-find-master" pending={payFlow.busy} onClick={() => void onPayClick()} />
      <LoginSheets
        methodDescription={t(`${S}.default.signup-method-sheet-description`)}
        context={{
          methodTitle: t(`${S}.default.signup-method-sheet-title`),
          nameDescription: t(`${S}.default.signup-name-sheet-description`),
          completeLabel: t(`${S}.default.signup-complete`),
          nameReason: t(`${S}.default.name-input-error`),
        }} open={sheetOpen} onClose={() => setSheetOpen(false)} onDone={() => void pay()} />
      <PaymentMethodSheet S={`${S}.default`} open={methodOpen} onOpenChange={setMethodOpen} value={method} balance={balance} onSelect={setMethod} />
    </div>
  );
}
