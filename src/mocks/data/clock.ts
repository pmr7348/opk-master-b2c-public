// 모의 서버의 "지금" — 화면 이야기의 오늘은 2026-11-11 오후 3시(한국 시간). 실제 시각에 따라 캡처가 달라지지 않게 고정한다
export const MOCK_NOW = "2026-11-11T15:00:00+09:00";

const LOADED_AT = Date.now();
/** 모의 서버가 마감을 잴 때 쓰는 지금 — 고정 시각에서 페이지를 연 뒤 흐른 시간만큼 간다 (클라이언트의 useServerClock 과 같은 방식) */
export const mockNowMs = (): number => new Date(MOCK_NOW).getTime() + (Date.now() - LOADED_AT);
