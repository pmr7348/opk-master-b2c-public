/** 문장 사이(마침표 뒤 공백)에서만 줄을 바꾼다 — 한 문장은 한 덩어리로 두고 어절 단위로만 꺾인다 (문구는 그대로) */
export function Sentences({ text }: { text: string }) {
  return (
    <>
      {text.split(/(?<=\.)\s+/).map((sentence) => (
        <span key={sentence} className="line-block">
          {sentence}
        </span>
      ))}
    </>
  );
}
