// 시안용 임시 문구 — 대표 화면 렌더 진입 (버리는 코드). ?screen={screen id}
import { createRoot } from "react-dom/client";
import "@seed-design/css/all.css";
import "../../styles/brand.css";
import "../shared/brand-v2.css";
import "../shared/toss.css";
import "./a.css";
import { OrderDetailA } from "./OrderDetail";
import { QuoteCheckoutA } from "./QuoteCheckout";
import { MeasureRequestA } from "./MeasureRequest";

const screen = new URLSearchParams(location.search).get("screen") ?? "order-detail";
const View = screen === "quote-checkout" ? QuoteCheckoutA : screen === "measure-request" ? MeasureRequestA : OrderDetailA;

createRoot(document.getElementById("root")!).render(<View />);
