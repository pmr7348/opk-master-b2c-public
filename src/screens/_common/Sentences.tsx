// 문장 단위 문단 — 한 줄에 한 문장 (design-rules §29.3). 문구 값은 그대로, '. ' 기준으로만 나눠 그린다.
export function splitSentences(text: string): string[] {
  return text.split(/(?<=[.!?])\s+/).filter(Boolean);
}

export function Sentences({
  text,
  className,
  testId,
  as: Tag = "div",
}: {
  text: string;
  className?: string;
  testId?: string;
  as?: "div";
}) {
  return (
    <Tag className={className} data-testid={testId}>
      {splitSentences(text).map((sentence) => (
        <p key={sentence} className="sent">
          {sentence}
        </p>
      ))}
    </Tag>
  );
}
