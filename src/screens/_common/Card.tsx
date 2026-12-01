import type { ReactNode } from "react";
import { Box } from "@seed-design/react";

type Props = {
  title?: string;
  /** 제목 ↔ 첫 내용 간격 — 기본 x3 (진행 상황 카드 x5 · 기사님 카드 x4) */
  titleSpace?: "x3" | "x4" | "x5";
  /** 제목 줄 오른쪽 (주문번호 같은 메타) */
  aside?: ReactNode;
  /** 두 행짜리 얇은 카드 (고객센터 문의 · 주문 취소) */
  thin?: boolean;
  testId?: string;
  label?: string;
  /** 첫 카드 안 한 줄 안내(t4 보조색) — 제목 바로 아래 · 없으면 제목 없이 맨 위 (LQ-056) */
  note?: string;
  children: ReactNode;
};

/** 흰 둥근 카드 — 선 없음 · 모서리 r6 · 안쪽 위아래 x6 좌우 x5 (design-rules §1 §2). SEED Box 조합 */
export function Card({ title, titleSpace = "x3", aside, thin, testId, label, note, children }: Props) {
  return (
    <Box as="section" className={thin ? "card card--thin" : "card"} data-testid={testId} aria-label={title ? undefined : label}>
      {title && aside ? (
        <div className="card__head">
          <h2 className="card__title">{title}</h2>
          {aside}
        </div>
      ) : title ? (
        <h2 className={titleSpace === "x3" || note ? "card__title" : `card__title card__title--${titleSpace}`}>{title}</h2>
      ) : null}
      {note ? (
        <p className={`card__note card__note--${titleSpace}`} data-testid="first-card-note">
          {note}
        </p>
      ) : null}
      {children}
    </Box>
  );
}
