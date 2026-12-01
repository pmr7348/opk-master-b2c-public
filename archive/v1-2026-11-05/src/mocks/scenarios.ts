import type { RequestHandler } from "msw";
import type { ScreenId } from "../lib/types.ts";
import { draftFilled } from "./data/quote.ts";
import {
  completionFail,
  completionGet,
  completionHang,
  draftGet,
  estimatesFail,
  estimatesHang,
  orderFail,
  orderGet,
  orderHang,
  paymentGet,
  paymentsHang,
  quoteFail,
  quoteGet,
  quoteHang,
  quotePayHang,
  quotePriceHang,
} from "./handlers.ts";

type StateId = string;

// screen id → state id → 그 상태를 만드는 msw 핸들러
// 모든 화면×필수 상태는 /{screen-id}?state={state-id} 로 열린다 (check-coverage · capture 가 이 주소로 들어온다)
// 화면은 응답(진행 중이던 단계 · 상태 값 · 오류 코드 · 지연)만 보고 그린다
const { doorType, place, width, existingDoor } = draftFilled;
const upToExisting = { doorType, place, width, existingDoor };
const upToAddress = { ...upToExisting, address: draftFilled.address, addressDetail: draftFilled.addressDetail, residence: draftFilled.residence };
const outsideAddress = { ...upToExisting, address: "제주특별자치도 제주시 첨단로 242", addressDetail: "", residence: "apartment" };

export const scenarios = {
  "measure-request": {
    default: [draftGet({ step: "door", answers: {} })],
    loading: [draftGet({ step: "estimate", answers: upToExisting }), estimatesHang()],
    estimate: [draftGet({ step: "estimate", answers: upToExisting })],
    schedule: [draftGet({ step: "schedule", answers: upToAddress })],
    confirm: [draftGet({ step: "confirm", answers: draftFilled })],
    error: [draftGet({ step: "estimate", answers: upToExisting }), estimatesFail()],
    "out-of-area": [draftGet({ step: "address", answers: outsideAddress, areaCheck: "outside" })],
  },
  "measure-payment": {
    default: [paymentGet()],
    loading: [paymentGet({ status: "processing" }), paymentsHang()],
    error: [paymentGet({ status: "failed" })],
  },
  "order-detail": {
    default: [orderGet("default")],
    "payment-pending": [orderGet("payment-pending")],
    "measure-scheduled": [orderGet("measure-scheduled")],
    "quote-ready": [orderGet("quote-ready")],
    production: [orderGet("production")],
    measuring: [orderGet("measuring")],
    "schedule-confirmed": [orderGet("schedule-confirmed")],
    "in-progress": [orderGet("in-progress")],
    "confirm-pending": [orderGet("confirm-pending")],
    done: [orderGet("done")],
    closed: [orderGet("closed")],
    "unassigned-24h": [orderGet("unassigned-24h")],
    "issue-reported": [orderGet("issue-reported")],
    loading: [orderHang()],
    error: [orderFail()],
  },
  "quote-checkout": {
    default: [quoteGet()],
    recalculating: [quoteGet({ status: "recalculating" }), quotePriceHang()],
    loading: [quoteHang()],
    paying: [quoteGet({ status: "paying" }), quotePayHang()],
    "pay-error": [quoteGet({ status: "pay-error" })],
    expired: [quoteGet({ status: "expired" })],
    error: [quoteFail()],
  },
  "completion-review": {
    default: [completionGet()],
    "no-photos": [completionGet({ noPhotos: true, before: [], after: [] })],
    review: [completionGet({ stage: "review" })],
    loading: [completionHang()],
    error: [completionFail()],
  },
} satisfies Record<ScreenId, Partial<Record<StateId, RequestHandler[]>>>;
