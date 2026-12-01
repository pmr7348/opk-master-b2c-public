import { useState } from "react";
import { ActionButton, Callout } from "@seed-design/react";
import { SocialLoginButton } from "../../components/custom/SocialLoginButton/SocialLoginButton.tsx";
import { api } from "../../lib/api.ts";
import { setLastEntry, socialAuth, type Provider, type SocialProvider } from "../../lib/auth.ts";
import { NO_ALT, t } from "../../lib/content.ts";
import { iconUrl } from "../../lib/doorIcons.ts";
import { navigate } from "../../lib/router.ts";
import { useAction } from "../../lib/useAction.ts";
import { useResource } from "../../lib/useResource.ts";
import { useFailToast } from "../_common/kit.tsx";
import { Sentences } from "../_common/Sentences.tsx";
import { LoginSheets, type AuthResult } from "../_common/LoginSheets.tsx";

const S = "screens.login-start";
const PROVIDERS: Provider[] = ["kakao", "naver", "apple", "phone"];
type Phase = "idle" | "signing-in" | "error";

/** 로그인 시작 — 로고 + 한 줄 가치 → 간편 로그인 묶음(카카오만 진하게) → [로그인 없이 가격부터 보기]. 방식을 고르면 공통 로그인 · 가입 시트(F14)가 이어진다 */
export default function LoginStart() {
  const { resource } = useResource<{ phase: Phase; method: Provider }>("/api/login-start");
  const served = resource.status === "ready" ? resource.data : { phase: "idle" as Phase, method: "kakao" as Provider };

  const [signing, setSigning] = useState<SocialProvider | null>(null);
  const [failed, setFailed] = useState(false);
  const failToast = useFailToast();
  const [last, setLast] = useState<Provider | null>(null);
  const [sheet, setSheet] = useState<{ provider: Provider; auth?: AuthResult } | null>(null);

  const method = last ?? served.method;
  const signingNow: Provider | null = signing ?? (served.phase === "signing-in" ? served.method : null);
  const error = failed || (served.phase === "error" && last === null);

  const pick = async (p: Provider) => {
    setLast(p);
    setFailed(false);
    if (p === "phone") {
      setSheet({ provider: "phone" });
      return;
    }
    setSigning(p);
    try {
      const auth = await socialAuth(p);
      setSheet({ provider: p, auth });
    } catch {
      setFailed(true);
    } finally {
      setSigning(null);
    }
  };

  const browse = useAction(
    async () => {
      await api("/api/browse", { method: "POST", body: {} });
      setLastEntry("browse");
      // 가격 질문(measure-request)이 바로 열린다 — 뒤로 가기는 로그인 전 홈(home.logged-out) (flows F12 5 · pc-75)
      await navigate("measure-request", undefined, { replaceWith: "home" });
    },
    () => failToast({ onRetry: () => void browse.run() }),
  );

  return (
    <div className="page login" data-testid="login-start" data-error={error || undefined}>
      <main className="login__top">
        <div className="login__brand">
          <div className="login__gfx" data-testid="login-hero-wrap" aria-hidden="true">
            <img className="gfx login__hero" src={iconUrl("onboarding/login-hero")} alt={NO_ALT} data-testid="login-hero" />
          </div>
          <div className="login__id">
            <img src="/assets/brand/opk-master-logo.svg" alt={t(`${S}.default.login-logo-alt`)} className="login__logo" data-testid="login-logo" />
            <h1 className="login__title" data-testid="login-title">
              {t(`${S}.default.login-title`)}
            </h1>
          </div>
        </div>
      </main>
      <section className="login__actions" data-testid="login-sheet-area">
        {error ? (
          <div className="login__error">
            <Callout.Root tone="critical" data-testid="login-error">
              <Callout.Content>
                <Callout.Description>
                  <Sentences text={t(`${S}.error.login-error`)} />
                </Callout.Description>
              </Callout.Content>
            </Callout.Root>
            <ActionButton variant="brandSolid" size="large" data-testid="retry-login" onClick={() => void pick(method)}>
              {t(`${S}.error.retry-login`)}
            </ActionButton>
          </div>
        ) : null}
        <div className="login__buttons" aria-busy={signingNow !== null || undefined}>
          {PROVIDERS.map((p) => (
            <SocialLoginButton
              key={p}
              provider={p}
              label={t(`common.login.method-${p}`)}
              lock={signingNow === null ? "idle" : signingNow === p ? "busy" : "locked"}
              busyLabel={t(`${S}.signing-in.signing-progress`)}
              onClick={() => void pick(p)}
            />
          ))}
        </div>
        <ActionButton variant="ghost" size="medium" color="fg.neutralMuted" className="touch-x12 login__browse" data-testid="browse-around" loading={browse.busy} onClick={() => void browse.run()}>
          {t(`${S}.default.browse-around`)}
        </ActionButton>
      </section>
      <LoginSheets fixedHeight open={sheet !== null} provider={sheet?.provider} auth={sheet?.auth} onClose={() => setSheet(null)} onDone={() => void navigate("home")} />
    </div>
  );
}
