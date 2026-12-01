// 시안용 임시 문구 — 토스 스타일 두 안이 함께 쓰는 작은 조각 (버리는 코드)
import type { ReactNode } from "react";
import { Checkbox, RadioGroup, RadioGroupField } from "@seed-design/react";
import { IcBack } from "./icons";
import { doorIcons } from "./data";

export function Appbar({ title }: { title?: string }) {
  return (
    <header className="t-appbar">
      <button className="t-iconbtn" aria-label="뒤로 가기"><IcBack size={24} /></button>
      <span className="t-appbar__title">{title}</span>
      <span />
    </header>
  );
}

export function KV({ k, v, dim }: { k: string; v: ReactNode; dim?: boolean }) {
  return (
    <div className="t-kv__row">
      <span className="t-kv__k">{k}</span>
      <span className={`t-kv__v${dim ? " t-kv__v--dim" : ""}`}>{v}</span>
    </div>
  );
}

export function Amt({ k, v, minus, total }: { k: string; v: string; minus?: boolean; total?: boolean }) {
  return (
    <div className={`t-amt${minus ? " t-amt--minus" : ""}${total ? " t-amt--total" : ""}`}>
      <span className="t-amt__k">{k}</span>
      <span className="t-amt__v">{minus ? "−" : ""}{v}</span>
    </div>
  );
}

/** 질문 하나에 대한 선택 행 목록 — 3D 도어 아이콘 + 제목 · 설명 + 라디오 (SEED RadioGroup · 아이콘은 img) */
export function OptionList({ items, value, dontKnow, tiles, iconSrc }: { items: [string, string?][]; value: string; dontKnow?: string; tiles?: boolean; iconSrc?: (title: string) => string }) {
  const all: [string, string?][] = dontKnow ? [...items, [dontKnow]] : items;
  return (
    <RadioGroupField.Root defaultValue={value} name="door">
      <RadioGroup.Root className={tiles ? "t-opts t-opts--tiles" : "t-opts"} aria-label="도어 종류">
        {all.map(([title, desc]) => {
          // 괄호 보충은 제목에서 떼어 보조 줄로 (꺾임이 괄호 단위로 나지 않게)
          const m = title.match(/^(.*?)\((.*)\)$/);
          const main = m ? m[1] : title;
          const alias = m ? m[2] : "";
          return (
            <RadioGroup.Item key={title} value={title} size="large" className="t-opt">
              <RadioGroup.ItemHiddenInput />
              <img className="t-opt__icon" src={iconSrc ? iconSrc(title) : doorIcons[title]} alt="" width={256} height={256} />
              <span className="t-opt__text">
                <span className="t-opt__title">{main}{!tiles && alias ? <span className="t-opt__alias-inline">({alias})</span> : null}</span>
                {tiles ? <span className="t-opt__alias">{alias}</span> : null}
                {desc ? <span className="t-opt__desc">{desc}</span> : null}
              </span>
              <RadioGroup.ItemControl />
            </RadioGroup.Item>
          );
        })}
      </RadioGroup.Root>
    </RadioGroupField.Root>
  );
}

export function Consent({ label }: { label: string }) {
  return (
    <Checkbox.Root size="large" defaultChecked>
      <Checkbox.HiddenInput />
      <Checkbox.Control><Checkbox.Indicator checked={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round"><path d="M6 12.5l4 4L18 8" /></svg>} /></Checkbox.Control>
      <Checkbox.Label>{label}</Checkbox.Label>
    </Checkbox.Root>
  );
}
