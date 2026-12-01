// 시안용 임시 문구 — A안 · 토스 플랫 / 주문 상세 (견적 확인 대기 · quote-ready). 문구는 content.json 그대로
import { ActionButton, Avatar, Badge, ImageFrame } from "@seed-design/react";
import { Appbar, KV } from "../shared/toss";
import { IcCheck, IcChat, IcChevron, IcChevronDown, IcPhone, IcShield, IcStar } from "../shared/icons";
import { buildSteps, img, measureSteps, order, won } from "../shared/data";

export function OrderDetailA() {
  return (
    <div className="t-page ta">
      <Appbar title="주문 상세" />

      <section className="ta-hero" aria-label="주문 상태">
        <div className="ta-hero__top">
          <Badge tone="warning" variant="weak" size="medium">견적 확인 대기</Badge>
        </div>
        <h1 className="t-h1">견적이 도착했어요</h1>
        <p className="t-lead">{order.quoteDue}까지 확인하고 결정해 주세요</p>
        <p className="t-warn">기한이 지나면 실측이 종료돼요</p>
      </section>
      <div className="ta-band" />

      <section className="ta-sec" aria-label="진행 상황">
        <h2 className="t-sec-title">진행 상황</h2>
        <div className="t-body t-muted">실측 단계 · 5단계 중 5단계</div>
        <div className="ta-steps">
          {/* 끝난 4단계는 한 줄로 접는다 */}
          <div className="ta-step" data-state="done">
            <span className="t-check ta-step__dot"><IcCheck size={14} /></span>
            <span className="ta-step__text">
              <span className="ta-step__label">{measureSteps.slice(0, 4).join(" · ")}</span>
              <span className="ta-step__sub">4단계가 끝났어요</span>
            </span>
            <span className="ta-step__more"><IcChevronDown size={20} /></span>
          </div>
          <div className="ta-step" data-state="current">
            <span className="t-check ta-step__dot"><span style={{ width: 8, height: 8, borderRadius: 9999, background: "var(--seed-color-fg-neutral-inverted)" }} /></span>
            <span className="ta-step__text"><span className="ta-step__label">{measureSteps[4]}</span></span>
          </div>
        </div>
        <div className="ta-next">
          <h3 className="ta-next__title">시공 단계 · 견적 결제 후 시작해요</h3>
          <ol className="ta-flow">
            {[buildSteps.slice(0, 3), buildSteps.slice(3)].map((g) => (
              <li key={g[0]} className="ta-flow__group">
                {g.map((s, i) => <span key={s}>{i > 0 ? <span className="ta-flow__sep" aria-hidden="true">› </span> : null}{s}</span>)}
              </li>
            ))}
          </ol>
        </div>
      </section>
      <div className="ta-band" />

      <section className="ta-sec" aria-label="담당 기사님">
        <h2 className="t-sec-title">담당 기사님</h2>
        <div className="ta-master">
          <Avatar.Root size="48"><Avatar.Fallback>김</Avatar.Fallback></Avatar.Root>
          <div className="ta-master__body">
            <div className="ta-master__name">{order.master.name} 기사님 <Badge tone="positive" variant="weak" size="medium">OPK 교육 이수</Badge></div>
            <div className="ta-master__meta"><span style={{ color: "var(--seed-color-fg-warning)", display: "inline-flex" }}><IcStar size={14} /></span>{order.master.rating} · 후기 {order.master.reviews}개 · {order.master.company}</div>
          </div>
        </div>
        <div className="ta-pair">
          <ActionButton variant="neutralWeak" size="medium"><span className="ta-btn"><IcPhone size={16} />전화</span></ActionButton>
          <ActionButton variant="neutralWeak" size="medium"><span className="ta-btn"><IcChat size={16} />채팅</span></ActionButton>
        </div>
        <div className="ta-note"><IcShield size={16} />통화는 안심번호로 연결돼요</div>
      </section>
      <div className="ta-band" />

      <section className="ta-sec" aria-label="일정">
        <h2 className="t-sec-title">일정</h2>
        <div className="t-kv">
          <KV k="실측" v={`${order.measuredAt} · 방문 완료`} />
          <KV k="견적 도착" v={order.quoteAt} />
          <KV k="견적 기한" v={`${order.quoteDue} · 도착 후 7일`} />
          <KV k="시공" v="견적 결제 뒤 정해져요" dim />
        </div>
      </section>
      <div className="ta-band" />

      <section className="ta-sec" aria-label="의뢰 내용">
        <h2 className="t-sec-title">의뢰 내용</h2>
        <div className="t-kv">
          {order.request.map(([k, v]) => <KV key={k} k={k} v={v} />)}
          <KV k="현장 사진" v="2장" />
        </div>
        <div className="t-photos" style={{ marginTop: "var(--seed-dimension-x3)" }}>
          <ImageFrame src={img.kitchen} alt="현장 사진 1" ratio={4 / 3} borderRadius="r3" />
          <ImageFrame src={img.hall} alt="현장 사진 2" ratio={4 / 3} borderRadius="r3" />
        </div>
      </section>
      <div className="ta-band" />

      <section className="ta-sec" aria-label="결제 내역">
        <h2 className="t-sec-title">결제 내역</h2>
        <div className="t-kv">
          <KV k={`실측비 · ${order.requestedAt}`} v={<span className="t-num">{won(order.measureFee)}</span>} />
          <KV k="상태" v={<span style={{ color: "var(--seed-color-fg-brand-contrast)" }}>결제 완료</span>} />
        </div>
        <p className="t-cap" style={{ margin: "var(--seed-dimension-x2) 0 0" }}>시공 계약을 하면 실측비 {won(order.measureFee)}이 최종 금액에서 빠져요</p>
      </section>
      <div className="ta-band" />

      <div className="ta-foot">
        <button className="t-linkrow"><span>고객센터 문의</span><IcChevron size={20} /></button>
        <button className="t-linkrow"><span>주문 취소</span><IcChevron size={20} /></button>
      </div>
      <div className="ta-orderno">주문번호 {order.no}</div>

      <div className="t-bar">
        <ActionButton variant="brandSolid" size="large" data-testid="view-quote">견적 확인하기</ActionButton>
      </div>
    </div>
  );
}
