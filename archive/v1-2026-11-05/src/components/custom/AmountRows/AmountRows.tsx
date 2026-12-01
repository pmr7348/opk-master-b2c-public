import { Skeleton } from "@seed-design/react";
import "./AmountRows.css";

type Line = { label: string; amount: string; minus?: boolean; /** 진녹 글자로 강조 (결제 완료 같은 상태 값) */ accent?: boolean };
type Props = {
  lines: Line[];
  total?: { label: string; amount: string };
  /** 금액을 다시 계산하는 중 — 금액 자리를 Skeleton 으로 */
  recalculating?: boolean;
  testId?: string;
};

/** 라벨 왼쪽 · 금액 오른쪽 · 차감 진녹 · 합계 행은 굵기만 + 위 구분선 (custom-registry: AmountRows) */
export function AmountRows({ lines, total, recalculating, testId }: Props) {
  const amount = (text: string) => (recalculating ? <Skeleton width="x16" height="x4" radius="8" tone="neutral" /> : <span className="ar__value">{text}</span>);
  return (
    <div className="ar" data-testid={testId}>
      {lines.map((line, i) => (
        <div key={`${i}-${line.label}`} className={`ar__row${line.minus || line.accent ? " ar__row--minus" : ""}`}>
          <span className="ar__label">{line.label}</span>
          {amount(line.amount)}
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
