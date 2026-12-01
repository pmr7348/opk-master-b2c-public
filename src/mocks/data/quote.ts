import { WALLET_BALANCE } from "./wallet.ts";
import type { Completion, Draft, PaymentSummary, Quote } from "../../lib/types.ts";
import { estimateFor } from "./estimate.ts";
import { MOCK_NOW } from "./clock.ts";

const img = {
  width: "/assets/photo/before-after/measure1.webp", // 가로 폭 재는 장면
  height: "/assets/photo/before-after/measure2.webp", // 세로 높이 재는 장면
};

// 오늘 = 2026-11-11. 견적 도착 = 오늘(실측 다음 날 아님 — 실측은 어제 11-10) · 견적 기한 = 도착일 + 7일 = 11-18 · 도착한 날이라 남은 일수 7일
export const quoteBase: Quote = {
  status: "ready",
  arrivalDate: "2026-11-11",
  dueDate: "2026-11-18",
  daysLeft: 7,
  width: 1820,
  height: 2350,
  measuredSlot: { date: "2026-11-10", ampm: "am" },
  master: "김도현",
  memo: "문틀 하단이 2mm 기울어 있어서 레벨 조정을 시공에 포함했어요.",
  photos: [img.width, img.height],
  product: { doorType: "two-sliding", weeks: 3, image: "/assets/photo/door-types/two-sliding.webp" },
  wallet: { balance: WALLET_BALANCE },
  method: "card",
  options: {
    colors: [
      { id: "black", label: "블랙" },
      { id: "white", label: "화이트" },
      { id: "gold", label: "샴페인 골드", extra: 150000 },
    ],
    glasses: [
      { id: "clear", label: "투명" },
      { id: "bronze", label: "브론즈", extra: 80000 },
      { id: "frosted", label: "반투명", extra: 60000 },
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
  estimate: { min: 0, max: 0 }, // 아래에서 답(draftFilled)으로 채운다
  extraItem: "바닥 레벨 조정",
  serverNow: MOCK_NOW, // 지금 결제하면 + 24시간 = 11-12 오후 3시까지 전액 취소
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
  deposit: { amount: 302000, dueDate: "2026-12-15" },
  warrantyUntil: "2027-12-01",
};

export const draftFilled: Draft["answers"] = {
  doorType: "two-sliding",
  place: "living-kitchen",
  width: "1-2m",
  existingDoor: "no",
  sidewall: "both",
  ceiling: "plaster",
  address: "서울 성동구 성수이로 118",
  addressDetail: "성수 하이츠 101동 1204호",
  residence: "apartment",
  // 오늘(2026-11-11) 이후 · 당일과 다음 날은 고를 수 없으니 11-13부터
  slots: [
    { date: "2026-11-13", ampm: "am" },
    { date: "2026-11-14", ampm: "pm" },
  ],
  photos: 2,
  memo: "문틀 아래 레일을 걷어내야 해요",
};

quoteBase.estimate = estimateFor(draftFilled);

export const paymentBase: PaymentSummary = {
  request: draftFilled,
  estimate: estimateFor(draftFilled),
  fee: 30000,
  autoCancelRemainingSec: 1500,
  payment: { status: "idle" },
  wallet: { balance: WALLET_BALANCE },
  method: "card",
};
