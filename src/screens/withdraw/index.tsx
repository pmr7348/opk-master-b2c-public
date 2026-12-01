import { useState } from "react";
import { ActionButton, Callout, Icon, RadioGroup, RadioGroupField, Skeleton } from "@seed-design/react";
import { api } from "../../lib/api.ts";
import { setLastEntry } from "../../lib/auth.ts";
import { t } from "../../lib/content.ts";
import { won } from "../../lib/format.ts";
import { IcCheck, IcClose } from "../../lib/icons.tsx";
import { goBack, navigate } from "../../lib/router.ts";
import type { WithdrawData } from "../../lib/types.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorScreen } from "../_common/ErrorBlock.tsx";
import { AppSheet, ConfirmDialog, Hero } from "../_common/kit.tsx";
import { useRequestAction } from "../_common/useRequestAction.ts";
import { BankList, RefundAccountFields, accountReady, type RefundAccountValue } from "../_common/RefundAccount.tsx";
import { Bar, HeroSkeleton, LoadingMessage } from "../_common/Loading.tsx";

const S = "screens.withdraw";
const REASONS = ["no-use", "done", "service", "other"] as const;

export default function Withdraw() {
  const { resource, retry } = useResource<WithdrawData>("/api/withdraw");
  const bar = <AppBar onBack={() => goBack("my")} />;
  if (resource.status === "loading") {
    return (
      <div className="page">
        {bar}
        <main className="main" data-testid="withdraw-loading">
          {/* 실제 배치 그대로(§20.3 ui-13): 머리(아이콘 · 제목 · 보조 — 배지 없음) → 카드 3장(사라지는 것 2줄 · 남는 것 2줄 · 이유 라디오 4줄) → 하단 행동 영역 */}
          <HeroSkeleton badge={false} />
          <div className="cards">
            {/* 사라지는 것: 첫 행은 보조 줄 하나가 붙는다(주문 N건) · 남는 것: 두 행 모두 글이 두 줄 */}
            {["lose", "keep"].map((kind) => (
              <div className="card" key={kind} aria-hidden="true">
                <div className="skel-gap-x3">
                  <Bar className="card__title" w={3} lh="t7" />
                  {[0, 1].map((r) => (
                    <div className="skel-row" key={r}>
                      <Skeleton width="x5" height="x5" radius="full" tone="neutral" />
                      <span className="skel-lines skel-grow">
                        <Bar w={r === 0 ? 5 : 4} lh="t5" />
                        {kind === "keep" ? <Bar w={3} lh="t4" /> : r === 0 ? <Bar w={3} lh="t4" /> : null}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div className="card" aria-hidden="true">
              <div className="skel-gap-x3">
                <Bar className="card__title" w={3} lh="t7" />
                <div className="stack">
                  {[0, 1, 2, 3].map((i) => (
                    <div className="skel-row skel-row--touch" key={i}>
                      <Skeleton width="x6" height="x6" radius="full" tone="neutral" />
                      <Bar w={4} lh="t5" />
                    </div>
                  ))}
                </div>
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
  return <Flow data={resource.data} bar={bar} />;
}

function Flow({ data, bar }: { data: WithdrawData; bar: React.ReactNode }) {
  const K = data.phase;
  const [reason, setReason] = useState("");
  const [form, setForm] = useState<RefundAccountValue>({ bank: "", account: "", holder: "" });
  const [bankOpen, setBankOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const withdrawAction = useRequestAction(async () => {
    await api("/api/withdraw", { method: "POST", body: { reason, bank: form.bank, account: form.account, holder: form.holder } });
    // 탈퇴가 끝나면 lastEntry=browse — 다시 열면 로그인 전 홈 (flows F10 11)
    setLastEntry("browse");
    await navigate("home");
  });
  const busy = withdrawAction.busy;
  const withdraw = () => withdrawAction.run();
  const ready = accountReady(form);

  return (
    <div className="page">
      {bar}
      <main className="main">
        {K === "default" ? <Hero file="withdraw-wave" title={t(`${S}.default.state-title`)} sub={t(`${S}.default.state-sub`)} /> : null}
        {K === "blocked" ? <Hero status="issue" title={t(`${S}.blocked.state-title`)} sub={t(`${S}.blocked.state-sub`, { count: data.activeCount })} /> : null}
        {K === "refund-account" ? <Hero file="my-wallet" title={t(`${S}.refund-account.state-title`)} sub={t(`${S}.refund-account.state-sub`)} /> : null}

        <div className="cards">
          {K === "default" ? (
            <>
              <Card title={t(`${S}.default.withdraw-lose-title`)} testId="lose-card">
                <ul className="loselist" data-testid="lose-list">
                  <li>
                    <span className="loselist__mark loselist__mark--lose" aria-hidden="true">
                      <Icon svg={IcClose} size="x4" />
                    </span>
                    <span>{t(`${S}.default.lose-item-as`)}</span>
                    <span className="metaline">{t(`${S}.default.lose-item-as-count`, { count: data.assuredCount })}</span>
                  </li>
                  <li>
                    <span className="loselist__mark loselist__mark--lose" aria-hidden="true">
                      <Icon svg={IcClose} size="x4" />
                    </span>
                    <span>{t(`${S}.default.lose-item-history`)}</span>
                  </li>
                </ul>
              </Card>
              <Card title={t(`${S}.default.keep-title`)} testId="keep-card">
                <ul className="loselist" data-testid="keep-list">
                  <li>
                    <span className="loselist__mark loselist__mark--keep" aria-hidden="true">
                      <Icon svg={IcCheck} size="x4" />
                    </span>
                    <span>{t(`${S}.default.keep-item-deposit`)}</span>
                  </li>
                  <li>
                    <span className="loselist__mark loselist__mark--keep" aria-hidden="true">
                      <Icon svg={IcCheck} size="x4" />
                    </span>
                    <span>{t(`${S}.default.keep-item-as`)}</span>
                  </li>
                </ul>
              </Card>
              <Card title={t(`${S}.default.reason-title`)} testId="reason-card">
                <RadioGroupField.Root value={reason} onValueChange={setReason} data-testid="withdraw-reasons">
                  <RadioGroup.Root className="stack">
                    {REASONS.map((r) => (
                      <RadioGroup.Item key={r} value={r} size="large" className="touch-row" data-testid={`withdraw-reason-${r}`}>
                        <RadioGroup.ItemHiddenInput />
                        <RadioGroup.ItemControl><RadioGroup.ItemIndicator /></RadioGroup.ItemControl>
                        <RadioGroup.ItemLabel>{t(`${S}.default.reason-${r}`)}</RadioGroup.ItemLabel>
                      </RadioGroup.Item>
                    ))}
                  </RadioGroup.Root>
                </RadioGroupField.Root>
              </Card>
            </>
          ) : null}

          {K === "blocked" ? (
            <Callout.Root tone="warning" data-testid="blocked-callout">
              <Callout.Content>
                <Callout.Description>{t(`${S}.blocked.blocked-callout`, { count: data.activeCount })}</Callout.Description>
              </Callout.Content>
            </Callout.Root>
          ) : null}

          {K === "refund-account" ? (
            <>
              <Card testId="refund-amount-card" label={t(`${S}.refund-account.refund-amount-label`)}>
                <div className="stack stack--x2">
                  <span className="card__cap card__cap--flush">{t(`${S}.refund-account.refund-amount-label`)}</span>
                  <span className="bignum" data-testid="refund-amount">
                    {won(data.refundAmount)}
                  </span>
                  <span className="metaline" data-testid="refund-timing-note">
                    {t(`${S}.refund-account.refund-timing-note`)}
                  </span>
                </div>
              </Card>
              <Card testId="account-card" label={t(`${S}.refund-account.account-label`)}>
                <RefundAccountFields value={form} onChange={setForm} onOpenBank={() => setBankOpen(true)} />
              </Card>
            </>
          ) : null}
        </div>
      </main>

      <BottomActionArea>
        {K === "default" ? (
          <ActionButton variant="criticalSolid" size="large" className="full" data-testid="withdraw" onClick={() => setConfirmOpen(true)}>
            {t(`${S}.default.withdraw`)}
          </ActionButton>
        ) : null}
        {K === "blocked" ? (
          <>
            <ActionButton variant="brandSolid" size="large" className="full" data-testid="view-active-orders" onClick={() => void navigate("my-orders")}>
              {t(`${S}.blocked.view-active-orders`)}
            </ActionButton>
            <ActionButton variant="criticalSolid" size="large" className="full" disabled data-testid="withdraw-disabled">
              {t(`${S}.blocked.withdraw-disabled`)}
            </ActionButton>
          </>
        ) : null}
        {K === "refund-account" ? (
          <ActionButton variant="criticalSolid" size="large" className="full" disabled={!ready} data-testid="save-account-and-withdraw" onClick={() => setConfirmOpen(true)}>
            {t(`${S}.refund-account.save-account-and-withdraw`)}
          </ActionButton>
        ) : null}
      </BottomActionArea>

      {K === "default" ? (
        <ConfirmDialog
          open={confirmOpen}
          onOpenChange={setConfirmOpen}
          testId="withdraw-confirm-dialog"
          title={t(`${S}.default.withdraw-dialog-title`)}
          description={t(`${S}.default.withdraw-dialog-description`)}
          dismissLabel={t(`${S}.default.withdraw-dismiss`)}
          confirmLabel={t(`${S}.default.withdraw-confirm`)}
          onConfirm={() => void withdraw()}
          busy={busy}
        />
      ) : null}

      {K === "refund-account" ? (
        <>
          <AppSheet open={bankOpen} onOpenChange={setBankOpen} testId="bank-select-sheet" title={t(`${S}.refund-account.bank-select-sheet-title`)}>
            <BankList
              banks={data.banks}
              onPick={(b) => {
                setForm((f) => ({ ...f, bank: b }));
                setBankOpen(false);
              }}
            />
          </AppSheet>
          <ConfirmDialog
            open={confirmOpen}
            onOpenChange={setConfirmOpen}
            testId="withdraw-confirm-dialog"
            title={t(`${S}.refund-account.withdraw-confirm-dialog-title`)}
            description={t(`${S}.refund-account.withdraw-confirm-dialog-description`, { amount: won(data.refundAmount) })}
            dismissLabel={t(`${S}.refund-account.withdraw-confirm-dialog-dismiss`)}
            confirmLabel={t(`${S}.refund-account.withdraw-confirm-dialog-confirm`)}
            onConfirm={() => void withdraw()}
            busy={busy}
          />
        </>
      ) : null}
    </div>
  );
}
