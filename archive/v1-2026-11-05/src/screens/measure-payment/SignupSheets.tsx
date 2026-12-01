import { useState } from "react";
import { ActionButton, Badge, BottomSheet, Checkbox, Field, Icon, TextField } from "@seed-design/react";
import { api, ApiError } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { phoneLabel, remaining } from "../../lib/format.ts";
import { IcCheck } from "../../lib/icons.tsx";
import { SheetHeader } from "../_common/SheetHeader.tsx";

const S = "screens.measure-payment.default";
type Step = "method" | "terms" | "phone" | "code" | "error" | "name";
type Method = "kakao" | "naver" | "apple" | "phone";
const REQUIRED = ["service", "privacy", "age"] as const;
const ALL = [...REQUIRED, "marketing"] as const;
type Term = (typeof ALL)[number];

type Props = { open: boolean; onClose: () => void; onDone: () => void };

/** 간편 가입 시트 — 방식 선택 → 약관 → 문자 인증(번호 · 인증번호 · 오류) → 이름 확인. 끝나면 onDone(결제 자동 이어짐) */
export function SignupSheets({ open, onClose, onDone }: Props) {
  const [step, setStep] = useState<Step>("method");
  const [method, setMethod] = useState<Method>("phone");
  const [agreed, setAgreed] = useState<Record<Term, boolean>>({ service: false, privacy: false, age: false, marketing: false });
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [expired, setExpired] = useState(false);
  const [name, setName] = useState("");
  const [nameTouched, setNameTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [remainingSec, setRemainingSec] = useState(0);

  const allAgreed = ALL.every((k) => agreed[k]);
  const requiredOk = REQUIRED.every((k) => agreed[k]);
  const toggleAll = (on: boolean) => setAgreed({ service: on, privacy: on, age: on, marketing: on });
  const term = (key: Term) => t(`${S}.terms-item-${key}`);

  const sendCode = async () => {
    setBusy(true);
    try {
      const sent = await api<{ remainingSec: number }>("/api/sms/send", { method: "POST", body: { phone } });
      setRemainingSec(sent.remainingSec);
      setCode("");
      setExpired(false);
      setStep("code");
    } finally {
      setBusy(false);
    }
  };
  const verify = async () => {
    setBusy(true);
    try {
      await api("/api/sms/verify", { method: "POST", body: { code } });
      setStep("name");
    } catch (e) {
      setExpired(e instanceof ApiError && e.status === 408);
      setStep("error");
    } finally {
      setBusy(false);
    }
  };
  const complete = async () => {
    setBusy(true);
    try {
      await api("/api/signup", { method: "POST", body: { name, method } });
      onDone();
    } finally {
      setBusy(false);
    }
  };

  const header = (title: string, description?: string, icon?: string) => <SheetHeader title={title} description={description} icon={icon} />;

  return (
    <BottomSheet.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <BottomSheet.Backdrop />
      <BottomSheet.Positioner>
        {step === "method" ? (
          <BottomSheet.Content className="sheet-opk" data-testid="signup-method-sheet">
            {header(t(`${S}.signup-method-sheet-title`), t(`${S}.signup-method-sheet-description`))}
            <BottomSheet.Body>
              <div className="sheet-body sheet-body--methods">
                {(["kakao", "naver", "apple", "phone"] as const).map((m) => (
                  <ActionButton
                    key={m}
                    variant="neutralWeak"
                    size="large"
                    className="full"
                    data-testid={`signup-method-${m}`}
                    onClick={() => {
                      setMethod(m);
                      setStep("terms");
                    }}
                  >
                    {t(`${S}.signup-method-${m}`)}
                  </ActionButton>
                ))}
              </div>
            </BottomSheet.Body>
          </BottomSheet.Content>
        ) : null}

        {step === "terms" ? (
          <BottomSheet.Content className="sheet-opk" data-testid="signup-terms-sheet">
            {header(t(`${S}.signup-terms-sheet-title`))}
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
                        <Badge tone={key === "marketing" ? "neutral" : "brand"} variant="weak" size="medium">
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
                <p className="sheet-note">{t(`${S}.terms-required-hint`)}</p>
              </div>
            </BottomSheet.Body>
            <BottomSheet.Footer>
              <ActionButton
                variant="brandSolid"
                size="large"
                className="full"
                disabled={!requiredOk}
                data-testid="terms-next"
                onClick={() => setStep(method === "phone" ? "phone" : "name")}
              >
                {t(`${S}.terms-next`)}
              </ActionButton>
            </BottomSheet.Footer>
          </BottomSheet.Content>
        ) : null}

        {step === "phone" ? (
          <BottomSheet.Content className="sheet-opk" data-testid="sms-verify-sheet">
            {header(t(`${S}.sms-verify-sheet-title`), t(`${S}.sms-verify-sheet-description`), "sms")}
            <BottomSheet.Body>
              <div className="sheet-body">
                <Field.Root>
                  <Field.Label>{t(`${S}.sms-phone-label`)}</Field.Label>
                  <TextField.Root size="large" variant="outline" value={phone} onValueChange={setPhone}>
                    <TextField.Input inputMode="numeric" placeholder={t(`${S}.sms-phone-placeholder`)} data-testid="sms-phone-input" />
                  </TextField.Root>
                </Field.Root>
              </div>
            </BottomSheet.Body>
            <BottomSheet.Footer>
              <ActionButton variant="brandSolid" size="large" className="full" disabled={phone.replace(/\D/g, "").length < 10} loading={busy} data-testid="sms-send-code" onClick={sendCode}>
                {t(`${S}.sms-send-code`)}
              </ActionButton>
            </BottomSheet.Footer>
          </BottomSheet.Content>
        ) : null}

        {step === "code" ? (
          <BottomSheet.Content className="sheet-opk" data-testid="sms-code-sheet">
            {header(t(`${S}.sms-code-sheet-title`), t(`${S}.sms-code-sheet-description`), "sms")}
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
                  <ActionButton variant="neutralWeak" size="medium" className="full" loading={busy} data-testid="sms-resend" onClick={sendCode}>
                    {t(`${S}.sms-resend`)}
                  </ActionButton>
                </div>
              </div>
            </BottomSheet.Body>
            <BottomSheet.Footer>
              <ActionButton variant="brandSolid" size="large" className="full" disabled={code.length < 6} loading={busy} data-testid="sms-verify-submit" onClick={verify}>
                {t(`${S}.sms-verify-submit`)}
              </ActionButton>
            </BottomSheet.Footer>
          </BottomSheet.Content>
        ) : null}

        {step === "error" ? (
          <BottomSheet.Content className="sheet-opk" data-testid="sms-verify-error">
            {header(expired ? t(`${S}.sms-verify-expired-title`) : t(`${S}.sms-verify-error-title`), expired ? t(`${S}.sms-verify-expired-description`) : t(`${S}.sms-verify-error-description`))}
            <BottomSheet.Footer>
              <div className="sheet-footer">
                <ActionButton variant="brandSolid" size="large" className="full" data-testid="sms-retry-input" onClick={() => setStep("code")}>
                  {t(`${S}.sms-retry-input`)}
                </ActionButton>
                <ActionButton variant="neutralWeak" size="medium" className="full" loading={busy} data-testid="sms-resend" onClick={sendCode}>
                  {t(`${S}.sms-resend`)}
                </ActionButton>
              </div>
            </BottomSheet.Footer>
          </BottomSheet.Content>
        ) : null}

        {step === "name" ? (
          <BottomSheet.Content className="sheet-opk" data-testid="signup-name-sheet">
            {header(t(`${S}.signup-name-sheet-title`), t(`${S}.signup-name-sheet-description`))}
            <BottomSheet.Body>
              <div className="sheet-body">
                <Field.Root invalid={nameTouched && !name.trim()}>
                  <Field.Label>{t(`${S}.name-input-label`)}</Field.Label>
                  <TextField.Root size="large" variant="outline" value={name} onValueChange={(v) => { setName(v); setNameTouched(true); }}>
                    <TextField.Input placeholder={t(`${S}.name-input-placeholder`)} data-testid="name-input" />
                  </TextField.Root>
                  {nameTouched && !name.trim() ? <Field.ErrorMessage>{t(`${S}.name-input-error`)}</Field.ErrorMessage> : null}
                </Field.Root>
              </div>
            </BottomSheet.Body>
            <BottomSheet.Footer>
              <ActionButton variant="brandSolid" size="large" className="full" disabled={!name.trim()} loading={busy} data-testid="signup-complete" onClick={complete}>
                {t(`${S}.signup-complete`)}
              </ActionButton>
            </BottomSheet.Footer>
          </BottomSheet.Content>
        ) : null}
      </BottomSheet.Positioner>
    </BottomSheet.Root>
  );
}
