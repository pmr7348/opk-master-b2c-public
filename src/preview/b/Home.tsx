// 시안용 임시 문구 — B안 / 홈 (default · 진행 중 주문 1개). 새 화면 방향 확인용
import { ActionButton } from "@seed-design/react";
import { IcCheck } from "../shared/icons";
import logo from "../assets/opk-master-logo.svg";
import { allCases, CaseCard } from "./CaseCard";
import { Icon3d, STATUS_ICON_BASE, TabBar, ico } from "./newparts";

// 도어 그리드 라벨 = 실측 의뢰 타일 제목과 같은 이름 (괄호 보충만 뗌 · design-rules §16.2)
const doors: [string, string][] = [
  ["퍼펙트 슬라이딩", "perfect-sliding"], ["2연동 슬라이딩", "double-sliding"], ["양개 슬라이딩", "bi-parting-sliding"],
  ["포켓", "pocket"], ["행거", "hanger-hidden"], ["폴딩", "folding"],
  ["피벗", "center-pivot"], ["여닫이", "swing"], ["모르겠어요", "unknown"],
];
export function HomeB() {
  return (
    <div className="t-page tb tn cl">
      <header className="tn-appbar"><img src={logo} alt="opk Master" height={32} /></header>
      <div className="tb-stack tn-stack">
        <section className="tb-card" aria-label="진행 중인 주문">
          <div className="tn-order">
            <img className="tn-ico" src={`${STATUS_ICON_BASE}/quote.png`} alt="" width={48} height={48} style={{ width: 48, height: 48 }} />
            <div className="tn-order__text">
              <span className="tn-order__status">견적이 도착했어요</span>
              <span className="t-cap tn-warnline">11월 12일(목)까지 확인해 주세요</span>
              <span className="t-cap">김도현 기사님</span>
            </div>
          </div>
          <ActionButton variant="brandSolid" size="large" data-testid="order-card-action">견적 확인하기</ActionButton>
        </section>

        <section className="tb-card" aria-label="가격 알아보기">
          <Icon3d src={ico("home-price")} size={64} />
          <h2 className="t-sec-title tn-card-title">우리 집 중문, 얼마일까요?</h2>
          <p className="t-cap tn-card-sub">도어 종류만 고르면 예상 가격대를 바로 알려드려요</p>
          <ActionButton variant="neutralWeak" size="large" data-testid="start-estimate">우리 집 중문 가격 알아보기</ActionButton>
        </section>

        <h2 className="t-sec-title tn-sec">어떤 문을 달고 싶으세요?</h2>
        <div className="tn-doors">
          {doors.map(([name, file]) => (
            <button className="tn-door" key={file}>
              <img className="tn-ico" src={`/src/preview/shared/3d-v3/doors/${file}.png`} alt="" width={56} height={56} style={{ width: 56, height: 56 }} />
              <span className="tn-door__label">{name}</span>
            </button>
          ))}
        </div>

        <div className="cl-sec-row"><h2 className="t-sec-title tn-sec">시공 사례</h2><ActionButton variant="ghost" size="small" className="cl-link" data-testid="case-view-all">전체 보기</ActionButton></div>
        <div className="tn-cases">
          {allCases.map((card, i) => <CaseCard key={card[3]} card={card} n={i + 1} />)}
        </div>

        <section className="tb-card" aria-label="OPK 신뢰">
          <Icon3d src={ico("home-trust")} size={64} />
          <h2 className="t-sec-title tn-card-title">OPK 중문은 이래서 믿을 수 있어요</h2>
          <ul className="tn-facts">
            {["OPK 교육을 이수한 기사님이 방문해요", "실측비는 시공하면 차감돼요", "시공 뒤 A/S 보증이 있어요"].map((f) => (
              <li key={f}><span className="t-check"><IcCheck size={14} /></span><span>{f}</span></li>
            ))}
          </ul>
        </section>
      </div>
      <TabBar current="home" badge={1} />
    </div>
  );
}
