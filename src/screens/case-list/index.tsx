// 시공 사례 목록 (case-list) — design-rules §20.20. 도어 종류 칩 한 줄(단일 선택) + 2열 사례 카드.
// 칩 · 맥락 · 목록은 모두 /api/cases 응답이 정한다 (화면에 캡처용 분기 없음). 맥락(from=measure)은 칩 · loading · error · empty 를 거쳐도 유지된다
import { useEffect, useRef, useState } from "react";
import { ActionButton, Chip, Icon, PrefixIcon, Skeleton } from "@seed-design/react";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { IcBack, IcCheck } from "../../lib/icons.tsx";
import { goBack, navigate, peekNavParams, takeNavParams } from "../../lib/router.ts";
import type { CaseListData, HomeCase } from "../../lib/types.ts";
import { useAction } from "../../lib/useAction.ts";
import { useResource } from "../../lib/useResource.ts";
import { CaseCard } from "../_common/CaseCard.tsx";
import { ErrorCallout, ExceptionFill, ExceptionHeader } from "../_common/ErrorBlock.tsx";
import { Hero, doorName, useFailToast } from "../_common/kit.tsx";
import { LoadingMessage } from "../_common/Loading.tsx";
import { CaseDetailSheet } from "../home/CaseDetailSheet.tsx";

const S = "screens.case-list";
const KINDS = ["one-sliding", "perfect-sliding", "two-sliding", "double-sliding", "pocket", "hanger", "folding", "pivot", "swing"] as const;
const ALL = "all";

export default function CaseList() {
  // 홈 · 내 주문에서 열면 맥락 없음 · 실측 의뢰에서 열면 { from: "measure", door: 고르던 종류 }
  const [nav] = useState(() => peekNavParams());
  useEffect(() => void takeNavParams(), []);
  const [picked, setPicked] = useState<string | null>(nav.door ?? null);
  const fromMeasure = nav.from === "measure";
  const fromDoorNav = nav.from === "door";
  const query = [picked ? `kind=${picked}` : "", fromMeasure ? "from=measure" : "", fromDoorNav ? "from=door" : ""].filter(Boolean).join("&");
  const { resource, retry } = useResource<CaseListData>(`/api/cases${query ? `?${query}` : ""}`);
  const [openCase, setOpenCase] = useState<HomeCase | null>(null);

  const data = resource.status === "ready" ? resource.data : null;
  // 맥락은 한 번 알면 loading · error 를 거쳐도 유지된다 (직접 열린 from-measure 시나리오는 첫 응답이 알려 준다)
  const seenCtx = useRef<"measure" | "door" | null>(fromMeasure ? "measure" : fromDoorNav ? "door" : null);
  // 문 상세에서 왔으면 돌아갈 문 = 처음 걸러진 종류 (칩을 바꿔도 그대로)
  const ctxDoor = useRef<string | null>(fromDoorNav ? (nav.door ?? null) : null);
  if (data?.context && !seenCtx.current) seenCtx.current = data.context;
  if (data?.context === "door" && !ctxDoor.current) ctxDoor.current = data.kind;
  const ctxKind = seenCtx.current;
  const ctx = ctxKind === "measure";
  const fromDoor = ctxKind === "door";
  const selected = picked ?? data?.kind ?? ALL;
  const showChips = resource.status !== "error";
  // 시트 · 카드 문구는 목록 모습(전체 · 걸러진 · 실측 의뢰에서 옴)의 키를 쓴다
  const scope = `${S}.${ctx ? "from-measure" : fromDoor ? "from-door" : selected === ALL ? "default" : "filtered"}`;

  const chipsRef = useRef<HTMLDivElement>(null);
  // 고른 칩이 줄 화면 밖이면 보이는 자리(가운데)로 넘긴다 — 진입 시 · 고른 칩이 바뀐 뒤 (§20.20)
  useEffect(() => {
    const box = chipsRef.current;
    const el = box?.querySelector<HTMLElement>("[data-checked]");
    if (!box || !el) return;
    const b = box.getBoundingClientRect();
    const e = el.getBoundingClientRect();
    box.scrollTo({ left: box.scrollLeft + e.left - b.left - (b.width - e.width) / 2 });
  }, [selected, showChips]);

  // 문 상세에서 왔으면 그 문 상세(닫힌 모습)로 — 직접 열린 경우는 문 종류를 넘겨 새로 연다
  const back = () => {
    if (fromDoor && !fromDoorNav) void navigate("door-detail", { door: ctxDoor.current ?? "one-sliding" });
    else goBack(fromDoor ? "door-detail" : "home");
  };
  const startFrom = (c: HomeCase) => {
    setOpenCase(null);
    void navigate("measure-request", { door: c.doorType, via: "sheet" });
  };
  // [이 문으로 고르기] — 실측 의뢰로 돌아가 그 종류를 고른 채 잇는다 (새 의뢰를 열지 않는다)
  // 저장에 실패하면 고른 것처럼 돌아가지 않고 시트를 연 채 안내한다
  const failToast = useFailToast();
  const pickAction = useAction<[c: HomeCase]>(
    async (c) => {
      await api("/api/measure-request/draft/pick", { method: "POST", body: { doorType: c.doorType } });
      setOpenCase(null);
      goBack("measure-request");
    },
    (_error, c) => failToast({ onRetry: () => void pickAction.run(c) }),
  );
  const pick = (c: HomeCase) => void pickAction.run(c);

  const header = (
    <header className={fromDoor ? "appbar cl-appbar cl-appbar--door" : "appbar cl-appbar"} data-testid="case-list-app-bar">
      <ActionButton
        variant="ghost"
        size="medium"
        layout={ctxKind ? "withText" : "iconOnly"}
        className="cl-back"
        aria-label={ctxKind ? undefined : t("common.action.back")}
        data-testid="case-list-back"
        onClick={back}
      >
        {ctxKind ? (
          <>
            <PrefixIcon svg={IcBack} />
            <span className="cl-back__label">{fromDoor ? t(`${S}.from-door.case-list-back`, { door: doorName(ctxDoor.current ?? "one-sliding") }) : t(`${S}.default.case-list-back-measure`)}</span>
          </>
        ) : (
          <Icon svg={IcBack} size="x6" />
        )}
      </ActionButton>
      {fromDoor ? null : (
        <>
          <h1 className="cl-appbar__title" data-testid="case-list-title">
            {t(`${S}.default.case-list-title`)}
          </h1>
          <span />
        </>
      )}
    </header>
  );

  if (resource.status === "error") {
    return (
      <div className="page">
        {header}
        <main className="main">
          <ExceptionFill>
            <ExceptionHeader title={t(`${S}.error.exception-title`)} />
            <ErrorCallout lines={[t(`${S}.error.error-callout`)]} />
            <div className="cards cards--tight-top">
              <ActionButton variant="brandSolid" size="large" className="full" data-testid="retry" onClick={retry}>
                {t(`${S}.error.retry`)}
              </ActionButton>
            </div>
          </ExceptionFill>
        </main>
      </div>
    );
  }

  const chip = (id: string, label: string) => {
    const on = id === selected;
    return (
      <Chip.Root
        key={id}
        variant="outlineWeak"
        size="medium"
        className="chip-pick"
        data-checked={on ? "" : undefined}
        aria-pressed={on}
        data-testid={`case-filter-${id}`}
        onClick={() => setPicked(id)}
      >
        {on ? (
          <Chip.PrefixIcon>
            <span className="chip-pick__check" aria-hidden="true">
              <Icon svg={IcCheck} size="x4" />
            </span>
          </Chip.PrefixIcon>
        ) : null}
        <Chip.Label>{label}</Chip.Label>
      </Chip.Root>
    );
  };

  return (
    <div className="page">
      {header}
      <div className="cl-chips" ref={chipsRef} role="group" aria-label={t(`${S}.default.case-filters-aria`)} data-testid="case-filters">
        {chip(ALL, t(`${S}.default.case-filter-all`))}
        {KINDS.map((id) => chip(id, doorName(id)))}
      </div>
      <main className="main">
        {resource.status === "loading" ? (
          <>
            <div className="cl-grid" aria-busy="true" data-testid="case-grid-loading">
              {Array.from({ length: 4 }, (_, i) => (
                <div key={i} className="casecell casecell-skel-wrap" aria-hidden="true">
                  <Skeleton className="casecell-skel" radius="8" tone="neutral" />
                  <Skeleton className="skel-w2" height="x4" radius="8" tone="neutral" />
                  <Skeleton className="skel-w1" height="x4" radius="8" tone="neutral" />
                </div>
              ))}
            </div>
            <LoadingMessage text={t(`${S}.loading.loading-message`)} />
          </>
        ) : data && data.cases.length === 0 ? (
          <ExceptionFill>
            <Hero file="empty-history" size={96} title={t(`${S}.empty.empty-title`)} sub={t(`${S}.empty.empty-sub`)} testId="case-empty" />
            <div className="cards cards--tight-top">
              <ActionButton variant="neutralOutline" size="medium" className="full" data-testid="show-all-cases" onClick={() => setPicked(ALL)}>
                {t(`${S}.empty.show-all-cases`)}
              </ActionButton>
            </div>
          </ExceptionFill>
        ) : data ? (
          <div className="cl-grid" data-testid="case-grid">
            {data.cases.map((c, i) => (
              <CaseCard key={c.id} item={c} scope={scope} testId={`case-${i + 1}`} onOpen={setOpenCase} />
            ))}
          </div>
        ) : null}
      </main>
      <CaseDetailSheet item={openCase} scope={scope} pick={ctx} onClose={() => setOpenCase(null)} onStart={ctx ? (c) => void pick(c) : startFrom} />
    </div>
  );
}
