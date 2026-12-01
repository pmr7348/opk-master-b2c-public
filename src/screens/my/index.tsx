import { useState } from "react";
import { ActionButton, Avatar, Box, Skeleton } from "@seed-design/react";
import { BottomTabBar } from "../../components/custom/BottomTabBar/BottomTabBar.tsx";
import { api } from "../../lib/api.ts";
import { setLastEntry } from "../../lib/auth.ts";
import { t } from "../../lib/content.ts";
import { won } from "../../lib/format.ts";
import { navigate } from "../../lib/router.ts";
import type { MyData } from "../../lib/types.ts";
import { useResource } from "../../lib/useResource.ts";
import { ErrorScreen, ExceptionFill } from "../_common/ErrorBlock.tsx";
import { CustomerSupportSheet } from "../_common/SupportSheet.tsx";
import { WalletBalanceCard } from "../_common/WalletBalanceCard.tsx";
import { LoginSheets } from "../_common/LoginSheets.tsx";
import { ConfirmDialog, Hero, MenuRow, TabAppBar } from "../_common/kit.tsx";
import { useRequestAction } from "../_common/useRequestAction.ts";
import { Bar, LoadingMessage } from "../_common/Loading.tsx";

const S = "screens.my";

export default function My() {
  const { resource, retry } = useResource<MyData>("/api/my");
  const bar = <TabAppBar title={t("common.appbar.my")} />;
  if (resource.status === "loading") {
    return (
      <div className="page">
        {bar}
        <main className="main" data-testid="my-loading">
          {/* 실제 배치 그대로(§20.3 ui-13): 프로필 카드 → 지갑 잔액 카드(아이콘 40) → 메뉴 카드 3장(3줄 · 2줄 · 2줄) */}
          <div className="cards cards--tight-top">
            <div className="card profilecard" aria-hidden="true">
              <Skeleton width="x14" height="x14" radius="full" tone="neutral" />
              <span className="profilecard__text">
                <Bar w={3} lh="t6" />
                <Bar w={4} lh="t4" />
              </span>
            </div>
            <div className="card walletbal" aria-hidden="true">
              <div className="walletbal__top">
                <Skeleton width="x10" height="x10" radius="16" tone="neutral" />
                <span className="walletbal__text">
                  <Bar w={2} lh="t4" />
                  <Bar w={4} lh="t9" />
                </span>
              </div>
            </div>
            {[3, 2, 2].map((rows, i) => (
              <div className="card card--menu" key={i} aria-hidden="true">
                {Array.from({ length: rows }, (_, r) => (
                  // 맨 아래 카드(로그아웃 · 탈퇴)는 실제에 아이콘이 없다 — 줄이 카드 안쪽 여백(x36)에서 시작한다 (R2-05)
                  <div className="skel-menurow" key={r}>
                    {i === 2 ? null : <Skeleton width="x10" height="x10" radius="16" tone="neutral" />}
                    <Bar w={r === 2 ? 3 : 4} lh="t5" />
                  </div>
                ))}
              </div>
            ))}
            <LoadingMessage text={t(`${S}.loading.loading-message`)} className="loading-caption--sr" />
          </div>
        </main>
        <BottomTabBar current="my" />
      </div>
    );
  }
  if (resource.status === "error") {
    return <ErrorScreen bar={bar} title={t(`${S}.error.exception-title`)} callout={t(`${S}.error.error-callout`)} retryLabel={t(`${S}.error.retry`)} onRetry={retry} testId="retry" tabBar={<BottomTabBar current="my" />} />;
  }
  return <Body data={resource.data} bar={bar} />;
}

function Body({ data, bar }: { data: MyData; bar: React.ReactNode }) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const support = () => setSupportOpen(true);

  const logoutAction = useRequestAction(async () => {
    await api("/api/logout", { method: "POST", body: {} });
    // 로그인 정보를 지우고 로그인 시작으로 — 다음에 앱을 열어도 로그인 시작 (lastEntry=logout · flows F13)
    setLastEntry("logout");
    await navigate("login-start");
  });
  const busy = logoutAction.busy;
  const logout = () => logoutAction.run();

  if (!data.loggedIn) {
    return (
      <div className="page">
        {bar}
        <main className="main">
          <ExceptionFill>
            <Hero file="my-profile" size={96} title={t(`${S}.logged-out.login-title`)} sub={t(`${S}.logged-out.login-sub`)} />
            <div className="cards">
              <ActionButton variant="brandSolid" size="large" className="full" data-testid="start-login" onClick={() => setLoginOpen(true)}>
                {t(`${S}.logged-out.start-login`)}
              </ActionButton>
              <Box as="section" className="card card--menu">
                <MenuRow file="my-support" title={t(`${S}.logged-out.menu-support`)} onClick={support} testId="contact-support" />
                <MenuRow file="my-terms" title={t(`${S}.logged-out.menu-terms`)} testId="terms-policy" />
              </Box>
            </div>
          </ExceptionFill>
        </main>
        <BottomTabBar current="my" />
        <CustomerSupportSheet open={supportOpen} onOpenChange={setSupportOpen} />
        <LoginSheets methodDescription={t("screens.my.logged-out.login-sheet-description")} open={loginOpen} onClose={() => setLoginOpen(false)} onDone={() => void navigate("my")} />
      </div>
    );
  }

  return (
    <div className="page">
      {bar}
      <main className="main">
        <div className="cards cards--tight-top">
          <Box as="section" className="card profilecard" data-testid="profile-card" aria-label={data.name}>
            <Avatar.Root size="56">
              <Avatar.Fallback>{data.name.slice(0, 1)}</Avatar.Fallback>
            </Avatar.Root>
            <span className="profilecard__text">
              <span className="profilecard__name">{data.name}</span>
              <span className="metaline">{data.phone}</span>
            </span>
          </Box>

          <WalletBalanceCard label={t(`${S}.default.wallet-summary-label`)} amount={won(data.walletBalance)} amountTestId="wallet-summary-amount" onOpen={() => void navigate("wallet")} />

          <Box as="section" className="card card--menu" data-testid="menu-main">
            <MenuRow file="my-profile" title={t(`${S}.default.menu-profile-edit`)} onClick={() => void navigate("profile-edit")} testId="open-menu-profile-edit" />
            <MenuRow file="my-notification" title={t(`${S}.default.menu-notification`)} onClick={() => void navigate("notification-settings")} testId="open-menu-notification" />
            <MenuRow file="my-deposit" title={t(`${S}.default.menu-deposit`)} value={
                <>
                  <span className="menurow__chunk" data-testid="menu-deposit-amount">{t(`${S}.default.menu-deposit-amount`, { amount: won(data.depositTotal) })}</span>{" "}
                  <span className="menurow__chunk" data-testid="menu-deposit-status">{t(`${S}.default.menu-deposit-status`)}</span>
                </>
              } onClick={() => void navigate("deposit")} testId="open-menu-deposit" />
          </Box>
          <Box as="section" className="card card--menu" data-testid="menu-support">
            <MenuRow file="my-support" title={t(`${S}.default.menu-support`)} onClick={support} testId="contact-support" />
            <MenuRow file="my-terms" title={t(`${S}.default.menu-terms`)} testId="terms-policy" />
          </Box>
          <Box as="section" className="card card--menu" data-testid="menu-account">
            <MenuRow title={t(`${S}.default.menu-logout`)} onClick={() => setLogoutOpen(true)} testId="logout" />
            <MenuRow title={t(`${S}.default.menu-withdraw`)} muted onClick={() => void navigate("withdraw")} testId="open-menu-withdraw" />
          </Box>
        </div>
      </main>
      <BottomTabBar current="my" ordersBadge={data.todoCount} />
      <CustomerSupportSheet open={supportOpen} onOpenChange={setSupportOpen} />

      <ConfirmDialog
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        testId="logout-dialog"
        title={t(`${S}.default.logout-dialog-title`)}
        description={t(`${S}.default.logout-dialog-description`)}
        dismissLabel={t(`${S}.default.logout-dismiss`)}
        confirmLabel={t(`${S}.default.logout-confirm`)}
        confirmId="logout-confirm"
        dismissId="logout-cancel"
        onConfirm={() => void logout()}
        busy={busy}
      />
    </div>
  );
}
