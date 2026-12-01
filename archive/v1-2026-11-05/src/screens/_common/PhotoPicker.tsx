import { AttachmentInput } from "@seed-design/react";
import { IcPlus } from "../../lib/icons.tsx";

type Props = {
  maxFiles: number;
  label: string;
  hint: string;
  onCountChange?: (count: number) => void;
  testId: string;
};

/** 사진 추가 칸 — SEED AttachmentInput (점선 + 타일). 올린 사진은 썸네일로 이어 붙는다 */
export function PhotoPicker({ maxFiles, label, hint, onCountChange, testId }: Props) {
  return (
    <AttachmentInput.Root accept="image/*" maxFiles={maxFiles} onAcceptedFileEntriesChange={(entries) => onCountChange?.(entries.length)}>
      <AttachmentInput.HiddenInput data-testid={`${testId}-input`} />
      <div>
        <p className="field-label">{label}</p>
        <AttachmentInput.Container>
          <AttachmentInput.Trigger data-testid={testId}>
            <AttachmentInput.TriggerIcon image={IcPlus} general={IcPlus} />
            <AttachmentInput.TriggerItemCount />
          </AttachmentInput.Trigger>
          <AttachmentInput.Context>
            {(ctx) => (
              <AttachmentInput.ItemGroup>
                {ctx.acceptedFileEntries.map((entry) => (
                  <AttachmentInput.Item key={entry.id} fileEntry={entry}>
                    <AttachmentInput.ItemThumbnail>
                      <AttachmentInput.ItemImage />
                    </AttachmentInput.ItemThumbnail>
                    <AttachmentInput.ItemRemoveButton />
                  </AttachmentInput.Item>
                ))}
              </AttachmentInput.ItemGroup>
            )}
          </AttachmentInput.Context>
        </AttachmentInput.Container>
        <p className="field-hint">{hint}</p>
      </div>
    </AttachmentInput.Root>
  );
}
