import { ActionButton, Icon, ProgressCircle } from "@seed-design/react";
import { IcPhone } from "../../../lib/icons.tsx";
import type { Provider } from "../../../lib/auth.ts";
import "./SocialLoginButton.css";

type Props = {
  provider: Provider;
  label: string;
  /** idle = 누를 수 있음 · busy = 방금 고른 방식(버튼 안 진행 표시 + 글) · locked = 같은 처리 중이라 잠김(모양은 같게 흐림) */
  lock?: "idle" | "busy" | "locked";
  busyLabel?: string;
  onClick?: () => void;
};

/** 간편 로그인 버튼 (custom-registry: SocialLoginButton) — SEED ActionButton large + 왼쪽 심볼 칸 + 가운데 글.
 *  카카오만 공식 노랑(주), 나머지는 neutralOutline 흰 면. 심볼은 public/assets/brand/social/{provider}.svg — 임시 도형(공식 파일로 교체 필요, asset-manifest) */
export function SocialLoginButton({ provider, label, lock = "idle", busyLabel, onClick }: Props) {
  const busy = lock === "busy";
  return (
    <ActionButton
      variant="neutralOutline"
      size="large"
      className="slb"
      data-provider={provider}
      data-testid={`login-${provider}`}
      data-lock={lock === "idle" ? undefined : lock}
      aria-disabled={lock !== "idle" || undefined}
      tabIndex={lock === "idle" ? undefined : -1}
      loading={busy}
      onClick={lock === "idle" ? onClick : undefined}
    >
      {busy ? (
        <span className="slb__busy" data-testid="signing-progress">
          <ProgressCircle.Root size="24" tone="inherit" className="slb__spin" aria-label={busyLabel}>
            <ProgressCircle.Track />
            <ProgressCircle.Range />
          </ProgressCircle.Root>
          <span className="slb__busy-text">{busyLabel}</span>
        </span>
      ) : (
        <>
          <span className="slb__sym" aria-hidden="true">
            {provider === "phone" ? <Icon svg={IcPhone} size="x5" /> : <span className="slb__mark" />}
          </span>
          <span className="slb__label">{label}</span>
        </>
      )}
    </ActionButton>
  );
}
