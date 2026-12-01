import { Icon } from "@seed-design/react";
import { IcStar, IcStarOutline } from "../../../lib/icons.tsx";
import "./StarRating.css";

type Props = {
  value: number;
  onChange?: (value: number) => void;
  /** 1~5점 단계 라벨 */
  labels?: string[];
  groupLabel: string;
  /** 읽기 전용 — 작은 별만(누를 수 없음 · 단계 라벨 없음). 낭독은 groupLabel */
  readOnly?: boolean;
  /** 단계 라벨을 두지 않는다 (order-detail 후기 남기기 카드 — 바로 다음 화면에서 보임) */
  hideLabel?: boolean;
};

/** 별 5개 + 단계 라벨 (custom-registry: StarRating) */
export function StarRating({ value, onChange, labels = [], groupLabel, readOnly, hideLabel }: Props) {
  if (readOnly) {
    return (
      <div className="st st--readonly" role="img" aria-label={groupLabel} data-testid="star-rating-readonly">
        {[1, 2, 3, 4, 5].map((point) => (
          <span key={point} className={`st__star st__star--static${point <= value ? " st__star--on" : ""}`} aria-hidden="true">
            <Icon svg={point <= value ? IcStar : IcStarOutline} size="x5" />
          </span>
        ))}
      </div>
    );
  }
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
              onClick={() => onChange?.(point)}
              data-testid={`star-${point}`}
            >
              <Icon svg={point <= value ? IcStar : IcStarOutline} size="x8" />
            </button>
          );
        })}
      </div>
      {hideLabel ? null : <p className="st__label">{value > 0 ? labels[value - 1] : groupLabel}</p>}
    </div>
  );
}
