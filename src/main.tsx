import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@seed-design/css/all.css";
import "./styles/brand.css";
import "./styles/app.css";
import "./styles/screens.css";
import "./styles/auth.css";
import "./styles/round11.css";
import "./styles/round12.css";
import "./styles/round23.css";
import "./styles/round31.css";
import "./styles/round36.css";
import "./styles/round51.css";
import "./styles/app-motion.css";
import "./styles/lq-1124.css";
import "./styles/r2-1124.css";
import App from "./App.tsx";

// 캡처 중(window.__HARNESS_CAPTURE__)에는 하단 고정 영역을 본문 끝에 둔다 — 전체 길이 캡처에서 본문 한가운데를 가리지 않게
if ((window as unknown as { __HARNESS_CAPTURE__?: boolean }).__HARNESS_CAPTURE__) document.documentElement.classList.add("is-capture");

// msw 워커는 개발·캡처 모드(vite dev 서버)와, 환경 변수 VITE_ENABLE_MOCKS=true 로 만든 배포 빌드에서 켠다
async function enableMocking() {
  if (!import.meta.env.DEV && import.meta.env.VITE_ENABLE_MOCKS !== "true") return;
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
