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
export const IcRuler = (
  <svg {...common}>
    <path d="M4 16L16 4l4 4L8 20z" />
    <path d="M8 12l2 2M11 9l2 2M14 6l2 2" />
  </svg>
);
export const IcBox = (
  <svg {...common}>
    <path d="M12 3l8 4v10l-8 4-8-4V7l8-4z" />
    <path d="M4 7l8 4 8-4M12 11v10" />
  </svg>
);
export const IcTool = (
  <svg {...common}>
    <path d="M14.5 6a4 4 0 005 5L10 20.5a2.1 2.1 0 01-3-3L16.5 8" />
    <path d="M14.5 6l3.5-3 3 3-3 3.5" />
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
export const IcSpark = (
  <svg {...common}>
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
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
