// 3D 아이콘 경로 · 도어 종류 → 파일. design-rules §14 · §16.8 (Codex 판 · public/assets/3d-icon-gpt/)
// 아이콘별 왼쪽 보정값은 두지 않는다 — PNG 가 같은 정사각 캔버스 · 같은 시각 크기로 정규화돼 있고 칸 규칙(고정 정사각 · contain)이 위치를 정한다
export const ICON_BASE = "/assets/3d-icon-gpt";
/** 상태 아이콘 18종 경로 — 코드 한 곳 (design-rules §16.8) */
export const STATUS_ICON_BASE = `${ICON_BASE}/status`;
const DOOR_BASE = `${ICON_BASE}/doors`;
const DOOR_TILE_BASE = `${ICON_BASE}/doors-tile`;
const DOOR_OPEN_BASE = `${ICON_BASE}/doors-open`;
const DOOR_TOP_BASE = `${ICON_BASE}/doors-top`;

const DOOR_FILE: Record<string, string> = {
  "one-sliding": "one-sliding",
  "perfect-sliding": "perfect-sliding",
  "two-sliding": "double-sliding",
  "double-sliding": "bi-parting-sliding",
  pocket: "pocket",
  hanger: "hanger-hidden",
  folding: "folding",
  pivot: "center-pivot",
  swing: "swing",
  unknown: "unknown",
};
/** 설치할 곳 · 기존 문 아이콘 — 3d-icon-gpt 바로 아래 */
const LOOSE = new Set(["place-entrance-living", "place-living-kitchen", "place-dressroom", "place-other", "existing-yes", "existing-no"]);

/** 도어 종류 아이콘 — 가운데 정렬 자리(홈 그리드 · 목록)는 doors, 왼쪽 정렬 타일(tile=true)은 몸체 왼쪽이 캔버스 x16 인 doors-tile (design-rules §14) */
export const doorIconSrc = (id: string, tile = false) => (LOOSE.has(id) ? `${ICON_BASE}/${id}.png` : `${tile ? DOOR_TILE_BASE : DOOR_BASE}/${DOOR_FILE[id]}.png`);
/** 열린 문 아이콘 (door-detail 맨 위 아이콘 전환 · 9종 · 파일 이름은 doors/ 와 같다 · design-rules §25.2) */
export const doorOpenIconSrc = (id: string) => `${DOOR_OPEN_BASE}/${DOOR_FILE[id]}.png`;
/** 위에서 본 3D 그림 (door-detail 설치 조건 · 9종 · 720x480 · design-rules §25.8) */
export const doorTopSrc = (id: string) => `${DOOR_TOP_BASE}/${DOOR_FILE[id]}.png`;
export const statusIconUrl = (name: string) => `${STATUS_ICON_BASE}/${name}.png`;
export const iconUrl = (name: string) => `${ICON_BASE}/${name}.png`;

// 도어 종류별 제품 사진 (public/assets/photo/door-types · folding 은 사진이 없어 null)
const PHOTO: Record<string, string> = {
  "perfect-sliding": "perfect-sliding",
  "two-sliding": "two-sliding",
  "double-sliding": "bi-parting-sliding",
  pocket: "pocket",
  hanger: "hanger",
  pivot: "pivot",
  swing: "swing",
};
// 같은 종류의 두 번째 사진(-2) — 종류와 맞는 것만 (two-sliding-2 · swing-2 · pivot-2 는 쓰지 않는다)
const HAS_SECOND = new Set(["perfect-sliding", "pocket"]);
export const doorPhoto = (id: string | null | undefined, second = false) =>
  id && PHOTO[id] ? `/assets/photo/door-types/${PHOTO[id]}${second && HAS_SECOND.has(id) ? "-2" : ""}.webp` : undefined;
