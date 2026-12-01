import { useEffect, useState } from "react";
import { ActionButton, Badge, BottomSheet, Callout, Checkbox, Field, Icon, ProgressCircle, TextField } from "@seed-design/react";
import { QuestionProgress } from "../../components/custom/QuestionProgress/QuestionProgress.tsx";
import { SocialLoginButton } from "../../components/custom/SocialLoginButton/SocialLoginButton.tsx";
import { api, ApiError } from "../../lib/api.ts";
import { setLastEntry, socialAuth, type Provider, type SocialProvider } from "../../lib/auth.ts";
import { t } from "../../lib/content.ts";
import { phoneLabel, remaining } from "../../lib/format.ts";
import { IcCheck } from "../../lib/icons.tsx";
import { useFailToast } from "./kit.tsx";
import { SheetHeader } from "./SheetHeader.tsx";
import { Sentences } from "./Sentences.tsx";

/* 로그인 · 가입 시트 — login-start · measure-payment · my · my-orders · home 이 같은 컴포넌트 · 같은 testid 를 쓴다 (design-rules §19.4 · flows F14).
   소셜: (신규만) 약관 → 문자 인증 → 이름 확인 · 휴대폰: 번호 + 동의 한 줄 → 문자 인증 → (신규만) 약관 → 이름 확인.
   기존 가입자는 이름 · 약관 없이 인증만 하고 끝난다. 끝나면 onDone() — 어디로 갈지(returnTo)는 시트를 연 화면이 정한다 */

const S = "screens.measure-payment.default";
const L = "common.login";
type Step = "method" | "terms" | "phone" | "code" | "error" | "name" | "linked";
const REQUIRED = ["service", "privacy", "age"] as const;
const ALL = [...REQUIRED, "marketing"] as const;
type Term = (typeof ALL)[number];
const PROVIDERS: Provider[] = ["kakao", "naver", "apple", "phone"];

export type AuthResult = { existing: boolean; name: string };
type Props = {
  open: boolean;
  onClose: () => void;
  onDone: () => void;
  /** 이미 고른 방식 — 있으면 방식 시트를 건너뛴다 (login-start 는 방식 버튼이 화면에 있다) */
  provider?: Provider;
  /** 소셜 인증 결과 (provider 가 소셜일 때) */
  auth?: AuthResult;
  /** 방식 시트 부제 바꾸기 (마이 탭 진입) */
  methodDescription?: string;
  /** login-start 에서 열 때만 true — 뒤 화면 방식 버튼 묶음을 덮는 최소 높이(pv-37 · LQ-018 · 019) */
  fixedHeight?: boolean;
  /** 결제 중 가입 같은 맥락별 문구 (모두 선택 — 없으면 공통 문구) */
  context?: { methodTitle?: string; nameDescription?: string; completeLabel?: string; nameReason?: string };
};

export function LoginSheets({ open, onClose, onDone, provider: initialProvider, auth: initialAuth, methodDescription, context, fixedHeight }: Props) {
  const failed = useFailToast();
  const [step, setStep] = useState<Step>("method");
  const [provider, setProvider] = useState<Provider>("phone");
  const [auth, setAuth] = useState<AuthResult | null>(null);
  const [signing, setSigning] = useState<SocialProvider | null>(null);
  const [methodFailed, setMethodFailed] = useState(false);
  const [agreed, setAgreed] = useState<Record<Term, boolean>>({ service: false, privacy: false, age: false, marketing: false });
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [code, setCode] = useState("");
  const [expired, setExpired] = useState(false);
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [remainingSec, setRemainingSec] = useState(0);

  // 시트가 열릴 때마다 처음부터 — 닫았다 다시 열면 이전 입력이 남지 않는다
  useEffect(() => {
    if (!open) return;
    setAgreed({ service: false, privacy: false, age: false, marketing: false });
    setPhone("");
    setConsent(false);
    setCode("");
    setExpired(false);
    setSaving(false);
    setSaveFailed(false);
    setBusy(false);
    setSigning(null);
    setMethodFailed(false);
    if (initialProvider) {
      setProvider(initialProvider);
      setAuth(initialAuth ?? null);
      setName(initialProvider === "phone" ? "" : (initialAuth?.name ?? ""));
      setStep(initialProvider === "phone" || initialAuth?.existing ? "phone" : "terms");
    } else {
      setProvider("phone");
      setAuth(null);
      setName("");
      setStep("method");
    }
  }, [open, initialProvider, initialAuth]);

  const social = provider !== "phone";
  const existingSocial = social && auth?.existing === true;
  const allAgreed = ALL.every((k) => agreed[k]);
  const requiredOk = REQUIRED.every((k) => agreed[k]);
  const toggleAll = (on: boolean) => setAgreed({ service: on, privacy: on, age: on, marketing: on });
  const digits = phone.replace(/\D/g, "");

  /* 단계 표시 (signup-step-indicator) — 소셜 신규 3단계 · 휴대폰은 판정 전 글자만, 신규로 판정된 뒤 약관 2/3 · 이름 3/3 · 소셜 기존 가입자 인증 1/1 */
  const indicator = (kind: "terms" | "verify" | "name") => {
    let current = 0;
    let total = 0;
    if (kind === "terms") [current, total] = social ? [1, 3] : [2, 3];
    if (kind === "name") [current, total] = [3, 3];
    if (kind === "verify") [current, total] = existingSocial ? [1, 1] : social ? [2, 3] : [0, 0];
    const text = total === 0 ? t(`${L}.step-phone`) : t(`${L}.step-${kind}`, { current, total });
    const aria = total === 0 ? t(`${L}.step-phone-aria`) : t(`${L}.step-${kind}-aria`, { current, total });
    // 단계가 하나뿐인 시트(기존 회원 인증)는 막대와 라벨을 모두 숨긴다 (design-rules §20.5 ui-34)
    if (total === 1) return null;
    return (
      <div className="lstep" data-testid="signup-step-indicator">
        {total > 0 ? <QuestionProgress current={current} total={total} label={aria} className="lstep__bars" /> : null}
        <span className="lstep__label" aria-hidden={total > 0 || undefined}>
          {text}
        </span>
      </div>
    );
  };

  const choose = async (p: Provider) => {
    setProvider(p);
    setMethodFailed(false);
    if (p === "phone") {
      setStep("phone");
      return;
    }
    setSigning(p);
    try {
      const result = await socialAuth(p);
      setAuth(result);
      setName(result.name);
      setStep(result.existing ? "phone" : "terms");
    } catch {
      setMethodFailed(true);
    } finally {
      setSigning(null);
    }
  };

  const sendCode = async () => {
    setBusy(true);
    try {
      const sent = await api<{ remainingSec: number }>("/api/sms/send", { method: "POST", body: { phone } });
      setRemainingSec(sent.remainingSec);
      setCode("");
      setExpired(false);
      setStep("code");
    } catch {
      failed({ onRetry: () => void sendCode() });
    } finally {
      setBusy(false);
    }
  };

  /** 로그인을 끝낸다(기존 가입자 · 계정 연결) — 서버가 로그인 상태가 되고, 기기에 member 로 저장한 뒤 시트를 연 화면의 returnTo 로 간다 */
  const finish = async (kind: "login" | "link") => {
    setBusy(true);
    try {
      await api("/api/login", { method: "POST", body: { provider, kind } });
      setLastEntry("member");
      onDone();
    } catch {
      failed({ onRetry: () => void finish(kind) });
    } finally {
      setBusy(false);
    }
  };

  const verify = async () => {
    setBusy(true);
    let accountExists = false;
    try {
      const res = await api<{ accountExists: boolean }>("/api/sms/verify", { method: "POST", body: { code, phone, provider } });
      accountExists = res?.accountExists === true;
    } catch (e) {
      setExpired(e instanceof ApiError && e.status === 408);
      setStep("error");
      setBusy(false);
      return;
    }
    setBusy(false);
    if (existingSocial) await finish("login");
    else if (!social) {
      if (accountExists) await finish("login");
      else setStep("terms");
    } else if (accountExists) setStep("linked");
    else setStep("name");
  };

  /** 이름 확인 [시작하기] — 저장 중(버튼이 진행 표시로) → 닫힘 + returnTo. 실패하면 시트 안 오류 + [다시 시도] (이름 유지) */
  const complete = async () => {
    if (!name.trim() || saving) return;
    setSaving(true);
    setSaveFailed(false);
    try {
      await api("/api/signup", { method: "POST", body: { name, method: provider } });
      setLastEntry("member");
      onDone();
    } catch {
      setSaveFailed(true);
    } finally {
      setSaving(false);
    }
  };

  const term = (key: Term) => t(`${S}.terms-item-${key}`);
  const header = (title: string, description?: string, extra?: { step?: React.ReactNode; iconFile?: string }) => (
    <SheetHeader title={title} description={description} step={extra?.step} iconFile={extra?.iconFile} sentences />
  );
  const providerName = t(`${L}.method-name-${social ? (provider as SocialProvider) : "kakao"}`);
  const minClass = fixedHeight ? " sheet-opk--min" : "";
  const authClass = `sheet-opk sheet-opk--auth${minClass}`;

  return (
    <BottomSheet.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <BottomSheet.Backdrop />
      <BottomSheet.Positioner>
        {step === "method" ? (
          <BottomSheet.Content className="sheet-opk" data-testid="login-method-sheet">
            {header(context?.methodTitle ?? t(`${L}.sheet-title`), methodDescription ?? t(`${L}.sheet-description`))}
            <BottomSheet.Body>
              <div className="sheet-body sheet-body--methods">
                {methodFailed ? (
                  <Callout.Root tone="critical" data-testid="login-error">
                    <Callout.Content>
                      <Callout.Description>
                        <Sentences text={t("screens.login-start.error.login-error")} />
                      </Callout.Description>
                    </Callout.Content>
                  </Callout.Root>
                ) : null}
                {PROVIDERS.map((p) => (
                  <SocialLoginButton
                    key={p}
                    provider={p}
                    label={t(`${L}.method-${p}`)}
                    lock={signing === null ? "idle" : signing === p ? "busy" : "locked"}
                    busyLabel={t("screens.login-start.signing-in.signing-progress")}
                    onClick={() => void choose(p)}
                  />
                ))}
              </div>
            </BottomSheet.Body>
          </BottomSheet.Content>
        ) : null}

        {step === "terms" ? (
          <BottomSheet.Content className={authClass} data-testid="signup-terms-sheet">
            {header(t(`${S}.signup-terms-sheet-title`), undefined, { step: indicator("terms") })}
            <BottomSheet.Body>
              <div className="sheet-body">
                <div className="sheet-all">
                  <Checkbox.Root size="large" className="touch-row" checked={allAgreed} onCheckedChange={toggleAll} data-testid="terms-agree-all">
                    <Checkbox.HiddenInput />
                    <Checkbox.Control>
                      <Checkbox.Indicator checked={<Icon svg={IcCheck} />} />
                    </Checkbox.Control>
                    <Checkbox.Label>{t(`${S}.terms-agree-all`)}</Checkbox.Label>
                  </Checkbox.Root>
                </div>
                <div className="sheet-rows">
                  {ALL.map((key) => (
                    <div className="sheet-term" key={key}>
                      <Checkbox.Root size="large" className="touch-row" checked={agreed[key]} onCheckedChange={(on) => setAgreed((prev) => ({ ...prev, [key]: on }))} data-testid={`terms-${key}`}>
                        <Checkbox.HiddenInput />
                        <Checkbox.Control>
                          <Checkbox.Indicator checked={<Icon svg={IcCheck} />} />
                        </Checkbox.Control>
                        <Checkbox.Label>{term(key)}</Checkbox.Label>
                      </Checkbox.Root>
                      <div className="sheet-term__right">
                        <Badge tone={key === "marketing" ? "neutral" : "positive"} variant="weak" size="medium">
                          {key === "marketing" ? t(`${S}.terms-optional-badge`) : t(`${S}.terms-required-badge`)}
                        </Badge>
                        <ActionButton variant="ghost" size="medium" color="fg.neutralMuted" fontWeight="regular">
                          {t(`${S}.terms-view`)}
                        </ActionButton>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="sheet-note" data-testid="terms-marketing-hint">
                  {t(`${S}.terms-marketing-hint`)}
                </p>
              </div>
            </BottomSheet.Body>
            <BottomSheet.Footer>
              <div className="sheet-footer">
                <p className="sheet-reason" data-testid="terms-required-hint">
                  {t(`${S}.terms-required-hint`)}
                </p>
                <ActionButton variant="brandSolid" size="large" className="full" disabled={!requiredOk} data-testid="terms-next" onClick={() => setStep(social ? "phone" : "name")}>
                  {t(`${S}.terms-next`)}
                </ActionButton>
              </div>
            </BottomSheet.Footer>
          </BottomSheet.Content>
        ) : null}

        {step === "phone" ? (
          <BottomSheet.Content className={authClass} data-testid="sms-verify-sheet">
            {header(t(`${L}.phone-sheet-title`), t(`${L}.phone-sheet-description`), { step: indicator("verify") })}
            <BottomSheet.Body>
              <div className="sheet-body">
                <Field.Root>
                  <Field.Label>{t(`${S}.sms-phone-label`)}</Field.Label>
                  <TextField.Root size="large" variant="outline" value={phone} onValueChange={setPhone}>
                    <TextField.Input inputMode="numeric" placeholder={t(`${S}.sms-phone-placeholder`)} data-testid="sms-phone-input" />
                  </TextField.Root>
                </Field.Root>
                {social ? null : (
                  <div className="sheet-consent">
                    <Checkbox.Root size="large" checked={consent} onCheckedChange={setConsent} data-testid="sms-phone-consent">
                      <Checkbox.HiddenInput />
                      <Checkbox.Control>
                        <Checkbox.Indicator checked={<Icon svg={IcCheck} />} />
                      </Checkbox.Control>
                      <Checkbox.Label>{t(`${L}.sms-phone-consent`)}</Checkbox.Label>
                    </Checkbox.Root>
                  </div>
                )}
              </div>
            </BottomSheet.Body>
            <BottomSheet.Footer>
              <div className="sheet-footer">
                {!social && !consent ? (
                  <p className="sheet-reason" data-testid="sms-consent-reason">
                    {t(`${L}.sms-consent-reason`)}
                  </p>
                ) : null}
                <ActionButton variant="brandSolid" size="large" className="full" disabled={digits.length < 10 || (!social && !consent)} loading={busy} data-testid="sms-send-code" onClick={() => void sendCode()}>
                  {t(`${S}.sms-send-code`)}
                </ActionButton>
              </div>
            </BottomSheet.Footer>
          </BottomSheet.Content>
        ) : null}

        {step === "code" ? (
          <BottomSheet.Content className={authClass} data-testid="sms-code-sheet">
            {header(t(`${S}.sms-code-sheet-title`), t(`${S}.sms-code-sheet-description`), { step: indicator("verify") })}
            <BottomSheet.Body>
              <div className="sheet-body">
                <p className="sheet-sent">{t(`${S}.sms-code-sheet-sent-to`, { phone: phoneLabel(phone) })}</p>
                <div className="sheet-field">
                  <Field.Root>
                    <Field.Label>{t(`${S}.sms-code-input-label`)}</Field.Label>
                    <TextField.Root size="large" variant="outline" value={code} onValueChange={setCode}>
                      <TextField.Input inputMode="numeric" placeholder={t(`${S}.sms-code-input-placeholder`)} data-testid="sms-code-input" />
                    </TextField.Root>
                  </Field.Root>
                  <p className="sheet-note sheet-note--small" data-testid="sms-code-timer">
                    {t(`${S}.sms-code-timer`, { remaining: remaining(remainingSec) })}
                  </p>
                </div>
                <div className="sheet-resend">
                  <p className="sheet-note">{t(`${S}.sms-code-sheet-help`)}</p>
                  <ActionButton variant="neutralWeak" size="medium" className="full" loading={busy} data-testid="sms-resend" onClick={() => void sendCode()}>
                    {t(`${S}.sms-resend`)}
                  </ActionButton>
                </div>
              </div>
            </BottomSheet.Body>
            <BottomSheet.Footer>
              <ActionButton variant="brandSolid" size="large" className="full" disabled={code.length < 6} loading={busy} data-testid="sms-verify-submit" onClick={() => void verify()}>
                {t(`${S}.sms-verify-submit`)}
              </ActionButton>
            </BottomSheet.Footer>
          </BottomSheet.Content>
        ) : null}

        {step === "error" ? (
          <BottomSheet.Content className={`sheet-opk${minClass}`} data-testid="sms-verify-error">
            {header(expired ? t(`${S}.sms-verify-expired-title`) : t(`${S}.sms-verify-error-title`), expired ? t(`${S}.sms-verify-expired-description`) : t(`${S}.sms-verify-error-description`), { step: indicator("verify") })}
            <BottomSheet.Footer>
              <div className="sheet-footer">
                <ActionButton variant="brandSolid" size="large" className="full" data-testid="sms-retry-input" onClick={() => setStep("code")}>
                  {t(`${S}.sms-retry-input`)}
                </ActionButton>
                <ActionButton variant="neutralWeak" size="medium" className="full" loading={busy} data-testid="sms-resend" onClick={() => void sendCode()}>
                  {t(`${S}.sms-resend`)}
                </ActionButton>
              </div>
            </BottomSheet.Footer>
          </BottomSheet.Content>
        ) : null}

        {step === "name" ? (
          <BottomSheet.Content className={authClass} data-testid="signup-name-sheet">
            {header(t(`${L}.name-sheet-title`), context?.nameDescription ?? (social ? t(`${L}.name-sheet-description-social`, { method: providerName }) : t(`${L}.name-sheet-description-phone`)), { step: indicator("name") })}
            <BottomSheet.Body>
              <div className="sheet-body">
                <Field.Root>
                  <Field.Label>{t(`${S}.name-input-label`)}</Field.Label>
                  <TextField.Root size="large" variant="outline" value={name} onValueChange={setName} readOnly={saving} className={saving ? "name-field name-field--saving" : "name-field"}>
                    <TextField.Input placeholder={t(`${S}.name-input-placeholder`)} readOnly={saving} data-testid="signup-name-input" />
                  </TextField.Root>
                </Field.Root>
              </div>
            </BottomSheet.Body>
            <BottomSheet.Footer>
              <div className="sheet-footer">
                {!name.trim() && !saving ? (
                  <p className="sheet-reason" data-testid="name-empty-reason">
                    {context?.nameReason ?? t(`${L}.name-empty-reason`)}
                  </p>
                ) : null}
                {saveFailed && !saving ? (
                  <Callout.Root tone="critical" data-testid="name-save-error">
                    <Callout.Content>
                      <Callout.Description>
                        <Sentences text={t(`${L}.name-save-error`)} />
                      </Callout.Description>
                    </Callout.Content>
                  </Callout.Root>
                ) : null}
                {saving ? (
                  <span className="sheet-saving" data-testid="name-save-progress">
                    <ActionButton variant="brandSolid" size="large" className="full" loading aria-disabled="true" tabIndex={-1}>
                      <span className="sheet-saving__inner">
                        <ProgressCircle.Root size="24" tone="inherit" className="sheet-saving__spin" aria-label={t(`${L}.name-save-progress`)}>
                          <ProgressCircle.Track />
                          <ProgressCircle.Range />
                        </ProgressCircle.Root>
                        <span className="sheet-saving__text">{t(`${L}.name-save-progress`)}</span>
                      </span>
                    </ActionButton>
                  </span>
                ) : saveFailed ? (
                  <ActionButton variant="brandSolid" size="large" className="full" data-testid="name-save-retry" onClick={() => void complete()}>
                    {t(`${L}.name-save-retry`)}
                  </ActionButton>
                ) : (
                  <ActionButton variant="brandSolid" size="large" className="full" disabled={!name.trim()} data-testid="name-confirm-start" onClick={() => void complete()}>
                    {context?.completeLabel ?? t(`${L}.complete`)}
                  </ActionButton>
                )}
              </div>
            </BottomSheet.Footer>
          </BottomSheet.Content>
        ) : null}

        {step === "linked" ? (
          <BottomSheet.Content className={authClass} data-testid="account-linked-sheet">
            {header(t(`${L}.account-linked-title`), t(`${L}.account-linked-description`, { method: providerName }), { iconFile: "my-profile" })}
            <BottomSheet.Footer>
              <div className="sheet-footer">
                <ActionButton variant="brandSolid" size="large" className="full" loading={busy} data-testid="account-linked-continue" onClick={() => void finish("link")}>
                  {t(`${L}.account-linked-continue`)}
                </ActionButton>
              </div>
            </BottomSheet.Footer>
          </BottomSheet.Content>
        ) : null}
      </BottomSheet.Positioner>
    </BottomSheet.Root>
  );
}
