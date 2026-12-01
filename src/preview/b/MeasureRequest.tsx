// 시안용 임시 문구 — B안 · 토스 소프트 카드 / 실측 의뢰 (default · 1번째 질문). 문구는 content.json 그대로
import { ActionButton, Icon } from "@seed-design/react";
import { Appbar, OptionList } from "../shared/toss";
import { doorTypes } from "../shared/data";
import { IcChevron } from "../shared/icons";
import { FeeNote } from "./planning";
import { KV } from "../shared/toss";

// 도어 아이콘 = Codex 판 (design-rules §14) — 제목 → 파일명
const doorFile: Record<string, string> = {
  "퍼펙트 슬라이딩(3~6연동)": "perfect-sliding", "2연동 슬라이딩(미서기)": "double-sliding", "양개 슬라이딩(바이파팅)": "bi-parting-sliding", "포켓(벽속)": "pocket",
  "행거(히든)": "hanger-hidden", "폴딩(접이식)": "folding", "피벗(중앙)": "center-pivot", "여닫이(스윙)": "swing", "모르겠어요": "unknown",
};
// 별칭 8칸 모두 있음 (design-rules §20.11) — 별칭 문구는 ux-writer 가 쓰는 중이라 시안은 임시 문구
const aliasTemp: Record<string, string> = { "양개 슬라이딩": "양개 슬라이딩(바이파팅)", "포켓": "포켓(벽속)", "폴딩": "폴딩(접이식)" };
const items: [string, string?][] = doorTypes.map(([t, d]) => [aliasTemp[t] ?? t, d]);
const iconSrc = (title: string) => `/src/preview/shared/3d-v3/doors/${doorFile[title]}.png`;

function Question() {
  // default = 아무것도 안 고른 첫 질문 ([다음] 비활성) · door-picked = 종류 하나 고름 + [이 문 사례 보기]
  const picked = new URLSearchParams(location.search).get("state") === "door-picked";
  return (
    <div className="t-page tb">
      <Appbar />
      <div className="tb-segs" role="progressbar" aria-label="6단계 중 1단계" aria-valuemin={1} aria-valuemax={6} aria-valuenow={1}>{[0, 1, 2, 3, 4, 5].map((n) => <i key={n} />)}</div>
      <section className="tb-q">
        <span className="tb-q__step">6단계 중 1단계</span>
        <h1 className="t-h1">어떤 종류의 중문을 달고 싶으세요?</h1>
      </section>
      <div className="tb-stack">
        {picked ? <ActionButton variant="ghost" size="medium" className="tb-doorcases" data-testid="view-door-cases">이 문 사례 보기<Icon svg={<IcChevron />} size="x4" aria-hidden="true" /></ActionButton> : null}
        <OptionList tiles items={items} value={picked ? "2연동 슬라이딩(미서기)" : ""} dontKnow="모르겠어요" iconSrc={iconSrc} />
      </div>
      <div className="t-bar">
        <ActionButton variant="brandSolid" size="large" disabled={!picked} data-testid="next-step">다음</ActionButton>
      </div>
    </div>
  );
}

// estimate · estimate-unsure (2026-11-11 · A-11 A-12 A-13) — 대표 상태. 질문 단계는 ?state=default · door-picked
function Estimate({ unsure }: { unsure: boolean }) {
  return (
    <div className="t-page tb">
      <Appbar />
      <div className="tb-segs" role="progressbar" aria-label="6단계 중 5단계" aria-valuemin={1} aria-valuemax={6} aria-valuenow={5}>{[0, 1, 2, 3, 4, 5].map((n) => <i key={n} style={n < 5 ? { background: "var(--seed-color-bg-positive-solid)" } : undefined} />)}</div>
      <div className="tb-stack" style={{ paddingTop: "var(--seed-dimension-x4)" }}>
        <section className="tb-card tp-range" aria-label="예상 가격대" data-testid="price-range">
          {unsure ? <span className="tp-unsure" data-testid="unsure-reason-note">폭을 모르셔서 가격대가 넓어요. 실측하면 정확해져요</span> : null}
          <span className="tp-range__label">예상 가격대</span>
          <span className="tp-range__num">{unsure ? "280만 ~ 460만 원" : "280만 ~ 360만 원"}</span>
          <p className="tp-range__scope" data-testid="price-scope-note">제품과 시공비, 부가세가 포함돼요. 철거나 전기 같은 추가 작업은 실측 뒤 견적에서 따로 알려 드려요</p>
        </section>
        <section className="tb-card" aria-label="내가 고른 답">
          <h2 className="t-sec-title">내가 고른 답</h2>
          <div className="t-kv">
            <KV k="도어 종류" v="2연동 슬라이딩(미서기)" />
            <KV k="설치할 곳" v="거실-주방" />
            <KV k="대략 폭" v={unsure ? "모르겠어요" : "1.2~2m"} />
            <KV k="기존 문" v="있어요" />
          </div>
        </section>
        <FeeNote />
      </div>
      <div className="t-bar">
        <ActionButton variant="brandSolid" size="large" data-testid="book-measure">실측 예약하기</ActionButton>
      </div>
    </div>
  );
}

export function MeasureRequestB() {
  const state = new URLSearchParams(location.search).get("state") ?? "estimate";
  return state === "default" || state === "door-picked" ? <Question /> : <Estimate unsure={state === "estimate-unsure"} />;
}
