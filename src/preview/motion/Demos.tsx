// 시안용 임시 문구 — 모션 데모 카드 모음 (버리는 코드). 실제 앱 컴포넌트·스타일을 가져다 쓰고 src/ 원본은 고치지 않는다.
// 모션 CSS 는 motion.css 에 [data-motion="on"] 범위로만 얹었다 — "모션 없음" = 지금 앱 그대로.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ActionButton, Icon, ProgressCircle, RadioGroup, RadioGroupField, Switch, Tabs } from "@seed-design/react";
import { AmountRows } from "../../components/custom/AmountRows/AmountRows.tsx";
import { ChatBubble } from "../../components/custom/ChatBubble/ChatBubble.tsx";
import { PageDots } from "../../components/custom/PageDots/PageDots.tsx";
import { QuestionProgress } from "../../components/custom/QuestionProgress/QuestionProgress.tsx";
import { SelectTile } from "../../components/custom/SelectTile/SelectTile.tsx";
import { StageProgress } from "../../components/custom/StageProgress/StageProgress.tsx";
import { StarRating } from "../../components/custom/StarRating/StarRating.tsx";
import { StepProgress, type StepState } from "../../components/custom/StepProgress/StepProgress.tsx";
import { IcCheck, IcCheckCircle, IcPhone } from "../../lib/icons.tsx";
import { Card } from "../../screens/_common/Card.tsx";
import { ErrorCallout } from "../../screens/_common/ErrorBlock.tsx";
import { AppSheet, ConfirmDialog, Icon3d, useToast } from "../../screens/_common/kit.tsx";
import { CardSkeleton, Processing } from "../../screens/_common/Loading.tsx";
import { useLater, useMotion } from "./frame.tsx";

const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

/** 높이를 밀어내며 펼치는 칸 — grid 행 보간 (motion.css .mo-expand) */
function Expand({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div className="mo-expand" data-open={open ? "" : undefined}>
      <div>{children}</div>
    </div>
  );
}

/** 안쪽 높이가 바뀔 때 바깥 높이를 보간 (시트 안 단계 전환) */
function HeightFx({ children }: { children: ReactNode }) {
  const inner = useRef<HTMLDivElement>(null);
  const [h, setH] = useState<number | undefined>();
  useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="mo-hwrap" style={{ height: h }}>
      <div ref={inner}>{children}</div>
    </div>
  );
}

/* ───────── 공통 ───────── */

export function D01() {
  return (
    <div className="mo-stack">
      <button type="button" className="mo-press-card">
        <b>카드 전체를 누르는 줄</b>
        <span className="mo-p">꾹 눌러 보세요</span>
      </button>
      <ActionButton variant="brandSolid" size="large">
        주 버튼
      </ActionButton>
      <ActionButton variant="neutralWeak" size="medium">
        보조 버튼
      </ActionButton>
    </div>
  );
}

export function D02() {
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState<"fwd" | "back">("fwd");
  const [n, setN] = useState(0);
  const go = (p: number, d: "fwd" | "back") => {
    setPage(p);
    setDir(d);
    setN((x) => x + 1);
  };
  return (
    <div className="mo-stack">
      <div className="mo-phone">
        <div key={n} className={`mo-screen mo-screen--${dir}`}>
          {page === 0 ? (
            <div className="mo-stack">
              <h4 className="mo-h">내 주문</h4>
              <Card title="진행 중">
                <p className="mo-p">중문 시공 · 실측 일정을 기다리고 있어요</p>
              </Card>
            </div>
          ) : (
            <div className="mo-stack">
              <h4 className="mo-h">주문 상세</h4>
              <Card title="지금 상태">
                <p className="mo-p">기사님이 방문 일정을 확인하고 있어요</p>
              </Card>
            </div>
          )}
        </div>
      </div>
      <div className="mo-row">
        <ActionButton variant="brandSolid" size="medium" disabled={page === 1} onClick={() => go(1, "fwd")}>
          앞으로 (상세)
        </ActionButton>
        <ActionButton variant="neutralWeak" size="medium" disabled={page === 0} onClick={() => go(0, "back")}>
          뒤로
        </ActionButton>
      </div>
    </div>
  );
}

export function D03() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mo-stack">
      <p className="mo-note">SEED BottomSheet 기본 — 열림 d6 · enter-expressive, 닫힘 d4 · exit. 따로 만들지 않는다.</p>
      <ActionButton variant="neutralWeak" size="medium" onClick={() => setOpen(true)}>
        시트 열기
      </ActionButton>
      <AppSheet
        open={open}
        onOpenChange={setOpen}
        testId="demo-sheet"
        title="시안용 시트 제목"
        description="시안용 임시 문구 — 아래에서 올라오는 시트예요"
        fit
        footer={
          <ActionButton variant="brandSolid" size="large" className="mo-fullbtn" onClick={() => setOpen(false)}>
            확인
          </ActionButton>
        }
      />
    </div>
  );
}

export function D04() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mo-stack">
      <p className="mo-note">SEED Dialog 기본 — 열림 d4 · enter-expressive, 닫힘 d2 · exit.</p>
      <ActionButton variant="neutralWeak" size="medium" onClick={() => setOpen(true)}>
        확인창 열기
      </ActionButton>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        testId="demo-dialog"
        title="시안용 확인창 제목"
        description="시안용 임시 문구 — 되돌릴 수 없는 일이에요"
        dismissLabel="돌아가기"
        confirmLabel="진행하기"
        onConfirm={() => setOpen(false)}
      />
    </div>
  );
}

export function D05() {
  const toast = useToast();
  return (
    <div className="mo-stack">
      <p className="mo-note">SEED Snackbar 기본 — 등장 d3 · enter, 퇴장 exit. 화면 아래에서 떠올랐다 사라져요.</p>
      <ActionButton variant="neutralWeak" size="medium" onClick={() => toast("시안용 임시 문구 — 저장했어요", "demo-toast")}>
        토스트 띄우기
      </ActionButton>
    </div>
  );
}

export function D06() {
  const later = useLater();
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    later(() => setLoaded(true), 1100);
  }, []);
  return loaded ? (
    <div className="mo-in-fade">
      <Card title="결제 내역">
        <AmountRows
          lines={[
            { label: "시공 대금", amount: won(1200000) },
            { label: "지갑 사용", amount: `- ${won(100000)}`, minus: true },
          ]}
          total={{ label: "결제 금액", amount: won(1100000) }}
        />
      </Card>
    </div>
  ) : (
    <CardSkeleton rows={3} />
  );
}

export function D07() {
  const later = useLater();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    later(() => setOpen(true), 500);
  }, []);
  return (
    <div className="mo-stack">
      <Expand open={open}>
        <ErrorCallout tone="warning" title="시안용 임시 문구 — 지갑 잔액이 모자라요" lines={["충전하거나 다른 방법으로 결제해 주세요"]} />
      </Expand>
      <Card title="결제 정보">
        <p className="mo-p">안내 박스가 열리면 아래 카드가 부드럽게 밀려 내려가요.</p>
      </Card>
      <ActionButton variant="neutralWeak" size="medium" onClick={() => setOpen((o) => !o)}>
        안내 {open ? "닫기" : "열기"}
      </ActionButton>
    </div>
  );
}

export function D08() {
  const later = useLater();
  const [n, setN] = useState(0);
  useEffect(() => {
    later(() => setN(1), 500);
  }, []);
  return (
    <div className="mo-stack">
      <div>
        <div key={n} className={n ? "mo-shake" : undefined}>
          <input className="mo-input" data-err={n ? "" : undefined} defaultValue="123456" aria-label="인증번호" inputMode="numeric" />
        </div>
        {n ? <p className="mo-err-msg">시안용 임시 문구 — 인증번호가 맞지 않아요</p> : null}
      </div>
      <ActionButton variant="brandSolid" size="large" onClick={() => setN((x) => x + 1)}>
        확인
      </ActionButton>
    </div>
  );
}

export function D09() {
  const later = useLater();
  const [st, setSt] = useState<"idle" | "busy" | "done">("idle");
  return (
    <div className="mo-stack">
      <p className="mo-note">SEED ActionButton loading 기본 — 처리 중 · 중복 누름 잠금.</p>
      <ActionButton
        variant="brandSolid"
        size="large"
        loading={st === "busy"}
        disabled={st === "done"}
        onClick={() => {
          setSt("busy");
          later(() => setSt("done"), 1400);
        }}
      >
        {st === "done" ? "결제했어요" : "결제하기"}
      </ActionButton>
      <div className="mo-row">
        <ProgressCircle.Root size="40" aria-label="처리 중">
          <ProgressCircle.Track />
          <ProgressCircle.Range />
        </ProgressCircle.Root>
        <span className="mo-p">버튼이 없는 처리 중 화면은 이 표시 + 한 줄</span>
      </div>
    </div>
  );
}

export function D10() {
  const [n, setN] = useState(1);
  return (
    <div className="mo-center">
      <div key={n} className="mo-in-pop mo-checkicon">
        <Icon svg={IcCheckCircle} size="x8" />
      </div>
      <p key={`t${n}`} className="mo-h mo-in-rise mo-d1">
        시안용 임시 문구 — 저장했어요
      </p>
      <ActionButton variant="neutralWeak" size="medium" onClick={() => setN((x) => x + 1)}>
        한 번 더
      </ActionButton>
    </div>
  );
}

function Balance({ value, tick }: { value: number; tick: number }) {
  const v = value; // 결정 D — 카운트업 안 씀: 금액은 끝값을 바로 보여 준다
  return (
    <p className="mo-big">
      <span key={tick} className="mo-flashnum" data-flash={tick ? "" : undefined}>
        {won(v)}
      </span>
    </p>
  );
}

export function D11() {
  const [bal, setBal] = useState(120000);
  const [tick, setTick] = useState(0);
  return (
    <div className="mo-stack">
      <Card title="충전금">
        <Balance value={bal} tick={tick} />
      </Card>
      <ActionButton
        variant="brandSolid"
        size="medium"
        onClick={() => {
          setBal((b) => b + 50000);
          setTick((x) => x + 1);
        }}
      >
        {won(50000)} 충전
      </ActionButton>
    </div>
  );
}

type Item = { id: number; title: string; date: string; amt: string; isNew?: boolean };
function HistRow({ item }: { item: Item }) {
  return (
    <div className="mo-hist" data-new={item.isNew ? "" : undefined}>
      <span>
        <span className="mo-hist__title">{item.title}</span>
        <span className="mo-hist__date">{item.date}</span>
      </span>
      <span className="mo-hist__amt">{item.amt}</span>
    </div>
  );
}
function NewRow({ item }: { item: Item }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
    return () => cancelAnimationFrame(r);
  }, []);
  return (
    <Expand open={open}>
      <HistRow item={item} />
    </Expand>
  );
}
function History({ items }: { items: Item[] }) {
  return (
    <div>
      {items.map((i) => (i.isNew ? <NewRow key={i.id} item={i} /> : <HistRow key={i.id} item={i} />))}
    </div>
  );
}
const BASE_HIST: Item[] = [
  { id: 1, title: "충전", date: "11.02", amt: `+${won(100000)}` },
  { id: 2, title: "결제 사용", date: "10.28", amt: `-${won(80000)}` },
  { id: 3, title: "충전", date: "10.20", amt: `+${won(50000)}` },
];

export function D12() {
  const [items, setItems] = useState<Item[]>(BASE_HIST);
  const next = useRef(10);
  return (
    <div className="mo-stack">
      <Card title="내역">
        <History items={items} />
      </Card>
      <ActionButton
        variant="neutralWeak"
        size="medium"
        onClick={() => {
          next.current += 1;
          setItems((l) => [{ id: next.current, title: "충전", date: "방금", amt: `+${won(50000)}`, isNew: true }, ...l]);
        }}
      >
        내역 한 줄 추가
      </ActionButton>
    </div>
  );
}

export function D13() {
  const [cur, setCur] = useState<0 | 1 | 2 | 3>(1);
  return (
    <div className="mo-stack">
      <Card title="처리 단계">
        <StageProgress steps={["접수", "확인 중", "처리 중", "결과"]} current={cur} />
      </Card>
      <ActionButton variant="brandSolid" size="medium" disabled={cur === 3} onClick={() => setCur((c) => (Math.min(3, c + 1) as 0 | 1 | 2 | 3))}>
        다음 단계로
      </ActionButton>
    </div>
  );
}

export function D15() {
  const [tab, setTab] = useState("active");
  const rows = tab === "active" ? ["중문 시공 · 실측 예약", "A/S 접수 · 확인 중"] : ["중문 시공 · 완료", "후기 작성 완료"];
  return (
    <div className="mo-stack">
      <Tabs.Root value={tab} onValueChange={(v: string) => setTab(v)} className="ordertabs">
        <Tabs.List>
          <Tabs.Trigger value="active">진행 중</Tabs.Trigger>
          <Tabs.Trigger value="finished">끝난 주문</Tabs.Trigger>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>
      <div key={tab} className="mo-stack mo-in-rise">
        {rows.map((r) => (
          <Card key={r}>
            <p className="mo-p">{r}</p>
          </Card>
        ))}
      </div>
      <p className="mo-note">탭 아래 막대 이동은 SEED Tabs 기본(d4) — 목록 교체 부분만 새로 얹은 모션이에요.</p>
    </div>
  );
}

export function D16() {
  const [door, setDoor] = useState("");
  const [opt, setOpt] = useState("");
  return (
    <div className="mo-stack">
      <RadioGroupField.Root value={door} onValueChange={setDoor}>
        <RadioGroup.Root className="tile-grid" aria-label="도어 종류">
          <SelectTile layout="choice" value="perfect-sliding" iconId="perfect-sliding" title="맞춤 슬라이딩" />
          <SelectTile layout="choice" value="swing" iconId="swing" title="스윙" />
        </RadioGroup.Root>
      </RadioGroupField.Root>
      <div className="mo-white">
        <RadioGroupField.Root value={opt} onValueChange={setOpt}>
          <RadioGroup.Root className="tile-grid" aria-label="옵션">
            <SelectTile layout="option" surface="on-sheet" value="a" title="1개 문" />
            <SelectTile layout="option" surface="on-sheet" value="b" title="2개 문" />
          </RadioGroup.Root>
        </RadioGroupField.Root>
      </div>
    </div>
  );
}

export function D17() {
  const toast = useToast();
  const [benefit, setBenefit] = useState(true);
  const [shake, setShake] = useState(false);
  return (
    <div className="mo-white">
      <Switch.Root className="setrow" size="24" checked={benefit} onCheckedChange={setBenefit}>
        <span className="setrow__text">
          <span className="setrow__title">혜택 알림</span>
        </span>
        <Switch.HiddenInput aria-label="혜택 알림" />
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
      </Switch.Root>
      <div className={shake ? "mo-shake" : undefined} onAnimationEnd={() => setShake(false)}>
        <Switch.Root
          className="setrow"
          size="24"
          checked
          onCheckedChange={() => {
            setShake(true);
            toast("시안용 임시 문구 — 주문 알림은 끌 수 없어요", "demo-locked-toast");
          }}
        >
          <span className="setrow__text">
            <span className="setrow__title">주문 진행 알림 (잠김)</span>
          </span>
          <Switch.HiddenInput aria-label="주문 진행 알림" aria-readonly="true" />
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
        </Switch.Root>
      </div>
    </div>
  );
}

/* ───────── 시작 ───────── */

export function D20() {
  const later = useLater();
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    later(() => setPhase(1), 1500);
  }, []);
  return (
    <div className="mo-phone">
      {phase === 0 ? (
        <div className="mo-splash">
          <img className="mo-in-pop" src="/src/preview/assets/opk-master-logo.svg" alt="" />
        </div>
      ) : (
        <div className="mo-screen mo-in-fade">
          <div className="mo-stack">
            <h4 className="mo-h">홈</h4>
            <Card title="진행 중인 주문">
              <p className="mo-p">로고가 먼저 자리 잡고, 홈이 부드럽게 이어져요</p>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

const SLIDES = [
  ["onboard-price", "시안용 임시 문구 — 가격을 먼저 알려드려요"],
  ["onboard-master", "시안용 임시 문구 — 검증된 기사님이 와요"],
  ["onboard-care", "시안용 임시 문구 — 끝난 뒤에도 책임져요"],
] as const;
export function D21() {
  const [i, setI] = useState(0);
  return (
    <div className="mo-white mo-stack">
      <div key={i} className="mo-onb">
        <img className="mo-onb__img" src={`/assets/3d-icon-gpt/onboarding/${SLIDES[i][0]}.png`} alt="" />
        <p className="mo-h mo-onb__txt">{SLIDES[i][1]}</p>
      </div>
      <PageDots current={i} total={3} label="온보딩 진행" />
      <ActionButton variant="brandSolid" size="large" className="mo-fullbtn" onClick={() => setI((x) => (x + 1) % 3)}>
        다음
      </ActionButton>
    </div>
  );
}

export function D23() {
  const on = useMotion();
  const [open, setOpen] = useState(false);
  const [s, setS] = useState(0);
  const titles = ["휴대폰 번호", "인증번호", "이름과 약관"];
  return (
    <div className="mo-stack">
      <ActionButton
        variant="neutralWeak"
        size="medium"
        onClick={() => {
          setS(0);
          setOpen(true);
        }}
      >
        가입 시트 열기
      </ActionButton>
      <AppSheet
        open={open}
        onOpenChange={setOpen}
        testId="demo-login-sheet"
        title={titles[s]}
        footer={
          <ActionButton variant="brandSolid" size="large" className="mo-fullbtn" onClick={() => (s < 2 ? setS(s + 1) : setOpen(false))}>
            {s < 2 ? "다음" : "완료"}
          </ActionButton>
        }
      >
        <div data-motion={on ? "on" : "off"}>
          <HeightFx>
            <div key={s} className="mo-sheetbody mo-screen--fwd">
              <input className="mo-input" aria-label={titles[s]} defaultValue={s === 0 ? "010-1234-5678" : s === 1 ? "123456" : "홍길동"} />
              {s === 1 ? <p className="mo-p">시안용 임시 문구 — 문자로 받은 번호를 넣어 주세요</p> : null}
              {s === 2 ? (
                <>
                  <p className="mo-p">시안용 임시 문구 — 이용약관에 동의해요</p>
                  <p className="mo-p">시안용 임시 문구 — 개인정보 수집에 동의해요</p>
                  <p className="mo-p">시안용 임시 문구 — 이 단계는 앞 단계보다 길어서 시트 높이가 같이 늘어나요</p>
                </>
              ) : null}
            </div>
          </HeightFx>
        </div>
      </AppSheet>
    </div>
  );
}

/* ───────── 의뢰 ───────── */

export function D24() {
  const [q, setQ] = useState(1);
  const [dir, setDir] = useState<"fwd" | "back">("fwd");
  const [v, setV] = useState("");
  const go = (nq: number, d: "fwd" | "back") => {
    setQ(nq);
    setDir(d);
    setV("");
  };
  return (
    <div className="mo-stack">
      <div className="mo-phone">
        <QuestionProgress current={q} total={4} label="질문 진행" />
        <div key={q} className={`mo-screen mo-screen--${dir}`}>
          <div className="mo-stack">
            <h4 className="mo-h">시안용 임시 문구 — 질문 {q}</h4>
            <div className="mo-white">
              <RadioGroupField.Root value={v} onValueChange={setV}>
                <RadioGroup.Root className="tile-grid" aria-label={`질문 ${q}`}>
                  <SelectTile layout="option" surface="on-sheet" value="a" title="보기 A" />
                  <SelectTile layout="option" surface="on-sheet" value="b" title="보기 B" />
                </RadioGroup.Root>
              </RadioGroupField.Root>
            </div>
          </div>
        </div>
      </div>
      <div className="mo-row">
        <ActionButton variant="neutralWeak" size="medium" disabled={q === 1} onClick={() => go(q - 1, "back")}>
          이전
        </ActionButton>
        <ActionButton variant="brandSolid" size="medium" disabled={q === 4} onClick={() => go(q + 1, "fwd")}>
          다음
        </ActionButton>
      </div>
    </div>
  );
}

function PriceRange() {
  const lo = 680000; // 결정 D — 끝값을 바로 보여 준다
  const hi = 920000;
  return (
    <p className="mo-big">
      {won(lo)}
      <br />~ {won(hi)}
    </p>
  );
}
export function D25() {
  const later = useLater();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    later(() => setReady(true), 1300);
  }, []);
  return ready ? (
    <div className="mo-in-pop">
      <Card title="예상 가격대">
        <PriceRange />
      </Card>
    </div>
  ) : (
    <Processing message="시안용 임시 문구 — 계산하고 있어요" caption="잠시만 기다려 주세요" testId="demo-processing" messageTestId="demo-processing-msg" />
  );
}

export function D26() {
  const [done, setDone] = useState(false);
  return (
    <div className="mo-stack">
      <div className="mo-areabox" data-done={done ? "" : undefined}>
        {done ? (
          <>
            <span className="mo-in-pop mo-checkicon">
              <Icon svg={IcCheckCircle} size="x6" />
            </span>
            <span className="mo-in-fade">시안용 임시 문구 — 알림 신청을 마쳤어요</span>
          </>
        ) : (
          <span>시안용 임시 문구 — 아직 이 지역은 서비스하지 않아요</span>
        )}
      </div>
      <ActionButton variant={done ? "neutralWeak" : "brandSolid"} size="large" onClick={() => setDone((d) => !d)}>
        {done ? "주소 다시 입력" : "알림 받기"}
      </ActionButton>
    </div>
  );
}

/* ───────── 주문 ───────── */

const STATUS = [
  { icon: "production", title: "제품을 만들고 있어요", sub: "시안용 임시 문구 — 도착까지 며칠 걸려요", cur: 1 },
  { icon: "install", title: "시공하고 있어요", sub: "시안용 임시 문구 — 기사님이 현장에 있어요", cur: 2 },
  { icon: "confirm", title: "완료를 확인해 주세요", sub: "시안용 임시 문구 — 사진을 보고 확인해요", cur: 3 },
] as const;
export function D27() {
  const [i, setI] = useState(0);
  const st = STATUS[i];
  const steps = ["결제", "제작", "시공", "확인", "완료"].map((label, k) => ({ label, state: (k < st.cur ? "done" : k === st.cur ? "current" : "todo") as StepState }));
  return (
    <div className="mo-stack">
      <Card>
        <div key={i} className="mo-center">
          <Icon3d status={st.icon} size={64} className="mo-in-pop" />
          <h4 className="mo-h mo-in-rise mo-d1">{st.title}</h4>
          <p className="mo-p mo-in-rise mo-d2">{st.sub}</p>
        </div>
      </Card>
      <Card>
        <StepProgress phase="build" title="시공 진행" steps={steps} />
      </Card>
      <ActionButton variant="brandSolid" size="medium" onClick={() => setI((x) => (x + 1) % STATUS.length)}>
        다음 상태 보기
      </ActionButton>
    </div>
  );
}

/* ───────── 완료·후기 ───────── */

export function D31() {
  const later = useLater();
  const [src, setSrc] = useState<string | undefined>();
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    later(() => setSrc(`/assets/photo/before-after/pair1-after.webp?t=${Date.now()}`), 900);
  }, []);
  return (
    <div className="mo-stack">
      <div className="mo-photo">{src ? <img src={src} alt="" data-loading={loaded ? undefined : ""} onLoad={() => setLoaded(true)} /> : null}</div>
      <p className="mo-note">사진이 늦게 도착해도 빈 칸 색 위에서 부드럽게 나타나요 (튀어나오지 않음).</p>
    </div>
  );
}

export function D32() {
  const [v, setV] = useState(0);
  return (
    <div className="mo-white">
      <StarRating value={v} onChange={setV} labels={["별로예요", "아쉬워요", "보통이에요", "좋아요", "최고예요"]} groupLabel="시안용 임시 문구 — 별점을 남겨 주세요" />
    </div>
  );
}

const CONF = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2;
  const colors = ["var(--seed-color-bg-brand-solid)", "var(--seed-color-palette-yellow-300)", "var(--seed-color-palette-blue-300)", "var(--seed-color-bg-brand-weak-pressed)"];
  return { dx: `${Math.round(Math.cos(a) * 68)}px`, dy: `${Math.round(Math.sin(a) * 50)}px`, c: colors[i % colors.length] };
});
export function D33() {
  return (
    <div className="mo-center">
      <div className="mo-celebrate">
        {CONF.map((p, i) => (
          <span key={i} className="mo-confetti" style={{ "--dx": p.dx, "--dy": p.dy, "--c": p.c } as CSSProperties} />
        ))}
        <Icon3d status="celebrate" size={96} className="mo-in-celebrate" />
      </div>
      <h4 className="mo-h mo-in-rise mo-d2">시안용 임시 문구 — 시공이 끝났어요</h4>
      <p className="mo-note">한 번만 터지고 멈춰요. 이 순간만 쓰고, 다른 화면에서는 반복하지 않아요.</p>
    </div>
  );
}

/* ───────── 채팅 · 통화 ───────── */

export function D35() {
  const [msgs, setMsgs] = useState<{ id: number; v: "mine" | "master"; t: string; init?: boolean }[]>([
    { id: 1, v: "master", t: "시안용 임시 문구 — 내일 오전에 방문해요", init: true },
    { id: 2, v: "mine", t: "네, 알겠어요", init: true },
  ]);
  const n = useRef(10);
  const add = (v: "mine" | "master", t: string) => {
    n.current += 1;
    setMsgs((l) => [...l, { id: n.current, v, t }]);
  };
  return (
    <div className="mo-stack">
      <div className="mo-chat">
        {msgs.map((m) => {
          const bubble = (
            <ChatBubble key={m.id} variant={m.v} name={m.v === "master" ? "기사님" : undefined} time="오전 10:00">
              {m.t}
            </ChatBubble>
          );
          return m.init ? (
            <div key={m.id} className="mo-init">
              {bubble}
            </div>
          ) : (
            bubble
          );
        })}
      </div>
      <div className="mo-row">
        <ActionButton variant="brandSolid" size="medium" onClick={() => add("mine", "시안용 임시 문구 — 확인했어요")}>
          내가 보내기
        </ActionButton>
        <ActionButton variant="neutralWeak" size="medium" onClick={() => add("master", "시안용 임시 문구 — 도착했어요")}>
          기사님 답장
        </ActionButton>
      </div>
    </div>
  );
}

export function D36() {
  const toast = useToast();
  const [warn, setWarn] = useState(0);
  const [text, setText] = useState("010-1234-5678 로 연락 주세요");
  return (
    <div className="mo-stack">
      <input key={warn} className="mo-compose" data-warn={warn ? "" : undefined} value={text} onChange={(e) => setText(e.target.value)} aria-label="메시지" />
      <ActionButton
        variant="brandSolid"
        size="medium"
        onClick={() => {
          setWarn((x) => x + 1);
          toast("시안용 임시 문구 — 번호는 안심번호로 이용해 주세요", "demo-number-toast");
        }}
      >
        보내기
      </ActionButton>
    </div>
  );
}

export function D38() {
  const [connected, setConnected] = useState(false);
  return (
    <div className="mo-center">
      <div className="mo-call">
        {connected ? null : (
          <>
            <i className="mo-call__ring" />
            <i className="mo-call__ring" />
          </>
        )}
        <div className="mo-call__core">
          {connected ? (
            <span className="mo-in-pop">
              <Icon svg={IcCheck} size="x8" />
            </span>
          ) : (
            <Icon svg={IcPhone} size="x8" />
          )}
        </div>
      </div>
      <p className="mo-h">{connected ? "시안용 임시 문구 — 연결됐어요" : "시안용 임시 문구 — 연결하고 있어요"}</p>
      <ActionButton variant="neutralWeak" size="medium" onClick={() => setConnected((c) => !c)}>
        {connected ? "다시 연결" : "연결됐다고 가정"}
      </ActionButton>
    </div>
  );
}

/* ───────── 지갑 · 오류 ───────── */

export function D39() {
  const [bal, setBal] = useState(120000);
  const [tick, setTick] = useState(0);
  const [items, setItems] = useState<Item[]>(BASE_HIST);
  const next = useRef(20);
  return (
    <div className="mo-stack">
      <Card title="충전금">
        <Balance value={bal} tick={tick} />
      </Card>
      <ActionButton
        variant="brandSolid"
        size="medium"
        onClick={() => {
          next.current += 1;
          setBal((b) => b + 50000);
          setTick((x) => x + 1);
          setItems((l) => [{ id: next.current, title: "충전", date: "방금", amt: `+${won(50000)}`, isNew: true }, ...l]);
        }}
      >
        {won(50000)} 충전 완료로 가정
      </ActionButton>
      <Card title="내역">
        <History items={items} />
      </Card>
    </div>
  );
}

export function D43() {
  return (
    <div className="mo-stack">
      <div className="mo-center">
        <Icon3d status="network-error" size={64} className="mo-in-pop" />
        <h4 className="mo-h mo-in-rise mo-d1">시안용 임시 문구 — 연결이 잠시 끊겼어요</h4>
      </div>
      <div className="mo-in-rise mo-d2">
        <ErrorCallout lines={["시안용 임시 문구 — 입력한 내용은 그대로 있어요"]} />
      </div>
      <ActionButton variant="brandSolid" size="large">
        다시 시도
      </ActionButton>
    </div>
  );
}

/* ───────── Blender 제작 예정 (정지 이미지만) ───────── */

export function BlenderStill({ id, name, src, note }: { id: string; name: string; src: string; note: string }) {
  return (
    <section className="mo-card" id={id} data-testid={`card-${id}`}>
      <div className="mo-card__meta">
        <span className="mo-id">{id}</span>
        <span className="mo-prio">Blender 제작 예정</span>
      </div>
      <h3>{name}</h3>
      <div className="mo-bl">
        <img src={src} alt="" />
        <p className="mo-card__desc">{note}</p>
      </div>
    </section>
  );
}

/* ───────── 제외 표시 (사용자 결정 2026-11-09 — 이번 구현 범위 밖) ───────── */

export function ExcludedCard({ id, name, reason }: { id: string; name: string; reason: string }) {
  return (
    <section className="mo-card mo-card--off" id={id} data-testid={`card-${id}`}>
      <div className="mo-card__meta">
        <span className="mo-id">{id}</span>
        <span className="mo-prio">제외</span>
      </div>
      <h3>{name}</h3>
      <p className="mo-card__desc">{reason}</p>
    </section>
  );
}

/* ───────── 제외 표시 (사용자 결정 2026-11-09 — 이번 구현 범위 밖) ───────── */

export function ExcludedCard({ id, name, reason }: { id: string; name: string; reason: string }) {
  return (
    <section className="mo-card mo-card--off" id={id} data-testid={`card-${id}`}>
      <div className="mo-card__meta">
        <span className="mo-id">{id}</span>
        <span className="mo-prio">제외</span>
      </div>
      <h3>{name}</h3>
      <p className="mo-card__desc">{reason}</p>
    </section>
  );
}
