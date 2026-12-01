// v2 소비자 앱 화면의 모의 응답 — 시나리오 팩토리(화면×상태가 응답으로 정해진다)와 정상 흐름용 기본 핸들러
import { delay, http, HttpResponse, type RequestHandler } from "msw";
import type { AsData, ChatData, DepositData, IssueKind, MyOrdersData, OrderStatus, WalletData, WithdrawData } from "../lib/types.ts";
import { asData, caseCatalog, chatData, depositData, homeCases, homeOrdersMany, homeOrdersOne, issueData, myData, myOrdersData, profilePhone, walletData, walletRefundRequestedData, withdrawData } from "./data/app.ts";
import { flow } from "./data/flow.ts";
import { addWalletRow, walletBalance } from "./data/wallet.ts";

const forever = async () => {
  await delay("infinite");
  return new HttpResponse(null, { status: 204 });
};
const fail = () => new HttpResponse(null, { status: 500 });
const ok = () => new HttpResponse(null, { status: 204 });

/* ───────── 홈 ───────── */
type HomeKind = "default" | "multiple" | "no-order" | "logged-out";
const homeBody = (kind: HomeKind) => {
  const loggedIn = kind !== "logged-out" && !flow.loggedOut;
  const orders = !loggedIn || kind === "no-order" || flow.freshAccount ? [] : kind === "multiple" ? homeOrdersMany() : homeOrdersOne();
  return { loggedIn, orders, cases: homeCases };
};
export const homeGet = (kind: HomeKind) => http.get("/api/home", () => HttpResponse.json(homeBody(kind)));
export const homeHang = () => http.get("/api/home", forever);
export const homeFail = () => http.get("/api/home", fail);

/* ───────── 시공 사례 목록 ───────── */
/** kind(쿼리) 가 없으면 시나리오의 첫 종류(init.kind) · 없으면 전체. from=measure 쿼리 또는 시나리오의 맥락이 있으면 context 를 내려 준다 */
export const casesGet = (init: { kind?: string; context?: "measure" | "door"; none?: boolean } = {}) =>
  http.get("/api/cases", ({ request }) => {
    const q = new URL(request.url).searchParams;
    const kind = q.get("kind") ?? init.kind ?? "all";
    const from = q.get("from");
    const context = from === "measure" || from === "door" ? from : init.context;
    const cases = init.none ? [] : kind === "all" ? caseCatalog : caseCatalog.filter((c) => c.doorType === kind);
    return HttpResponse.json({ kind, context, cases });
  });
export const casesHang = () => http.get("/api/cases", forever);
export const casesFail = () => http.get("/api/cases", fail);

/* ───────── 내 주문 ───────── */
export const myOrdersGet = (patch: Partial<MyOrdersData> = {}) => http.get("/api/my-orders", () => HttpResponse.json(myOrdersData({ ...(flow.loggedOut ? { loggedIn: false } : {}), ...patch })));
export const myOrdersHang = () => http.get("/api/my-orders", forever);
export const myOrdersFail = () => http.get("/api/my-orders", fail);

/* ───────── 문제 접수 결과 ───────── */
export const issueGet = (kind: IssueKind) => http.get("/api/issue", () => HttpResponse.json(issueData(kind)));
export const issueHang = () => http.get("/api/issue", forever);
export const issueFail = () => http.get("/api/issue", fail);

/* ───────── A/S ───────── */
export const asGet = (phase: AsData["phase"]) =>
  http.get("/api/as", () => {
    const chosen = phase === "default" || phase === "out-of-warranty" || phase === "status" ? (flow.asSelect ?? phase) : phase;
    if (chosen === "status" || phase === "submitted") {
      flow.orderStatus = "as-requested";
      flow.asStage ??= phase === "submitted" ? 0 : 1;
    }
    return HttpResponse.json(asData(chosen));
  });
export const asPayProcessing = () => http.get("/api/as/pay/status", () => HttpResponse.json({ status: "processing" }));
export const asPayFail = () => http.post("/api/as/pay", fail);
export const asHang = () => http.get("/api/as", forever);
export const asFail = () => http.get("/api/as", fail);

/* ───────── 채팅 · 안심번호 전화 ───────── */
export const chatGet = (kind: ChatData["kind"]) => http.get("/api/chat", () => HttpResponse.json(chatData(kind)));
export const chatHang = () => http.get("/api/chat", forever);
export const chatFail = () => http.get("/api/chat", fail);
export const maskedGet = (phase: "default" | "connecting" | "out-of-hours") =>
  http.get("/api/masked-call", () => HttpResponse.json({ phase, master: chatData("default").master }));
export const maskedFail = () => http.get("/api/masked-call", fail);

/* ───────── 마이 · 내 정보 · 알림 ───────── */
export const myGet = (loggedIn = true) => http.get("/api/my", () => HttpResponse.json(myData(loggedIn && !flow.loggedOut)));
export const myHang = () => http.get("/api/my", forever);
export const myFail = () => http.get("/api/my", fail);
export const profileGet = (phase: "default" | "reauth") =>
  http.get("/api/profile", () =>
    HttpResponse.json({
      phase,
      name: flow.profile?.name ?? "홍길동",
      phone: profilePhone(),
      newPhone: phase === "reauth" ? "010-9999-8888" : undefined,
      address: flow.profile?.address ?? "서울 성동구 성수이로 118",
      addressDetail: flow.profile?.addressDetail ?? "성수 하이츠 101동 1204호",
    }),
  );
export const profileHang = () => http.get("/api/profile", forever);
export const profileFail = () => http.get("/api/profile", fail);
export const notificationsGet = () => http.get("/api/notifications", () => HttpResponse.json(flow.notifications));
export const notificationsHang = () => http.get("/api/notifications", forever);
export const notificationsFail = () => http.get("/api/notifications", fail);
export const notificationsSaveFail = () => http.post("/api/notifications", fail);

/* ───────── 지갑 · 보증금 · 탈퇴 ───────── */
export const walletGet = (patch: Partial<WalletData> = {}) => http.get("/api/wallet", () => HttpResponse.json(walletData(patch)));
export const walletRefundRequestedGet = () => http.get("/api/wallet", () => HttpResponse.json(walletRefundRequestedData()));
export const walletRefundFail = () => http.post("/api/wallet/refund", fail);
/** 고객센터 운영 시간 밖 — 평일 19시로 고정, 다음 상담은 다음 평일 오전 9시 */
export const supportAfterHours = () => http.get("/api/support/hours", () => HttpResponse.json({ open: false, nextOpenDate: "2026-11-09" }));
export const walletHang = () => http.get("/api/wallet", forever);
export const walletFail = () => http.get("/api/wallet", fail);
export const depositGet = (kind: "default" | "released" | "compensated" | "empty") => http.get("/api/deposit", () => HttpResponse.json(depositData(kind) satisfies DepositData));
export const depositHang = () => http.get("/api/deposit", forever);
export const depositFail = () => http.get("/api/deposit", fail);
export const withdrawGet = (phase: WithdrawData["phase"]) => http.get("/api/withdraw", () => HttpResponse.json(withdrawData(phase)));
export const withdrawHang = () => http.get("/api/withdraw", forever);
export const withdrawFail = () => http.get("/api/withdraw", fail);

/* ───────── 정상 흐름 기본 핸들러 ───────── */
export const handlersV2: RequestHandler[] = [
  casesGet(),
  http.get("/api/home", () => HttpResponse.json(homeBody("default"))),
  http.get("/api/my-orders", () => HttpResponse.json(myOrdersData({ loggedIn: !flow.loggedOut }))),
  http.post("/api/orders/select", async ({ request }) => {
    flow.orderStatus = ((await request.json()) as { status: OrderStatus }).status;
    return ok();
  }),

  http.get("/api/issue", () => HttpResponse.json(issueData("default"))),
  http.post("/api/issue/revisit", async ({ request }) => {
    flow.revisit = ((await request.json()) as { slot: { date: string; ampm: "am" | "pm" } }).slot;
    return ok();
  }),
  http.get("/api/addresses", () => HttpResponse.json(["서울 성동구 성수이로 118", "서울 성동구 성수일로 77", "서울 마포구 월드컵북로 396", "서울 송파구 올림픽로 300", "경기 성남시 분당구 판교역로 235"])),
  http.post("/api/issue/compensation", async () => {
    await delay(300);
    addWalletRow("compensation", 150000);
    return ok();
  }),
  http.post("/api/issue/appeal", async () => {
    await delay(300);
    return ok();
  }),

  http.get("/api/as", () => HttpResponse.json(asData(flow.asSelect ?? "default"))),
  http.post("/api/as/select", async ({ request }) => {
    flow.asSelect = ((await request.json()) as { phase: "default" | "out-of-warranty" | "status" }).phase;
    return ok();
  }),
  http.get("/api/as/pay/status", () => HttpResponse.json({ status: "paid" })),
  http.post("/api/as/pay", async () => {
    await delay(800);
    flow.orderStatus = "as-requested";
    flow.asStage = 0;
    flow.asPaid = true;
    return ok();
  }),
  http.post("/api/as", async () => {
    await delay(500);
    flow.orderStatus = "as-requested";
    flow.asStage = 0;
    return ok();
  }),

  http.get("/api/chat", () => HttpResponse.json(chatData("default"))),
  http.post("/api/chat/messages", async () => {
    await delay(200);
    return ok();
  }),
  http.get("/api/masked-call", () => HttpResponse.json({ phase: "default", master: chatData("default").master })),
  http.post("/api/masked-call/start", async () => {
    await delay(300);
    return ok();
  }),

  http.get("/api/my", () => HttpResponse.json(myData(!flow.loggedOut))),
  http.post("/api/logout", () => {
    flow.loggedOut = true;
    flow.loggedIn = false;
    return ok();
  }),
  http.get("/api/profile", () =>
    HttpResponse.json({ phase: "default", name: flow.profile?.name ?? "홍길동", phone: profilePhone(), address: flow.profile?.address ?? "서울 성동구 성수이로 118", addressDetail: flow.profile?.addressDetail ?? "성수 하이츠 101동 1204호" }),
  ),
  http.post("/api/profile", async ({ request }) => {
    const body = (await request.json()) as { name: string; address: string; addressDetail: string; phone?: string };
    await delay(250);
    flow.profile = { name: body.name, address: body.address, addressDetail: body.addressDetail, phone: body.phone ?? flow.profile?.phone };
    return ok();
  }),
  http.post("/api/profile/verify", async ({ request }) => {
    const { code } = (await request.json()) as { code: string };
    await delay(200);
    return code === "000000" ? HttpResponse.json({ reason: "mismatch" }, { status: 400 }) : ok();
  }),
  http.get("/api/notifications", () => HttpResponse.json(flow.notifications)),
  http.post("/api/notifications", async ({ request }) => {
    const { key, value } = (await request.json()) as { key: "benefit" | "night"; value: boolean };
    flow.notifications[key] = value;
    await delay(150);
    return ok();
  }),

  http.get("/api/wallet", () => HttpResponse.json(walletData())),
  http.post("/api/wallet/charge", async ({ request }) => {
    const { amount } = (await request.json()) as { amount: number };
    await delay(700);
    addWalletRow("charge", amount);
    return HttpResponse.json({ balance: walletBalance() });
  }),
  http.post("/api/wallet/refund", async ({ request }) => {
    const { amount } = (await request.json()) as { amount: number };
    await delay(700);
    addWalletRow("refund-request", -amount);
    return HttpResponse.json({ balance: walletBalance() });
  }),
  http.get("/api/deposit", () => HttpResponse.json(depositData("default"))),
  http.get("/api/withdraw", () => HttpResponse.json(withdrawData("default"))),
  http.post("/api/withdraw", async () => {
    await delay(400);
    flow.loggedOut = true;
    flow.loggedIn = false;
    return ok();
  }),
];
