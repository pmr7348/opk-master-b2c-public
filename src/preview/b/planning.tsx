// 시안용 임시 문구 — 고객 관점 기획 검토 반영(2026-11-11) 새 요소 조각 (버리는 코드). 문구는 ux-writer 가 content.json 에 쓰는 중이라 모두 임시.
import type { ReactNode } from "react";
import { Badge } from "@seed-design/react";
import { IcCheck } from "../shared/icons";

/** 금액 줄 + 설명 한 줄 (AmountRows desc 슬롯 · B-15) */
export function AmtDesc({ k, v, desc, minus, total }: { k: string; v: string; desc?: string; minus?: boolean; total?: boolean }) {
  return (
    <div className={`tp-amt${minus ? " tp-amt--minus" : ""}${total ? " tp-amt--total" : ""}`}>
      <div className="tp-amt__row">
        <span className="tp-amt__k">{k}</span>
        <span className="tp-amt__v">{minus ? "−" : ""}{v}</span>
      </div>
      {desc ? <span className="tp-amt__desc">{desc}</span> : null}
    </div>
  );
}

/** 처음 본 예상가와 비교 한 줄 (estimate-compare · B-14) */
export function EstimateCompare({ range }: { range: string }) {
  return (
    <div className="tp-compare">
      <span className="tp-compare__k">처음 본 예상가 {range}</span>
      <Badge tone="positive" variant="weak" size="medium">범위 안이에요</Badge>
    </div>
  );
}

/** 실측비 안내 블록 (measure-fee-note · A-13) — [실측 예약하기] 바로 위 흰 카드 한 장 */
export function FeeNote() {
  return (
    <section className="tb-card tp-fee" aria-label="실측비 안내" data-testid="measure-fee-note">
      <h2 className="tp-fee__title">실측비 3만 원 · 예약할 때 결제해요</h2>
      <p className="tp-fee__body">시공하면 시공 대금에서 빼 드려요. 진행하지 않으면 돌려드리지 않아요. 기사님 배정 전에는 전액 환불돼요</p>
    </section>
  );
}

/** 시공 날 준비할 것 (prep-card · C-03) */
export function PrepCard() {
  const rows: [string, ReactNode, boolean?][] = [
    ["도착 시간대", "오전 9~10시", true],
    ["걸리는 시간", "약 3~4시간"],
    ["집에 계실 분", "성인 1명이 계셔 주세요"],
    ["비워 둘 곳", "설치할 곳 주변 1m를 비워 주세요"],
    ["관리사무소", "아파트는 공사 신고가 필요해요"],
    ["소음 · 먼지", "작업 중 소음과 먼지가 조금 있어요"],
  ];
  return (
    <section className="tb-card" aria-label="시공 날 준비할 것" data-testid="prep-card">
      <h2 className="t-sec-title">시공 날 준비할 것</h2>
      <ul className="tp-prep">
        {rows.map(([k, v, first]) => (
          <li key={k} className="tp-prep__row">
            <span className="tp-prep__k">{k}</span>
            <span className={`tp-prep__v${first ? " tp-prep__v--first" : ""}`}>{v}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** 체크 줄 */
export const OkLine = ({ children }: { children: ReactNode }) => (
  <span className="tp-ok"><IcCheck size={16} />{children}</span>
);
