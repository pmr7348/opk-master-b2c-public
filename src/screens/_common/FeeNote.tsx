// 돈 안내 블록 — 실측비 안내(measure-fee-note · confirm-fee-note) 같은 모양 흰 카드 한 장 (design-rules §21.1)
// 제목 t5 굵게 1줄 → 본문 t4 보조색. 칩 · 아이콘 · 버튼처럼 보이는 면 없음. 높이 128 이하(본문 3줄 상한)
import { Box } from "@seed-design/react";
import { Sentences } from "./Sentences.tsx";

export function FeeNote({ title, lines, testId }: { title: string; lines: string[]; testId: string }) {
  return (
    <Box as="section" className="fee-note" data-testid={testId} aria-label={title}>
      <p className="fee-note__title">{title}</p>
      {lines.map((line) => (
        <Sentences key={line} text={line} className="fee-note__line" />
      ))}
    </Box>
  );
}
