// 시안용 임시 문구 — B안 / 시공 사례 목록 (case-list). ?screen=case-list&state=default|filtered|from-measure|loading|empty|error[&ctx=measure][&kind=종류id][&sheet=카드번호]
// 문구는 content.json 확정본(case-list 키) 기준. 카드 · 데이터는 홈과 같은 부품 (CaseCard). 칩 선택 모양 = 앱 chip-pick (진녹 약한 면 + 선 + 체크)
import { useEffect, useRef, useState } from "react";
import { ActionButton, BottomSheet, Callout, Chip, Icon, ImageFrame, Skeleton } from "@seed-design/react";
import { IcBack, IcCheck, IcStar } from "../shared/icons";
import { allCases, CaseCard, type Card } from "./CaseCard";

const kinds: [string, string][] = [
  ["perfect", "퍼펙트 슬라이딩"], ["two", "2연동 슬라이딩"], ["bi", "양개 슬라이딩"], ["pocket", "포켓"],
  ["hanger", "행거"], ["folding", "폴딩"], ["pivot", "피벗"], ["swing", "여닫이"],
];
const twoOnly: Card[] = [
  ["two", "2연동 슬라이딩", "성동구 · 거실-주방", "case-two-sliding", true],
  ["two", "2연동 슬라이딩", "광진구 · 거실-주방", "case-two-sliding", true],
];
const perfectOnly: Card[] = [
  ["perfect", "퍼펙트 슬라이딩", "마포구 · 거실-다이닝", "case-perfect-sliding", false],
  ["perfect", "퍼펙트 슬라이딩", "용산구 · 거실-다이닝", "case-perfect-sliding", true],
];

function Chips({ selected }: { selected: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // 고른 칩이 줄 화면 밖이면 보이는 자리(가운데)로 넘긴다 — 진입 시 · 고른 칩이 바뀐 뒤 (design-rules §20.20)
  useEffect(() => {
    const c = ref.current;
    const el = c?.querySelector<HTMLElement>("[data-checked]");
    if (!c || !el) return;
    const cr = c.getBoundingClientRect();
    const er = el.getBoundingClientRect();
    c.scrollLeft += er.left - cr.left - (cr.width - er.width) / 2;
  }, [selected]);
  return (
    <div className="cl-chips" ref={ref} role="group" aria-label="도어 종류로 걸러 보기" data-testid="case-filters">
      {[["all", "전체"], ...kinds].map(([id, label]) => {
        const on = id === selected;
        return (
          <Chip.Root key={id} variant="outlineWeak" size="medium" className="chip-pick" data-checked={on ? "" : undefined} aria-pressed={on} data-testid={id === "all" ? "case-filter-all" : `case-filter-${id}`}>
            {on ? <Chip.PrefixIcon><span className="chip-pick__check" aria-hidden="true"><IcCheck size={16} /></span></Chip.PrefixIcon> : null}
            <Chip.Label>{label}</Chip.Label>
          </Chip.Root>
        );
      })}
    </div>
  );
}

const IcClose = () => <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>;

// 사례 상세 시트 — 홈과 같은 시트. 푸터 버튼만 맥락으로 다르다 (맥락 없음 [이 문으로 가격 알아보기] · from=measure [이 문으로 고르기])
function CaseSheet({ card, ctx, onClose }: { card: Card; ctx: boolean; onClose: () => void }) {
  const [, name, place, file, example] = card;
  const [region, space] = place.split(" · ");
  return (
    <BottomSheet.Root open onOpenChange={(o) => { if (!o) onClose(); }}>
      <BottomSheet.Backdrop />
      <BottomSheet.Positioner>
        <BottomSheet.Content className="cl-sheet" data-testid="case-detail-sheet">
          <BottomSheet.Header className="cl-sheet__head">
            <BottomSheet.Handle />
            <BottomSheet.CloseButton aria-label="닫기" data-testid="case-detail-close"><Icon svg={<IcClose />} /></BottomSheet.CloseButton>
            <BottomSheet.Title>시공 사례</BottomSheet.Title>
          </BottomSheet.Header>
          <BottomSheet.Body>
            <div className="cl-sheet__body">
              <div className="cl-sheet__photo">
                <ImageFrame src={`/assets/photo/cases/${file}.webp`} alt={`${name} 시공 사례 사진`} ratio={1} borderRadius="r3" />
              </div>
              <dl className="cl-info">
                <div><dt>도어 종류</dt><dd>{name}</dd></div>
                <div><dt>지역</dt><dd>{region}</dd></div>
                <div><dt>공간</dt><dd>{space}</dd></div>
              </dl>
              {example ? (
                <p className="cl-sheet__note" data-testid="case-detail-example-note">실제 후기가 아닌 예시 사례예요</p>
              ) : (
                <div className="cl-review">
                  <span className="cl-stars" aria-label="별점 5점">{[0, 1, 2, 3, 4].map((n) => <IcStar key={n} size={16} />)}</span>
                  <p>문이 부드럽게 열리고 닫혀서 거실이 훨씬 넓어 보여요</p>
                </div>
              )}
            </div>
          </BottomSheet.Body>
          <BottomSheet.Footer>
            <div className="cl-sheet__foot">
              {ctx
                ? <ActionButton variant="brandSolid" size="large" data-testid="case-detail-pick">이 문으로 고르기</ActionButton>
                : <ActionButton variant="brandSolid" size="large" data-testid="case-detail-start">이 문으로 가격 알아보기</ActionButton>}
            </div>
          </BottomSheet.Footer>
        </BottomSheet.Content>
      </BottomSheet.Positioner>
    </BottomSheet.Root>
  );
}

export function CaseListB() {
  const qs = new URLSearchParams(location.search);
  const state = qs.get("state") ?? "default";
  const ctx = state === "from-measure" || qs.get("ctx") === "measure";
  const kind = qs.get("kind"); // 뒤쪽 종류를 고른 경우를 보기 위한 확인용 진입
  const sel = kind ?? (state === "filtered" ? "two" : state === "from-measure" ? "perfect" : state === "empty" ? "pivot" : "all");
  const base = state === "filtered" ? twoOnly : state === "from-measure" ? perfectOnly : allCases;
  const cards = kind && (state === "filtered" || state === "from-measure") ? allCases.filter((c) => c[0] === kind) : base;
  const sheetQ = Number(qs.get("sheet"));
  const [open, setOpen] = useState<number | null>(sheetQ >= 1 && sheetQ <= cards.length ? sheetQ - 1 : null);
  return (
    <div className="t-page tb tn cl">
      <header className="cl-appbar">
        <button className="cl-back" data-testid="case-list-back" aria-label={ctx ? "실측 의뢰로" : "뒤로 가기"}>
          <IcBack size={24} />
          {ctx ? <span className="cl-back__label">실측 의뢰로</span> : null}
        </button>
        <h1 className="cl-appbar__title">시공 사례</h1>
        <span />
      </header>

      {state !== "error" ? <Chips selected={sel} /> : null}

      {state === "loading" ? (
        <div className="cl-grid" aria-busy="true" data-testid="case-grid-loading">
          {[0, 1, 2, 3].map((n) => (
            <div className="tn-case" key={n}>
              <Skeleton radius="8" tone="neutral" className="cl-skel-photo" />
              <Skeleton radius="8" tone="neutral" height="x4" className="cl-skel-w1" />
              <Skeleton radius="8" tone="neutral" height="x4" className="cl-skel-w2" />
            </div>
          ))}
        </div>
      ) : null}

      {state === "empty" ? (
        <div className="cl-state" data-testid="case-empty">
          <img className="tn-ico" src="/src/preview/shared/3d-v3/empty-history.png" alt="" width={96} height={96} style={{ width: 96, height: 96 }} />
          <h2 className="t-h1">아직 이 종류의 사례가 없어요</h2>
          <p className="cl-state__sub">다른 종류를 고르거나 전체 사례를 둘러보세요</p>
          <ActionButton variant="neutralOutline" size="medium" data-testid="show-all-cases">전체 사례 보기</ActionButton>
        </div>
      ) : null}

      {state === "error" ? (
        <div className="cl-state" data-testid="case-error">
          <img className="tn-ico" src="/src/preview/shared/3d-v3/status/network-error.png" alt="" width={96} height={96} style={{ width: 96, height: 96 }} />
          <h2 className="t-h1">시공 사례를 불러오지 못했어요</h2>
          <Callout.Root tone="critical"><Callout.Content><Callout.Description>연결 상태를 확인하고 다시 시도해 주세요</Callout.Description></Callout.Content></Callout.Root>
          <ActionButton variant="brandSolid" size="large" data-testid="retry">다시 시도</ActionButton>
        </div>
      ) : null}

      {["default", "filtered", "from-measure"].includes(state) ? (
        <div className="cl-grid" data-testid="case-grid">
          {cards.map((card, i) => <CaseCard key={i} card={card} n={i + 1} onOpen={() => setOpen(i)} />)}
        </div>
      ) : null}

      {open !== null && cards[open] ? <CaseSheet card={cards[open]} ctx={ctx} onClose={() => setOpen(null)} /> : null}
    </div>
  );
}
