import { useState } from "react";
import { ActionButton, BottomSheet, Callout, Chip, Icon, Skeleton } from "@seed-design/react";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { dateLabel, num, won } from "../../lib/format.ts";
import { IcCheck } from "../../lib/icons.tsx";
import { goBack, takeNavParams } from "../../lib/router.ts";
import type { WalletData, WalletRow } from "../../lib/types.ts";
import { todayKst } from "../../lib/kst.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorScreen, ExceptionFill } from "../_common/ErrorBlock.tsx";
import { Hero, useToast } from "../_common/kit.tsx";
import { Bar, LoadingMessage } from "../_common/Loading.tsx";
import { ChargeSheet } from "../_common/pay.tsx";
import { BankList, RefundAccountFields, accountReady, last4, type RefundAccountValue } from "../_common/RefundAccount.tsx";
import { SavingButton } from "../_common/SavingButton.tsx";
import { SheetHeader } from "../_common/SheetHeader.tsx";
import { WalletBalanceCard } from "../_common/WalletBalanceCard.tsx";

const S = "screens.wallet";
type Filter = "all" | "charge" | "use" | "refund" | "compensation";
// 칩 순서: 전체 · 충전 · 결제 · 환불 입금 · 보상 (wr-02)
const CHIPS: { id: Filter; key: string }[] = [
  { id: "all", key: "all" },
  { id: "charge", key: "charge" },
  { id: "use", key: "use" },
  { id: "refund", key: "refund" },
  { id: "compensation", key: "compensation" },
];

export default function Wallet() {
  const { resource, retry } = useResource<WalletData>("/api/wallet");
  const bar = <AppBar onBack={() => goBack("my")} />;
  if (resource.status === "loading") {
    return (
      <div className="page">
        {bar}
        <main className="main" data-testid="wallet-loading">
          {/* 실제 배치 그대로(§20.3 ui-13): 잔액 카드(아이콘 40 → 라벨 · 금액 한 시작선, 충전금 · 환불금 두 줄) → 내역 카드(제목 · 칩 5개 · 월 · 줄 4개) → 하단 행동 영역 */}
          <div className="cards cards--tight-top">
            <div className="card walletbal" aria-hidden="true">
              <div className="walletbal__top">
                <Skeleton width="x10" height="x10" radius="16" tone="neutral" />
                <span className="walletbal__text">
                  <Bar w={2} lh="t4" />
                  <Bar w={4} lh="t9" />
                </span>
              </div>
              <div className="walletbal__rows">
                {[0, 1].map((i) => (
                  <div className="skel-split skel-setrow--s" key={i}>
                    <Bar w={2} lh="t5" />
                    <Bar w={2} lh="t5" />
                  </div>
                ))}
              </div>
            </div>
            <div className="card" aria-hidden="true">
              <div className="skel-gap-x3" data-testid="history-skeleton">
                <Bar className="card__title" w={3} lh="t7" />
                <div className="skel-chips">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="skel-grow" height="x10" radius="full" tone="neutral" />
                  ))}
                </div>
                <Bar w={2} lh="t5" />
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <div className="skel-split skel-histrow" key={i}>
                    <span className="skel-lines skel-grow">
                      <Bar w={3} lh="t5" />
                      <Bar w={2} lh="t4" />
                    </span>
                    <Bar w={2} lh="t5" />
                  </div>
                ))}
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
  return <Body data={resource.data} bar={bar} />;
}

const signed = (row: WalletRow) => (row.amount < 0 ? t("common.format.won-minus", { n: num(Math.abs(row.amount)) }) : t("common.format.won-plus", { n: num(row.amount) }));
/** 내역 줄 제목 — 결제는 무엇을 결제했는지(실측비 · 시공 대금)로 갈린다 (wr-30) */
const rowTitle = (row: WalletRow) => t(`${S}.default.history-type-${row.kind === "use" ? `use-${row.useKind ?? "measure"}` : row.kind}`);

const initialFilter = (fromNav?: string): Filter => {
  const q = new URLSearchParams(location.search).get("filter") ?? fromNav;
  return q === "compensation" ? "compensation" : "all";
};

function Body({ data, bar }: { data: WalletData; bar: React.ReactNode }) {
  const [nav] = useState(() => takeNavParams());
  const [chargeOpen, setChargeOpen] = useState(data.charge_state !== "idle");
  const [balance, setBalance] = useState(data.balance);
  const [charge, setCharge] = useState(data.charge);
  const [history, setHistory] = useState(data.history);
  const [refundDone, setRefundDone] = useState(data.refundRequest ?? null);
  const empty = history.length === 0;
  const K = empty ? "empty" : "default";
  const [filter, setFilter] = useState<Filter>(() => initialFilter(nav.filter));
  const toast = useToast();

  /* 환불 계좌 시트 */
  const refundTotal = balance - charge;
  // 신청 금액은 지금 지갑의 환불금(현재 데이터) — 이전 화면에서 넘어온 값으로 고정하지 않는다. 카드의 환불금 · 시트 · 요청이 같은 값
  const requestAmount = refundTotal;
  const [refundOpen, setRefundOpen] = useState(data.refund_state === "requesting" || Boolean(nav.openRefund));
  const [refundPhase, setRefundPhase] = useState<"idle" | "requesting" | "error">(data.refund_state === "requesting" ? "requesting" : "idle");
  const [bankStep, setBankStep] = useState(false);
  const [form, setForm] = useState<RefundAccountValue>(data.refundDraft ?? { bank: "", account: "", holder: "" });
  const submitRefund = async () => {
    setRefundPhase("requesting");
    try {
      await api("/api/wallet/refund", { method: "POST", body: { amount: requestAmount, bank: form.bank, account: form.account, holder: form.holder } });
      setRefundOpen(false);
      setRefundPhase("idle");
      setBalance((b) => b - requestAmount);
      setHistory((h) => [{ id: `rq${h.length}`, kind: "refund-request", date: todayKst(), amount: -requestAmount }, ...h]);
      setRefundDone({ amount: requestAmount, bank: form.bank, last4: last4(form.account) });
      toast(t(`${S}.refund-requested.refund-requested-toast`), "refund-requested-toast");
    } catch {
      setRefundPhase("error");
    }
  };

  const rows = history.filter((r) => filter === "all" || r.kind === filter);
  // 월 묶음
  const months = Array.from(new Set(rows.map((r) => r.date.slice(0, 7))));
  const noRefund = refundTotal <= 0;
  // 환불금이 없을 때의 문구 묶음 — 신청을 막 마친 뒤는 refund-requested, 그 밖은 empty(= refund-zero 와 같은 문구)
  const R = refundDone ? "refund-requested" : "empty";
  // LQ-006 — 환불 실패 시트는 안내가 붙어 길어지므로 이 시트만 본문이 줄어 스크롤되게(`sheet-opk--fit` 제외) [다시 시도]가 늘 화면 안에 남는다. 공통 --fit 은 그대로

  return (
    <div className="page">
      {bar}
      <main className="main">
        <div className="cards cards--tight-top">
          {refundDone ? (
            <section className="card notice-card" data-testid="refund-requested-notice" aria-label={t(`${S}.refund-requested.refund-requested-notice-title`)}>
              <p className="notice-card__head">
                <span className="notice-card__check" aria-hidden="true">
                  <Icon svg={IcCheck} size="x5" />
                </span>
                {t(`${S}.refund-requested.refund-requested-notice-title`)}
              </p>
              <p className="notice-card__sub">{t(`${S}.refund-requested.refund-requested-notice`, { amount: won(refundDone.amount), bank: refundDone.bank, last4: refundDone.last4 })}</p>
            </section>
          ) : null}

          <WalletBalanceCard label={t(`${S}.${K}.balance-label`)} amount={won(balance)}>
            <div className="walletbal__row" data-testid="wallet-charge-row">
              <span>{t(`${S}.${K}.balance-charge-label`)}</span>
              <span>{won(charge)}</span>
            </div>
            <div className="walletbal__row" data-testid="wallet-refund-row">
              <span>{t(`${S}.${K}.balance-refund-label`)}</span>
              <span>{won(refundTotal)}</span>
              <ActionButton variant="neutralWeak" size="medium" disabled={noRefund} data-testid="withdraw-refund" onClick={() => setRefundOpen(true)}>
                {t(`${S}.${noRefund ? R : "default"}.refund-row-action`)}
              </ActionButton>
            </div>
            {noRefund ? (
              <p className="walletbal__reason" data-testid="refund-disabled-reason">
                {t(`${S}.${R}.refund-disabled-reason`)}
              </p>
            ) : null}
          </WalletBalanceCard>

          {empty ? null : (
            <Card title={t(`${S}.default.history-title`)} testId="history-card">
              <div className="chips chips--filter" data-testid="history-chips">
                {CHIPS.map((c) => (
                  <Chip.Root key={c.id} variant="outlineWeak" size="medium" className="chip-pick" data-checked={filter === c.id ? "" : undefined} aria-pressed={filter === c.id} data-testid={`history-chip-${c.id}`} onClick={() => setFilter(c.id)}>
                    <Chip.Label>{t(`${S}.default.history-chip-${c.key}`)}</Chip.Label>
                  </Chip.Root>
                ))}
              </div>
              {rows.length === 0 ? (
                <p className="card__cap" data-testid="history-filter-empty">
                  {t(`${S}.default.history-filter-empty`)}
                </p>
              ) : (
                months.map((m) => {
                  const [year, month] = m.split(/\D/).map(Number);
                  return (
                    <div className="histmonth" key={m}>
                      <p className="histmonth__title">{t("common.format.month", { year, month })}</p>
                      {rows
                        .filter((r) => r.date.startsWith(m))
                        .map((r) => (
                          <div className="histrow" key={r.id} data-testid="history-row" data-kind={r.kind} data-new={r.id.startsWith("n") ? "" : undefined}>
                            <span className="histrow__left">
                              <span className="histrow__type">{rowTitle(r)}</span>
                              <span className="metaline">{dateLabel(r.date)}</span>
                            </span>
                            <span className="histrow__amount">{signed(r)}</span>
                          </div>
                        ))}
                    </div>
                  );
                })
              )}
            </Card>
          )}
        </div>
        {empty ? (
          <ExceptionFill>
            <Hero file="empty-history" size={96} title={t(`${S}.empty.empty-title`)} sub={t(`${S}.empty.empty-sub`)} testId="empty-header" />
          </ExceptionFill>
        ) : null}
      </main>

      <BottomActionArea>
        <ActionButton variant="brandSolid" size="large" className="full" data-testid="open-charge" onClick={() => setChargeOpen(true)}>
          {t(`${S}.${K}.open-charge`)}
        </ActionButton>
      </BottomActionArea>

      <ChargeSheet
        S={`${S}.${K}`}
        open={chargeOpen}
        onOpenChange={setChargeOpen}
        phase={data.charge_state}
        onCharged={(next, amount) => {
          setCharge((c) => c + amount);
          setBalance(next);
          setHistory((h) => [{ id: `n${h.length}`, kind: "charge", date: todayKst(), amount }, ...h]);
          toast(t(`${S}.default.charge-done-toast`, { amount: won(amount) }), "charge-done-toast");
        }}
      />

      {/* 환불 계좌 시트 — 은행 목록은 같은 시트 안에서 화면이 바뀐다 (bank-select-sheet) */}
      <BottomSheet.Root open={refundOpen} onOpenChange={(o) => (refundPhase === "requesting" ? undefined : setRefundOpen(o))}>
        <BottomSheet.Backdrop />
        <BottomSheet.Positioner>
          {bankStep ? (
            <BottomSheet.Content className="sheet-opk" data-testid="bank-select-sheet">
              <SheetHeader title={t("common.refund-account.bank-select-sheet-title")} />
              <BottomSheet.Body>
                <div className="sheet-body">
                  <BankList
                    banks={data.banks}
                    onPick={(bank) => {
                      setForm((f) => ({ ...f, bank }));
                      setBankStep(false);
                    }}
                  />
                </div>
              </BottomSheet.Body>
            </BottomSheet.Content>
          ) : (
            <BottomSheet.Content className={refundPhase === "error" ? "sheet-opk sheet-opk--divided" : "sheet-opk sheet-opk--fit"} data-testid="refund-account-sheet">
              <SheetHeader
                title={refundPhase === "error" ? t(`${S}.refund-error.refund-error-title`) : t(`${S}.default.refund-sheet-title`)}
                icon={refundPhase === "error" ? "pay-fail" : undefined}
                iconFile={refundPhase === "error" ? undefined : "my-wallet"}
              />
              <BottomSheet.Body>
                <div className="sheet-body">
                  <div className="refund-amount-box" data-testid="refund-sheet-amount">
                    <span className="metaline">{t(`${S}.default.refund-sheet-amount-label`)}</span>
                    <p className="refund-amount-box__amount">{won(requestAmount)}</p>
                  </div>
                  <RefundAccountFields value={form} onChange={setForm} onOpenBank={() => setBankStep(true)} readOnly={refundPhase === "requesting"} />
                  {nav.walletRefund && nav.walletRefund > 0 && requestAmount > nav.walletRefund ? (
                    <p className="sheet-reason" data-testid="refund-wallet-note">
                      {t(`${S}.${refundPhase === "requesting" ? "refund-requesting" : refundPhase === "error" ? "refund-error" : "default"}.refund-sheet-with-compensation-note`, { amount: won(nav.walletRefund) })}
                    </p>
                  ) : null}
                  <p className="sheet-reason refund-timing" data-testid="refund-timing-note">
                    {t("common.refund.timing-note")}
                  </p>
                </div>
              </BottomSheet.Body>
              <BottomSheet.Footer>
                <div className="sheet-footer">
                  {/* 실패 이유 — 버튼 바로 위 (본문이 길어도 스크롤 없이 보인다) */}
                  {refundPhase === "error" ? (
                    <Callout.Root tone="critical" data-testid="refund-error-message">
                      <Callout.Content>
                        <Callout.Description>{t(`${S}.refund-error.refund-error-message`)}</Callout.Description>
                      </Callout.Content>
                    </Callout.Root>
                  ) : null}
                  {refundPhase === "requesting" ? (
                    <SavingButton label={t(`${S}.refund-requesting.submit-refund-locked`)} testId="refund-progress" />
                  ) : refundPhase === "error" ? (
                    <ActionButton variant="brandSolid" size="large" className="full" data-testid="retry-refund" onClick={() => void submitRefund()}>
                      {t(`${S}.refund-error.retry-refund`)}
                    </ActionButton>
                  ) : (
                    <ActionButton variant="brandSolid" size="large" className="full" disabled={!accountReady(form)} data-testid="submit-refund" onClick={() => void submitRefund()}>
                      {t(`${S}.default.submit-refund`)}
                    </ActionButton>
                  )}
                </div>
              </BottomSheet.Footer>
            </BottomSheet.Content>
          )}
        </BottomSheet.Positioner>
      </BottomSheet.Root>
    </div>
  );
}
