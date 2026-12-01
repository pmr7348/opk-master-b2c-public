import { useRef, useState } from "react";
import { ActionButton } from "@seed-design/react";
import { PageDots } from "../../components/custom/PageDots/PageDots.tsx";
import { setOnboardingSeen } from "../../lib/auth.ts";
import { NO_ALT, t } from "../../lib/content.ts";
import { iconUrl } from "../../lib/doorIcons.ts";
import { navigate } from "../../lib/router.ts";
import { useResource } from "../../lib/useResource.ts";

const S = "screens.onboarding";
const KEYS = ["default", "page-2", "page-3"] as const;
const FILES = ["onboarding/onboard-price", "onboarding/onboard-master", "onboarding/onboard-care"] as const;

/** 온보딩 3장 — 장은 응답(page)으로 열린다. [다음]이 장을 넘기고 마지막 장 [시작하기] · 어느 장에서든 [건너뛰기] 는 로그인 시작으로 (한 번 보면 다시 보이지 않는다) */
export default function Onboarding() {
  const { resource } = useResource<{ page: number }>("/api/onboarding");
  if (resource.status !== "ready") return <div className="page" data-testid="onboarding" />;
  return <Pages initial={resource.data.page} />;
}

function Pages({ initial }: { initial: number }) {
  const [page, setPage] = useState(Math.min(Math.max(initial - 1, 0), KEYS.length - 1));
  const touchX = useRef<number | null>(null);
  const key = KEYS[page];
  const last = page === KEYS.length - 1;

  const leave = () => {
    setOnboardingSeen();
    void navigate("login-start");
  };
  const next = () => (last ? leave() : setPage((p) => p + 1));
  const swipe = (dx: number) => {
    if (Math.abs(dx) < 40) return;
    setPage((p) => Math.min(Math.max(p + (dx < 0 ? 1 : -1), 0), KEYS.length - 1));
  };

  return (
    <div className="page onb" data-testid="onboarding">
      <header className="onb__bar">
        <ActionButton variant="ghost" size="medium" color="fg.neutralMuted" className="touch-x12" data-testid="skip-onboarding" onClick={leave}>
          {t(`${S}.${key}.skip-onboarding`)}
        </ActionButton>
      </header>
      <main className="onb__main">
        <section
          className="onb__group"
          data-testid="onboarding-group"
          aria-live="polite"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current !== null) swipe(e.changedTouches[0].clientX - touchX.current);
            touchX.current = null;
          }}
        >
          <div className="onb__gfx">
            <img key={FILES[page]} className="gfx" src={`${iconUrl(FILES[page])}`} alt={NO_ALT} data-testid="onboarding-graphic" />
          </div>
          <div key={page} className="onb__text">
            <h1 className="onb__title" data-testid="onboarding-title">
              {t(`${S}.${key}.onboarding-title`)}
            </h1>
            <p className="onb__sub" data-testid="onboarding-sub">
              {t(`${S}.${key}.onboarding-sub`)}
            </p>
          </div>
          <PageDots current={page} total={KEYS.length} label={t(`${S}.${key}.onboarding-dots-aria`, { total: KEYS.length, current: page + 1 })} testId="onboarding-dots" />
        </section>
      </main>
      <div className="onb__bottom" data-testid="bottom-action-area">
        <ActionButton variant="brandSolid" size="large" data-testid={last ? "start-onboarding" : "next-onboarding"} onClick={next}>
          {last ? t(`${S}.page-3.start-onboarding`) : t(`${S}.${key}.next-onboarding`)}
        </ActionButton>
      </div>
    </div>
  );
}
