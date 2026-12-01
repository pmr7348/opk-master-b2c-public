import type { Completion, Draft, PaymentSummary, Quote } from "../../lib/types.ts";

const img = {
  width: "/assets/photo/before-after/measure1.webp", // 가로 폭 재는 장면
  height: "/assets/photo/before-after/measure2.webp", // 세로 높이 재는 장면
};

// 견적 도착 = 실측 다음 날 11-10 · 견적 기한 = 도착일 + 7일 = 11-17 · 도착한 날이라 남은 일수 7일
export const quoteBase: Quote = {
  status: "ready",
  arrivalDate: "2026-11-10",
  dueDate: "2026-11-17",
  daysLeft: 7,
  width: 1820,
  height: 2350,
  measuredSlot: { date: "2026-11-09", ampm: "am" },
  master: "김도현",
  memo: "문틀 하단이 2mm 기울어 있어서 레벨 조정을 시공에 포함했어요.",
  photos: [img.width, img.height],
  product: { name: "2연동 슬라이딩 중문 (미서기)", weeks: 3, image: "/assets/photo/door-types/two-sliding.webp" },
  options: {
    colors: [
      { id: "black", label: "블랙" },
      { id: "white", label: "화이트" },
      { id: "gold", label: "샴페인 골드" },
    ],
    glasses: [
      { id: "clear", label: "투명" },
      { id: "bronze", label: "브론즈" },
      { id: "frosted", label: "반투명" },
    ],
    color: "black",
    glass: "clear",
  },
  lines: [
    { label: "product", amount: 2480000 },
    { label: "labor", amount: 450000 },
    { label: "extra", amount: 120000 },
  ],
  deduct: 30000,
  total: 3020000,
};

/** 옵션 조합마다 금액이 조금 달라진다 (부분의 합 = 총액) */
export function priceFor(color: string, glass: string) {
  const product = 2480000 + (color === "gold" ? 150000 : 0) + (glass === "bronze" ? 80000 : glass === "frosted" ? 60000 : 0);
  const lines = [
    { label: "product", amount: product },
    { label: "labor", amount: 450000 },
    { label: "extra", amount: 120000 },
  ];
  const total = lines.reduce((s, l) => s + l.amount, 0) - 30000;
  return { lines, deduct: 30000, total };
}

export const completionBase: Completion = {
  stage: "check",
  dueDate: "2026-12-08",
  daysLeft: 7,
  before: ["/assets/photo/before-after/pair1-before.webp", "/assets/photo/before-after/pair2-before.webp"],
  after: ["/assets/photo/before-after/pair1-after.webp", "/assets/photo/before-after/pair2-after.webp"],
  noPhotos: false,
};

export const draftFilled: Draft["answers"] = {
  doorType: "two-sliding",
  place: "living-kitchen",
  width: "1-2m",
  existingDoor: "yes",
  address: "서울 성동구 성수이로 118",
  addressDetail: "성수 하이츠 101동 1204호",
  residence: "apartment",
  slots: [
    { date: "2026-11-09", ampm: "am" },
    { date: "2026-11-10", ampm: "pm" },
  ],
  photos: 2,
  memo: "문틀 아래 레일을 걷어내야 해요",
};

export const paymentBase: PaymentSummary = {
  request: draftFilled,
  fee: 30000,
  autoCancelRemainingSec: 1500,
  payment: { status: "idle" },
};
