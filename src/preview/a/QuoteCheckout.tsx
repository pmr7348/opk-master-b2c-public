// 시안용 임시 문구 — A안 · 토스 플랫 / 견적 확인·시공 결제 (default). 문구는 content.json 그대로
import { ActionButton, Badge, Callout, Chip, ImageFrame } from "@seed-design/react";
import { Amt, Appbar, Consent } from "../shared/toss";
import { IcCheck } from "../shared/icons";
import { img, order, quote, won } from "../shared/data";

function Chips({ items }: { items: string[] }) {
  return (
    <div className="ta-chips">
      {items.map((c, i) => (
        <Chip.Root key={c} size="large" variant="solid" data-checked={i === 0 ? "" : undefined}>
          <Chip.Label data-checked={i === 0 ? "" : undefined}>{i === 0 ? <IcCheck size={16} /> : null}{c}</Chip.Label>
        </Chip.Root>
      ))}
    </div>
  );
}

export function QuoteCheckoutA() {
  return (
    <div className="t-page ta">
      <Appbar title="견적 확인" />

      <div className="ta-notice">
        <Callout.Root tone="warning">
          <Callout.Content>
            <Callout.Title>견적 기한 7일 남음 · {order.quoteDue}까지</Callout.Title>
            <Callout.Description>{order.quoteAt}에 도착한 견적이에요. 기한이 지나면 실측이 종료되고 이 견적으로 결제할 수 없어요</Callout.Description>
          </Callout.Content>
        </Callout.Root>
      </div>

      <section className="ta-total" aria-label="총 결제 금액">
        <div className="ta-total__label">총 결제 금액<Badge tone="neutral" variant="weak" size="medium">부가세 포함</Badge></div>
        <div className="ta-total__num">{won(quote.total)}</div>
      </section>
      <div className="ta-band" />

      <section className="ta-sec" aria-label="실측 결과">
        <h2 className="t-sec-title">실측 결과</h2>
        <div className="ta-stats">
          <div className="ta-stat"><span className="t-cap">가로 폭</span><span className="ta-stat__num">{quote.width}<small>mm</small></span></div>
          <div className="ta-stat"><span className="t-cap">세로 높이</span><span className="ta-stat__num">{quote.height}<small>mm</small></span></div>
        </div>
        <div className="t-photos">
          <ImageFrame src={img.kitchen} alt="실측 사진 1" ratio={4 / 3} borderRadius="r3" />
          <ImageFrame src={img.hall} alt="실측 사진 2" ratio={4 / 3} borderRadius="r3" />
        </div>
        <div className="ta-memo">
          <span className="t-cap">{order.measuredAt} · {order.master.name} 기사님 메모</span>
          <span className="t-body">{quote.memo}</span>
        </div>
      </section>
      <div className="ta-band" />

      <section className="ta-sec" aria-label="추천 제품과 옵션">
        <h2 className="t-sec-title">추천 제품 · 옵션</h2>
        <div className="ta-product">
          <div className="ta-product__thumb"><ImageFrame src={img.entrance} alt="추천 제품" ratio={1} borderRadius="r3" /></div>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--seed-dimension-x1_5)" }}>
            <span className="ta-product__name">{quote.product}</span>
            <span className="t-cap">제작 기간 약 {quote.weeks}주</span>
          </div>
        </div>
        <div className="ta-optgroup"><span className="ta-optgroup__label">프레임 색상</span><Chips items={quote.colors} /></div>
        <div className="ta-optgroup"><span className="ta-optgroup__label">유리</span><Chips items={quote.glasses} /></div>
        <p className="t-cap" style={{ margin: "var(--seed-dimension-x1) 0 0" }}>옵션을 바꾸면 금액이 바로 다시 계산돼요</p>
      </section>
      <div className="ta-band" />

      <section className="ta-sec" aria-label="금액 내역">
        <h2 className="t-sec-title">금액 내역</h2>
        {quote.lines.map((l) => <Amt key={l.label} k={l.label} v={won(l.amount)} />)}
        <Amt k={quote.deduct.label} v={won(Math.abs(quote.deduct.amount))} minus />
        <Amt k="총 결제 금액" v={won(quote.total)} total />
      </section>
      <div className="ta-band" />

      {/* 돈 · 환불 이야기는 결제 버튼 바로 위 (PRD §9) */}
      <section className="ta-sec" aria-label="환불 안내">
        <h2 className="t-sec-title">환불 전에 꼭 확인해 주세요</h2>
        <div className="ta-refund">
          <span className="t-body">치수에 맞춰 만드는 주문 제작 상품이에요</span>
          <span className="t-body">제작이 시작되면 단순 변심으로는 환불이 안 돼요</span>
        </div>
        <div className="ta-consent"><Consent label="[필수] 환불 제한 안내를 확인했어요" /></div>
      </section>

      <div className="ta-decline"><button data-testid="decline-quote">이번엔 진행하지 않을게요</button></div>

      <div className="t-bar">
        <ActionButton variant="brandSolid" size="large" data-testid="pay-construction">{won(quote.total)} 결제하기</ActionButton>
      </div>
    </div>
  );
}
