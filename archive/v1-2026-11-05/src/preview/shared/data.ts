// 시안용 임시 문구 — content.json 문구 · mock 수준 데이터 (버리는 코드)
import siteEntrance from "../assets/site-entrance.webp";
import siteKitchen from "../assets/site-kitchen.webp";
import siteHall from "../assets/site-hall.webp";
import siteLiving from "../assets/site-living.webp";
import door_perfect_sliding from "../assets/door/perfect-sliding.png";
import door_double_sliding from "../assets/door/double-sliding.png";
import door_bi_parting_sliding from "../assets/door/bi-parting-sliding.png";
import door_pocket from "../assets/door/pocket.png";
import door_hanger_hidden from "../assets/door/hanger-hidden.png";
import door_folding from "../assets/door/folding.png";
import door_center_pivot from "../assets/door/center-pivot.png";
import door_swing from "../assets/door/swing.png";
import door_unknown from "../assets/door/unknown.png";

export const img = { entrance: siteEntrance, kitchen: siteKitchen, hall: siteHall, living: siteLiving };

export const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

export const order = {
  no: "OPK-20261029-0412",
  requestedAt: "11월 1일(일)",
  master: { name: "김도현", company: "한빛중문시공", rating: "4.9", reviews: 38 },
  measuredAt: "11월 4일(수) 오전",
  quoteAt: "11월 5일(목)",
  quoteDue: "11월 12일(목)", // 견적 도착 + 7일
  request: [
    ["도어 종류", "2연동 슬라이딩(미서기)"],
    ["설치할 곳", "거실-주방"],
    ["대략 폭", "1.2~2m"],
    ["기존 문", "있어요(철거가 필요해요)"],
    ["주소", "서울 성동구 성수이로 118 성수 하이츠 101동 1204호"],
  ] as const,
  measureFee: 30000,
};

export const quote = {
  width: "1,820",
  height: "2,350",
  weeks: 3,
  memo: "문틀 하단이 2mm 기울어 있어서 레벨 조정을 시공에 포함했어요.",
  product: "2연동 슬라이딩 중문(미서기)",
  lines: [
    { label: "제품가", amount: 2480000 },
    { label: "시공비", amount: 450000 },
    { label: "추가 작업", amount: 120000 },
  ],
  deduct: { label: "실측비 차감", amount: -30000 },
  total: 3020000,
  colors: ["블랙", "화이트", "샴페인 골드"],
  glasses: ["투명", "브론즈", "반투명"],
};

export const measureSteps = ["결제", "기사 배정", "일정 확정", "실측", "견적 확인"];
export const buildSteps = ["제품 준비", "일정 확정", "시공", "완료 확인", "시공 완료"];

// 도어 종류 아이콘 — content.json 의 option.door-type 키 순서와 같다 (perfect-sliding · two-sliding · double-sliding · pocket · hanger · folding · pivot · swing) + 모르겠어요
export const doorIcons: Record<string, string> = {
  "퍼펙트 슬라이딩(3~6연동)": door_perfect_sliding,
  "2연동 슬라이딩(미서기)": door_double_sliding,
  "양개 슬라이딩": door_bi_parting_sliding,
  "포켓": door_pocket,
  "행거(히든)": door_hanger_hidden,
  "폴딩": door_folding,
  "피벗(중앙)": door_center_pivot,
  "여닫이(스윙)": door_swing,
  "모르겠어요": door_unknown,
};

export const doorTypes: [string, string][] = [
  ["퍼펙트 슬라이딩(3~6연동)", "문짝 3~6개가 연결돼 한쪽으로 모여 열려요"],
  ["2연동 슬라이딩(미서기)", "문짝 2개가 옆으로 밀려 열려요"],
  ["양개 슬라이딩", "가운데에서 양쪽으로 갈라져 열려요"],
  ["포켓", "열면 문이 벽 안으로 들어가요"],
  ["행거(히든)", "바닥 레일 없이 위에 매달려 열려요"],
  ["폴딩", "문짝이 접히면서 열려요"],
  ["피벗(중앙)", "문 가운데 축을 중심으로 돌아서 열려요"],
  ["여닫이(스윙)", "일반 방문처럼 밀고 당겨 열려요"],
];
