// 시안용 임시 문구 — B안 · 토스 소프트 카드 / 주문 상세 (견적 확인 대기 · quote-ready). 문구는 content.json 그대로
import { ActionButton, Avatar, Badge, ImageFrame } from "@seed-design/react";
import { Appbar, KV } from "../shared/toss";
import { IcChat, IcChevron, IcPhone, IcShield, IcStar } from "../shared/icons";
import { buildSteps, img, measureSteps, order, won } from "../shared/data";
import { PrepCard, AmtDesc } from "./planning";

function Fact({ k, v, sub, tone }: { k: string; v: string; sub: string; tone?: "warn" | "dim" }) {
  return (
    <div className="tb-fact" data-tone={tone}>
      <span className="tb-fact__k">{k}</span>
      <span className="tb-fact__v">{v}</span>
      <span className="tb-fact__sub">{sub}</span>
    </div>
  );
}

function QuoteReady() {
  return (
    <div className="t-page tb">
      <Appbar />

      <section className="tb-hero" aria-label="주문 상태">
        <img className="tb-hero__ico3d" src="/src/preview/shared/3d-v3/status/quote.png" alt="" width={64} height={64} style={{ width: 64, height: 64 }} />
        <Badge tone="warning" variant="weak" size="medium">견적 확인 대기</Badge>
        <h1 className="t-h1">견적이 도착했어요</h1>
        <p className="t-lead">{order.quoteDue}까지 확인하고 결정해 주세요</p>
        <p className="t-warn">기한이 지나면 실측이 종료돼요</p>
      </section>

      <div className="tb-stack">
        <section className="tb-card" aria-label="진행 상황">
          <h2 className="t-sec-title" style={{ marginBottom: "var(--seed-dimension-x5)" }}>진행 상황</h2>
          <div className="tb-prog">
            <div className="tb-prog__title">실측 단계 · 5단계 중 5단계</div>
            <div className="tb-prog__bars">
              {measureSteps.map((s, i) => (
                <div className="tb-prog__col" key={s} data-state={i === 4 ? "current" : "done"}>
                  <span className="tb-prog__bar" /><span className="tb-prog__name">{s}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="tb-prog">
            <div className="tb-prog__title" style={{ color: "var(--seed-color-fg-neutral-muted)" }}>시공 단계 · 견적 결제 후 시작해요</div>
            <div className="tb-prog__bars">
              {buildSteps.map((s) => (
                <div className="tb-prog__col" key={s} data-state="todo"><span className="tb-prog__bar" /><span className="tb-prog__name">{s}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section className="tb-card" aria-label="담당 기사님">
          <h2 className="t-sec-title" style={{ marginBottom: "var(--seed-dimension-x4)" }}>담당 기사님</h2>
          <div className="tb-master">
            <Avatar.Root size="48"><Avatar.Fallback>김</Avatar.Fallback></Avatar.Root>
            <div className="tb-master__body">
              <div className="tb-master__name">{order.master.name} 기사님 <Badge tone="positive" variant="weak" size="medium">OPK 교육 이수</Badge></div>
              <div className="tb-master__meta"><span style={{ color: "var(--seed-color-fg-warning)", display: "inline-flex" }}><IcStar size={14} /></span>{order.master.rating} · 후기 {order.master.reviews}개 · {order.master.company}</div>
            </div>
          </div>
          <div className="tb-pair">
            <ActionButton variant="neutralWeak" size="medium"><span className="tb-btn"><IcPhone size={16} />전화</span></ActionButton>
            <ActionButton variant="neutralWeak" size="medium"><span className="tb-btn"><IcChat size={16} />채팅</span></ActionButton>
          </div>
          <div className="tb-note"><IcShield size={16} />통화는 안심번호로 연결돼요</div>
        </section>

        <section className="tb-card" aria-label="일정">
          <h2 className="t-sec-title">일정</h2>
          <div className="tb-facts">
            <Fact k="실측" v="11월 4일(수)" sub="오전 방문 완료" />
            <Fact k="견적 도착" v={order.quoteAt} sub="실측 다음 날" />
            <Fact k="견적 기한" v={order.quoteDue} sub="도착 후 7일" tone="warn" />
            <Fact k="시공" v="미정" sub="결제 뒤 확정" tone="dim" />
          </div>
        </section>

        <section className="tb-card" aria-label="의뢰 내용">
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

        <section className="tb-card" aria-label="결제 내역">
          <h2 className="t-sec-title">결제 내역</h2>
          <div className="t-kv">
            <KV k={`실측비 · ${order.requestedAt}`} v={<span className="t-num">{won(order.measureFee)}</span>} />
            <KV k="상태" v={<span style={{ color: "var(--seed-color-fg-positive-contrast)" }}>결제 완료</span>} />
          </div>
          <p className="t-cap" style={{ margin: "var(--seed-dimension-x2) 0 0" }}>시공 계약을 하면 실측비 {won(order.measureFee)}이 최종 금액에서 빠져요</p>
        </section>

        <section className="tb-card tb-card--tight tb-link" aria-label="도움">
          <button className="t-linkrow"><span>고객센터 문의</span><IcChevron size={20} /></button>
          <button className="t-linkrow"><span>주문 취소</span><IcChevron size={20} /></button>
        </section>
        <div className="tb-orderno">주문번호 {order.no}</div>
      </div>

      <div className="t-bar">
        <ActionButton variant="brandSolid" size="large" data-testid="view-quote">견적 확인하기</ActionButton>
      </div>
    </div>
  );
}

// schedule-confirmed (2026-11-11 · C-03 C-04 C-05 C-06) — 대표 상태. 견적 확인 대기는 ?state=quote-ready
function ScheduleConfirmed() {
  return (
    <div className="t-page tb">
      <Appbar />

      <section className="tb-hero" aria-label="주문 상태">
        <img className="tb-hero__ico3d" src="/src/preview/shared/3d-v3/status/calendar.png" alt="" width={64} height={64} style={{ width: 64, height: 64 }} />
        <Badge tone="positive" variant="weak" size="medium">시공 일정 확정</Badge>
        <h1 className="t-h1">시공 날짜가 정해졌어요</h1>
        <p className="t-lead">11월 24일(화) 오전 9~10시에 방문해요</p>
        <p className="t-warn" style={{ color: "var(--seed-color-fg-neutral-muted)", fontWeight: "var(--seed-font-weight-regular)" }} data-testid="prep-summary-line">아래에서 시공 날 준비할 것을 확인해 주세요</p>
        <div className="tp-hero-sub">
          <ActionButton variant="ghost" size="medium" data-testid="change-install-date">일정 바꾸기</ActionButton>
          <span className="tp-hero-sub__note" data-testid="change-deadline-note">시공 2일 전까지 바꿀 수 있어요</span>
        </div>
      </section>

      <div className="tb-stack">
        <PrepCard />

        <section className="tb-card" aria-label="진행 상황">
          <h2 className="t-sec-title" style={{ marginBottom: "var(--seed-dimension-x5)" }}>진행 상황</h2>
          <div className="tb-prog">
            <div className="tb-prog__title" style={{ color: "var(--seed-color-fg-neutral-muted)" }}>실측 단계 · 모두 끝났어요</div>
            <div className="tb-prog__bars">
              {measureSteps.map((s) => (
                <div className="tb-prog__col" key={s} data-state="done"><span className="tb-prog__bar" /><span className="tb-prog__name">{s}</span></div>
              ))}
            </div>
          </div>
          <div className="tb-prog">
            <div className="tb-prog__title">시공 단계 · 5단계 중 2단계</div>
            <div className="tb-prog__bars">
              {buildSteps.map((s, i) => (
                <div className="tb-prog__col" key={s} data-state={i === 0 ? "done" : i === 1 ? "current" : "todo"}><span className="tb-prog__bar" /><span className="tb-prog__name">{s}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section className="tb-card" aria-label="담당 기사님">
          <h2 className="t-sec-title" style={{ marginBottom: "var(--seed-dimension-x4)" }}>담당 기사님</h2>
          <div className="tb-master">
            <Avatar.Root size="48"><Avatar.Fallback>김</Avatar.Fallback></Avatar.Root>
            <div className="tb-master__body">
              <div className="tb-master__name">{order.master.name} 기사님 <Badge tone="positive" variant="weak" size="medium">OPK 교육 이수</Badge></div>
              <div className="tb-master__meta"><span style={{ color: "var(--seed-color-fg-warning)", display: "inline-flex" }}><IcStar size={14} /></span>{order.master.rating} · 후기 {order.master.reviews}개 · {order.master.company}</div>
            </div>
          </div>
          <div className="tb-pair">
            <ActionButton variant="neutralWeak" size="medium"><span className="tb-btn"><IcPhone size={16} />전화</span></ActionButton>
            <ActionButton variant="neutralWeak" size="medium"><span className="tb-btn"><IcChat size={16} />채팅</span></ActionButton>
          </div>
          <div className="tb-note"><IcShield size={16} />통화는 안심번호로 연결돼요</div>
        </section>

        <section className="tb-card" aria-label="결제 내역">
          <h2 className="t-sec-title">결제 내역</h2>
          <AmtDesc k="실측비 · 11월 1일" v={won(order.measureFee)} desc="신용카드로 결제했어요" />
          <AmtDesc k="시공 대금 · 11월 5일" v={won(3020000)} desc="신용카드로 결제했어요" />
          <p className="tp-note" data-testid="extra-work-note">시공 대금은 모두 냈어요. 추가 작업이 필요하면 앱에서 금액을 보여 드리고 동의를 받은 뒤 진행해요</p>
        </section>

        <section className="tb-card tb-card--tight tb-link" aria-label="도움">
          <button className="t-linkrow"><span>고객센터 문의</span><IcChevron size={20} /></button>
          <button className="t-linkrow"><span>주문 취소</span><IcChevron size={20} /></button>
        </section>
        <div className="tb-orderno">주문번호 {order.no}</div>
      </div>
    </div>
  );
}

export function OrderDetailB() {
  const state = new URLSearchParams(location.search).get("state") ?? "schedule-confirmed";
  return state === "quote-ready" ? <QuoteReady /> : <ScheduleConfirmed />;
}
