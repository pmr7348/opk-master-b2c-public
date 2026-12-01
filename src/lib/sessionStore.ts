// 화면을 잠깐 떠났다 돌아올 때 이어 쓸 값 — 모듈 전역 변수 대신 sessionStorage(탭을 닫으면 사라진다). 저장소를 못 쓰는 환경에서도 앱은 그대로 동작한다
export function readSession<T>(key: string): T | null {
  try {
    const raw = window.sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function writeSession(key: string, value: unknown): void {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // 저장하지 못하면 이어 쓰기만 안 된다
  }
}

export function clearSession(key: string): void {
  try {
    window.sessionStorage.removeItem(key);
  } catch {
    // 무시
  }
}
