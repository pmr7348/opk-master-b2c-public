import { ImageFrame } from "@seed-design/react";
import "./PhotoCompare.css";

type Props = {
  before: string[];
  after: string[];
  beforeLabel: string;
  afterLabel: string;
  alt: (kind: "before" | "after", number: number) => string;
};

/** 시공 전 · 후 사진 2열 비교 (custom-registry: PhotoCompare) — 사진이 없으면 그리지 않는다 */
export function PhotoCompare({ before, after, beforeLabel, afterLabel, alt }: Props) {
  const rows = Math.max(before.length, after.length);
  if (rows === 0) return null;
  return (
    <div className="pc" data-testid="photo-compare">
      {Array.from({ length: rows }, (_, i) => (
        <div className="pc__row" key={i}>
          {(
            [
              ["before", before[i], beforeLabel],
              ["after", after[i], afterLabel],
            ] as const
          ).map(([kind, src, label]) => (
            <figure className="pc__col" key={kind}>
              {src ? <ImageFrame src={src} alt={alt(kind, i + 1)} ratio={4 / 3} borderRadius="r3" /> : null}
              <figcaption className="pc__cap">{label}</figcaption>
            </figure>
          ))}
        </div>
      ))}
    </div>
  );
}
