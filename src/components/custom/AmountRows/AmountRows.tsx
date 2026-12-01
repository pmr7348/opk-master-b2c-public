import { Skeleton } from "@seed-design/react";
import "./AmountRows.css";

type Line = {
  label: string;
  amount: string;
  minus?: boolean;
  /** 그린 글자로 강조 (결제 완료 같은 상태 값) */
  accent?: boolean;
  /** 라벨 바로 아래 보조 한 줄 (금액 항목 설명 — 없으면 줄 자체를 두지 않는다) */
  desc?: string;
  /** when-amount 모드에서 놓치면 안 되는 반대쪽 사실(환불 없음 같은 값) — warning 굵게 */
  warn?: boolean;
};
type Props = {
  lines: Line[];
  total?: { label: string; amount: string };
  /** 금액을 다시 계산하는 중 — 금액 자리를 Skeleton 으로 */
  recalculating?: boolean;
  testId?: string;
  /** amount(기본) · when-amount = 언제 · 얼마 표(왼쪽 언제 · 오른쪽 얼마 텍스트) */
  mode?: "amount" | "when-amount";
  /** when-amount 머리줄 (언제 · 얼마) */
  head?: [string, string];
};

/** 라벨 왼쪽 · 금액 오른쪽 · 차감 그린 · 합계 행은 굵기만 + 위 구분선 (custom-registry: AmountRows) */
export function AmountRows({ lines, total, recalculating, testId, mode = "amount", head }: Props) {
  const amount = (text: string) => (recalculating ? <Skeleton width="x16" height="x4" radius="8" tone="neutral" /> : <span className="ar__value">{text}</span>);
  return (
    <div className={`ar${mode === "when-amount" ? " ar--when" : ""}`} data-testid={testId}>
      {mode === "when-amount" && head ? (
        <div className="ar__row ar__head">
          <span className="ar__label">{head[0]}</span>
          <span className="ar__value">{head[1]}</span>
        </div>
      ) : null}
      {lines.map((line, i) => (
        <div key={`${i}-${line.label}`} className={`ar__row${line.minus || line.accent ? " ar__row--minus" : ""}${line.warn ? " ar__row--warn" : ""}`}>
          <span className="ar__label">
            {line.label}
            {line.desc ? <span className="ar__desc">{line.desc}</span> : null}
          </span>
          {mode === "when-amount" ? <span className="ar__value">{line.amount}</span> : amount(line.amount)}
        </div>
      ))}
      {total ? (
        <div className="ar__row ar__row--total">
          <span className="ar__label">{total.label}</span>
          {amount(total.amount)}
        </div>
      ) : null}
    </div>
  );
}
