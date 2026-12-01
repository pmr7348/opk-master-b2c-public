import { useState } from "react";
import { ActionButton, Box, Callout, PrefixIcon, ProgressCircle } from "@seed-design/react";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { masterName } from "../../lib/format.ts";
import { IcPhone } from "../../lib/icons.tsx";
import { goBack, navigate } from "../../lib/router.ts";
import type { MaskedCallData } from "../../lib/types.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { ErrorScreen } from "../_common/ErrorBlock.tsx";
import { Hero, MasterAvatar } from "../_common/kit.tsx";
import { useRequestAction } from "../_common/useRequestAction.ts";
import { HeroSkeleton } from "../_common/Loading.tsx";

const S = "screens.masked-call";

export default function MaskedCall() {
  const { resource, retry } = useResource<MaskedCallData>("/api/masked-call");
  const bar = <AppBar onBack={() => goBack("order-detail")} />;
  if (resource.status === "loading") {
    return (
      <div className="page">
        {bar}
        <main className="main">
          <HeroSkeleton />
        </main>
      </div>
    );
  }
  if (resource.status === "error") {
    return <ErrorScreen bar={bar} title={t(`${S}.error.exception-title`)} callout={t(`${S}.error.error-callout`)} retryLabel={t(`${S}.error.retry`)} onRetry={retry} testId="retry" />;
  }
  return <Call data={resource.data} bar={bar} />;
}

function Call({ data, bar }: { data: MaskedCallData; bar: React.ReactNode }) {
  const [phase, setPhase] = useState(data.phase);
  const K = phase;
  const startAction = useRequestAction(
    async () => {
      await api("/api/masked-call/start", { method: "POST", body: {} });
      setPhase("connecting");
    },
    `${S}.default.connect-request-error`,
  );
  const busy = startAction.busy;
  const start = () => startAction.run();

  return (
    <div className="page">
      {bar}
      <main className="main">
        <Hero status={phase === "out-of-hours" ? "expired" : undefined} file={phase === "out-of-hours" ? undefined : "masked-call"} title={t(`${S}.${K}.state-title`)} sub={t(`${S}.${K}.state-sub`)} />
        <div className="cards">
          <Box as="section" className="card mastercall" data-testid="master-call-card" aria-label={masterName(data.master.name)}>
            <MasterAvatar name={data.master.name} photo={data.master.photo} />
            <span className="mastercall__text">
              <span className="mastercall__name">{masterName(data.master.name)}</span>
              <span className="metaline" data-testid="masked-note">
                {t(`${S}.${K}.masked-note`)}
              </span>
            </span>
          </Box>

          {phase === "connecting" ? (
            <div className="center-block center-block--tight" role="status" data-testid="connecting-indicator">
              {/* mo-38 — 퍼지는 원 2개 반복 (허용되는 유일한 루프). 모션 줄이기에서는 원을 끄고 문구만 남는다 */}
              <span className="mo-call">
                <i className="mo-ring" aria-hidden="true" />
                <i className="mo-ring" aria-hidden="true" />
                <ProgressCircle.Root size="40" className="spin-positive" aria-label={t(`${S}.connecting.connecting-progress-label`)}>
                  <ProgressCircle.Track />
                  <ProgressCircle.Range />
                </ProgressCircle.Root>
              </span>
              <p className="center-block__cap">{t(`${S}.connecting.connecting-progress-label`)}</p>
              <ActionButton variant="neutralOutline" size="medium" data-testid="cancel-call" onClick={() => setPhase("default")}>
                {t(`${S}.connecting.cancel-call`)}
              </ActionButton>
            </div>
          ) : null}

          {phase === "out-of-hours" ? (
            <Callout.Root tone="warning" data-testid="hours-callout">
              <Callout.Content>
                <Callout.Description>{t(`${S}.out-of-hours.hours-callout`)}</Callout.Description>
              </Callout.Content>
            </Callout.Root>
          ) : null}
        </div>
      </main>

      {phase === "default" ? (
        <BottomActionArea>
          <ActionButton variant="brandSolid" size="large" className="full" loading={busy} data-testid="start-masked-call" onClick={() => void start()}>
            <PrefixIcon svg={IcPhone} />
            {t(`${S}.default.start-masked-call`)}
          </ActionButton>
        </BottomActionArea>
      ) : null}
      {phase === "out-of-hours" ? (
        <BottomActionArea>
          <ActionButton variant="brandSolid" size="large" className="full" data-testid="go-chat" onClick={() => void navigate("chat")}>
            {t(`${S}.out-of-hours.go-chat`)}
          </ActionButton>
        </BottomActionArea>
      ) : null}
    </div>
  );
}
