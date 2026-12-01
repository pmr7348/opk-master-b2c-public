import { useEffect, useState } from "react";
import { api } from "../../lib/api.ts";
import { getDevice } from "../../lib/auth.ts";
import { t } from "../../lib/content.ts";
import { navigate } from "../../lib/router.ts";
import { ExceptionFill, ExceptionHeader, RetryArea } from "../_common/ErrorBlock.tsx";

const S = "screens.splash";
/** 로고만 보이는 시간 — 최대 1.5초 안에 다음 화면으로 (데이터 준비가 끝나면 바로) */
const SPLASH_MS = 900;

/** 스플래시 — 가운데 OPK 로고 하나. 기기에 저장된 값 두 개(onboardingSeen · lastEntry)로 자동 분기 (flows F12) */
export default function Splash() {
  const [failed, setFailed] = useState(false);
  const [round, setRound] = useState(0);

  useEffect(() => {
    let alive = true;
    setFailed(false);
    const started = Date.now();
    api("/api/boot")
      .then(async () => {
        // 캡처(window.__HARNESS_CAPTURE__) 중에는 화면을 찍는 동안 머문다 — 사람이 쓰는 앱에서는 아래 분기로 바로 간다
        if ((window as unknown as { __HARNESS_CAPTURE__?: boolean }).__HARNESS_CAPTURE__) return;
        const { onboardingSeen, lastEntry } = getDevice();
        const wait = Math.max(0, SPLASH_MS - (Date.now() - started));
        await new Promise((r) => setTimeout(r, wait));
        if (!alive) return;
        if (!onboardingSeen) return void navigate("onboarding");
        if (lastEntry === "member" || lastEntry === "browse") {
          await api("/api/session/restore", { method: "POST", body: { entry: lastEntry } });
          return void navigate("home");
        }
        // logout · none — 로그인 시작으로 (온보딩은 다시 보이지 않는다)
        await navigate("login-start");
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [round]);

  if (failed) {
    return (
      <div className="page" data-testid="splash">
        <main className="main">
          <ExceptionFill>
            <ExceptionHeader title={t(`${S}.error.exception-title`)} />
            <p className="lead lead--exception" data-testid="splash-error-text">
              {t(`${S}.error.splash-error-text`)}
            </p>
          </ExceptionFill>
        </main>
        <RetryArea retryLabel={t(`${S}.error.retry-splash`)} onRetry={() => setRound((n) => n + 1)} testId="retry-splash" />
      </div>
    );
  }

  return (
    <div className="page splash" data-testid="splash">
      <img src="/assets/brand/opk-master-logo.svg" alt={t(`${S}.default.splash-logo-alt`)} className="splash__logo" />
    </div>
  );
}
