// 시안용 임시 문구 — B안 · 토스 소프트 카드 / 견적 확인·시공 결제 (default). 문구는 content.json 그대로
import { ActionButton, Badge, ImageFrame } from "@seed-design/react";
import { Appbar, Consent } from "../shared/toss";
import { AmtDesc, EstimateCompare } from "./planning";
import { IcCheck, IcChevron, IcClock } from "../shared/icons";
import { img, order, quote, won } from "../shared/data";

const lineDesc: Record<string, string> = { 제품가: "문짝 · 프레임 · 유리 · 레일", 시공비: "설치와 마감 작업", "추가 작업": "바닥 레벨 조정 (문틀 하단 2mm 기울어짐)" };

// option-price-delta (B-20): 칩 아래 t4 보조색 한 줄. 차이 없는 칩(기준 옵션)은 표시 없음 — 그룹 안에 차액이 하나라도 있을 때만 줄 자리를 둔다
function Tiles({ items, deltas }: { items: string[]; deltas: (string | null)[] }) {
  const any = deltas.some(Boolean);
  return (
    <div className="tb-tiles">
      {items.map((c, i) => (
        <div className="tb-optcell" key={c}>
          <span className="tb-tile" data-checked={i === 0 ? "" : undefined}>{i === 0 ? <IcCheck size={16} /> : null}{c}</span>
          {any ? <span className="tb-delta" data-testid="option-price-delta">{deltas[i] ?? ""}</span> : null}
        </div>
      ))}
    </div>
  );
}

export function QuoteCheckoutB() {
  return (
    <div className="t-page tb">
      <Appbar />

      {/* 상단은 가운데 정렬 한 덩어리 — 총액 → 기한 */}
      <section className="tb-hero" style={{ paddingTop: "var(--seed-dimension-x4)" }} aria-label="총 결제 금액과 기한">
        <div className="tb-hero__label">총 결제 금액<Badge tone="neutral" variant="weak" size="medium">부가세 포함</Badge></div>
        <div className="tb-hero__num">{won(quote.total)}</div>
        <div className="tb-due">
          <span className="tb-due__pill"><IcClock size={18} />견적 기한 7일 남음 · {order.quoteDue}까지</span>
          <p className="tb-due__desc">{order.quoteAt}에 도착한 견적이에요. 기한이 지나면 실측이 종료되고 이 견적으로 결제할 수 없어요</p>
        </div>
      </section>

      <div className="tb-stack">
        <section className="tb-card" aria-label="실측 결과">
          <h2 className="t-sec-title">실측 결과</h2>
          <div className="tb-stats">
            <div className="tb-stat"><span className="t-cap">가로 폭</span><span className="tb-stat__num">{quote.width}<small>mm</small></span></div>
            <div className="tb-stat"><span className="t-cap">세로 높이</span><span className="tb-stat__num">{quote.height}<small>mm</small></span></div>
          </div>
          <div className="t-photos">
            <ImageFrame src={img.kitchen} alt="실측 사진 1" ratio={4 / 3} borderRadius="r3" />
            <ImageFrame src={img.hall} alt="실측 사진 2" ratio={4 / 3} borderRadius="r3" />
          </div>
          <div className="tb-memo">
            <span className="t-cap">{order.measuredAt} · {order.master.name} 기사님 메모</span>
            <span className="t-body">{quote.memo}</span>
            {/* ask-master (B-18): 기사 메모 바로 아래 · 글자 행동(면 없음) · 결제 버튼과 멀다 */}
            <button className="tb-ask" data-testid="ask-master">기사님께 물어보기<IcChevron size={16} /></button>
          </div>
        </section>

        <section className="tb-card" aria-label="추천 제품과 옵션">
          <h2 className="t-sec-title">추천 제품 · 옵션</h2>
          <div className="tb-product">
            <div className="tb-product__thumb"><ImageFrame src={img.entrance} alt="추천 제품" ratio={1} borderRadius="r3" /></div>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--seed-dimension-x1_5)" }}>
              <span className="tb-product__name">{quote.product}</span>
              <span className="t-cap">제작 기간 약 {quote.weeks}주</span>
            </div>
          </div>
          <div className="tb-optlabel" style={{ marginTop: 0 }}>프레임 색상</div>
          <Tiles items={quote.colors} deltas={[null, null, "+50,000원"]} />
          <div className="tb-optlabel" style={{ marginTop: "var(--seed-dimension-x5)" }}>유리</div>
          <Tiles items={quote.glasses} deltas={[null, "+30,000원", "+80,000원"]} />
          <p className="t-cap" style={{ margin: "var(--seed-dimension-x4) 0 0" }}>옵션을 바꾸면 금액이 바로 다시 계산돼요</p>
        </section>

        <section className="tb-card" aria-label="금액 내역">
          <h2 className="t-sec-title">금액 내역</h2>
          <EstimateCompare range="280만~360만 원" />
          {quote.lines.map((l) => <AmtDesc key={l.label} k={l.label} v={won(l.amount)} desc={lineDesc[l.label]} />)}
          <AmtDesc k={quote.deduct.label} v={won(Math.abs(quote.deduct.amount))} desc="시공을 진행해서 대금에서 빼 드려요" minus />
          <AmtDesc k="총 결제 금액" v={won(quote.total)} total />
          <p className="tp-note" data-testid="extra-work-note">현장 추가 작업은 원칙적으로 없어요. 꼭 필요하면 앱에서 금액을 보여 드리고 동의하신 뒤에만 진행해요</p>
        </section>

        {/* 돈 · 환불 이야기는 결제 버튼 바로 위 (PRD §9) — 결제 전 확인 → 환불 동의 순 */}
        <section className="tb-card" aria-label="결제 전 확인">
          <div className="tp-info">
            <p className="tp-info__main" data-testid="install-eta-note">결제하면 약 3주 뒤부터 시공할 수 있어요</p>
            <p className="tp-info__sub" data-testid="deposit-note">품질보증금 {won(302000)}은 이미 낸 시공 대금의 일부예요. 따로 내지 않아요</p>
            <p className="tp-info__sub" data-testid="warranty-note">시공이 끝난 날부터 1년 동안 무료 A/S가 돼요</p>
          </div>
        </section>

        <section className="tb-card" aria-label="환불 안내">
          <h2 className="t-sec-title">환불 전에 꼭 확인해 주세요</h2>
          <p className="tp-deadline" data-testid="cancel-deadline-line" style={{ marginTop: "var(--seed-dimension-x3)" }}>11월 12일(목) 오후 3시까지 전액 취소할 수 있어요</p>
          <div className="tb-refund">
            <span className="t-body">그 뒤 제작이 시작되면 제품 금액은 환불이 안 돼요. 시공 전이면 시공비와 추가 작업비는 돌려 드려요</span>
          </div>
          <div className="tb-consent"><Consent label="[필수] 환불 안내를 확인했어요" /></div>
        </section>

        <div className="tb-decline"><button data-testid="decline-quote">이번엔 진행하지 않을게요</button></div>
      </div>

      <div className="t-bar">
        <ActionButton variant="brandSolid" size="large" data-testid="pay-construction">{won(quote.total)} 결제하기</ActionButton>
      </div>
    </div>
  );
}
