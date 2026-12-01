import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@seed-design/css/all.css";
import "./styles/brand.css";
import "./styles/app.css";
import App from "./App.tsx";

// 캡처 중(window.__HARNESS_CAPTURE__)에는 하단 고정 영역을 본문 끝에 둔다 — 전체 길이 캡처에서 본문 한가운데를 가리지 않게
if ((window as unknown as { __HARNESS_CAPTURE__?: boolean }).__HARNESS_CAPTURE__) document.documentElement.classList.add("is-capture");

// msw 워커는 개발·캡처 모드(vite dev 서버)에서만 켠다
async function enableMocking() {
  if (!import.meta.env.DEV) return;
  const { startMocking } = await import("./mocks/browser.ts");
  await startMocking();
}

enableMocking().then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
