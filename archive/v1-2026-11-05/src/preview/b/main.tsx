// 시안용 임시 문구 — 대표 화면 렌더 진입 (버리는 코드). ?screen={screen id}
import { createRoot } from "react-dom/client";
import "@seed-design/css/all.css";
import "../../styles/brand.css";
import "../shared/toss.css";
import "./b.css";
import { OrderDetailB } from "./OrderDetail";
import { QuoteCheckoutB } from "./QuoteCheckout";
import { MeasureRequestB } from "./MeasureRequest";

const screen = new URLSearchParams(location.search).get("screen") ?? "order-detail";
const View = screen === "quote-checkout" ? QuoteCheckoutB : screen === "measure-request" ? MeasureRequestB : OrderDetailB;

createRoot(document.getElementById("root")!).render(<View />);
