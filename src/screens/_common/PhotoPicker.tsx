import type { ComponentProps } from "react";
import { AttachmentInput } from "@seed-design/react";
import { IcPlus } from "../../lib/icons.tsx";

/** 올린 사진 목록(제어용) — 상위 화면이 들고 있으면 단계를 오가도 사진이 남는다 */
export type PhotoEntries = NonNullable<ComponentProps<typeof AttachmentInput.Root>["acceptedFileEntries"]>;

type Props = {
  /** 있으면 제어 컴포넌트 — 올린 사진을 상위 상태로 들고 있다 */
  entries?: PhotoEntries;
  onEntriesChange?: (entries: PhotoEntries) => void;
  maxFiles: number;
  label?: string;
  hint: string;
  onCountChange?: (count: number) => void;
  /** 올린 파일 목록(후기 공개 사진 고르기가 같은 사진을 보여 준다) */
  onFilesChange?: (files: File[]) => void;
  testId: string;
};

/** 사진 추가 칸 — SEED AttachmentInput (점선 + 타일). 올린 사진은 썸네일로 이어 붙는다 */
export function PhotoPicker({ entries, onEntriesChange, maxFiles, label, hint, onCountChange, onFilesChange, testId }: Props) {
  return (
    <AttachmentInput.Root accept="image/*" maxFiles={maxFiles} acceptedFileEntries={entries} onAcceptedFileEntriesChange={(next) => {
        onEntriesChange?.(next);
        onCountChange?.(next.length);
        onFilesChange?.(next.map((e) => e.file));
      }}>
      <AttachmentInput.HiddenInput data-testid={`${testId}-input`} />
      <div>
        {label ? <p className="field-label">{label}</p> : null}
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
