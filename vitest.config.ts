import { defineConfig } from "vitest/config";

// 단위 테스트 — 돈 · 날짜처럼 순수 함수로 된 계산만 (화면 검증은 캡처 · measure 몫)
export default defineConfig({
  test: { include: ["src/**/*.test.ts"], environment: "node" },
});
