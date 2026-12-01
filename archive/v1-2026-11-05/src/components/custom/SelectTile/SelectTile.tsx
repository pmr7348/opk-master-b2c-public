import { Checkbox, Icon, ImageFrame, RadioGroup } from "@seed-design/react";
import { IcCheck } from "../../../lib/icons.tsx";
import { NO_ALT } from "../../../lib/content.ts";
import { doorIcon } from "../../../lib/doorIcons.ts";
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
};

/** 선택됨 = 진녹 한 가지 — 옅은 진녹 면 + 안쪽 2px 선 + (옵션 타일은 체크) (custom-registry: SelectTile) */
export function SelectTile({ layout, multiple, value, checked, onCheckedChange, iconId, title, alias, description, testId }: Props) {
  const icon = iconId ? doorIcon(iconId) : null;
  const small = layout === "wide";
  const body = (
    <>
      {icon ? (
        <span className="stile__icon" style={{ marginLeft: small ? `calc(var(--seed-dimension-x14) * ${-icon.shiftSmall})` : `calc(var(--seed-dimension-x16) * ${-(1.375 * icon.shift).toFixed(4)})` }}>
          <ImageFrame src={icon.src} alt={NO_ALT} ratio={1} />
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
          <span className="stile__title">{title}</span>
          {alias ? <span className="stile__alias">{alias}</span> : null}
          {description ? <span className="stile__desc">{description}</span> : null}
        </span>
      )}
      {layout !== "option" && !multiple ? <RadioGroup.ItemControl /> : null}
    </>
  );
  const cls = `stile stile--${layout}${icon ? "" : " stile--plain"}`;
  if (multiple) {
    return (
      <Checkbox.Root className={cls} size="large" checked={checked} onCheckedChange={onCheckedChange} data-testid={testId}>
        <Checkbox.HiddenInput />
        {body}
      </Checkbox.Root>
    );
  }
  return (
    <RadioGroup.Item value={value ?? ""} size="large" className={cls} data-testid={testId}>
      <RadioGroup.ItemHiddenInput />
      {body}
    </RadioGroup.Item>
  );
}
