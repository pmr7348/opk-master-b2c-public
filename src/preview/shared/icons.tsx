import type { ReactNode } from "react";

const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
const wrap = (children: ReactNode, size = 20) => <svg {...base} width={size} height={size}>{children}</svg>;

export const IcBack = ({ size }: { size?: number }) => wrap(<path d="M15 5l-7 7 7 7" />, size);
export const IcChevron = ({ size }: { size?: number }) => wrap(<path d="M9 5l7 7-7 7" />, size);
export const IcCheck = ({ size }: { size?: number }) => wrap(<path d="M5 12.5l4.5 4.5L19 7.5" strokeWidth={2.6} />, size);
export const IcPhone = ({ size }: { size?: number }) => wrap(<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />, size);
export const IcChat = ({ size }: { size?: number }) => wrap(<path d="M4 5h16v11H9l-5 4V5z" />, size);
export const IcShield = ({ size }: { size?: number }) => wrap(<><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" /><path d="M9 12l2.2 2.2L15.5 10" /></>, size);
export const IcClock = ({ size }: { size?: number }) => wrap(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>, size);
export const IcStar = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.8l2.8 6 6.5.7-4.8 4.4 1.4 6.4L12 17l-5.9 3.3 1.4-6.4L2.7 9.5l6.5-.7L12 2.8z" /></svg>
);
export const IcInfo = ({ size }: { size?: number }) => wrap(<><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>, size);
export const IcDoc = ({ size }: { size?: number }) => wrap(<><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>, size);
export const IcLock = ({ size }: { size?: number }) => wrap(<><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></>, size);
export const IcChevronDown = ({ size }: { size?: number }) => wrap(<path d="M5 9l7 7 7-7" />, size);
