// 시안용 임시 문구 — B안 · 토스 소프트 카드 / 견적 확인·시공 결제 (default). 문구는 content.json 그대로
import { ActionButton, Badge, ImageFrame } from "@seed-design/react";
import { Amt, Appbar, Consent } from "../shared/toss";
import { IcCheck, IcClock } from "../shared/icons";
import { img, order, quote, won } from "../shared/data";

function Tiles({ items }: { items: string[] }) {
  return (
    <div className="tb-tiles">
      {items.map((c, i) => (
        <span className="tb-tile" key={c} data-checked={i === 0 ? "" : undefined}>{i === 0 ? <IcCheck size={16} /> : null}{c}</span>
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
          <Tiles items={quote.colors} />
          <div className="tb-optlabel" style={{ marginTop: "var(--seed-dimension-x5)" }}>유리</div>
          <Tiles items={quote.glasses} />
          <p className="t-cap" style={{ margin: "var(--seed-dimension-x4) 0 0" }}>옵션을 바꾸면 금액이 바로 다시 계산돼요</p>
        </section>

        <section className="tb-card" aria-label="금액 내역">
          <h2 className="t-sec-title">금액 내역</h2>
          {quote.lines.map((l) => <Amt key={l.label} k={l.label} v={won(l.amount)} />)}
          <Amt k={quote.deduct.label} v={won(Math.abs(quote.deduct.amount))} minus />
          <Amt k="총 결제 금액" v={won(quote.total)} total />
        </section>

        {/* 돈 · 환불 이야기는 결제 버튼 바로 위 (PRD §9) */}
        <section className="tb-card" aria-label="환불 안내">
          <h2 className="t-sec-title">환불 전에 꼭 확인해 주세요</h2>
          <div className="tb-refund">
            <span className="t-body">치수에 맞춰 만드는 주문 제작 상품이에요</span>
            <span className="t-body">제작이 시작되면 단순 변심으로는 환불이 안 돼요</span>
          </div>
          <div className="tb-consent"><Consent label="[필수] 환불 제한 안내를 확인했어요" /></div>
        </section>

        <div className="tb-decline"><button data-testid="decline-quote">이번엔 진행하지 않을게요</button></div>
      </div>

      <div className="t-bar">
        <ActionButton variant="brandSolid" size="large" data-testid="pay-construction">{won(quote.total)} 결제하기</ActionButton>
      </div>
    </div>
  );
}
