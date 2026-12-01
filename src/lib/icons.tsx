// 인라인 SVG 아이콘 — SEED Icon 의 svg 자리에 넘긴다 (@seed-design/react-icon 미설치)
const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const IcBack = (
  <svg {...common}>
    <path d="M15 5l-7 7 7 7" />
  </svg>
);
export const IcCheck = (
  <svg {...common} strokeWidth={3}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
export const IcPhone = (
  <svg {...common}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
  </svg>
);
export const IcChat = (
  <svg {...common}>
    <path d="M4 5h16v11H9l-5 4V5z" />
  </svg>
);
export const IcPlus = (
  <svg {...common}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const IcClose = (
  <svg {...common}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const IcStar = (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.8l2.8 6 6.5.7-4.8 4.4 1.4 6.4L12 17l-5.9 3.3 1.4-6.4L2.7 9.5l6.5-.7L12 2.8z" />
  </svg>
);
/** 빈 별 — 면이 아니라 선으로 그려 흰 카드 위에서도 누를 수 있는 모양이 보인다 */
export const IcStarOutline = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round">
    <path d="M12 2.8l2.8 6 6.5.7-4.8 4.4 1.4 6.4L12 17l-5.9 3.3 1.4-6.4L2.7 9.5l6.5-.7L12 2.8z" />
  </svg>
);

export const IcChevron = (
  <svg {...common}>
    <path d="M9 5l7 7-7 7" />
  </svg>
);
export const IcClock = (
  <svg {...common}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const IcShield = (
  <svg {...common}>
    <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
    <path d="M9 12l2.2 2.2L15.5 10" />
  </svg>
);
export const IcDoc = (
  <svg {...common}>
    <path d="M7 3h7l4 4v14H7z" />
    <path d="M14 3v4h4M10 12h5M10 16h5" />
  </svg>
);
export const IcSearch = (
  <svg {...common}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </svg>
);
export const IcCard = (
  <svg {...common}>
    <rect x="3" y="6" width="18" height="12" rx="2" />
    <path d="M3 10h18M7 15h3" />
  </svg>
);
export const IcCalendar = (
  <svg {...common}>
    <rect x="4" y="5" width="16" height="15" rx="2" />
    <path d="M4 10h16M8 3v4M16 3v4" />
  </svg>
);
export const IcBox = (
  <svg {...common}>
    <path d="M12 3l8 4v10l-8 4-8-4V7l8-4z" />
    <path d="M4 7l8 4 8-4M12 11v10" />
  </svg>
);
export const IcCheckCircle = (
  <svg {...common}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12.5l3 3 5-6" />
  </svg>
);
export const IcAlert = (
  <svg {...common}>
    <path d="M12 4l9 16H3L12 4z" />
    <path d="M12 10v4M12 17.5h.01" />
  </svg>
);
export const IcCircleClose = (
  <svg {...common}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9 9l6 6M15 9l-6 6" />
  </svg>
);
export const IcMapPin = (
  <svg {...common}>
    <path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);
export const IcInfo = (
  <svg {...common}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </svg>
);
export const IcHome = (
  <svg {...common}>
    <path d="M4 11l8-7 8 7v9a1 1 0 01-1 1h-4v-6h-6v6H5a1 1 0 01-1-1z" />
  </svg>
);
export const IcOrders = (
  <svg {...common}>
    <rect x="5" y="3.5" width="14" height="17" rx="2.5" />
    <path d="M9 8.5h6M9 12.5h6M9 16.5h3" />
  </svg>
);
export const IcMy = (
  <svg {...common}>
    <circle cx="12" cy="8.5" r="3.8" />
    <path d="M4.5 20c1-3.8 4-5.5 7.5-5.5s6.5 1.7 7.5 5.5" />
  </svg>
);
export const IcSend = (
  <svg {...common}>
    <path d="M4 12l16-8-6 16-3-7z" />
  </svg>
);
export const IcImage = (
  <svg {...common}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
    <circle cx="9" cy="10" r="1.6" />
    <path d="M4 17l5-4.5 3.5 3L16 12l4 4" />
  </svg>
);
export const IcCamera = (
  <svg {...common}>
    <path d="M4 8h3l1.5-2.5h7L17 8h3v11H4z" />
    <circle cx="12" cy="13" r="3.4" />
  </svg>
);
export const IcChevronDown = (
  <svg {...common}>
    <path d="M5 9l7 7 7-7" />
  </svg>
);
export const IcRuler = (
  <svg {...common}>
    <path d="M4 16L16 4l4 4L8 20z" />
    <path d="M8 12l2 2M11 9l2 2M14 6l2 2" />
  </svg>
);
export const IcTool = (
  <svg {...common}>
    <path d="M14.5 6a4 4 0 005 5L10 20.5a2.1 2.1 0 01-3-3L16.5 8" />
    <path d="M14.5 6l3.5-3 3 3-3 3.5" />
  </svg>
);
