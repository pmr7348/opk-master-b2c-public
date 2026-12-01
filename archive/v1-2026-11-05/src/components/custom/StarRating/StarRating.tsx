import { Icon } from "@seed-design/react";
import { IcStar, IcStarOutline } from "../../../lib/icons.tsx";
import "./StarRating.css";

type Props = {
  value: number;
  onChange: (value: number) => void;
  /** 1~5점 단계 라벨 */
  labels: string[];
  groupLabel: string;
};

/** 별 5개 + 단계 라벨 (custom-registry: StarRating) */
export function StarRating({ value, onChange, labels, groupLabel }: Props) {
  return (
    <div className="st" data-testid="star-rating">
      <div className="st__stars" role="radiogroup" aria-label={groupLabel}>
        {labels.map((label, i) => {
          const point = i + 1;
          return (
            <button
              key={label}
              type="button"
              role="radio"
              aria-checked={value === point}
              aria-label={label}
              className={`st__star${point <= value ? " st__star--on" : ""}`}
              onClick={() => onChange(point)}
              data-testid={`star-${point}`}
            >
              <Icon svg={point <= value ? IcStar : IcStarOutline} size="x8" />
            </button>
          );
        })}
      </div>
      <p className="st__label">{value > 0 ? labels[value - 1] : groupLabel}</p>
    </div>
  );
}
