// 시공 일정 시트 — 후보 고르기(install-slot-sheet) · 맞는 날짜가 없어요 / 일정 바꾸기(install-change-sheet)
// issue-result revisit-slot-sheet 와 같은 패턴(제목 질문형 → 후보 타일 → 주 버튼). 후보 타일은 한 줄에 하나 (design-rules §21.6)
import { useEffect, useRef, useState } from "react";
import { ActionButton, DatePicker, RadioGroup, RadioGroupField, dateOnOrAfter, type DatePickerDate } from "@seed-design/react";
import { SelectTile } from "../../components/custom/SelectTile/SelectTile.tsx";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { addDays, slotLabel, toIso } from "../../lib/format.ts";
import type { Order, Slot } from "../../lib/types.ts";
import { ChipPick } from "../_common/ChipPick.tsx";
import { AppSheet, useFailToast, useToast } from "../_common/kit.tsx";

const S = "screens.order-detail";
const REASONS = ["conflict", "away", "move", "other"] as const;
const dateOf = (iso: string): DatePickerDate => {
  const [year, month, day] = iso.split(/\D/).map(Number);
  return { year, month, day };
};
const isoOf = (d: DatePickerDate) => `${d.year}-${String(d.month).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`;

type Mode = "pick" | "change";
type Props = {
  mode: Mode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order;
  /** 제출이 끝나 상태가 바뀌었을 때 — 화면이 주문을 다시 받는다 */
  onDone: () => void;
};

/** 후보 타일 한 줄에 하나 — 날짜 + 시간대가 한 줄에 들어가 줄바꿈이 없다 */
function SlotTiles({ slots, value, onChange, testIdPrefix }: { slots: Slot[]; value: string; onChange: (v: string) => void; testIdPrefix: string }) {
  return (
    <RadioGroupField.Root value={value} onValueChange={onChange} data-testid={`${testIdPrefix}s`}>
      <RadioGroup.Root className="tile-grid tile-grid--col1">
        {slots.map((slot, i) => (
          <SelectTile key={`${slot.date}-${slot.ampm}`} surface="on-sheet" layout="option" value={String(i)} title={slotLabel(slot)} testId={i === 0 ? `${testIdPrefix}-first` : `${testIdPrefix}-${i}`} />
        ))}
      </RadioGroup.Root>
    </RadioGroupField.Root>
  );
}

/** 희망 날짜 직접 고르기 — DatePicker(오늘 + 2일부터) + 오전 · 오후 칩 + (선택) 사유 */
function DesiredPart({
  minIso,
  date,
  onDate,
  ampm,
  onAmpm,
  reason,
  onReason,
  label,
}: {
  /** 달력 묶음 라벨 — 위 후보 타일이 있을 때만(LQ-055: 라벨은 자기 내용인 달력과 한 묶음) */
  label?: string;
  /** 고를 수 있는 첫 날 — 제작 완료 예정일 이후 */
  minIso: string;
  date: DatePickerDate | undefined;
  onDate: (d: DatePickerDate) => void;
  ampm: Slot["ampm"] | null;
  onAmpm: (a: Slot["ampm"]) => void;
  reason: string;
  onReason: (r: string) => void;
}) {
  const pickerRef = useRef<HTMLDivElement>(null);
  // SEED DatePicker 는 칸에 속성을 받지 않아, 고를 수 있는 첫 칸에 testid 를 단다
  useEffect(() => {
    const root = pickerRef.current;
    if (!root) return;
    const tag = () => {
      root.querySelectorAll("[data-testid=install-change-date-first]").forEach((el) => el.removeAttribute("data-testid"));
      const first = Array.from(root.querySelectorAll<HTMLButtonElement>("button")).find(
        (b) => b.querySelector("[data-date-picker-day]") && !b.disabled && b.getAttribute("aria-disabled") !== "true" && !b.hasAttribute("data-disabled"),
      );
      first?.setAttribute("data-testid", "install-change-date-first");
    };
    tag();
    const mo = new MutationObserver(tag);
    mo.observe(root, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [minIso]);
  return (
    <>
      <div className={label ? "install-change-own" : undefined}>
        {label ? <p className="optlabel optlabel--first">{label}</p> : null}
        <div data-testid="install-change-date-picker" ref={pickerRef}>
          <DatePicker value={date} defaultViewDate={dateOf(minIso)} onValueChange={(v) => v && onDate(v)} constraints={[dateOnOrAfter(dateOf(minIso))]} />
        </div>
      </div>
      <div>
        <p className="optlabel optlabel--first">{t("common.install-change.ampm-label")}</p>
        <div className="chips" data-testid="install-change-ampm">
          {(["am", "pm"] as const).map((a) => (
            <ChipPick key={a} checked={ampm === a} onToggle={() => onAmpm(a)} label={t(`common.format.ampm.${a}`)} testId={a === "am" ? "install-change-desired-first" : "install-change-desired-pm"} />
          ))}
        </div>
      </div>
      <div>
        <p className="optlabel optlabel--first">{t("common.install-change.reason-label")}</p>
        <RadioGroupField.Root value={reason} onValueChange={onReason} data-testid="install-change-reasons">
          <RadioGroup.Root className="stack">
            {REASONS.map((r) => (
              <RadioGroup.Item key={r} value={r} size="large" className="touch-row" data-testid={`install-change-reason-${r}`}>
                <RadioGroup.ItemHiddenInput />
                <RadioGroup.ItemControl><RadioGroup.ItemIndicator /></RadioGroup.ItemControl>
                <RadioGroup.ItemLabel>{t(`common.install-change.reason-${r}`)}</RadioGroup.ItemLabel>
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>
        </RadioGroupField.Root>
      </div>
    </>
  );
}

export function InstallSheets({ mode, open, onOpenChange, order, onDone }: Props) {
  const toast = useToast();
  const failed = useFailToast();
  // pick 모드는 후보 → (맞는 날짜가 없어요) → 희망 날짜, change 모드는 처음부터 희망 날짜 부분
  const [view, setView] = useState<"candidates" | "desired">(mode === "pick" ? "candidates" : "desired");
  const [pick, setPick] = useState("");
  const [other, setOther] = useState("");
  // 제작이 끝난 뒤부터 고를 수 있다 (제작 기간 약 weeks주) · 처음에는 아무 날짜도 고르지 않는다
  const minIso = addDays(toIso(new Date()), (order.weeks ?? 3) * 7);
  const [date, setDate] = useState<DatePickerDate | undefined>(undefined);
  const [ampm, setAmpm] = useState<Slot["ampm"] | null>(null);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open) {
      setView(mode === "pick" ? "candidates" : "desired");
      setPick("");
      setOther("");
      setAmpm(null);
      setDate(undefined);
      setReason("");
    }
  }, [open, mode]);

  const candidates = order.installCandidates ?? [];
  const others = order.installChangeCandidates ?? [];

  const confirm = async () => {
    setBusy(true);
    try {
      await api("/api/orders/current/install-slot", { method: "POST", body: { slot: candidates[Number(pick)] } });
      onOpenChange(false);
      toast(t(`${S}.schedule-pick.install-slot-confirmed-toast`), "install-slot-confirmed-toast", "positive");
      onDone();
    } catch {
      failed({ onRetry: () => void confirm() });
    } finally {
      setBusy(false);
    }
  };
  const submitChange = async () => {
    setBusy(true);
    try {
      await api("/api/orders/current/install-change", {
        method: "POST",
        body: { none: mode === "pick", slot: other !== "" ? others[Number(other)] : { date: date ? isoOf(date) : "", ampm }, reason },
      });
      onOpenChange(false);
      toast(t(`${S}.schedule-confirmed.install-change-requested-toast`), "install-change-requested-toast");
      onDone();
    } catch {
      failed({ onRetry: () => void submitChange() });
    } finally {
      setBusy(false);
    }
  };

  /* 후보 고르기 */
  if (mode === "pick" && view === "candidates") {
    return (
      <AppSheet
        open={open}
        onOpenChange={onOpenChange}
        testId="install-slot-sheet"
        title={t(`${S}.schedule-pick.install-slot-sheet-title`)}
        description={t(`${S}.schedule-pick.install-slot-sheet-description`)}
        footer={
          <>
            <ActionButton variant="brandSolid" size="large" className="full" disabled={pick === ""} loading={busy} data-testid="confirm-install-slot" onClick={() => void confirm()}>
              {t(`${S}.schedule-pick.install-slot-confirm`)}
            </ActionButton>
            <ActionButton variant="ghost" size="medium" className="sheet-ghost" data-testid="install-slot-none" onClick={() => setView("desired")}>
              {t(`${S}.schedule-pick.install-slot-none`)}
            </ActionButton>
          </>
        }
      >
        <SlotTiles slots={candidates} value={pick} onChange={setPick} testIdPrefix="install-slot-option" />
      </AppSheet>
    );
  }

  /* 희망 날짜 — 맞는 날짜가 없어요(같은 시트 안에서 바뀐다) · 일정 바꾸기 */
  const none = mode === "pick";
  const ready = other !== "" || (date !== undefined && ampm !== null);
  return (
    <AppSheet
      open={open}
      onOpenChange={onOpenChange}
      testId="install-change-sheet"
      title={none ? t(`${S}.schedule-pick.install-slot-none-sheet-title`) : t(`${S}.schedule-confirmed.install-change-sheet-title`)}
      description={none ? t(`${S}.schedule-pick.install-slot-none-sheet-description`) : t(`${S}.schedule-confirmed.install-change-sheet-description`)}
      footer={
        <>
          <ActionButton variant="brandSolid" size="large" className="full" disabled={!ready} loading={busy} data-testid="submit-install-change" onClick={() => void submitChange()}>
            {none ? t(`${S}.schedule-pick.install-slot-none-submit`) : t(`${S}.schedule-confirmed.install-change-submit`)}
          </ActionButton>
          {none ? (
            <ActionButton variant="ghost" size="medium" className="sheet-ghost" data-testid="install-slot-none-dismiss" onClick={() => setView("candidates")}>
              {t(`${S}.schedule-pick.install-slot-none-dismiss`)}
            </ActionButton>
          ) : null}
        </>
      }
    >
      {!none && others.length > 0 ? (
        <div data-testid="install-change-options-wrap">
          <p className="optlabel optlabel--first">{t(`${S}.schedule-confirmed.install-change-candidates-label`)}</p>
          <SlotTiles
            slots={others}
            value={other}
            onChange={(v) => {
              setOther(v);
              setAmpm(null);
            }}
            testIdPrefix="install-change-option"
          />
        </div>
      ) : null}
      <DesiredPart
        label={!none && others.length > 0 ? t("common.install-change.own-label") : undefined}
        minIso={minIso}
        date={date}
        onDate={(d) => {
          setDate(d);
          setOther("");
        }}
        ampm={ampm}
        onAmpm={(a) => {
          setAmpm(a);
          setOther("");
        }}
        reason={reason}
        onReason={setReason}
      />
    </AppSheet>
  );
}
