import { Fragment, useEffect, useState } from "react";
import { Callout, Skeleton } from "@seed-design/react";
import { AmountRows } from "../../components/custom/AmountRows/AmountRows.tsx";
import { PayBar } from "../../components/custom/PayBar/PayBar.tsx";
import { api } from "../../lib/api.ts";
import { NO_ALT, t } from "../../lib/content.ts";
import { remaining, won } from "../../lib/format.ts";
import { goBack, navigate } from "../../lib/router.ts";
import type { PaymentSummary } from "../../lib/types.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorCallout, ErrorScreen, RetryArea, StateIcon } from "../_common/ErrorBlock.tsx";
import { Processing } from "../_common/Loading.tsx";
import { optionLabel } from "../_common/SummaryList.tsx";
import { SignupSheets } from "./SignupSheets.tsx";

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
    return <ErrorScreen bar={bar} title={t("common.toast.error-generic")} lines={[t("common.toast.offline")]} retryLabel={t(`${S}.error.retry-payment`)} onRetry={retry} testId="retry" />;
  }
  return <Payment summary={resource.data} bar={bar} />;
}

/** 실측비에 포함된 것 3줄 — 항목마다 다른 3D 아이콘 (방문 · 추천 · 견적) */
const INCLUDED_ICON = { 1: "visit", 2: "recommend", 3: "quote" } as const;

function Payment({ summary, bar }: { summary: PaymentSummary; bar: React.ReactNode }) {
  const [status, setStatus] = useState(summary.payment.status);
  const [sheetOpen, setSheetOpen] = useState(false);
  const feeText = won(summary.fee);

  const pay = async () => {
    setSheetOpen(false);
    setStatus("processing");
    try {
      await api("/api/payments", { method: "POST", body: {} });
      await navigate("order-detail");
    } catch {
      setStatus("failed");
    }
  };

  // 결제 처리 중인 채로 열린 주문(응답의 payment.status)은 이어서 처리한다
  useEffect(() => {
    if (summary.payment.status === "processing") void pay();
    // 처음 한 번만
  }, []);

  const onPayClick = async () => {
    const session = await api<{ loggedIn: boolean }>("/api/session");
    if (session.loggedIn) void pay();
    else setSheetOpen(true);
  };

  /* 의뢰 요약 — 바로 앞 확인 단계에서 본 내용이라 값만 가운데점으로 이은 한 줄(최대 2줄) */
  const req = summary.request;
  const summaryItems = [optionLabel("door-type", req.doorType), optionLabel("place", req.place), optionLabel("width", req.width), req.address].filter(Boolean) as string[];
  // 가운뎃점 앞뒤에서 줄이 꺾이지 않게 항목(묶음) 단위로 끊는다 — 점은 앞 항목에 붙인다. 긴 주소만 어절에서 꺾인다
  const summaryLine = summaryItems.map((item, i) => (
    <Fragment key={item}>
      <span className="nb">{i === summaryItems.length - 1 ? item : `${item} ·`}</span>{" "}
    </Fragment>
  ));
  const timer = (key: "default" | "error") => (
    <div className="outer">
      <Callout.Root tone="warning" data-testid="auto-cancel-timer">
        <Callout.Content>
          <Callout.Title>{t(`${S}.${key}.auto-cancel-timer-title`, { remaining: remaining(summary.autoCancelRemainingSec) })}</Callout.Title>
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

  /* 결제 실패 */
  if (status === "failed") {
    return (
      <div className="page">
        {bar}
        <main className="main">
          <StateIcon name="pay-fail" />
          <ErrorCallout testId="pay-error-callout" title={t(`${S}.error.pay-error-title`)} lines={[t(`${S}.error.pay-error-description`)]} />
          {timer("error")}
        </main>
        <RetryArea retryLabel={t(`${S}.error.retry-payment`)} onRetry={() => void pay()} testId="retry-payment" />
      </div>
    );
  }

  return (
    <div className="page">
      {bar}
      <main className="main">
        {timer("default")}
        <div className="cards">
          <Card testId="fee-card" label={t(`${S}.default.fee-amount-label`)}>
            <p className="card__summary" data-testid="request-summary" aria-label={t(`${S}.default.request-summary-title`)}>
              {summaryLine}
            </p>
            <div className="card__rule" data-testid="fee-amount">
              <AmountRows lines={[{ label: t(`${S}.default.fee-amount-label`), amount: feeText }]} />
              <p className="card__cap card__cap--x2">{t(`${S}.default.fee-amount-caption`)}</p>
            </div>
            <div className="card__rule" data-testid="fee-included">
              <h2 className="card__subtitle">{t(`${S}.default.fee-included-title`)}</h2>
              <ul className="incl">
                {([1, 2, 3] as const).map((n) => (
                  <li key={n}>
                    <img className="incl__icon" src={`/assets/3d-blender/status-icons/${INCLUDED_ICON[n]}.png`} alt={NO_ALT} width={256} height={256} />
                    <span>{t(`${S}.default.fee-included-item-${n}`)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
          <Card title={t(`${S}.default.cancel-rule-title`)} testId="cancel-rule">
            <div className="refund">
              <p>{t(`${S}.default.cancel-rule-line-1`)}</p>
              <p>{t(`${S}.default.cancel-rule-line-2`)}</p>
            </div>
          </Card>
        </div>
      </main>
      <PayBar label={t(`${S}.default.pay-and-find-master`, { amount: feeText })} regionLabel={t(`${S}.default.pay-bar-label`)} testId="pay-and-find-master" onClick={onPayClick} />
      <SignupSheets open={sheetOpen} onClose={() => setSheetOpen(false)} onDone={() => void pay()} />
    </div>
  );
}

