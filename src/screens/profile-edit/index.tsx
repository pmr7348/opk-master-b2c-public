import { useRef, useState } from "react";
import { ActionButton, Field, Icon, Skeleton, TextField } from "@seed-design/react";
import { api, ApiError } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { phoneLabel, remaining } from "../../lib/format.ts";
import { IcChevron } from "../../lib/icons.tsx";
import { goBack, navigate } from "../../lib/router.ts";
import type { ProfileData } from "../../lib/types.ts";
import { useLeaveAfter } from "../../lib/useLeaveAfter.ts";
import { useResource } from "../../lib/useResource.ts";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";
import { Card } from "../_common/Card.tsx";
import { ErrorScreen } from "../_common/ErrorBlock.tsx";
import { AppSheet, ConfirmDialog, Hero, useToast } from "../_common/kit.tsx";
import { Bar, HeroSkeleton, LoadingMessage } from "../_common/Loading.tsx";
import { useRequestAction } from "../_common/useRequestAction.ts";

const S = "screens.profile-edit";
const digits = (v: string) => v.replace(/\D/g, "");

export default function ProfileEdit() {
  const { resource, retry } = useResource<ProfileData>("/api/profile");
  const bar = <AppBar onBack={() => goBack("my")} />;
  if (resource.status === "loading") {
    return (
      <div className="page">
        {bar}
        <main className="main" data-testid="profile-loading">
          {/* 실제 배치 그대로(§20.3 ui-13): 머리(아이콘 + 제목 · 배지 · 보조 줄 없음) → 입력 카드(이름 · 휴대폰 + 안내 · 주소) → 하단 행동 영역 */}
          <HeroSkeleton badge={false} sub={false} />
          <div className="cards">
            <div className="card" aria-hidden="true">
              <div className="form">
                {[0, 1, 2].map((i) => (
                  <div className="skel-field" key={i}>
                    <Bar w={2} lh="t5" />
                    <Skeleton className="skel-full" height="x13" radius="16" tone="neutral" />
                    {i === 1 ? <Bar w={5} lh="t4" /> : null}
                  </div>
                ))}
              </div>
            </div>
            <LoadingMessage text={t(`${S}.loading.loading-message`)} />
          </div>
        </main>
        <BottomActionArea>
          <Skeleton className="skel-full" height="x13" radius="16" tone="neutral" />
        </BottomActionArea>
      </div>
    );
  }
  if (resource.status === "error") {
    return <ErrorScreen bar={bar} title={t(`${S}.error.exception-title`)} callout={t(`${S}.error.error-callout`)} retryLabel={t(`${S}.error.retry`)} onRetry={retry} testId="retry" />;
  }
  return <Editor data={resource.data} />;
}

function Editor({ data }: { data: ProfileData }) {
  const [phase, setPhase] = useState(data.phase);
  const [name, setName] = useState(data.name);
  const [phone, setPhone] = useState(digits(phase === "reauth" ? (data.newPhone ?? data.phone) : data.phone));
  const [address, setAddress] = useState(data.address);
  const [leaveOpen, setLeaveOpen] = useState(false);
  const [addrOpen, setAddrOpen] = useState(false);
  const [options, setOptions] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  // 주소를 다시 고르면 예전 상세 주소(동 · 호)는 새 주소에 맞지 않아 비운다
  const [addressDetail, setAddressDetail] = useState(data.addressDetail);
  // 주소를 다시 고른 뒤에만 상세 주소 입력 칸을 보인다
  const [picked, setPicked] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const toast = useToast();
  useLeaveAfter(leaving, () => void navigate("my"));

  // 저장하면 저장한 값이 새 처음 값이 된다 — 바뀐 값이 있을 때만 [저장하기] 활성
  const [saved, setSaved] = useState({ name: data.name, address: data.address, addressDetail: data.addressDetail });
  const origPhone = digits(data.phone);
  const phoneChanged = digits(phone) !== origPhone;
  const dirty = name !== saved.name || address !== saved.address || addressDetail !== saved.addressDetail || phoneChanged;

  const saveAction = useRequestAction(async () => {
    await api("/api/profile", { method: "POST", body: { name, address, addressDetail } });
    setSaved({ name, address, addressDetail });
    toast(t(`${S}.default.profile-saved-toast`), "profile-saved-toast");
    setLeaving(true);
  });
  const busy = saveAction.busy;
  const save = () => {
    if (phoneChanged) {
      setPhase("reauth");
      return;
    }
    return saveAction.run();
  };
  const searchAddress = async (q: string) => {
    setQuery(q);
    setOptions(await api<string[]>(`/api/addresses?q=${encodeURIComponent(q)}`));
  };

  if (phase === "reauth") {
    return (
      <Reauth
        phone={phone}
        onPhone={(v) => setPhone(v)}
        onBack={() => {
          setPhone(origPhone);
          setPhase("default");
        }}
        // 인증을 마치면 바뀐 번호까지 함께 저장한다 (실패하면 기존 번호 그대로 — Reauth 가 안내)
        onDone={async () => {
          await api("/api/profile", { method: "POST", body: { name, address, addressDetail, phone: digits(phone) } });
          await navigate("my");
        }}
      />
    );
  }

  return (
    <div className="page">
      <AppBar onBack={() => (dirty ? setLeaveOpen(true) : goBack("my"))} />
      <main className="main">
        <Hero file="my-profile" title={t(`${S}.default.state-title`)} />
        <div className="cards">
          <Card testId="profile-form" label={t(`${S}.default.state-title`)}>
            <div className="form">
              <Field.Root>
                <Field.Label>{t(`${S}.default.name-label`)}</Field.Label>
                <TextField.Root size="large" variant="outline" value={name} onValueChange={setName}>
                  <TextField.Input data-testid="name-input" />
                </TextField.Root>
              </Field.Root>
              <Field.Root>
                <Field.Label>{t(`${S}.default.phone-label`)}</Field.Label>
                <TextField.Root size="large" variant="outline" value={phoneLabel(phone)} onValueChange={(v: string) => setPhone(digits(v))}>
                  <TextField.Input inputMode="numeric" data-testid="phone-input" />
                </TextField.Root>
                <Field.Description>{t(`${S}.default.phone-change-hint`)}</Field.Description>
              </Field.Root>
              <div>
                <p className="field-label">{t(`${S}.default.address-label`)}</p>
                <button type="button" className="addressfield" data-testid="address-search-open" onClick={() => void (setAddrOpen(true), searchAddress(""))}>
                  {/* LQ-023 — 값이 있으면 주소 글 + 화살표만(「주소 검색」 글자가 칸을 먹어 360 에서 두 줄이 되던 것), 값이 없을 때만 placeholder 자리에 「주소 검색」 */}
                  <span className="addressfield__text">
                    {address ? <span>{address}</span> : <span className="addressfield__placeholder">{t(`${S}.default.address-search`)}</span>}
                    {address && addressDetail ? <span className="metaline">{addressDetail}</span> : null}
                  </span>
                  <span className="menurow__chev" aria-hidden="true">
                    <Icon svg={IcChevron} size="x5" />
                  </span>
                </button>
              </div>
              {picked ? (
                <Field.Root>
                  <Field.Label>{t(`${S}.default.address-detail-label`)}</Field.Label>
                  <TextField.Root size="large" variant="outline" value={addressDetail} onValueChange={setAddressDetail}>
                    <TextField.Input placeholder={t(`${S}.default.address-detail-placeholder`)} data-testid="address-detail-input" />
                  </TextField.Root>
                  <Field.Description>{t(`${S}.default.address-detail-hint`)}</Field.Description>
                </Field.Root>
              ) : null}
            </div>
          </Card>
        </div>
      </main>

      <BottomActionArea>
        {!dirty ? <p className="bottom-action-area__hint">{t(`${S}.default.save-profile-hint`)}</p> : null}
        <ActionButton variant="brandSolid" size="large" className="full" disabled={!dirty || !name.trim()} loading={busy} data-testid="save-profile" onClick={() => void save()}>
          {t(`${S}.default.save-profile`)}
        </ActionButton>
      </BottomActionArea>

      <AppSheet open={addrOpen} onOpenChange={setAddrOpen} testId="address-search-sheet" title={t(`${S}.default.address-search-sheet-title`)}>
        <TextField.Root size="large" variant="outline" value={query} onValueChange={(v: string) => void searchAddress(v)}>
          <TextField.Input aria-label={t(`${S}.default.address-label`)} placeholder={t(`${S}.default.address-search`)} data-testid="address-query-input" />
        </TextField.Root>
        <ul className="addresslist" data-testid="address-results">
          {options.map((o, i) => (
            <li key={o}>
              <button
                type="button"
                className="addresslist__item"
                data-testid={i === 0 ? "address-option-first" : `address-option-${i}`}
                onClick={() => {
                  if (o !== address) setAddressDetail("");
                  setAddress(o);
                  setPicked(true);
                  setAddrOpen(false);
                }}
              >
                {o}
              </button>
            </li>
          ))}
        </ul>
      </AppSheet>

      <ConfirmDialog
        open={leaveOpen}
        onOpenChange={setLeaveOpen}
        testId="profile-leave-dialog"
        title={t(`${S}.default.profile-leave-dialog-title`)}
        description={t(`${S}.default.profile-leave-dialog-description`)}
        dismissLabel={t(`${S}.default.profile-leave-dialog-dismiss`)}
        confirmLabel={t(`${S}.default.profile-leave-dialog-confirm`)}
        onConfirm={() => goBack("my")}
      />
    </div>
  );
}

/* ───────── 번호 재인증 ───────── */
function Reauth({ phone, onPhone, onBack, onDone }: { phone: string; onPhone: (v: string) => void; onBack: () => void; onDone: () => Promise<void> }) {
  const [code, setCode] = useState("");
  const [help, setHelp] = useState(false);
  const [busy, setBusy] = useState(false);
  const toast = useToast();

  const inFlight = useRef(false);
  const verify = async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    try {
      try {
        await api("/api/profile/verify", { method: "POST", body: { code } });
      } catch (e) {
        if (e instanceof ApiError) toast(t(`${S}.reauth.reauth-error-toast`), "reauth-error-toast");
        return;
      }
      // 인증은 됐지만 저장하지 못한 경우 — 기존 번호가 그대로라고 알린다
      try {
        await onDone();
      } catch {
        toast(t(`${S}.reauth.reauth-save-error-toast`), "reauth-save-error-toast");
      }
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  };

  return (
    <div className="page">
      <AppBar onBack={onBack} />
      <main className="main">
        <Hero status="sms" title={t(`${S}.reauth.state-title`)} />
        <div className="cards">
          <Card testId="reauth-form" label={t(`${S}.reauth.sms-code-label`)}>
            {/* LQ-022 — 항목 사이 x5(.form), 인증번호 칸 ↔ 타이머 안내는 같은 묶음 x2(.sheet-field) */}
            <div className="form">
              <Field.Root>
                <Field.Label>{t(`${S}.default.phone-label`)}</Field.Label>
                <TextField.Root size="large" variant="outline" value={phoneLabel(phone)} onValueChange={(v: string) => onPhone(digits(v))}>
                  <TextField.Input inputMode="numeric" data-testid="phone-input" />
                </TextField.Root>
              </Field.Root>
              <div className="sheet-field">
                <Field.Root>
                  <Field.Label>{t(`${S}.reauth.sms-code-label`)}</Field.Label>
                  <TextField.Root size="large" variant="outline" value={code} onValueChange={(v: string) => setCode(digits(v))}>
                    <TextField.Input inputMode="numeric" placeholder={t(`${S}.reauth.sms-code-placeholder`)} data-testid="reauth-code-input" />
                  </TextField.Root>
                </Field.Root>
                <p className="sheet-note sheet-note--small" data-testid="reauth-timer">
                  {t(`${S}.reauth.sms-timer`, { remaining: remaining(180) })}
                </p>
              </div>
            </div>
            <div className="reauth-links">
              <ActionButton variant="neutralWeak" size="medium" className="full" data-testid="sms-resend" onClick={() => setCode("")}>
                {t(`${S}.reauth.sms-resend`)}
              </ActionButton>
              <ActionButton variant="ghost" size="medium" color="fg.neutralMuted" data-testid="sms-help-link" onClick={() => setHelp((v) => !v)}>
                {t(`${S}.reauth.sms-help-link`)}
              </ActionButton>
            </div>
            {help ? (
              <p className="card__cap" data-testid="sms-help-description">
                {t(`${S}.reauth.sms-help-description`)}
              </p>
            ) : null}
          </Card>
        </div>
      </main>
      <BottomActionArea>
        <ActionButton variant="brandSolid" size="large" className="full" disabled={code.length < 6} loading={busy} data-testid="verify-phone-code" onClick={() => void verify()}>
          {t(`${S}.reauth.verify-phone-code`)}
        </ActionButton>
      </BottomActionArea>
    </div>
  );
}
