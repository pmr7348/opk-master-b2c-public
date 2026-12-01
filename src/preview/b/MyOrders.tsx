// 시안용 임시 문구 — B안 / 내 주문 (default · 진행 중 탭). 새 화면 방향 확인용
import { ActionButton, Tabs } from "@seed-design/react";
import { IcChevron } from "../shared/icons";
import { TabBar } from "./newparts";

const rows = [
  { head: "견적이 도착했어요", name: "2연동 슬라이딩 중문", meta: "견적 기한 11월 12일(목)", warn: true, photo: "two-sliding", action: "견적 확인하기" },
  { head: "기사님을 찾고 있어요", name: "퍼펙트 슬라이딩 중문", meta: "보통 3시간 안에 정해져요", photo: "perfect-sliding" },
  { head: "시공 중이에요", name: "여닫이 중문", meta: "오늘 시공 · 김도현 기사님", photo: "swing" },
];

export function MyOrdersB() {
  return (
    <div className="t-page tb tn">
      <header className="tn-appbar" />
      <section className="tb-hero tn-hero" aria-label="내 주문">
        <h1 className="t-h1">내 주문</h1>
      </section>
      <Tabs.Root defaultValue="active" className="tn-tabs">
        <Tabs.List>
          <Tabs.Trigger value="active">진행 중</Tabs.Trigger>
          <Tabs.Trigger value="finished">끝난 주문</Tabs.Trigger>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>
      <div className="tb-stack tn-stack">
        {rows.map((r) => (
          <section className="tb-card tn-orderrow" key={r.head} aria-label={r.head}>
            <div className="tn-orderrow__head"><span className="tn-order__status">{r.head}</span><IcChevron size={20} /></div>
            <div className="tn-orderrow__body">
              <img className="tn-thumb" src={`/assets/photo/door-types/${r.photo}.webp`} alt="" width={56} height={56} />
              <div className="tn-order__text">
                <span className="tn-orderrow__name">{r.name}</span>
                <span className={`t-cap${r.warn ? " tn-warnline" : ""}`}>{r.meta}</span>
              </div>
            </div>
            {r.action ? <ActionButton variant="neutralWeak" size="medium">{r.action}</ActionButton> : null}
          </section>
        ))}
      </div>
      <TabBar current="orders" badge={1} />
    </div>
  );
}
