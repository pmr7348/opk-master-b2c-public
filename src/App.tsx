import { Suspense, useEffect, useRef } from "react";
import { Snackbar } from "@seed-design/react";
import { getNavDir, screenFromPath, useLocationKey } from "./lib/router.ts";
import { getLoadedScreen, lazyScreens, preloadAllScreens } from "./lib/screenLoaders.ts";

// 화면은 src/screens/{screen-id}/ — 경로(/{screen-id})로 잇는다. 앱 첫 진입 경로 / 는 스플래시, 알 수 없는 경로는 홈으로
export default function App() {
  const key = useLocationKey();
  const id = screenFromPath(location.pathname);
  useEffect(() => {
    if (location.pathname === "/") history.replaceState(null, "", "/splash");
    else if (!id) history.replaceState(null, "", "/home");
  }, [id]);
  useEffect(() => preloadAllScreens(), []);
  const screenId = id ?? "home";
  // 미리 받아 둔 화면은 lazy 를 거치지 않고 바로 그린다 (이동 때 앱 바까지 비는 프레임 방지)
  const Screen = getLoadedScreen(screenId) ?? lazyScreens[screenId];
  return (
    <Snackbar.RootProvider>
      <Suspense fallback={null}>
        <Route key={key} dir={getNavDir()}>
          <Screen />
        </Route>
      </Suspense>
      <Snackbar.Region>
        <Snackbar.Renderer />
      </Snackbar.Region>
    </Snackbar.RootProvider>
  );
}

/** 화면 이동 모션 (mo-02) 틀 — 본문(.main)만 옆에서 들어온다. 끝나면 방향 표시를 지워 이후 불러오기·상태 교체는 따로 움직인다 */
function Route({ dir, children }: { dir: "fwd" | "back" | null; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const root = document.documentElement;
    if (!el?.hasAttribute("data-dir")) return;
    // 화면 이동 중에는 mo-06 불러오기 페이드를 켜지 않는다 — 본문 이동 모션과 겹쳐 두 번 페이드하는 것을 막는다
    root.removeAttribute("data-after-load");
    // 이동 중 뼈대 본문(.main)이 내용 본문으로 바뀌면 새 요소의 모션이 처음부터 다시 시작한다 — 흐른 시간만큼 앞서 시작시켜 이어서 움직이게 한다
    const t0 = performance.now();
    const shifted: HTMLElement[] = [];
    const observer = new MutationObserver((records) => {
      for (const rec of records)
        rec.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          const mains = node.matches(".main") ? [node] : Array.from(node.querySelectorAll<HTMLElement>(".main"));
          for (const m of mains) {
            m.style.animationDelay = `-${Math.round(performance.now() - t0)}ms`;
            shifted.push(m);
          }
        });
    });
    observer.observe(el, { childList: true, subtree: true });
    const timer = window.setTimeout(() => {
      observer.disconnect();
      shifted.forEach((m) => m.style.removeProperty("animation-delay"));
      root.removeAttribute("data-after-load"); // 이동 모션이 끝나는 순간 불러오기 페이드가 새로 시작하지 않게
      el.removeAttribute("data-dir");
    }, 400);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);
  return (
    <div ref={ref} className="route" data-dir={dir ?? undefined}>
      {children}
    </div>
  );
}
