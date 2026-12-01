// 시안용 임시 문구 — 시공 사례 데이터 + 카드 부품. 홈 · case-list 가 같은 것을 쓴다 (design-rules §20.13 · §20.20 "같은 부품")
import { Badge, ImageFrame } from "@seed-design/react";

// [종류 id, 종류 글자, 지역 · 공간, 사진 파일, 예시 여부] — 사진은 캡션 도어 종류와 일치하는 것만 (design-rules §17)
export type Card = [string, string, string, string, boolean];

// 실제 후기 먼저, 예시 뒤 (같은 사례는 홈 · 목록에서 예시 여부가 같다)
export const allCases: Card[] = [
  ["perfect", "퍼펙트 슬라이딩", "마포구 · 거실-다이닝", "case-perfect-sliding", false],
  ["two", "2연동 슬라이딩", "성동구 · 거실-주방", "case-two-sliding", true],
  ["swing", "여닫이", "송파구 · 현관", "case-swing", true],
  ["folding", "폴딩", "강서구 · 거실-발코니", "case-folding", true],
];

export function CaseCard({ card, n, onOpen }: { card: Card; n: number; onOpen?: () => void }) {
  const [, name, place, file, example] = card;
  return (
    <button className="tn-case cl-card" data-testid={`case-${n}`} onClick={onOpen}>
      <span className="cl-photo">
        <ImageFrame src={`/assets/photo/cases/${file}.webp`} alt={`${name} 시공 사례`} ratio={1} borderRadius="r3" />
        {example ? <span className="cl-badge" data-testid="case-example-badge"><Badge tone="neutral" variant="solid" size="medium">예시</Badge></span> : null}
      </span>
      <span className="tn-case__title">{name}</span>
      <span className="t-cap">{place}</span>
    </button>
  );
}
