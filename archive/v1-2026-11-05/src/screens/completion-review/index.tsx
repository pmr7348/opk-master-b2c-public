import { useState } from "react";
import { ActionButton, Badge, BottomSheet, Callout, Checkbox, Field, Icon, RadioGroup, RadioGroupField, Skeleton, Snackbar, TextField, useSnackbarAdapter } from "@seed-design/react";
import { PhotoCompare } from "../../components/custom/PhotoCompare/PhotoCompare.tsx";
import { SelectTile } from "../../components/custom/SelectTile/SelectTile.tsx";
import { StarRating } from "../../components/custom/StarRating/StarRating.tsx";
import { api } from "../../lib/api.ts";
import { Sentences } from "../../lib/Sentences.tsx";
import { NO_ALT, t } from "../../lib/content.ts";
import { dateLabel } from "../../lib/format.ts";
import { IcCheck } from "../../lib/icons.tsx";
import { goBack, navigate } from "../../lib/router.ts";
import type { Completion } from "../../lib/types.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorScreen } from "../_common/ErrorBlock.tsx";
import { CardSkeleton, LoadingMessage } from "../_common/Loading.tsx";
import { PhotoPicker } from "../_common/PhotoPicker.tsx";
import { SheetHeader } from "../_common/SheetHeader.tsx";

const S = "screens.completion-review";
const REASONS = ["malfunction", "damage", "mismatch", "other"] as const;
const TAGS = ["kind", "punctual", "precise", "clean", "explain", "price"] as const;
const CHECKS = ["smooth", "gap", "clean"] as const;

export default function CompletionReview() {
  const { resource, retry } = useResource<Completion>("/api/completion");
  const bar = <AppBar onBack={() => goBack("order-detail")} />;

  if (resource.status === "loading") {
    return (
      <div className="page">
        {bar}
        <main className="main">
          <div className="outer outer--first" aria-hidden="true">
            <Skeleton className="skel-full" height="x16" radius="16" tone="neutral" />
          </div>
          <div className="cards">
            <div className="card" aria-hidden="true">
              <div className="skel-stack">
                <Skeleton className="skel-w3" height="x5" radius="8" tone="neutral" />
                <Skeleton className="skel-full" height="x32" radius="16" tone="neutral" data-testid="photo-skeleton" />
              </div>
            </div>
            <div className="card" aria-hidden="true">
              <div className="skel-stack">
                <Skeleton className="skel-w3" height="x5" radius="8" tone="neutral" />
                <Skeleton className="skel-full" height="x4" radius="8" tone="neutral" data-testid="checklist-skeleton" />
                <Skeleton className="skel-full" height="x4" radius="8" tone="neutral" />
                <Skeleton className="skel-last" height="x4" radius="8" tone="neutral" />
              </div>
            </div>
            <CardSkeleton rows={1} />
            <LoadingMessage text={t(`${S}.loading.loading-message`)} />
          </div>
        </main>
      </div>
    );
  }
  if (resource.status === "error") {
    return <ErrorScreen bar={bar} title={t(`${S}.error.error-title`)} lines={[t(`${S}.error.error-description`)]} retryLabel={t(`${S}.error.retry`)} onRetry={retry} testId="retry" />;
  }
  return <Review data={resource.data} bar={bar} />;
}

function Review({ data, bar }: { data: Completion; bar: React.ReactNode }) {
  const [stage, setStage] = useState(data.stage);
  if (stage === "review") return <ReviewForm />;
  return <Check data={data} bar={bar} onConfirmed={() => setStage("review")} />;
}

/* ───────── 완료 확인 (default · no-photos) ───────── */
function Check({ data, bar, onConfirmed }: { data: Completion; bar: React.ReactNode; onConfirmed: () => void }) {
  const key = data.noPhotos ? "no-photos" : "default";
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [sheetOpen, setSheetOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const toast = useSnackbarAdapter();

  const confirm = async () => {
    setBusy(true);
    try {
      await api("/api/completion/confirm", { method: "POST", body: {} });
      onConfirmed();
    } finally {
      setBusy(false);
    }
  };
  const submitIssue = async () => {
    setBusy(true);
    try {
      await api("/api/issues", { method: "POST", body: { reason, text } });
      setSheetOpen(false);
      toast.create({
        render: () => (
          <Snackbar.Root variant="default" data-testid="issue-reported-toast">
            <Snackbar.Content>
              <Snackbar.Message>{t("common.issue.reported-toast")}</Snackbar.Message>
            </Snackbar.Content>
          </Snackbar.Root>
        ),
      });
      window.setTimeout(() => void navigate("order-detail"), 1800);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page">
      {bar}
      <main className="main">
        {/* 기한 · 남은 기간 · 놓치면 생기는 일을 한 안내에 */}
        <div className="outer outer--first">
          <Callout.Root tone="warning" data-testid="auto-confirm-callout">
            <Callout.Content>
              <Badge tone="warning" variant="solid" size="medium" className="callout-badge" data-testid="auto-confirm-remaining">
                {t(`${S}.${key}.auto-confirm-remaining`, { days: data.daysLeft })}
              </Badge>
              <Callout.Title>{t(`${S}.${key}.auto-confirm-callout-title`, { date: dateLabel(data.dueDate) })}</Callout.Title>
              <Callout.Description>
                <Sentences text={t(`${S}.${key}.auto-confirm-callout-description`)} />
              </Callout.Description>
            </Callout.Content>
          </Callout.Root>
        </div>

        {data.noPhotos ? (
          <div className="outer">
            <Callout.Root tone="informative" data-testid="no-photo-notice">
              <Callout.Content>
                <Callout.Title>{t(`${S}.no-photos.no-photo-notice-title`)}</Callout.Title>
                <Callout.Description>{t(`${S}.no-photos.no-photo-notice-description`)}</Callout.Description>
              </Callout.Content>
            </Callout.Root>
          </div>
        ) : null}

        <div className="cards">
          {data.noPhotos ? null : (
            <Card title={t(`${S}.default.photo-compare-title`)} testId="photo-card">
              <PhotoCompare
                before={data.before}
                after={data.after}
                beforeLabel={t(`${S}.default.photo-before`)}
                afterLabel={t(`${S}.default.photo-after`)}
                alt={(kind, number) => t(`${S}.default.photo-${kind}-alt`, { number })}
              />
            </Card>
          )}

          <Card testId="check-list" label={t(`${S}.${key}.check-list-title`)}>
            <h2 className="card__title">{t(`${S}.${key}.check-list-title`)}</h2>
            <p className="card__cap card__cap--flush">{t(`${S}.${key}.check-list-description`)}</p>
            <div className="checklist checklist--card">
              {CHECKS.map((c) => (
                <Checkbox.Root key={c} size="large" className="touch-row" checked={Boolean(checked[c])} onCheckedChange={(on) => setChecked((prev) => ({ ...prev, [c]: on }))} data-testid={`check-${c}`}>
                  <Checkbox.HiddenInput />
                  <Checkbox.Control>
                    <Checkbox.Indicator checked={<Icon svg={IcCheck} />} />
                  </Checkbox.Control>
                  <Checkbox.Label>{t(`${S}.${key}.check-item-${c}`)}</Checkbox.Label>
                </Checkbox.Root>
              ))}
            </div>
            {/* PRD 성공 기준 — 두 버튼은 같은 크기 · 같은 무게, 세로로 쌓아 둘 다 전체 폭 (design-rules §8 예외) */}
            <div className="decision" data-testid="decision-buttons">
              <p className="card__cap card__cap--flush">{t(`${S}.${key}.action-hint`)}</p>
              <div className="stacked-actions">
                <ActionButton variant="neutralOutline" size="large" loading={busy} data-testid="confirm-complete" onClick={() => void confirm()}>
                  {t(`${S}.${key}.confirm-complete`)}
                </ActionButton>
                <ActionButton variant="neutralOutline" size="large" data-testid="report-issue" onClick={() => setSheetOpen(true)}>
                  {t(`${S}.${key}.report-issue`)}
                </ActionButton>
              </div>
            </div>
          </Card>
        </div>
      </main>

      <BottomSheet.Root open={sheetOpen} onOpenChange={setSheetOpen}>
        <BottomSheet.Backdrop />
        <BottomSheet.Positioner>
          <BottomSheet.Content className="sheet-opk" data-testid="issue-report-sheet">
            <SheetHeader title={t("common.issue.sheet-title")} description={t("common.issue.sheet-description")} />
            <BottomSheet.Body>
              <div className="sheet-body">
                <RadioGroupField.Root value={reason} onValueChange={setReason} data-testid="issue-reasons">
                  <RadioGroup.Root className="stack">
                    {REASONS.map((r) => (
                      <RadioGroup.Item key={r} value={r} size="large" className="touch-row" data-testid={`issue-reason-${r}`}>
                        <RadioGroup.ItemHiddenInput />
                        <RadioGroup.ItemControl />
                        <RadioGroup.ItemLabel>{t(`common.issue.reason-${r}`)}</RadioGroup.ItemLabel>
                      </RadioGroup.Item>
                    ))}
                  </RadioGroup.Root>
                </RadioGroupField.Root>
                <PhotoPicker maxFiles={3} label={t("common.issue.photo-label")} hint={t("common.issue.photo-hint")} testId="issue-photo-upload" />
                <Field.Root>
                  <Field.Label>{t("common.issue.text-label")}</Field.Label>
                  <TextField.Root size="large" variant="outline" value={text} onValueChange={setText}>
                    <TextField.Textarea placeholder={t("common.issue.text-placeholder")} data-testid="issue-text-input" />
                  </TextField.Root>
                </Field.Root>
              </div>
            </BottomSheet.Body>
            <BottomSheet.Footer>
              <div className="sheet-footer">
                {!reason ? <p className="sheet-note hint-center">{t("common.issue.reason-required")}</p> : null}
                <ActionButton variant="brandSolid" size="large" className="full" disabled={!reason} loading={busy} data-testid="submit-issue" onClick={() => void submitIssue()}>
                  {t("common.issue.submit")}
                </ActionButton>
              </div>
            </BottomSheet.Footer>
          </BottomSheet.Content>
        </BottomSheet.Positioner>
      </BottomSheet.Root>
    </div>
  );
}

/* ───────── 후기 (review) ───────── */
function ReviewForm() {
  const [stars, setStars] = useState(0);
  const [tags, setTags] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [showcase, setShowcase] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const R = `${S}.review`;

  const submit = async () => {
    setBusy(true);
    setFailed(false);
    try {
      await api("/api/reviews", { method: "POST", body: { stars, tags, text, showcase } });
      await navigate("order-detail");
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page">
      <AppBar onBack={() => goBack("order-detail")} />
      <main className="main">
        <section className="review-head" data-testid="review-head">
          <img className="hero__icon3d" src="/assets/3d-blender/status-icons/celebrate.png" alt={NO_ALT} width={256} height={256} />
          <h1 className="h1">{t(`${R}.review-done-title`)}</h1>
          <p className="lead">{t(`${R}.review-intro`)}</p>
        </section>

        <div className="cards">
          <Card label={t(`${R}.star-rating-label`)} testId="star-card">
            <StarRating value={stars} onChange={setStars} groupLabel={t(`${R}.star-rating-label`)} labels={[1, 2, 3, 4, 5].map((n) => t(`${R}.star-label-${n}`))} />
          </Card>

          <Card title={t(`${R}.benefit-tags-title`)} testId="benefit-tags">
            <p className="card__cap card__cap--flush card__cap--after-title">{t(`${R}.benefit-tags-hint`)}</p>
            <div className="tile-grid tile-grid--option">
              {TAGS.map((tag) => (
                <SelectTile
                  key={tag}
                  layout="option"
                  multiple
                  checked={tags.includes(tag)}
                  onCheckedChange={(on) => setTags((prev) => (on ? [...prev, tag] : prev.filter((x) => x !== tag)))}
                  title={t(`${R}.benefit-tag-${tag}`)}
                  testId={`benefit-tag-${tag}`}
                />
              ))}
            </div>
          </Card>

          <Card title={t(`${R}.review-text-label`)} testId="review-card">
            <div className="stack stack--x4">
              <TextField.Root size="large" variant="outline" value={text} onValueChange={setText}>
                <TextField.Textarea aria-label={t(`${R}.review-text-label`)} placeholder={t(`${R}.review-text-placeholder`)} data-testid="review-text" />
              </TextField.Root>
              <PhotoPicker maxFiles={5} label={t(`${R}.review-photo-upload-label`)} hint={t(`${R}.review-photo-upload-hint`)} testId="review-photo-upload" />
              <div>
                <div className="consent consent--standalone">
                  <Checkbox.Root size="large" className="touch-row" checked={showcase} onCheckedChange={setShowcase} data-testid="showcase-consent">
                    <Checkbox.HiddenInput />
                    <Checkbox.Control>
                      <Checkbox.Indicator checked={<Icon svg={IcCheck} />} />
                    </Checkbox.Control>
                    <Checkbox.Label>{t(`${R}.showcase-consent`)}</Checkbox.Label>
                  </Checkbox.Root>
                </div>
                <p className="consent__hint">{t(`${R}.showcase-consent-hint`)}</p>
              </div>
            </div>
          </Card>

          {failed ? (
            <Callout.Root tone="critical" data-testid="review-submit-error">
              <Callout.Content>
                <Callout.Title>{t(`${R}.review-submit-error`)}</Callout.Title>
                <Callout.Description>{t(`${R}.review-submit-error-hint`)}</Callout.Description>
              </Callout.Content>
            </Callout.Root>
          ) : null}
        </div>
      </main>
      <BottomActionArea>
        {stars === 0 ? <p className="bottom-action-area__hint">{t(`${R}.review-submit-hint`)}</p> : null}
        <ActionButton variant="brandSolid" size="large" className="full" disabled={stars === 0} loading={busy} data-testid="submit-review" onClick={() => void submit()}>
          {t(`${R}.submit-review`)}
        </ActionButton>
        <ActionButton variant="ghost" size="medium" color="fg.neutralSubtle" className="full" data-testid="review-later" onClick={() => void navigate("order-detail")}>
          {t(`${R}.review-later`)}
        </ActionButton>
      </BottomActionArea>
    </div>
  );
}
