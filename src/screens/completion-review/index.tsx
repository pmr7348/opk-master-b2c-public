import { useEffect, useMemo, useRef, useState } from "react";
import { ActionButton, BottomSheet, Box, Callout, Checkbox, Field, Icon, ImageFrame, RadioGroup, RadioGroupField, Skeleton, Snackbar, TextField, useSnackbarAdapter } from "@seed-design/react";
import { PhotoCompare } from "../../components/custom/PhotoCompare/PhotoCompare.tsx";
import { ChipPick } from "../_common/ChipPick.tsx";
import { Celebrate } from "../_common/Celebrate.tsx";
import { StarRating } from "../../components/custom/StarRating/StarRating.tsx";
import { api } from "../../lib/api.ts";
import { Sentences } from "../../lib/Sentences.tsx";
import { NO_ALT, t } from "../../lib/content.ts";
import { dateLabel, won } from "../../lib/format.ts";
import { statusIconUrl } from "../../lib/doorIcons.ts";
import { IcCheck } from "../../lib/icons.tsx";
import { goBack, navigate, peekNavParams, takeNavParams } from "../../lib/router.ts";
import type { Completion } from "../../lib/types.ts";
import { SHORT_SCREEN, useMediaQuery } from "../../lib/useMediaQuery.ts";
import { useLeaveAfter } from "../../lib/useLeaveAfter.ts";
import { uploadPhotos } from "../../lib/upload.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorScreen } from "../_common/ErrorBlock.tsx";
import { Bar, LoadingMessage } from "../_common/Loading.tsx";
import { PhotoPicker } from "../_common/PhotoPicker.tsx";
import { SheetHeader } from "../_common/SheetHeader.tsx";
import { AppSheet, useToast } from "../_common/kit.tsx";
import { useRequestAction } from "../_common/useRequestAction.ts";
import { DepositInfoLines } from "../_common/DepositInfo.tsx";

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
          {/* 실제 배치 그대로(§20.3 ui-13): 안내 Callout 자리 → 시공 전 · 후 사진 카드(2열 2줄) → 확인 카드(체크 3 · 안내 · 버튼 둘 · 보증금 줄) */}
          <div className="outer outer--first" aria-hidden="true" data-testid="notice-skeleton">
            <Skeleton className="skel-full skel-h-x24" radius="16" tone="neutral" />
          </div>
          <div className="cards">
            <div className="card" aria-hidden="true">
              <div className="skel-gap-x3">
                <Bar className="card__title" w={3} lh="t7" />
                <div className="pc" data-testid="photo-skeleton">
                  {[0, 1].map((r) => (
                    <div className="pc__row" key={r}>
                      {[0, 1].map((c) => (
                        <div className="pc__col" key={c}>
                          <Skeleton className="skel-ratio-43" radius="16" tone="neutral" />
                          <Skeleton className="skel-w1" height="lineHeight.t4" radius="8" tone="neutral" />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="card" aria-hidden="true">
              <div className="skel-gap-x3" data-testid="checklist-skeleton">
                <Bar className="card__title" w={3} lh="t7" />
                <Bar w="full" lh="t4" />
                {[0, 1, 2].map((i) => (
                  <div className="skel-row skel-row--touch" key={i}>
                    <Skeleton width="x6" height="x6" radius="8" tone="neutral" />
                    <Bar w={5} lh="t5" />
                  </div>
                ))}
                <Skeleton className="skel-full skel-h-x20" radius="16" tone="neutral" />
                <Bar w={6} lh="t4" />
                <Skeleton className="skel-full" height="x14" radius="16" tone="neutral" />
                <Skeleton className="skel-full" height="x14" radius="16" tone="neutral" />
                <div className="skel-center">
                  <Bar w={5} lh="t4" />
                  <Skeleton className="skel-w2" height="x4" radius="16" tone="neutral" />
                </div>
              </div>
            </div>
            <LoadingMessage text={t(`${S}.loading.loading-message`)} />
          </div>
        </main>
      </div>
    );
  }
  if (resource.status === "error") {
    return <ErrorScreen bar={bar} title={t(`${S}.error.exception-title`)} callout={t(`${S}.error.error-callout`)} retryLabel={t(`${S}.error.retry`)} onRetry={retry} testId="retry" />;
  }
  return <Review data={resource.data} bar={bar} />;
}

function Review({ data, bar }: { data: Completion; bar: React.ReactNode }) {
  // 내 주문 끝난 줄의 [후기 쓰기]로 들어오면 후기 단계부터
  const [stage, setStage] = useState(peekNavParams().review ? "review" : data.stage);
  useEffect(() => void takeNavParams(), []);
  if (stage === "review") return <ReviewForm after={data.after} />;
  return <Check data={data} bar={bar} onConfirmed={() => setStage("review")} />;
}

/* ───────── 완료 확인 (default · no-photos) ───────── */
function Check({ data, bar, onConfirmed }: { data: Completion; bar: React.ReactNode; onConfirmed: () => void }) {
  const key = data.noPhotos ? "no-photos" : "default";
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [sheetOpen, setSheetOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [text, setText] = useState("");
  const [infoOpen, setInfoOpen] = useState(false);
  const [reported, setReported] = useState(false);
  const toast = useSnackbarAdapter();
  const short = useMediaQuery(SHORT_SCREEN);

  // 완료 확인 · 문제 신고 — 진행 중 잠금 + 실패 안내(다시 시도). 신고가 접수되면 토스트를 보인 뒤 주문 상세로 (먼저 떠나면 타이머를 지운다)
  const confirmAction = useRequestAction(async () => {
    await api("/api/completion/confirm", { method: "POST", body: {} });
    onConfirmed();
  });
  const issueAction = useRequestAction(async () => {
    await api("/api/issues", { method: "POST", body: { reason, text } });
    setSheetOpen(false);
    setReported(true);
    toast.create({
      render: () => (
        <Snackbar.Root variant="default" data-testid="issue-reported-toast">
          <Snackbar.Content>
            <Snackbar.Message>{t("common.issue.reported-toast")}</Snackbar.Message>
          </Snackbar.Content>
        </Snackbar.Root>
      ),
    });
  });
  useLeaveAfter(reported, () => void navigate("order-detail"));
  const busy = confirmAction.busy || issueAction.busy;
  const confirm = () => confirmAction.run();
  const submitIssue = () => issueAction.run();

  /** 같은 크기 · 같은 무게 두 버튼 — 높이 641 이상은 카드 안, 640 이하(§23.8)는 하단 행동 영역 */
  const decisionButtons = (
    <div className="stacked-actions">
      <ActionButton variant="neutralOutline" size="large" loading={busy} data-testid="confirm-complete" onClick={() => void confirm()}>
        {t(`${S}.${key}.confirm-complete`)}
      </ActionButton>
      <ActionButton variant="neutralOutline" size="large" data-testid="report-issue" onClick={() => setSheetOpen(true)}>
        {t(`${S}.${key}.report-issue`)}
      </ActionButton>
    </div>
  );

  return (
    <div className="page">
      {bar}
      <main className="main">
        {/* 기한 · 남은 기간 · 놓치면 생기는 일을 한 안내에 */}
        <div className="outer outer--first">
          {reported ? (
            /* 결과 안내(경고도 오류도 아님) = 파랑 Callout 이 아니라 흰 카드 안 본문 (design-rules §4 안내 톤 rv-44) */
            <Card title={t(`${S}.default.issue-reported-title`)} testId="issue-reported-callout">
              <p className="card__text card__text--muted">{t(`${S}.default.issue-reported-description`)}</p>
              {/* LQ-013 — 카드 밖 회색 바탕에 떠 있던 버튼을 안내 카드(흰 면) 안으로 */}
              <ActionButton variant="neutralOutline" size="medium" className="full card__action" data-testid="view-issue-result-button" onClick={() => void navigate("issue-result")}>
                {t(`${S}.default.view-issue-result`)}
              </ActionButton>
            </Card>
          ) : (
            <Callout.Root tone="warning" data-testid="auto-confirm-callout">
              <Callout.Content>
                <Box as="span" className="white-pill callout-badge" data-testid="auto-confirm-remaining">
                  {t(`${S}.${key}.auto-confirm-remaining`, { days: data.daysLeft })}
                </Box>
                <Callout.Title>{t(`${S}.${key}.auto-confirm-callout-title`, { date: dateLabel(data.dueDate) })}</Callout.Title>
                <Callout.Description>
                  <Sentences text={t(`${S}.${key}.auto-confirm-callout-description`)} />
                </Callout.Description>
              </Callout.Content>
            </Callout.Root>
          )}
        </div>

        <div className="cards">
          {data.noPhotos ? (
            <Card title={t(`${S}.no-photos.no-photo-notice-title`)} testId="no-photo-notice">
              <p className="card__text card__text--muted">{t(`${S}.no-photos.no-photo-notice-description`)}</p>
            </Card>
          ) : (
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
            {reported ? null : (
              <>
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
              </>
            )}
            {/* PRD 성공 기준 — 두 버튼은 같은 크기 · 같은 무게, 세로로 쌓아 둘 다 전체 폭 (design-rules §8 예외) */}
            <div className={reported ? "decision decision--reported" : "decision"} data-testid="decision-buttons">
              {/* C-08 · W-01 — 두 버튼 바로 위: 완료 확인하면 무엇이 바뀌는지 + 보증 한 줄 */}
              {reported ? null : (
                <div className="complete-effect" data-testid="complete-effect-box">
                  <p className="complete-effect__note" data-testid="complete-effect-note">
                    {t(`${S}.${key}.complete-effect-note`)}
                  </p>
                  <p className="complete-effect__warranty" data-testid="complete-warranty-line">
                    {t(`${S}.${key}.complete-warranty-line`, { date: dateLabel(data.warrantyUntil) })}
                  </p>
                </div>
              )}
              {reported ? null : <p className="card__cap card__cap--flush">{t(`${S}.${key}.action-hint`)}</p>}
              {reported || short ? null : decisionButtons}
              <div className="depositinfo">
                <p className="depositinfo__note" data-testid="deposit-info-note">
                  {t(`${S}.${key}.deposit-info-note`)}
                </p>
                <ActionButton variant="ghost" size="xsmall" color="fg.brandContrast" data-testid="deposit-info-link" onClick={() => setInfoOpen(true)}>
                  {t(`${S}.${key}.deposit-info-link`)}
                </ActionButton>
              </div>
            </div>
          </Card>
        </div>
      </main>
      {short && !reported ? (
        <BottomActionArea>
          <p className="complete-effect-short" data-testid="complete-effect-short">{t(`${S}.${key}.complete-effect-short`)}</p>
          {decisionButtons}
        </BottomActionArea>
      ) : null}

      <AppSheet
        open={infoOpen}
        onOpenChange={setInfoOpen}
        testId="deposit-info-sheet"
        title={t("common.deposit.info-title")}
        iconFile="my-deposit"
        footer={
          <>
            <ActionButton variant="brandSolid" size="large" className="full" data-testid="deposit-info-go" onClick={() => void navigate("deposit")}>
              {t("common.deposit.info-go")}
            </ActionButton>
            <ActionButton variant="neutralWeak" size="medium" className="full" onClick={() => setInfoOpen(false)}>
              {t("common.deposit.info-close")}
            </ActionButton>
          </>
        }
      >
        <DepositInfoLines amount={won(data.deposit.amount)} due={dateLabel(data.deposit.dueDate)} />
      </AppSheet>

      <BottomSheet.Root open={sheetOpen} onOpenChange={setSheetOpen}>
        <BottomSheet.Backdrop />
        <BottomSheet.Positioner>
          <BottomSheet.Content className="sheet-opk" data-testid="issue-report-sheet">
            <SheetHeader title={t("common.issue.sheet-title")} description={t("common.issue.sheet-description")} />
            <BottomSheet.Body>
              <div className="sheet-body">
                <RadioGroupField.Root value={reason} onValueChange={setReason} data-testid="issue-reasons">
                  <RadioGroup.Root className="stack stack--x1">
                    {REASONS.map((r) => (
                      <RadioGroup.Item key={r} value={r} size="large" className="touch-row touch-row--tight" data-testid={`issue-reason-${r}`}>
                        <RadioGroup.ItemHiddenInput />
                        <RadioGroup.ItemControl><RadioGroup.ItemIndicator /></RadioGroup.ItemControl>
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
                {!reason ? <p className="sheet-reason" data-testid="issue-reason-required">{t("common.issue.reason-required")}</p> : null}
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
function ReviewForm({ after }: { after: string[] }) {
  const toast = useToast();
  const [files, setFiles] = useState<File[]>([]);
  const [picked, setPicked] = useState<string[]>([]);
  const [guideOpen, setGuideOpen] = useState(false);
  /* 공개할 사진 — 내가 올린 사진(방금 올린 파일) → 기사님 시공 후 사진, 번호는 이어서 */
  const mine = useMemo(() => files.map((f) => URL.createObjectURL(f)), [files]);
  useEffect(() => () => mine.forEach((u) => URL.revokeObjectURL(u)), [mine]);
  const [stars, setStars] = useState(peekNavParams().stars ?? 0);
  const [tags, setTags] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [showcase, setShowcase] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  // 제출이 끝나면(토스트를 보이는 동안 · 이동 전까지) 버튼을 다시 열지 않는다
  const [submitted, setSubmitted] = useState(false);
  const inFlight = useRef(false); // 다시 그려지기 전 연타까지 막는다
  const R = `${S}.review`;
  useLeaveAfter(submitted, () => void navigate("order-detail"));

  const submit = async () => {
    if (inFlight.current || submitted) return;
    inFlight.current = true;
    setBusy(true);
    setFailed(false);
    try {
      // 사진은 먼저 올려 보관 주소(URL)를 받는다 — 미리보기용 blob 주소는 화면 밖으로 보내지 않는다 (주문 상세에서도 보이게)
      const uploaded = await uploadPhotos(files);
      const own = picked.filter((id) => id.startsWith("mine-")).map((id) => uploaded[Number(id.slice(5))]).filter(Boolean);
      const installed = picked.filter((id) => id.startsWith("inst-")).map((id) => after[Number(id.slice(5))]).filter(Boolean);
      const shown = showcase ? [...own, ...installed] : [];
      await api("/api/reviews", { method: "POST", body: { stars, tags, text, showcase, photos: uploaded, showcasePhotos: shown } });
      setSubmitted(true);
      // 세 갈래: 공개 검토 · 사진 없이 비공개 저장 · 동의 안 함 — 토스트를 보인 뒤 주문 상세로
      if (showcase && shown.length > 0) toast(t(`${R}.review-submitted-toast`), "review-submitted-toast");
      else if (showcase) toast(t(`${R}.review-submitted-toast-private`), "review-private-saved-toast");
      else toast(t(`${R}.review-submitted-toast-no-consent`), "review-private-saved-toast");
    } catch {
      setFailed(true);
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  };

  return (
    <div className="page">
      <AppBar onBack={() => goBack("order-detail")} />
      <main className="main">
        <section className="review-head" data-testid="review-head" data-mo="celebrate">
          <Celebrate video src={statusIconUrl("celebrate")} size={64} className="hero__icon3d" />
          <h1 className="h1">{t(`${R}.review-done-title`)}</h1>
          <p className="lead">{t(`${R}.review-intro`)}</p>
        </section>

        <div className="cards">
          <Card label={t(`${R}.star-rating-label`)} testId="star-card">
            <StarRating value={stars} onChange={setStars} groupLabel={t(`${R}.star-rating-label`)} labels={[1, 2, 3, 4, 5].map((n) => t(`${R}.star-label-${n}`))} />
          </Card>

          <Card title={t(`${R}.benefit-tags-title`)} testId="benefit-tags">
            <p className="card__cap card__cap--flush card__cap--after-title">{t(`${R}.benefit-tags-hint`)}</p>
            <div className="chips" data-testid="benefit-tag-chips">
              {TAGS.map((tag) => (
                <ChipPick
                  key={tag}
                  checked={tags.includes(tag)}
                  onToggle={() => setTags((prev) => (prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag]))}
                  label={t(`${R}.benefit-tag-${tag}`)}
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
              <PhotoPicker
                maxFiles={5}
                label={t(`${R}.review-photo-upload-label`)}
                hint={t(`${R}.review-photo-upload-hint`)}
                onFilesChange={(f) => {
                  setFiles(f);
                  setPicked((p) => p.filter((id) => !id.startsWith("mine-")));
                }}
                testId="review-photo-upload"
              />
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
              {showcase ? (
                <ShowcasePicker
                  mine={mine}
                  installed={after}
                  picked={picked}
                  onToggle={(id, on) => setPicked((p) => (on ? [...p, id] : p.filter((x) => x !== id)))}
                  onGuide={() => setGuideOpen(true)}
                />
              ) : null}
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
      <PrivacyGuideSheet open={guideOpen} onOpenChange={setGuideOpen} />
      <BottomActionArea>
        {stars === 0 ? <p className="bottom-action-area__hint">{t(`${R}.review-submit-hint`)}</p> : null}
        <ActionButton variant="brandSolid" size="large" className="full" disabled={stars === 0 || submitted} loading={busy} data-testid="submit-review" onClick={() => void submit()}>
          {t(`${R}.submit-review`)}
        </ActionButton>
        <ActionButton variant="ghost" size="medium" color="fg.neutralMuted" className="full" data-testid="review-later" onClick={() => void navigate("order-detail")}>
          {t(`${R}.review-later`)}
        </ActionButton>
      </BottomActionArea>
    </div>
  );
}

/* ───────── 공개할 사진 고르기 (design-rules §20.13) ───────── */
function ShowcasePicker({ mine, installed, picked, onToggle, onGuide }: { mine: string[]; installed: string[]; picked: string[]; onToggle: (id: string, on: boolean) => void; onGuide: () => void }) {
  const R = `${S}.review`;
  const zero = picked.length === 0;
  const order = [...mine.map((_, i) => `mine-${i}`), ...installed.map((_, i) => `inst-${i}`)];
  const group = (title: string, ids: { id: string; src: string }[], empty?: string) => (
    <div className="showpick__group">
      <p className="showpick__subtitle">{title}</p>
      {ids.length ? (
        <div className="showpick__grid">
          {ids.map(({ id, src }) => {
            const n = order.indexOf(id) + 1;
            return (
              <Checkbox.Root key={id} size="large" className="showpick__item" checked={picked.includes(id)} onCheckedChange={(on) => onToggle(id, on)} data-testid={`showcase-photo-${n}`}>
                <Checkbox.HiddenInput aria-label={t(`${R}.showcase-photo-aria`, { n })} />
                <ImageFrame src={src} alt={NO_ALT} ratio={1} borderRadius="r3" />
                <span className="showpick__check" aria-hidden="true">
                  <Icon svg={IcCheck} size="x4" />
                </span>
              </Checkbox.Root>
            );
          })}
        </div>
      ) : (
        <Callout.Root tone="neutral" data-testid="showcase-photo-empty">
          <Callout.Content>
            <Callout.Description>{empty}</Callout.Description>
          </Callout.Content>
        </Callout.Root>
      )}
    </div>
  );
  return (
    <div className="showpick" data-testid="showcase-photo-picker">
      <p className={`showpick__hint${zero ? " showpick__hint--strong" : ""}`} data-testid="showcase-photo-hint">
        {t(`${R}.showcase-photo-hint`)}
      </p>
      {group(t(`${R}.showcase-photo-mine-title`), mine.map((src, i) => ({ id: `mine-${i}`, src })), t(`${R}.showcase-photo-mine-empty`))}
      {group(t(`${R}.showcase-photo-installed-title`), installed.map((src, i) => ({ id: `inst-${i}`, src })))}
      <p className="showpick__note" data-testid="showcase-scope-note">
        {t(`${R}.showcase-scope-note`)}
      </p>
      <div className="showpick__privacy">
        <p>{t(`${R}.privacy-guide-note`)}</p>
        <ActionButton variant="ghost" size="xsmall" color="fg.brandContrast" data-testid="privacy-guide-link" onClick={onGuide}>
          {t(`${R}.privacy-guide-link`)}
        </ActionButton>
      </div>
    </div>
  );
}

function PrivacyGuideSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const R = `${S}.review`;
  return (
    <AppSheet
      open={open}
      onOpenChange={onOpenChange}
      testId="privacy-guide-sheet"
      title={t(`${R}.privacy-guide-sheet-title`)}
      description={t(`${R}.privacy-guide-sheet-description`)}
      iconFile="my-terms"
      fit
      footer={
        <ActionButton variant="neutralWeak" size="large" className="full" data-testid="privacy-guide-close" onClick={() => onOpenChange(false)}>
          {t(`${R}.privacy-guide-close`)}
        </ActionButton>
      }
    >
      <ul className="privrows" data-testid="privacy-guide-rows">
        {(["address", "person", "nameplate"] as const).map((k) => (
          <li key={k}>
            <span className="privrows__check" aria-hidden="true">
              <Icon svg={IcCheck} size="x4" />
            </span>
            <span className="privrows__text">
              <span className="privrows__title">{t(`${R}.privacy-guide-${k}-title`)}</span>
              <span className="privrows__desc">{t(`${R}.privacy-guide-${k}-description`)}</span>
            </span>
          </li>
        ))}
      </ul>
    </AppSheet>
  );
}
