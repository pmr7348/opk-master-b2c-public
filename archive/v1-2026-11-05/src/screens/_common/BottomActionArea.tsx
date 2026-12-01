import type { ReactNode } from "react";
import { Box } from "@seed-design/react";

/** 하단 행동 영역 (design-rules §1) — 화면 아래 sticky 흰 면 · 위 모서리만 r6 · 주 버튼 1개 + 보조 버튼 1개까지. SEED Box 조합이라 새 Custom 이 아니다 */
export function BottomActionArea({ children }: { children: ReactNode }) {
  return (
    <Box className="bottom-action-area" data-testid="bottom-action-area">
      {children}
    </Box>
  );
}
