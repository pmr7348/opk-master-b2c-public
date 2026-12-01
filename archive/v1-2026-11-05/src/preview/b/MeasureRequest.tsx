// 시안용 임시 문구 — B안 · 토스 소프트 카드 / 실측 의뢰 (default · 1번째 질문). 문구는 content.json 그대로
import { ActionButton } from "@seed-design/react";
import { Appbar, OptionList } from "../shared/toss";
import { doorTypes } from "../shared/data";

export function MeasureRequestB() {
  return (
    <div className="t-page tb">
      <Appbar />
      <div className="tb-segs" role="progressbar" aria-label="6단계 중 1단계" aria-valuemin={1} aria-valuemax={6} aria-valuenow={1}>{[0, 1, 2, 3, 4, 5].map((n) => <i key={n} />)}</div>
      <section className="tb-q">
        <span className="tb-q__step">6단계 중 1단계</span>
        <h1 className="t-h1">어떤 종류의 중문을 달고 싶으세요?</h1>
      </section>
      <div className="tb-stack">
        <OptionList tiles items={doorTypes} value="2연동 슬라이딩(미서기)" dontKnow="모르겠어요" />
      </div>
      <div className="t-bar">
        <ActionButton variant="brandSolid" size="large" data-testid="next-step">다음</ActionButton>
      </div>
    </div>
  );
}
