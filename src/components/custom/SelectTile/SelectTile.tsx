import type { ReactNode } from "react";
import { Checkbox, Icon, ImageFrame, RadioGroup } from "@seed-design/react";
import { IcCheck } from "../../../lib/icons.tsx";
import { NO_ALT } from "../../../lib/content.ts";
import { doorIconSrc } from "../../../lib/doorIcons.ts";
import "./SelectTile.css";

type Props = {
  layout: "choice" | "wide" | "option";
  /** 단일 선택은 RadioGroup 안에서 value 로, 복수 선택은 checked · onCheckedChange 로 */
  multiple?: boolean;
  value?: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** 3D 도어 아이콘 id (lib/doorIcons) */
  iconId?: string;
  title: string;
  alias?: string;
  description?: string;
  testId?: string;
  /** 놓이는 바탕 — on-basement(연회색 바탕 위: 미선택 면 흰색) · on-sheet(흰 시트 · 흰 카드 안: 미선택 면 연회색). 바탕을 코드에서 추측하지 않고 화면이 알려 준다 (design-rules §2 rv-56) */
  surface?: "on-basement" | "on-sheet";
  /** option 전용 — compact 는 높이 x10 (design-rules §20.16 · §20.17). 없으면 regular(56) */
  density?: "regular" | "compact";
  /** 읽는 이름에 덧붙일 글(예: 옵션 차액)의 id — 단일 선택 입력에 aria-describedby 로 잇는다 */
  describedBy?: string;
  /** 입력의 읽는 이름 (카드 전체 설명 — 추천 · 어려움 상태를 함께 읽는다) */
  ariaLabel?: string;
  /** wide 전용 — 있으면 3D 아이콘 대신 이 그림 칸(96 · 9:7 ImageFrame)을 왼쪽에 둔다 (옆벽 · 천장) */
  figure?: ReactNode;
  /** choice 전용 — 아이콘 줄 오른쪽 아래 고정 자리(추천 Badge) */
  badge?: ReactNode;
  /** hard = 회색 면 + 설명 자리를 이유 줄로. 고를 수는 있다 (design-rules §24.3) */
  tone?: "default" | "hard";
  /** 설명 글의 id — describedBy 로 읽는 이름에 잇는 데 쓴다 */
  descriptionId?: string;
};

/** 선택됨 = 그린 한 가지 — 옅은 그린 면 + 안쪽 2px 선 + (옵션 타일은 체크) (custom-registry: SelectTile) */
export function SelectTile({ layout, multiple, value, checked, onCheckedChange, iconId, title, alias, description, testId, surface = "on-basement", density = "regular", describedBy, ariaLabel, figure, badge, tone = "default", descriptionId }: Props) {
  const icon = iconId ? doorIconSrc(iconId, true) : null;
  // 라디오는 제목 첫 줄과 같은 줄 — 제목 줄 높이 기준 세로 중심 (design-rules §29.7)
  const control = layout !== "option" && !multiple ? <RadioGroup.ItemControl><RadioGroup.ItemIndicator /></RadioGroup.ItemControl> : null;
  const body = (
    <>
      {figure ? <span className="stile__figure">{figure}</span> : null}
      {icon && !figure ? (
        <span className="stile__icon">
          <ImageFrame src={icon} alt={NO_ALT} ratio={1} />
        </span>
      ) : null}
      {layout === "option" ? (
        <>
          <span className="stile__check" aria-hidden="true">
            <Icon svg={IcCheck} size="x4" />
          </span>
          <span className="stile__title">{title}</span>
        </>
      ) : (
        <span className="stile__text">
          <span className="stile__titlerow">
            <span className="stile__title">{title}</span>
            {control}
          </span>
          {alias ? <span className="stile__alias">{alias}</span> : null}
          {description ? <span className="stile__desc" id={descriptionId}>{description}</span> : null}
        </span>
      )}
      {badge ? <span className="stile__badge">{badge}</span> : null}
    </>
  );
  const cls = `stile stile--${layout}${icon || figure ? "" : " stile--plain"}${tone === "hard" ? " stile--hard" : ""}${surface === "on-sheet" ? " stile--on-sheet" : ""}${layout === "option" && density === "compact" ? " stile--compact" : ""}`;
  if (multiple) {
    return (
      <Checkbox.Root className={cls} data-surface={surface} size="large" checked={checked} onCheckedChange={onCheckedChange} data-testid={testId}>
        <Checkbox.HiddenInput />
        {body}
      </Checkbox.Root>
    );
  }
  return (
    <RadioGroup.Item value={value ?? ""} size="large" className={cls} data-surface={surface} data-testid={testId}>
      <RadioGroup.ItemHiddenInput aria-describedby={describedBy} aria-label={ariaLabel} />
      {body}
    </RadioGroup.Item>
  );
}
