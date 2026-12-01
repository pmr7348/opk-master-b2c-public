// 스플래시 · 온보딩 · 로그인 시작 · 로그인/가입 시트(공통)의 모의 응답. 시나리오 팩토리(화면×상태가 응답으로 정해진다) + 정상 흐름용 기본 핸들러
// 목업 번호: 01012345678 = 새 번호 · 01099990000 = 이미 다른 계정으로 가입된 번호
import { delay, http, HttpResponse, type RequestHandler } from "msw";
import { flow } from "./data/flow.ts";

const forever = async () => {
  await delay("infinite");
  return new HttpResponse(null, { status: 204 });
};
const fail = () => new HttpResponse(null, { status: 500 });
const ok = () => new HttpResponse(null, { status: 204 });

export const LINKED_PHONE = "01099990000";
const SOCIAL_NAME = "홍길동";

/* ───────── 스플래시 · 온보딩 · 로그인 시작 ───────── */
export const bootOk = () => http.get("/api/boot", () => HttpResponse.json({ ready: true }));
export const bootFail = () => http.get("/api/boot", fail);
export const onboardingPage = (page: 1 | 2 | 3) => http.get("/api/onboarding", () => HttpResponse.json({ page }));
export const loginStartGet = (phase: "idle" | "signing-in" | "error" = "idle", method: "kakao" | "naver" | "apple" | "phone" = "kakao") =>
  http.get("/api/login-start", () => HttpResponse.json({ phase, method }));

/* ───────── 로그인 · 가입 시트 ───────── */
/** 소셜 인증 — 이미 연결된 계정이면 existing */
export const socialAuthResult = (existing: boolean) =>
  http.post("/api/auth/social", async () => {
    await delay(500);
    return HttpResponse.json({ existing, name: SOCIAL_NAME });
  });
/** 기존 가입자 시나리오 — 문자 인증 직후 가입한 번호로 판정 (휴대폰 방식도 같다) */
export const smsVerifyExisting = () =>
  http.post("/api/sms/verify", async ({ request }) => {
    const { code } = (await request.json()) as { code: string };
    await delay(200);
    return code === "000000" ? HttpResponse.json({ reason: "mismatch" }, { status: 400 }) : HttpResponse.json({ accountExists: true });
  });
export const signupHang = () => http.post("/api/signup", forever);
export const signupFail = () => http.post("/api/signup", fail);

const loggedInNow = (fresh: boolean) => {
  flow.loggedIn = true;
  flow.loggedOut = false;
  flow.freshAccount = fresh;
};

export const handlersAuth: RequestHandler[] = [
  bootOk(),
  onboardingPage(1),
  loginStartGet(),
  // 앱을 다시 열었을 때 저장된 마지막 나간 곳으로 서버 상태를 맞춘다 (member = 로그인함 · browse = 로그인 전 홈)
  http.post("/api/session/restore", async ({ request }) => {
    const { entry } = (await request.json()) as { entry: "member" | "browse" };
    if (entry === "member") loggedInNow(false);
    else {
      flow.loggedIn = false;
      flow.loggedOut = true;
    }
    return ok();
  }),
  http.post("/api/browse", () => {
    flow.loggedIn = false;
    flow.loggedOut = true;
    return ok();
  }),
  socialAuthResult(false),
  http.post("/api/sms/send", async () => {
    await delay(200);
    return HttpResponse.json({ remainingSec: 180 });
  }),
  http.post("/api/sms/verify", async ({ request }) => {
    const { code, phone } = (await request.json()) as { code: string; phone: string };
    await delay(200);
    if (code === "000000") return HttpResponse.json({ reason: "mismatch" }, { status: 400 });
    return HttpResponse.json({ accountExists: phone.replace(/\D/g, "") === LINKED_PHONE });
  }),
  // 기존 가입자 인증 끝 · 계정 연결 확인 — 서버가 로그인 상태가 된다 (이름 · 주문 내역은 그대로)
  http.post("/api/login", async () => {
    await delay(200);
    loggedInNow(false);
    return ok();
  }),
  // 신규 가입 저장 — 이름 확인 [시작하기]
  http.post("/api/signup", async () => {
    await delay(400);
    loggedInNow(true);
    return ok();
  }),
];
