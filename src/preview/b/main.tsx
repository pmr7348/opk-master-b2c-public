// 시안용 임시 문구 — 대표 화면 렌더 진입 (버리는 코드). ?screen={screen id}
import { createRoot } from "react-dom/client";
import "@seed-design/css/all.css";
import "../../styles/brand.css";
import "../shared/brand-v2.css";
import "../shared/toss.css";
import "./b.css";
import "./new.css";
import "./auth.css";
import "./planning.css";
import { OrderDetailB } from "./OrderDetail";
import { QuoteCheckoutB } from "./QuoteCheckout";
import { MeasureRequestB } from "./MeasureRequest";
import { HomeB } from "./Home";
import { MyOrdersB } from "./MyOrders";
import { MyB } from "./My";
import { CaseListB } from "./CaseList";
import { ChatB } from "./Chat";
import { SplashB, OnboardingB, LoginStartB } from "./Auth";

const views = { "quote-checkout": QuoteCheckoutB, "measure-request": MeasureRequestB, home: HomeB, "my-orders": MyOrdersB, "case-list": CaseListB, my: MyB, chat: ChatB, splash: SplashB, onboarding: OnboardingB, "login-start": LoginStartB } as const;
const screen = new URLSearchParams(location.search).get("screen") ?? "order-detail";
const View = views[screen as keyof typeof views] ?? OrderDetailB;

createRoot(document.getElementById("root")!).render(<View />);
