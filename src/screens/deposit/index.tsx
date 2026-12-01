import { useState } from "react";
import { ActionButton, Badge, Icon, Skeleton } from "@seed-design/react";
import { t } from "../../lib/content.ts";
import { dateLabel, won } from "../../lib/format.ts";
import { IcChevron } from "../../lib/icons.tsx";
import { goBack, navigate } from "../../lib/router.ts";
import type { DepositData, DepositRow } from "../../lib/types.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorScreen, ExceptionFill } from "../_common/ErrorBlock.tsx";
import { InfoList } from "../_common/InfoList.tsx";
import { AppSheet, DoorLabel, Hero } from "../_common/kit.tsx";
import { optionLabel } from "../_common/SummaryList.tsx";
import { Bar, LoadingMessage } from "../_common/Loading.tsx";
import { DepositInfoLines } from "../_common/DepositInfo.tsx";
import { WalletBalanceCard } from "../_common/WalletBalanceCard.tsx";

const S = "screens.deposit";
/** 줄 아래 한 줄 — 상태에 맞는 날짜 (보관 중 = 지급 예정일 · 지급됨 = 지급일 · 보상에 사용 = 보상에 쓴 금액) */
const rowSub = (r: DepositRow) =>
  r.status === "released" && r.releasedAt
    ? t(`${S}.default.deposit-row-released`, { date: dateLabel(r.releasedAt) })
    : r.status === "compensated" && r.compensatedAmount
      ? t(`${S}.default.deposit-row-compensated`, { amount: won(r.compensatedAmount) })
      : t(`${S}.default.deposit-row-due`, { date: dateLabel(r.due) });
const TONE = { holding: "positive", released: "neutral", compensated: "warning" } as const;

export default function Deposit() {
  const { resource, retry } = useResource<DepositData>("/api/deposit");
  const bar = <AppBar onBack={() => goBack("my")} />;
  if (resource.status === "loading") {
    return (
      <div className="page">
        {bar}
        <main className="main" data-testid="deposit-loading">
          {/* 실제 배치 그대로(§20.3 ui-13): 합계 카드(아이콘 40 → 라벨 · 금액 한 시작선, 안내 줄 · 글자 버튼 줄) → 행 카드(왼쪽 두 줄 · 오른쪽 금액 + 배지) */}
          <div className="cards cards--tight-top">
            <div className="card walletbal" aria-hidden="true">
              <div className="walletbal__top">
                <Skeleton width="x10" height="x10" radius="16" tone="neutral" />
                <span className="walletbal__text">
                  <Bar w={2} lh="t4" />
                  <Bar w={4} lh="t9" />
                </span>
              </div>
              <div className="walletbal__below">
                <Bar w="full" lh="t4" />
                <Bar w={3} lh="t5" className="skel-link" />
              </div>
            </div>
            <div className="card" aria-hidden="true">
              <div className="skel-split skel-deprow" data-testid="row-skeleton">
                <span className="skel-lines skel-grow">
                  <Bar w={4} lh="t5" />
                  <Bar w={3} lh="t4" />
                </span>
                <span className="skel-lines skel-deprow__right">
                  <Bar w={2} lh="t5" />
                  <Skeleton className="skel-w1" height="x5" radius="full" tone="neutral" />
                </span>
              </div>
            </div>
            <LoadingMessage text={t(`${S}.loading.loading-message`)} />
          </div>
        </main>
      </div>
    );
  }
  if (resource.status === "error") {
    return <ErrorScreen bar={bar} title={t(`${S}.error.exception-title`)} callout={t(`${S}.error.error-callout`)} retryLabel={t(`${S}.error.retry`)} onRetry={retry} testId="retry" />;
  }
  return <Body data={resource.data} bar={bar} />;
}

function Body({ data, bar }: { data: DepositData; bar: React.ReactNode }) {
  const [row, setRow] = useState<DepositRow | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);

  if (data.rows.length === 0) {
    return (
      <div className="page">
        {bar}
        <main className="main">
          <ExceptionFill>
            <Hero file="empty-history" size={96} title={t(`${S}.empty.empty-title`)} sub={t(`${S}.empty.empty-sub`)} />
          </ExceptionFill>
        </main>
        <BottomActionArea>
          <ActionButton variant="brandSolid" size="large" className="full" data-testid="view-my-orders" onClick={() => void navigate("my-orders")}>
            {t(`${S}.empty.view-my-orders`)}
          </ActionButton>
        </BottomActionArea>
      </div>
    );
  }

  const detailKey = row?.status === "released" ? "released" : row?.status === "compensated" ? "compensated" : "default";
  return (
    <div className="page">
      {bar}
      <main className="main">
        <div className="cards cards--tight-top">
          {/* LQ-012 — 지갑 잔액 카드와 같은 부품 · 같은 배치(아이콘 40 → 라벨 · 금액 한 시작선). 안내 · 버튼은 카드 아래에 이어진다 */}
          <WalletBalanceCard
            iconFile="my-deposit"
            label={t(`${S}.default.deposit-total-label`)}
            amount={won(data.total)}
            testId="deposit-total-card"
            amountTestId="deposit-total"
            below={
              <>
                <p className="card__cap card__cap--flush">{t(`${S}.default.deposit-intro`)}</p>
                <ActionButton variant="ghost" size="medium" color="fg.brandContrast" className="card__ghost card__ghost--left" data-testid="deposit-info" onClick={() => setInfoOpen(true)}>
                  {t(`${S}.default.deposit-info`)}
                </ActionButton>
              </>
            }
          />

          <Card testId="deposit-rows" label={t(`${S}.default.deposit-total-label`)}>
            <div className="deprows">
              {data.rows.map((r, i) => (
                <button key={r.id} type="button" className="deprow" data-testid={i === 0 ? "open-deposit-row" : `open-deposit-row-${i}`} onClick={() => setRow(r)}>
                  <span className="deprow__left">
                    <DoorLabel id={r.doorType} className="deprow__name" />
                    <span className="metaline">{rowSub(r)}</span>
                  </span>
                  <span className="deprow__right">
                    <span className="deprow__amount">{won(r.amount)}</span>
                    <Badge tone={TONE[r.status]} variant="weak" size="medium">
                      {t(`${S}.default.deposit-status-${r.status}`)}
                    </Badge>
                  </span>
                  <span className="deprow__chev" aria-hidden="true">
                    <Icon svg={IcChevron} size="x5" />
                  </span>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </main>

      <AppSheet
        open={row !== null}
        onOpenChange={(open) => !open && setRow(null)}
        testId="deposit-row-sheet"
        title={row ? optionLabel("door-type", row.doorType) : ""}
        footer={
          <>
            {row?.status === "compensated" ? (
              <ActionButton variant="brandSolid" size="large" className="full" data-testid="deposit-sheet-go-wallet" onClick={() => void navigate("wallet", { filter: "compensation" })}>
                {t(`${S}.compensated.deposit-sheet-go-wallet`)}
              </ActionButton>
            ) : null}
            <ActionButton variant="neutralWeak" size="large" className="full" onClick={() => setRow(null)}>
              {t("common.action.close")}
            </ActionButton>
          </>
        }
      >
        {row ? (
          <>
            <InfoList
              testId="deposit-detail"
              rows={[
                { key: "amount", label: t(`${S}.${detailKey}.detail-amount`), value: won(row.amount) },
                ...(row.status === "holding" ? [{ key: "due", label: t(`${S}.${detailKey}.detail-due`), value: dateLabel(row.due) }] : []),
                { key: "status", label: t(`${S}.${detailKey}.detail-status`), value: t(`${S}.${detailKey}.deposit-status-${row.status}`) },
                ...(row.status === "released" && row.releasedAt ? [{ key: "released", label: t(`${S}.released.detail-released-at`), value: dateLabel(row.releasedAt) }] : []),
                ...(row.status === "compensated" && row.compensatedAmount
                  ? [
                      { key: "comp", label: t(`${S}.compensated.detail-compensated-amount`), value: won(row.compensatedAmount) },
                      { key: "left", label: t(`${S}.compensated.detail-remaining-amount`), value: won(row.amount - row.compensatedAmount) },
                      { key: "issue", label: t(`${S}.compensated.detail-related-issue`), value: t(`common.issue.reason-${row.issueReason ?? "other"}`) },
                    ]
                  : []),
              ]}
            />
            {row.status === "released" ? <p className="card__cap card__cap--flush">{t(`${S}.released.detail-released-note`)}</p> : null}
            {row.status === "compensated" ? (
              <>
                <p className="card__cap card__cap--flush">{t(`${S}.compensated.detail-compensated-note`)}</p>
                <p className="card__cap card__cap--flush" data-testid="detail-compensated-wallet-note">
                  {t(`${S}.compensated.detail-compensated-wallet-note`)}
                </p>
              </>
            ) : null}
          </>
        ) : null}
      </AppSheet>

      <AppSheet
        open={infoOpen}
        onOpenChange={setInfoOpen}
        testId="deposit-info-sheet"
        title={t("common.deposit.info-title")}
        iconFile="my-deposit"
        footer={
          <ActionButton variant="neutralWeak" size="large" className="full" onClick={() => setInfoOpen(false)}>
            {t("common.deposit.info-close")}
          </ActionButton>
        }
      >
        <DepositInfoLines />
      </AppSheet>
    </div>
  );
}
