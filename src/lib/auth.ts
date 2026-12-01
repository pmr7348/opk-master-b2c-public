// 기기에 저장되는 값 두 개 — 온보딩 봄 여부(onboardingSeen)와 마지막 나간 곳(lastEntry). 스플래시 분기가 이 값을 읽는다 (flows F12)
// 그리고 간편 로그인 · 가입 시트가 쓰는 공통 타입 · 호출
import { api } from "./api.ts";

export type LastEntry = "member" | "logout" | "browse" | "none";
export type Provider = "kakao" | "naver" | "apple" | "phone";
export type SocialProvider = Exclude<Provider, "phone">;

const SEEN_KEY = "opk.onboardingSeen";
const ENTRY_KEY = "opk.lastEntry";

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // 저장이 막힌 브라우저에서는 이번 실행 동안만 유지하지 않는다 — 다음 실행에서 처음처럼 보인다
  }
}

export function getDevice(): { onboardingSeen: boolean; lastEntry: LastEntry } {
  const raw = read(ENTRY_KEY);
  const lastEntry: LastEntry = raw === "member" || raw === "logout" || raw === "browse" ? raw : "none";
  return { onboardingSeen: read(SEEN_KEY) === "1", lastEntry };
}
export const setOnboardingSeen = () => write(SEEN_KEY, "1");
export const setLastEntry = (entry: LastEntry) => write(ENTRY_KEY, entry);

/** 소셜 인증 — 응답: 이미 연결된 계정인지 · 계정에 적힌 이름(가입 때 미리 채움) */
export const socialAuth = (provider: SocialProvider) => api<{ existing: boolean; name: string }>("/api/auth/social", { method: "POST", body: { provider } });
