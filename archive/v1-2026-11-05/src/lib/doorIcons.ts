// 3D 도어 아이콘 — public/assets/3d-blender/door-types/ (투명 PNG). design-rules §14
// 몸체 왼쪽 투명 여백(88 크기 환산 px ÷ 88)을 비율로 둔다 — 크기 토큰에 곱해 쓰므로 직접 px 가 아니다 (측정값 · PNG 알파>16)
const DIR = "/assets/3d-blender/door-types";

const DIR2 = "/assets/3d-blender/status-icons";
type Door = { file: string; shift: number; shiftSmall?: number; dir?: string };
export const DOOR_ICONS: Record<string, Door> = {
  "perfect-sliding": { file: "perfect-sliding.png", shift: 16.2 / 88 },
  "two-sliding": { file: "double-sliding.png", shift: 16.2 / 88 },
  "double-sliding": { file: "bi-parting-sliding.png", shift: 16.5 / 88 },
  pocket: { file: "pocket.png", shift: 9.9 / 88 },
  hanger: { file: "hanger-hidden.png", shift: 7.2 / 88 },
  folding: { file: "folding.png", shift: 16.2 / 88 },
  pivot: { file: "center-pivot.png", shift: 13.4 / 88 },
  swing: { file: "swing.png", shift: 15.5 / 88 },
  unknown: { file: "unknown.png", shift: 16.2 / 88, shiftSmall: 10.3 / 56 },
  // 보조 선택 타일 아이콘 (status-icons · 같은 방식으로 측정한 몸체 왼쪽 여백 — 256 원본 알파>16, 88 환산)
  "place-entrance-living": { dir: DIR2, file: "place-entrance-living.png", shift: 5.2 / 88 },
  "place-living-kitchen": { dir: DIR2, file: "place-living-kitchen.png", shift: 4.5 / 88 },
  "place-dressroom": { dir: DIR2, file: "place-dressroom.png", shift: 4.8 / 88 },
  "place-other": { dir: DIR2, file: "place-other.png", shift: 5.5 / 88 },
  "existing-yes": { dir: DIR2, file: "existing-yes.png", shift: 10.7 / 88 },
  "existing-no": { dir: DIR2, file: "existing-no.png", shift: 15.1 / 88 },
};

export function doorIcon(id: string) {
  const d = DOOR_ICONS[id];
  return { src: `${d.dir ?? DIR}/${d.file}`, shift: d.shift, shiftSmall: d.shiftSmall ?? d.shift };
}

// 도어 종류별 제품 사진 (public/assets/photo/door-types · folding 은 사진이 없어 3D 아이콘 대신 null)
const PHOTO: Record<string, string> = {
  "perfect-sliding": "perfect-sliding",
  "two-sliding": "two-sliding",
  "double-sliding": "bi-parting-sliding",
  pocket: "pocket",
  hanger: "hanger",
  pivot: "pivot",
  swing: "swing",
};
// 같은 종류의 두 번째 사진(-2) — 주문마다 · 화면마다 다른 사진을 쓰려고 나눠 쓴다
const HAS_SECOND = new Set(["perfect-sliding", "pocket"]);
export const doorPhoto = (id: string | null | undefined, second = false) =>
  id && PHOTO[id] ? `/assets/photo/door-types/${PHOTO[id]}${second && HAS_SECOND.has(id) ? "-2" : ""}.webp` : undefined;
