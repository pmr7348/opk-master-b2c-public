import { lazy, Suspense, useEffect } from "react";
import { Snackbar } from "@seed-design/react";
import { screenFromPath, useLocationKey } from "./lib/router.ts";

const screens = {
  "measure-request": lazy(() => import("./screens/measure-request/index.tsx")),
  "measure-payment": lazy(() => import("./screens/measure-payment/index.tsx")),
  "order-detail": lazy(() => import("./screens/order-detail/index.tsx")),
  "quote-checkout": lazy(() => import("./screens/quote-checkout/index.tsx")),
  "completion-review": lazy(() => import("./screens/completion-review/index.tsx")),
};

// 화면은 src/screens/{screen-id}/ — 경로(/{screen-id})로 잇는다. 알 수 없는 경로는 첫 화면으로
export default function App() {
  const key = useLocationKey();
  const id = screenFromPath(location.pathname);
  useEffect(() => {
    if (!id) history.replaceState(null, "", "/measure-request");
  }, [id]);
  const Screen = screens[id ?? "measure-request"];
  return (
    <Snackbar.RootProvider>
      <Suspense fallback={null}>
        <Screen key={key} />
      </Suspense>
      <Snackbar.Region>
        <Snackbar.Renderer />
      </Snackbar.Region>
    </Snackbar.RootProvider>
  );
}
