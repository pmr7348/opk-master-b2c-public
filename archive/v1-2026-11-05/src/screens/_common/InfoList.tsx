import { NO_ALT } from "../../lib/content.ts";

export type InfoRow = { key: string; label: string; value: string; /** 긴 값은 라벨 아래로 이어 쓴다 */ wide?: boolean; dim?: boolean; brand?: boolean; /** 값 왼쪽의 작은 사진 */ thumb?: string };

/** 라벨 · 값 목록 — 카드 안에서 테두리 없이 같은 왼쪽 시작선. 짧은 값은 오른쪽, 긴 값은 라벨 아래 */
export function InfoList({ rows, testId }: { rows: InfoRow[]; testId: string }) {
  return (
    <div className="kv" data-testid={testId}>
      {rows.map((row) => (
        <div key={row.key} className={`kv__row${row.wide ? " kv__row--wide" : ""}${row.thumb ? " kv__row--thumb" : ""}`}>
          <span className="kv__k">{row.label}</span>
          <span className={`kv__v${row.dim ? " kv__v--dim" : ""}${row.brand ? " kv__v--brand" : ""}${row.thumb ? " kv__v--thumb" : ""}`}>
            {row.thumb ? <img className="kv__thumb" src={row.thumb} alt={NO_ALT} /> : null}
            <span>{row.value}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
