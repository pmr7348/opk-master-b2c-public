import { useState } from "react";
import { Chip, DatePicker, Icon, dateOnOrAfter, type DatePickerDate } from "@seed-design/react";
import { SelectTile } from "../../components/custom/SelectTile/SelectTile.tsx";
import { t } from "../../lib/content.ts";
import { addDays, slotLabel, toIso } from "../../lib/format.ts";
import { IcClose } from "../../lib/icons.tsx";
import type { Slot } from "../../lib/types.ts";

export const MAX_SLOTS = 3;
const slotKey = (s: Slot) => `${s.date}-${s.ampm}`;
const isoOf = (d: DatePickerDate) => `${d.year}-${String(d.month).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`;
const dateOf = (iso: string): DatePickerDate => {
  const [year, month, day] = iso.split(/\D/).map(Number);
  return { year, month, day };
};

type Props = {
  slots: Slot[];
  onChange: (slots: Slot[]) => void;
  /** 세 개를 넘겨 고르려 할 때 */
  onOverLimit: (over: boolean) => void;
  /** 화면마다 content.json 의 자기 키를 넘긴다 */
  labels: {
    /** 당일 · 다음 날은 고를 수 없다는 안내 */
    disabledNote: string;
    /** 고른 희망 일시 */
    selected: string;
    /** 날짜를 고른 뒤 오전이나 오후를 골라 주세요 */
    pickHint: string;
    /** 방문 시간대 */
    ampm: string;
    /** n/3개 골랐어요 */
    count: (count: number, max: number) => string;
  };
};

/** 희망 일시 고르기 — 날짜(SEED DatePicker · 당일 · 다음 날 회색) + 오전/오후 옵션 타일, 최대 3개. 처음에는 아무 날짜도 채우지 않는다 */
export function SlotPicker({ slots, onChange, onOverLimit, labels }: Props) {
  const minIso = addDays(toIso(new Date()), 2);
  const [picked, setPicked] = useState<DatePickerDate | undefined>(undefined);
  const pickedIso = picked ? isoOf(picked) : null;

  const toggle = (ampm: Slot["ampm"]) => {
    if (!pickedIso) return;
    const slot: Slot = { date: pickedIso, ampm };
    if (slots.some((s) => slotKey(s) === slotKey(slot))) {
      onOverLimit(false);
      return onChange(slots.filter((s) => slotKey(s) !== slotKey(slot)));
    }
    if (slots.length >= MAX_SLOTS) return onOverLimit(true);
    onChange([...slots, slot]);
  };
  const pickedHasSlot = pickedIso !== null && slots.some((s) => s.date === pickedIso);

  return (
    <>
      <div data-testid="date-picker">
        <DatePicker value={picked} onValueChange={(v) => setPicked(v)} constraints={[dateOnOrAfter(dateOf(minIso))]} />
        <p className="field-hint">{labels.disabledNote}</p>
      </div>
      <div data-testid="ampm-group">
        {pickedIso ? (
          <>
            <p className="optlabel optlabel--first">{labels.ampm}</p>
            <div className="tile-grid tile-grid--option2" data-testid="ampm-chips">
              {(["am", "pm"] as const).map((ampm) => (
                <SelectTile
                  key={ampm}
                  layout="option"
                  multiple
                  checked={slots.some((s) => slotKey(s) === slotKey({ date: pickedIso, ampm }))}
                  onCheckedChange={() => toggle(ampm)}
                  title={t(`common.format.ampm.${ampm}`)}
                  testId={`ampm-${ampm}`}
                />
              ))}
            </div>
          </>
        ) : null}
        {pickedHasSlot ? null : (
          <p className="field-hint" data-testid="slot-pick-hint">
            {labels.pickHint}
          </p>
        )}
      </div>
      <div data-testid="selected-slots">
        <div className="slots-head">
          <span>{labels.selected}</span>
          <span data-testid="slot-count">{labels.count(slots.length, MAX_SLOTS)}</span>
        </div>
        {slots.length > 0 ? (
          <div className="chips">
            {slots.map((slot) => (
              <Chip.Root
                key={slotKey(slot)}
                size="large"
                variant="solid"
                aria-label={t("common.action.remove", { target: slotLabel(slot) })}
                onClick={() => {
                  onOverLimit(false);
                  onChange(slots.filter((s) => slotKey(s) !== slotKey(slot)));
                }}
              >
                <Chip.Label>{slotLabel(slot)}</Chip.Label>
                <Chip.SuffixIcon>
                  <Icon svg={IcClose} size="x4" />
                </Chip.SuffixIcon>
              </Chip.Root>
            ))}
          </div>
        ) : null}
      </div>
    </>
  );
}
