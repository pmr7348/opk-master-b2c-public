// 시안용 임시 문구 — 시각 디테일 개정(design-rules §29) 예시 화면 진입 (버리는 코드). ?screen=door-detail | home
import { createRoot } from "react-dom/client";
import "@seed-design/css/all.css";
import "../../styles/brand.css";
import "../../styles/app.css";
import "../../styles/screens.css";
import "../../styles/round11.css";
import "../../styles/round12.css";
import "../../styles/round23.css";
import "../../styles/round31.css";
import "../../styles/round36.css";
import "../../screens/door-detail/door-detail.css";
import "./vv2.css";
import { DoorDetailV2 } from "./DoorDetailV2";
import { HomeV2 } from "./HomeV2";

const views = { "door-detail": DoorDetailV2, home: HomeV2 } as const;
const screen = new URLSearchParams(location.search).get("screen") ?? "door-detail";
const View = views[screen as keyof typeof views] ?? DoorDetailV2;

createRoot(document.getElementById("root")!).render(<View />);
