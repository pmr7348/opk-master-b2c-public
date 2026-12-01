import { useMemo } from "react";
import { InfoList, type InfoRow } from "./InfoList.tsx";
import { has, t } from "../../lib/content.ts";
import { slotLabel } from "../../lib/format.ts";
import type { Answers } from "../../lib/types.ts";

export type Kind = "door-type" | "place" | "width" | "existing-door" | "residence";
export const optionLabel = (kind: Kind, id: string | null | undefined) => {
  if (!id) return t("common.value.dont-know");
  const title = t(`common.option.${kind}.${id}`);
  // 선택 화면 밖에서는 도어 종류의 제목과 별칭을 한 표기로 잇는다
  if (kind === "door-type" && has(`common.option.door-type.${id}.alias`)) return t("common.format.door-type-with-alias", { title, alias: t(`common.option.door-type.${id}.alias`) });
  return title;
};

export function SummaryList({ answers, testId, only }: { answers: Answers; testId: string; only?: ("door" | "place" | "width" | "existing")[] }) {
  const rows = useMemo(() => {
    const all: InfoRow[] = [
      { key: "door", label: t("common.request.label.door-type"), value: optionLabel("door-type", answers.doorType) },
      { key: "place", label: t("common.request.label.place"), value: optionLabel("place", answers.place) },
      { key: "width", label: t("common.request.label.width"), value: optionLabel("width", answers.width) },
      { key: "existing", label: t("common.request.label.existing-door"), value: optionLabel("existing-door", answers.existingDoor) },
    ];
    if (only) return all.filter((r) => only.includes(r.key as "door"));
    if (answers.address) all.push({ key: "address", label: t("common.request.label.address"), value: [answers.address, answers.addressDetail].filter(Boolean).join(" "), wide: true });
    if (answers.slots?.length) all.push({ key: "slots", label: t("common.request.label.slots"), value: answers.slots.map(slotLabel).join(", "), wide: true });
    all.push({ key: "photos", label: t("common.request.label.photos"), value: answers.photos ? t("common.request.photo-count", { n: answers.photos }) : t("common.value.none"), dim: !answers.photos });
    all.push({ key: "memo", label: t("common.request.label.memo"), value: answers.memo || t("common.value.none"), wide: Boolean(answers.memo), dim: !answers.memo });
    return all;
  }, [answers, only]);

  return <InfoList rows={rows} testId={testId} />;
}
