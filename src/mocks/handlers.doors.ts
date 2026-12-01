// 도어 종류 상세(door-detail)의 모의 응답 — 문 종류는 쿼리(door), 기본은 원슬라이딩
import { delay, http, HttpResponse, type RequestHandler } from "msw";
import type { DoorDetailData } from "../lib/types.ts";
import { MANY_ONLY_IDS, caseCatalog } from "./data/app.ts";
import { estimateFor } from "./data/estimate.ts";

const forever = async () => {
  await delay("infinite");
  return new HttpResponse(null, { status: 204 });
};

function body(request: Request, many: boolean): DoorDetailData {
  const door = new URL(request.url).searchParams.get("door") ?? "one-sliding";
  // 대략 가격대 — 폭 1.2~2m · 기존 문 없음 기준 목업 (정확한 가격은 질문에 답하면 나온다)
  const { min, max } = estimateFor({ doorType: door, width: "1-2m", existingDoor: "no" });
  return { door, priceMin: min, priceMax: max, cases: caseCatalog.filter((c) => c.doorType === door && (many || !MANY_ONLY_IDS.includes(c.id))) };
}

export const doorDetailGet = (many = false) => http.get("/api/door-detail", ({ request }) => HttpResponse.json(body(request, many)));
export const doorDetailHang = () => http.get("/api/door-detail", forever);
export const doorDetailFail = () => http.get("/api/door-detail", () => new HttpResponse(null, { status: 500 }));

export const handlersDoors: RequestHandler[] = [doorDetailGet()];
