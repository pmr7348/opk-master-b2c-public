// 시안용 임시 문구 — B안 / 스플래시 · 온보딩 · 로그인 시작 + 로그인 · 가입 시트 (버리는 코드). ?screen=splash|onboarding|login-start&state=…[&method=kakao|naver|apple|phone]
// 문구는 content.json(ux-writer 확정 값)을 그대로 옮겨 길이를 실제와 맞춘다 (v3 회차 1 수정)
// 3D 그래픽 파일이 아직 없으면(onError) 같은 크기의 자리 칸을 그린다 — 파일이 들어오면 그대로 바뀐다
import { useState, type ReactNode } from "react";
import { ActionButton, BottomSheet, Callout, Checkbox, Field, Icon, ProgressCircle, TextField } from "@seed-design/react";
import { IcCheck, IcPhone } from "../shared/icons";
import logo from "../assets/opk-master-logo.svg";

const qs = new URLSearchParams(location.search);
const stateParam = qs.get("state") ?? "default";
const methodParam = (["kakao", "naver", "apple", "phone"] as const).find((m) => m === qs.get("method")) ?? "kakao";

/** 진행 표시 — SEED ProgressCircle(24). ActionButton `loading` 은 글을 숨길 뿐 스피너를 그리지 않으므로(SEED 는 LoadingIndicator 로 따로 넣게 함) 버튼 안에 직접 넣는다. 색은 버튼 글색을 따른다 */
function Spin({ label }: { label: string }) {
  return (
    <ProgressCircle.Root size="24" tone="inherit" className="au-spin" aria-label={label}>
      <ProgressCircle.Track />
      <ProgressCircle.Range />
    </ProgressCircle.Root>
  );
}

const GFX = "/src/preview/shared/3d-v3";
/** 3D 그래픽 — 투명 PNG(512, 큰 변 448) · 장식 · 고정 정사각 칸 · contain. 파일 없으면 자리 칸 */
function Hero3d({ src, size, label }: { src: string; size: number; label: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className="au-hero au-hero--slot" style={{ width: size, height: size }} data-placeholder={label} aria-hidden="true" />
  ) : (
    <img className="au-hero" src={src} alt="" width={size} height={size} style={{ width: size, height: size }} onError={() => setFailed(true)} />
  );
}

/* ───────── 스플래시 ───────── */
export function SplashB() {
  const error = stateParam === "error";
  if (error) {
    /* ui-07 — 예외는 진입점과 관계없이 한 모양: 아이콘 96 → t10 제목 → 보조 → 아래 고정 [다시 시도] large (design-rules §20.3) */
    return (
      <div className="t-page tb au-exc-page" data-testid="splash">
        <div className="au-exc" data-testid="splash-error">
          <img className="au-hero" src={`${GFX}/status/network-error.png`} alt="" width={96} height={96} style={{ width: 96, height: 96 }} />
          <h1 className="t-h1">인터넷에 연결되지 않았어요</h1>
          <p className="t-lead">인터넷 연결을 확인하고 다시 시도해 주세요</p>
        </div>
        <div className="au-exc-bottom"><ActionButton variant="brandSolid" size="large" data-testid="retry-splash">다시 시도</ActionButton></div>
      </div>
    );
  }
  return (
    <div className="t-page tb au-splash" data-testid="splash">
      <img src={logo} alt="OPK" className="au-splash__logo" />
    </div>
  );
}

/* ───────── 온보딩 ───────── */
const slides = [
  { file: "onboard-price", title: "로그인 없이 예상 가격 확인", sub: "몇 가지만 고르면 예상 가격대를 바로 알려 드려요" },
  { file: "onboard-master", title: "OPK 교육을 이수한 기사님이 실측과 시공", sub: "집에 방문해 치수를 재고, 견적을 확인하면 시공까지 이어져요" },
  { file: "onboard-care", title: "진행 상황 알림과 A/S까지 안심", sub: "주문 상태를 앱에서 바로 확인하고, 시공이 끝난 뒤 고장은 A/S로 접수해요" },
] as const;

/** 진행 점 (Custom PageDots) — 현재만 길고 진녹 */
function PageDots({ current, total }: { current: number; total: number }) {
  return (
    <div className="au-dots" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={current + 1} aria-label={`${total}장 중 ${current + 1}장`} data-testid="onboarding-dots">
      {Array.from({ length: total }, (_, i) => <span key={i} className="au-dots__dot" data-current={i === current ? "" : undefined} />)}
    </div>
  );
}

export function OnboardingB() {
  const initial = stateParam === "page-3" ? 2 : stateParam === "page-2" ? 1 : 0;
  const [page, setPage] = useState(initial);
  const s = slides[page];
  const last = page === slides.length - 1;
  return (
    <div className="t-page tb au-onb" data-testid="onboarding">
      <header className="au-onb__bar">
        <ActionButton variant="ghost" size="medium" color="fg.neutralMuted" className="au-touch" data-testid="skip-onboarding">건너뛰기</ActionButton>
      </header>
      <main className="au-onb__main" aria-live="polite">
        <div className="au-onb__group">
          <div className="au-onb__gfx"><Hero3d key={s.file} src={`${GFX}/onboarding/${s.file}.png`} size={240} label={s.file} /></div>
          <div className="au-onb__text">
            <h1 className="t-h1 au-onb__title">{s.title}</h1>
            <p className="t-lead au-onb__sub">{s.sub}</p>
          </div>
          <PageDots current={page} total={slides.length} />
        </div>
      </main>
      <div className="t-bar au-onb__bottom">
        <ActionButton variant="brandSolid" size="large" data-testid={last ? "start-onboarding" : "next-onboarding"} onClick={() => setPage(Math.min(page + 1, slides.length - 1))}>
          {last ? "시작하기" : "다음"}
        </ActionButton>
      </div>
    </div>
  );
}

/* ───────── 로그인 · 가입 시트 공통 조각 ───────── */
type Provider = "kakao" | "naver" | "apple" | "phone";
// 공식 심볼 자리 — 실제 공식 파일로 교체 필요 (보고 참고). 아래는 모양만 비슷한 임시 도형
const Sym = ({ p }: { p: Provider }) => {
  const c = { width: 20, height: 20, viewBox: "0 0 24 24", "aria-hidden": true } as const;
  if (p === "kakao") return <svg {...c} fill="currentColor" data-symbol-placeholder=""><path d="M12 3C6.48 3 2 6.58 2 11c0 2.86 1.9 5.37 4.76 6.78l-.97 3.55c-.09.31.26.56.53.38L10.5 19.1c.49.06.99.1 1.5.1 5.52 0 10-3.58 10-8S17.52 3 12 3z" /></svg>;
  if (p === "naver") return <svg {...c} fill="currentColor" data-symbol-placeholder=""><path d="M5 4h5l4 6.6V4h5v16h-5l-4-6.6V20H5z" /></svg>;
  if (p === "apple") return <svg {...c} fill="currentColor" data-symbol-placeholder=""><path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.8-3.5.8-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.7zM14.2 5.7c.6-.8 1.1-1.8 1-2.9-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1 .1 2-.5 2.7-1.3z" /></svg>;
  return <IcPhone size={20} />;
};
const labels: Record<Provider, string> = { kakao: "카카오로 계속하기", naver: "네이버로 계속하기", apple: "Apple로 계속하기", phone: "휴대폰 번호로 계속하기" };
const providerName: Record<Provider, string> = { kakao: "카카오", naver: "네이버", apple: "Apple", phone: "휴대폰" };

/** 간편 로그인 버튼 (Custom SocialLoginButton) — SEED ActionButton large + 왼쪽 심볼 칸 + 가운데 글. 카카오만 공식 노랑(주), 나머지는 흰 면 + 얇은 선 */
/** lock: idle = 누를 수 있음 · busy = 방금 고른 방식(버튼 안 진행 표시 + 글) · locked = 같은 처리 중이라 잠김(모양은 같게 흐림 — 카카오 노랑도 함께) */
function SocialButton({ p, lock = "idle" }: { p: Provider; lock?: "idle" | "busy" | "locked" }) {
  const busy = lock === "busy";
  return (
    <ActionButton
      variant="neutralOutline" size="large" className="au-social" data-provider={p} data-testid={`login-${p}`}
      data-lock={lock === "idle" ? undefined : lock} aria-disabled={lock !== "idle" || undefined} tabIndex={lock === "idle" ? undefined : -1} loading={busy}
    >
      {busy ? (
        <span className="au-busy" data-testid="signing-progress"><Spin label="로그인하는 중" /><span className="au-busy__text">로그인하는 중</span></span>
      ) : (
        <>
          <span className="au-social__sym"><Sym p={p} /></span>
          <span className="au-social__label">{labels[p]}</span>
        </>
      )}
    </ActionButton>
  );
}

const IcClose = () => <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>;

type Step = { current: number; total: number; label: string };
function SheetHead({ title, description, icon, step }: { title: string; description?: string; icon?: string; step?: Step }) {
  return (
    <BottomSheet.Header className="au-sheet__head">
      <BottomSheet.Handle />
      <BottomSheet.CloseButton aria-label="닫기" data-testid="sheet-close"><Icon svg={<IcClose />} /></BottomSheet.CloseButton>
      {step ? (
        <div className="au-step" data-testid="signup-step-indicator">
          {step.total > 0 ? (
            <div className="au-step__bars" role="progressbar" aria-valuemin={1} aria-valuemax={step.total} aria-valuenow={step.current}>
              {Array.from({ length: step.total }, (_, i) => <span key={i} className="au-step__bar" data-on={i < step.current ? "" : undefined} />)}
            </div>
          ) : null}
          <span className="au-step__label">{step.label}</span>
        </div>
      ) : null}
      {icon ? <Hero3d src={`${GFX}/${icon}.png`} size={64} label={icon} /> : null}
      <BottomSheet.Title>{title}</BottomSheet.Title>
      {description ? <BottomSheet.Description>{description}</BottomSheet.Description> : null}
    </BottomSheet.Header>
  );
}

function Sheet({ testid, children }: { testid: string; children: ReactNode }) {
  return (
    <BottomSheet.Root open onOpenChange={() => {}}>
      <BottomSheet.Backdrop />
      <BottomSheet.Positioner>
        <BottomSheet.Content className="au-sheet" data-testid={testid}>{children}</BottomSheet.Content>
      </BottomSheet.Positioner>
    </BottomSheet.Root>
  );
}

const check = <Icon svg={<IcCheck size={16} />} />;

/* 휴대폰 번호 + 최소 동의 한 줄 (인증번호 받기 바로 위, 처음엔 비어 있음 · 체크 전 버튼 회색 + 이유 한 줄) */
function PhoneConsentSheet() {
  const [on, setOn] = useState(false);
  return (
    <Sheet testid="sms-verify-sheet">
      <SheetHead title="휴대폰 번호를 입력해 주세요" description="문자로 인증번호를 보내 드려요" step={{ current: 0, total: 0, label: "휴대폰 인증" }} />
      <BottomSheet.Body>
        <div className="au-sheet__body">
          <Field.Root>
            <Field.Label>휴대폰 번호</Field.Label>
            <TextField.Root size="large" variant="outline" defaultValue="010-1234-5678">
              <TextField.Input inputMode="numeric" placeholder="010-0000-0000" data-testid="sms-phone-input" />
            </TextField.Root>
          </Field.Root>
          <div className="au-consent">
            <Checkbox.Root size="large" checked={on} onCheckedChange={setOn} data-testid="sms-phone-consent">
              <Checkbox.HiddenInput />
              <Checkbox.Control><Checkbox.Indicator checked={check} /></Checkbox.Control>
              <Checkbox.Label>인증을 위한 번호 이용 동의</Checkbox.Label>
            </Checkbox.Root>
          </div>
        </div>
      </BottomSheet.Body>
      <BottomSheet.Footer>
        <div className="au-sheet__foot">
          {!on ? <p className="au-reason" data-testid="sms-consent-reason">동의하면 인증번호를 받을 수 있어요</p> : null}
          <ActionButton variant="brandSolid" size="large" disabled={!on} data-testid="sms-send-code">인증번호 받기</ActionButton>
        </div>
      </BottomSheet.Footer>
    </Sheet>
  );
}

/* 이름 확인 — 저장 중 / 실패 (같은 시트 컴포넌트, 상태만 다름) */
function NameSheet({ mode }: { mode: "saving" | "error" | "default" }) {
  return (
    <Sheet testid="signup-name-sheet">
      <SheetHead title="이름을 확인해 주세요" description={`${providerName[methodParam === "phone" ? "kakao" : methodParam]} 계정의 이름을 채워 뒀어요. 다르면 고쳐 주세요`} step={{ current: 3, total: 3, label: "이름 확인 3/3" }} />
      <BottomSheet.Body>
        <div className="au-sheet__body">
          <Field.Root>
            <Field.Label>이름</Field.Label>
            <TextField.Root size="large" variant="outline" defaultValue="김도현" readOnly={mode === "saving"} className={mode === "saving" ? "au-field--saving" : undefined}>
              <TextField.Input placeholder="이름을 입력해 주세요" data-testid="signup-name-input" />
            </TextField.Root>
          </Field.Root>
        </div>
      </BottomSheet.Body>
      <BottomSheet.Footer>
        <div className="au-sheet__foot">
          {mode === "error" ? (
            <Callout.Root tone="critical" data-testid="name-save-error">
              <Callout.Content><Callout.Description>저장하지 못했어요. 이름은 그대로 있으니 다시 시도해 주세요</Callout.Description></Callout.Content>
            </Callout.Root>
          ) : null}
          {mode === "error" ? (
            <ActionButton variant="brandSolid" size="large" data-testid="name-save-retry">다시 시도</ActionButton>
          ) : mode === "saving" ? (
            <span data-testid="name-save-progress" className="au-progress">
              <ActionButton variant="brandSolid" size="large" loading aria-disabled="true" tabIndex={-1}>
                <span className="au-busy"><Spin label="저장하는 중" /><span className="au-busy__text">저장하는 중</span></span>
              </ActionButton>
            </span>
          ) : (
            <ActionButton variant="brandSolid" size="large" data-testid="name-confirm-start">시작하기</ActionButton>
          )}
        </div>
      </BottomSheet.Footer>
    </Sheet>
  );
}

/* 이미 가입한 번호 — 계정 연결 안내 (완료 안내라 단계 표시 없음) */
function LinkedSheet() {
  return (
    <Sheet testid="account-linked-sheet">
      <SheetHead title="이미 가입한 번호예요" description="이 번호로 가입한 계정에 카카오 로그인을 연결했어요. 이름과 주문 내역은 그대로예요" icon="my-profile" />
      <BottomSheet.Footer>
        <div className="au-sheet__foot">
          <ActionButton variant="brandSolid" size="large" data-testid="account-linked-continue">계속하기</ActionButton>
        </div>
      </BottomSheet.Footer>
    </Sheet>
  );
}

/* ───────── 로그인 시작 ───────── */
export function LoginStartB() {
  const signing = stateParam === "signing-in";
  const error = stateParam === "error";
  return (
    <div className="t-page tb au-login" data-testid="login-start" data-error={error || undefined}>
      <main className="au-login__top">
        {/* 로그인 수정 라운드 — [3D 그래픽(옅은 진녹 원 위) → 로고 + 제목 한 덩어리] 를 위 칸 세로 가운데에 둔다 */}
        <div className="au-login__brand">
          <div className="au-login__gfx" data-testid="login-hero-wrap">
            <Hero3d src={`${GFX}/onboarding/login-hero.png`} size={error ? 112 : 224} label="login-hero" />
          </div>
          <div className="au-login__id">
            <img src={logo} alt="OPK" className="au-login__logo" />
            <h1 className="t-h1 au-login__title">중문 실측부터 시공까지 한 앱에서</h1>
          </div>
        </div>
      </main>
      <section className="au-login__actions" aria-label="간편 로그인">
        {error ? (
          <div className="au-login__error">
            <Callout.Root tone="critical" data-testid="login-error"><Callout.Content><Callout.Description>로그인하지 못했어요. 연결 상태를 확인하고 다시 시도하거나 다른 방법을 골라 주세요</Callout.Description></Callout.Content></Callout.Root>
            <ActionButton variant="brandSolid" size="large" data-testid="retry-login">다시 시도</ActionButton>
          </div>
        ) : null}
        <div className="au-login__buttons" aria-busy={signing || undefined}>
          {(["kakao", "naver", "apple", "phone"] as const).map((p) => <SocialButton key={p} p={p} lock={signing ? (p === methodParam ? "busy" : "locked") : "idle"} />)}
        </div>
        <ActionButton variant="ghost" size="medium" color="fg.neutralMuted" className="au-touch au-login__browse" data-testid="browse-around">둘러보기</ActionButton>
      </section>
      {stateParam === "phone-consent" ? <PhoneConsentSheet /> : null}
      {stateParam === "name-saving" ? <NameSheet mode="saving" /> : null}
      {stateParam === "name-save-error" ? <NameSheet mode="error" /> : null}
      {stateParam === "name-confirm" ? <NameSheet mode="default" /> : null}
      {stateParam === "account-linked" ? <LinkedSheet /> : null}
    </div>
  );
}
