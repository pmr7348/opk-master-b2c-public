# 코드 리뷰 ② 화면 A (가격 알아보기 · 결제)

범위: `src/screens/measure-request` · `measure-payment` · `quote-checkout` · `home`(CaseDetailSheet 포함) · `case-list` · `login-start` · `onboarding` · `splash`. 판단에 필요한 만큼 `src/lib/*` · `src/screens/_common/*` · `src/mocks/scenarios.ts` · `design/03-rules/content.json` 을 함께 읽었다. 소스는 고치지 않았다(읽기 전용).

## 요약

- 발견 25건: 🔴 버그·위험 7 · 🟠 유지보수 큰 부담 10 · 🟡 개선 권장 8.
- **가장 위험한 곳은 결제 두 화면이다.** (1) 실측비 결제 버튼에 진행 중 잠금이 없어 두 번 누르면 결제 요청이 두 번 갈 수 있다. (2) "서버 상태가 processing/paying 이면 화면을 열자마자 결제 POST 를 다시 보낸다"는 시나리오용 코드가 실제 API 에 붙으면 중복 결제가 될 수 있다. (3) 견적 화면은 옵션 재계산이 실패하거나, 재계산 중에 채팅으로 갔다 돌아오면 **고른 옵션과 보이는 금액이 서로 어긋난다**. 그런데도 결제 버튼은 눌린다.
- 오류 처리 길이 빠진 곳이 여럿이다. 주소 확인 실패, 실측 요청 제출 실패, 견적 거절 실패, 둘러보기 실패에서 사용자에게 아무 안내도 보이지 않는다(일부는 처리되지 않은 Promise 거부로 끝난다).
- 금액 표기는 대부분 `won()`·`range()` 를 거친다. 미형식 숫자가 그대로 화면에 나오는 곳은 이번 범위에서 **찾지 못했다**. 다만 "3020000" 같은 버그가 다시 생기기 쉬운 구조가 남아 있다. 지갑 잔액 부족 블록이 3개 화면에 복사돼 있고, 화면마다 비활성 결제 버튼이 두 번씩 들어 있다. 실측비 30,000원도 한 화면에 4번 하드코딩돼 있다.
- 파일 크기: `measure-request/index.tsx` 625줄(이 중 `Flow` 함수 하나가 약 330줄), `quote-checkout/index.tsx` 592줄(`Checkout` 함수 하나가 약 510줄). 아래에 나눌 경계를 적었다.
- 화면 코드가 목(mock) 시나리오에 묶여 있다. 실제 API 에는 없을 `/api/login-start` · `/api/onboarding` 응답, `window.__HARNESS_CAPTURE__` 같은 캡처용 분기, UI 단계와 같은 이름의 서버 status 값이 화면 안에 들어 있다.

## 발견

| id | 심각도 | 위치 | 문제 | 왜 문제인가 | 제안 | 노력 |
|---|---|---|---|---|---|---|
| R2-01 | 🔴 | `measure-payment/index.tsx:90-94` (+`:301`) | `onPayClick` 이 `/api/session` 을 기다리는 동안 버튼이 잠기지 않는다. `PayBar` 에 `pending` 을 넘기지 않고, try/catch 도 없다 | 세션 응답 전에 두 번 누르면 `pay()` 가 두 번 불려 `POST /api/payments` 가 두 번 간다(중복 결제). 세션 조회가 실패하면 처리되지 않은 거부가 되고 화면은 아무 반응이 없다 | `const [checking,setChecking]` 또는 `useRef` 로 진행 중 잠금을 걸고 `PayBar pending={checking}` 으로 넘긴다. 세션 조회는 try/catch 로 감싸 실패하면 `failed` 상태나 토스트로 보낸다. 서버 쪽 멱등 키(idempotency key) 도 함께 둔다 | S |
| R2-02 | 🔴 | `quote-checkout/index.tsx:345-348`, `:413-417`, `:571` | [기사님께 물어보기]가 재계산 중에도 눌린다. 이때 `keep = { options(새 값), price(이전 값) }` 이 저장된다. 돌아오면 `kept` 로 복원하고 `phase="ready"` 가 되는데, 진행 중이던 재계산 응답은 화면이 언마운트되며 버려진다 | 돌아온 화면에서 옵션 칩은 새 값, 금액·결제 버튼 라벨은 이전 금액으로 **서로 어긋난다**. `pay()` 는 `options` 만 보내므로 실제 청구액과 화면 금액이 다를 수 있다 | (a) 재계산 중에는 ask-master 버튼을 잠근다. (b) `keep` 에는 options·agreed 만 저장하고, 돌아오면 가격을 다시 받아 온다(`recalc(kept.options)`). (c) 결제 요청에 `expectedTotal` 이나 `quoteVersion` 을 실어 서버가 금액이 같은지 검증하게 한다 | S–M |
| R2-03 | 🔴 | `quote-checkout/index.tsx:110-119`, `:339-344` | `choose()` 가 먼저 `setOptions(next)` 를 하고 `recalc` 가 실패하면 `catch { setPhase("ready") }` 로 끝난다. 옵션을 되돌리지 않고 안내도 없다 | 재계산이 실패하면 고른 옵션은 바뀌었는데 금액은 이전 값으로 남는다. 이 상태로 결제하면 서버는 새 옵션으로 청구한다(R2-02 와 같은 종류) | 실패하면 `setOptions(prev)` 로 되돌리고 오류 토스트를 띄운다. 옵션과 가격을 한 상태(`{options, price}`)로 묶어 함께만 바뀌게 하면 근본적으로 막힌다 | S |
| R2-04 | 🔴 | `measure-payment/index.tsx:84-88`, `quote-checkout/index.tsx:139-144` | 응답의 `payment.status === "processing"` 이나 `quote.status === "paying"` 이면 화면을 연 직후 `pay()` 가 **결제 POST 를 다시 보낸다**. 이건 `scenarios.ts:76,126` 의 loading·paying 캡처용으로 만든 길이다 | 실제 API 에서 "결제 처리 중" 상태는 이미 결제 요청이 나간 뒤라는 뜻이다. 재진입·새로고침마다 결제 요청이 다시 가서 중복 청구 위험이 있다. 시나리오 표현을 위한 코드가 돈이 오가는 경로에 들어와 있다 | 처리 중으로 열리면 POST 대신 **상태 조회(GET) 폴링**으로 결과를 기다리게 바꾼다. 캡처는 msw 에서 상태 조회 응답을 지연시키는 방식으로 표현한다. `recalculating` 도 같은 방식으로 바꾼다 | M |
| R2-05 | 🔴 | `measure-request/index.tsx:348-359` | 주소 확인 API 가 실패하면 `catch { setOutside(false) }` 만 한다. 오류 안내가 없다 | 사용자가 [다음]을 누르면 스피너가 돌다가 아무 일도 일어나지 않는다. 무엇이 잘못됐는지 알 수 없어 반복해서 누르게 된다 | 실패하면 그 자리에 `ErrorCallout` 이나 Snackbar(`common.toast.error-generic`)를 띄워 다시 시도하게 한다. 의미 없는 `setOutside(false)` 는 지운다 | S |
| R2-06 | 🔴 | `measure-request/index.tsx:426-434`, `quote-checkout/index.tsx:129-137`, `login-start/index.tsx:48-53`, `case-list/index.tsx:58-62` | `try/finally` 만 있고 `catch` 가 없다(제출·거절). 둘러보기는 try 자체가 없다. case-list `pick` 은 오류를 삼키고 그대로 뒤로 간다 | 실측 요청 제출이나 견적 거절이 실패하면 버튼 로딩만 풀리고 안내가 없다. 처리되지 않은 거부가 콘솔에 남는다. case-list 에서는 고른 도어가 저장되지 않았는데도 저장된 것처럼 돌아간다 | 공통 `useSubmit(fn, {onError})` 훅을 만든다. 진행 중 잠금, catch 시 토스트, 처리되지 않은 거부 방지를 한곳에서 맡긴다. 네 곳에 적용한다 | S |
| R2-07 | 🔴 | `measure-request/index.tsx:379`, `:155` (+`_common/PhotoPicker.tsx:17`) | `PhotoPicker` 가 비제어(uncontrolled)라 파일은 컴포넌트 안에만 있고 `answers` 에는 **개수(`photos: n`)만** 남는다. 그런데 `<main key={step}>` 때문에 단계를 오갈 때마다 다시 마운트된다 | 확인 단계에서 뒤로 가면 올린 사진이 사라진다. 그런데 확인 요약(`SummaryList.tsx:27`)에는 "사진 N장"이 계속 남아 실제와 어긋난다. 사진 파일 자체도 제출 body 에 실리지 않는다 | `onFilesChange` 로 받은 `File[]` 를 Flow 상태(또는 업로드 결과 id)로 끌어올리고, PhotoPicker 를 제어형(`value`)으로 만든다. 제출 때 업로드 id 를 함께 보낸다 | M |
| R2-08 | 🟠 | `measure-request/index.tsx:407`, `:415`, `:619`, `:620` | 실측비를 `won(30000)` 으로 4번 하드코딩했다. 같은 실측비를 결제 화면은 서버 `summary.fee` 로 보여 준다 | 실측비 정책이 바뀌면 요청 화면과 결제 화면이 서로 다른 금액을 보여 준다. 금액 상수가 화면 안에 흩어져 있다 | 실측비를 draft·estimate 응답에 `measureFee` 로 받는다. 받을 수 없다면 적어도 `lib/pricing.ts` 의 상수 하나로 모은다 | S |
| R2-09 | 🟠 | `measure-request/index.tsx:430` | 요청을 제출한 뒤 `navigate("measure-payment")` 에 `replaceWith` 가 없다 | 결제 화면에서 뒤로 가면(`measure-payment:26` `goBack`) 확인 단계로 돌아가 [실측 요청 보내기]를 다시 누를 수 있다. 같은 요청이 중복으로 생긴다 | `navigate("measure-payment", undefined, { replaceWith: "home" })` 로 바꾸거나, 서버에서 draft→order 전환을 멱등하게 만든다 | S |
| R2-10 | 🟠 | `measure-payment/index.tsx:223-288`, `quote-checkout/index.tsx:276-335`, `as-request/index.tsx:131~` | 지갑 잔액 부족 블록(Callout → 결제 수단 카드 → 부족 줄 → 비활성 결제 버튼 → 충전 시트)이 **3개 화면에 거의 똑같이** 복사돼 있다. 각 파일 안에서도 `short` 분기 때문에 비활성 결제 버튼 JSX 가 두 번씩 있다(`:257`/`:274`, `:309`/`:327`) | 지난번 "3020000" 미형식 버그가 바로 이런 복사본 중 하나에서 생겼다. 복사본이 6개라 하나를 고치면 나머지가 빠지기 쉽다. 같은 이유로 충전 시트의 초기 금액도 마운트 때 한 번만 계산된다(`pay.tsx:104-106`). 부분 충전한 뒤 `shortfall` 이 바뀌어도 미리 골라 둔 금액이 그대로 남는다 | `_common/WalletInsufficient.tsx` 로 뽑는다. props 는 `{ S, shortfall: number, balance: number, payAmount: number, extraDescVars, onCharge, onChangeMethod }` 이고, 금액은 **숫자로만** 받아 컴포넌트 안에서 `won()` 을 부른다. 비활성 버튼은 한 번만 렌더하고 위치만 바꾼다. ChargeSheet 는 `open` 이 될 때 `shortfall` 로 금액을 다시 정한다 | M |
| R2-11 | 🟠 | `quote-checkout/index.tsx:75-86` | 채팅을 다녀온 뒤 이어 쓰는 값을 **모듈 전역 변수 `keep`** 에 둔다. quote id 로 구분하지 않고, 로그아웃·다른 견적 진입 때 비우는 규칙도 없다 | 채팅에서 다른 화면으로 빠졌다가 며칠 뒤 다른 견적을 열어도(status=ready) 이전 견적의 옵션·금액·동의가 덮어써질 수 있다. 실측 의뢰는 서버 draft 로 같은 문제를 풀었으니 방식이 둘로 갈렸다 | `{ quoteId, version, options, agreed }` 를 sessionStorage 나 서버 draft 에 저장하고, 복원할 때 `quote.id` 와 `version` 이 같은지 확인한다. 가격은 저장하지 않고 다시 계산한다(R2-02) | M |
| R2-12 | 🟠 | `measure-payment/index.tsx:135-157`, `quote-checkout/index.tsx:251-273` | 결제 실패 화면에서 [다른 수단으로 결제]로 지갑을 고르면, 잔액이 부족해도 실패 분기가 먼저 그려진다. [다시 결제하기]가 그대로 눌린다 | 잔액이 부족한 걸 알면서 또 실패할 결제를 보낸다. 잔액 부족 화면(충전 유도)으로 가지 않는다 | 분기 순서를 `insufficient` 먼저로 바꾸거나, 수단을 바꿀 때 `setPhase("ready")`/`setStatus("idle")` 로 실패 상태를 푼다 | S |
| R2-13 | 🟠 | `quote-checkout/index.tsx:62` (`type Phase = Quote["status"]`), `measure-payment/index.tsx:61`, `lib/types.ts` | 서버 status 와 UI 단계(`recalculating` · `paying` · `pay-error` · `processing` · `failed`)가 같은 유니온에 섞여 있다 | 실제 API 는 "재계산 중"이나 "결제 실패" 같은 UI 상태를 견적 리소스 status 로 돌려주지 않는다. API 를 붙일 때 타입과 분기를 전부 다시 써야 하고, R2-04 같은 위험한 우회가 생긴다 | `QuoteStatus = "ready" \| "expired" \| ...`(서버)와 `UiPhase = "idle" \| "recalculating" \| "paying" \| "pay-error"`(화면)를 나눈다. 시나리오는 msw 에서 요청을 지연·실패시켜 만든다 | M |
| R2-14 | 🟠 | `login-start/index.tsx:18-28`, `onboarding/index.tsx:18-20`, `splash/index.tsx:24` | 화면 상태를 목 전용 엔드포인트에서 받는다. `/api/login-start` 는 `{phase, method}` 를, `/api/onboarding` 은 `{page}` 를 돌려준다. 캡처 전역(`__HARNESS_CAPTURE__`)으로 이동도 멈춘다 | 실제 서버에는 없을 API 다. 화면이 로딩 중이거나 실패했을 때 로그인 화면은 기본값으로, 온보딩은 빈 화면으로 보인다(`onboarding:19`). 하네스 코드가 제품 코드에 섞인다 | 시나리오 초기값은 라우터나 preview 층에서 `initial` prop 이나 컨텍스트로 넣는다(예: `<Onboarding initialPage>`). 화면은 실제 API 만 부른다. 캡처 대기는 harness 가 `navigate` 를 막는 식으로 바깥에서 처리한다 | M |
| R2-15 | 🟠 | `measure-request/index.tsx:108-439` | `Flow` 하나가 약 330줄이다. 9단계와 지역 밖 2상태를 `if` 사슬로 그리고, `frame()` 클로저와 `ns` 문자열 계산(`:134`)이 단계마다 키 이름을 바꾼다 | 단계를 하나 추가하거나 순서를 바꾸려면 STEPS·PROGRESS_AT·ns 삼항·if 사슬 네 곳을 함께 고쳐야 한다. 단계별 문구 네임스페이스 규칙이 코드 안 삼항에 숨어 있다 | 아래 "파일 분리 제안"대로 단계 컴포넌트와 `useMeasureDraft` 훅으로 나누고, `STEP_META: Record<Step, {progress, ns, Component}>` 표 하나로 모은다 | L |
| R2-16 | 🟠 | `quote-checkout/index.tsx:79-592` | `Checkout` 하나가 약 510줄이다. 상태 13개, 비동기 3개, 뷰 분기 5개, 거절 시트, DOM 스크롤 로직이 한 함수에 있다 | 금액·옵션·동의가 얽힌 버그(R2-02, R2-03, R2-12)가 모두 이 덩어리에서 나왔다. 한 부분을 고치면 다른 분기에 무엇이 영향받는지 보기 어렵다 | 아래 "파일 분리 제안" 참고. 우선 `useQuoteCheckout` 훅(상태와 비동기)과 `DeclineSheet` 부터 떼어 낸다 | L |
| R2-17 | 🟠 | `home/index.tsx` 전반(`${S}.${kind}.…`), `content.json:946/980/1009/1038` 등 | 상태(kind)마다 같은 문구 키를 복제한다. `door-cell-aria` ×4, `case-detail-sheet-title` ×7(home 4 + case-list 3), `trust-row-*` ×4 | 문구 하나를 바꾸려면 4~7곳을 고쳐야 하고 어긋나기 쉽다. 일부 kind 는 키가 없다(예: `logged-out.order-card-*`, `logged-out.price-entry-*`). 지금은 렌더되지 않는 조합이라 괜찮지만, 분기가 바뀌면 화면에 키 경로가 그대로 찍힌다(`content.ts:396-398`) | 상태와 상관없는 문구는 `screens.home.common.*` 이나 `common.case.*` 로 올린다. 상태별로 달라지는 키만 `${kind}` 아래 둔다. CaseCard·CaseDetailSheet 의 `scope` prop 도 거기에 맞춰 단순하게 만든다 | M |
| R2-18 | 🟡 | `quote-checkout/index.tsx:181`, `:185-186` | 품질보증금 `Math.round(total/10)` 과 예상가 비교 규칙을 클라이언트가 계산한다. 목에서도 `completionBase.deposit = 302000` 으로 같은 규칙을 따로 갖고 있다 | 비율이나 반올림 정책이 바뀌면 화면, 완료 화면, 서버가 서로 다른 금액을 보여 준다 | `deposit`·`compare` 를 견적 응답 필드로 받는다 | S |
| R2-19 | 🟡 | `quote-checkout/index.tsx:101-107`, `:566`, `measure-request/index.tsx:532-535`, `quote-checkout:104`(`- 12`), `home/index.tsx:176`(`+ 12`) | `data-testid` 와 SEED 내부 클래스(`.seed-date-picker__dateButton`)를 `querySelector` 로 찾고, px 값을 하드코딩했다 | 테스트 id 나 SEED 버전이 바뀌면 조용히 동작이 깨진다. 12px 는 토큰(`--seed-dimension-x3`)을 거치지 않는다. 같은 파일 `:535` 는 토큰을 읽는데 여기는 읽지 않아 서로 다르다 | `useRef` 로 카드와 체크박스를 직접 잡는다. 간격은 `getComputedStyle(...).getPropertyValue("--seed-dimension-x3")` 를 읽는 헬퍼 하나로 모은다 | S |
| R2-20 | 🟡 | `home/index.tsx:173-178`, `home/CaseDetailSheet.tsx:43-48` | 가로 스냅 넘김에서 페이지 번호를 계산하는 코드가 두 곳에 복사돼 있다. 한쪽은 gap 을 `12` 로 고정하고, 다른 쪽은 `columnGap` 을 계산한다 | 간격 토큰이 바뀌면 홈 캐러셀의 점 표시만 어긋난다. 스크롤마다 setState 를 부르는데 throttle 도 없다 | `useSnapPage(ref, count)` 훅으로 뽑는다(IntersectionObserver 를 쓰거나 gap 을 계산하는 방식). 시트를 닫을 때 `page` 를 초기화하는 일(`CaseDetailSheet:18-22`, 프로그램으로 닫을 때는 불리지 않음)도 `key={item?.id}` 로 해결한다 | S |
| R2-21 | 🟡 | `quote-checkout/index.tsx:356`, `:531-589`, `onboarding/index.tsx:147-156`, `home/index.tsx:181` | 옵션 타일 `RadioGroup.Root` 에 `aria-label`/`aria-labelledby` 가 없다. 그룹 이름 역할을 하는 `optlabel` 은 연결되지 않은 `<p>` 다. 거절 시트는 공용 `AppSheet` 를 쓰지 않고 BottomSheet 를 직접 조립했다. 온보딩은 터치 스와이프만 지원하고, `aria-live` 가 이미지·점까지 포함한 영역 전체에 걸려 있다. 캐러셀은 `key={i}` 를 쓴다 | 스크린리더에서 "색상"과 "유리" 라디오 그룹을 구분할 수 없다. 시트의 머리말·포커스 처리 방식이 공용 시트와 따로 놀 수 있다 | `<p id="opt-color">` + `aria-labelledby` 를 붙인다. 거절 시트는 `AppSheet` 로 옮긴다. 온보딩 `aria-live` 는 제목·설명 블록에만 건다. 캐러셀 key 는 `order.id` 로 바꾼다 | S |
| R2-22 | 🟡 | `measure-payment/index.tsx:105`, `home/index.tsx:115` | 자동 취소까지 남은 시간을 응답 받은 순간에 한 번만 `remaining()` 으로 문자열로 만든다. 그 뒤로 줄어들지 않고 0이 돼도 상태가 바뀌지 않는다 | "결제까지 N분 남음"이 멈춰 있어 사용자를 오도할 수 있다. 만료 뒤에도 결제 버튼이 살아 있다 | 마감 시각(ISO)을 받아 `useCountdown(deadline)` 으로 1초마다 갱신하고(언마운트 때 interval 해제), 0이 되면 만료 상태로 바꾼다 | M |
| R2-23 | 🟡 | `quote-checkout/index.tsx:373`, `content.json:759-760` | 옵션 차액을 `num()` 과 `"+{amount}원"` 키로 만든다. `common.format.won` 을 거치지 않는다 | 원 표기 규칙(`won`·`won-minus`)이 바뀌어도 이 한 곳은 따라가지 않는다. 마이너스 기호도 따로 정의돼 있다 | 키를 `"+{amount}"` 로 바꾸고 `won(Math.abs(d))` 를 넘기거나, 서식 함수 `wonDelta(d)` 를 `lib/format.ts` 에 추가한다 | S |
| R2-24 | 🟡 | `measure-payment/index.tsx:52` | 첫 로딩 오류 화면에 토스트 문구 `common.toast.error-generic` 과 `common.toast.offline` 을 쓴다. 다른 화면은 `${S}.error.exception-title` 을 쓴다 | 원인과 상관없이 항상 "인터넷 연결을 확인해 주세요"가 나온다. 문구 키 체계가 화면마다 다르다 | `screens.measure-payment.error.load-*` 키를 만들거나 다른 화면처럼 `${S}.error.exception-title` 과 `error-callout` 을 쓴다 | S |
| R2-25 | 🟡 | `home/index.tsx:22`, `case-list/index.tsx:18`, `measure-request/index.tsx:40`, 각 화면 로딩 뼈대(`measure-request:52-64`, `measure-payment:29-48`, `quote-checkout:32-53`), `measure-request:71-82` 와 `:459-469` | 도어 종류 목록이 3곳에 복사돼 있다(home 은 `unknown` 포함). 오류 화면 JSX 도 같은 파일 안에서 두 번 반복된다. 카드 뼈대 마크업도 화면마다 손으로 짰다 | 도어 종류를 추가하거나 순서를 바꿀 때 빠뜨리기 쉽다. 같은 의미의 코드가 여러 군데 흩어져 있다 | `lib/doors.ts` 에 `DOOR_TYPES` 를 하나만 둔다. `ErrorView` 는 Flow·EstimateView 가 함께 쓰게 한다. 이미 있는 `CardSkeleton rows` 를 다른 화면에도 쓴다 | S |

## 파일 분리 제안

### `measure-request/index.tsx` (625줄)

| 새 파일 | 옮길 것 |
|---|---|
| `measure-request/steps.ts` | `STEPS`, `PROGRESS_AT`, `OPTIONS`, `DONT_KNOW`, 그리고 `:134` 의 ns 삼항을 `STEP_META[step].ns` 표로 바꾼 것 |
| `measure-request/useMeasureDraft.ts` | `step`·`answers`·`patch`·`go`·`back`·draft POST, 내비 파라미터(`peek/takeNavParams`, resume DELETE), 단계 이동 방향(`stepDir`) |
| `measure-request/StepFrame.tsx` | `frame()` 클로저를 컴포넌트로 바꾼 것(`<StepFrame progress action stepKey dir>`) |
| `measure-request/QuestionHead.tsx` | `QuestionHead`, `splitAlias` |
| `measure-request/steps/ChoiceStep.tsx` | door·place·width·existing 공통 선택 타일(`:232-302`). 도어 사례 링크와 폭 그림은 슬롯으로 받는다 |
| `measure-request/steps/AddressStep.tsx` + `OutOfArea.tsx` | 주소 입력과 확인 API(`:310-364`), 지역 밖 2상태(`:163-229`). `outside`·`alertRequested` 상태도 여기로 옮긴다 |
| `measure-request/steps/ScheduleStep.tsx` | 지금 있는 `ScheduleStep` |
| `measure-request/steps/ExtraStep.tsx` | 사진과 요청사항. R2-07 을 고칠 때 제어형 사진 상태를 여기서 받는다 |
| `measure-request/steps/ConfirmStep.tsx` | 확인과 제출(`useSubmit` 사용) |
| `measure-request/EstimateView.tsx` | `EstimateView` + `EstimateResult` |

남는 `index.tsx` 는 loading/error/Flow 라우팅만 맡아 80줄 안팎이 된다.

### `quote-checkout/index.tsx` (592줄)

| 새 파일 | 옮길 것 |
|---|---|
| `quote-checkout/useQuoteCheckout.ts` | phase·options·price·agreed·method·balance, `recalc`·`pay`·`decline`·`choose`·`askMaster`, 이어 쓰기(keep) 복원(R2-02·R2-03·R2-11 을 여기서 한 번에 고친다) |
| `quote-checkout/QuoteHero.tsx` | 총액, 재계산 표시, 기한 배지(`:208-248`) |
| `quote-checkout/MeasureResultCard.tsx` | 실측 결과, 사진, 메모, 기사님께 물어보기, `MmValue` |
| `_common/OptionTileGroup.tsx` | `tiles()`(`:350-382`). 차액 표시와 aria-labelledby 를 포함한다. 실측 의뢰의 주거 형태 타일과 같은 SelectTile `layout="option"` 조합이라 공용으로 둔다 |
| `quote-checkout/AmountCard.tsx` | 예상가 비교와 `amountRows`, 결제 수단 줄 |
| `quote-checkout/RefundConsentCard.tsx` | 환불 안내, 동의 체크, `goToRefundConsent`(ref 기반) |
| `quote-checkout/DeclineSheet.tsx` | 거절 시트(`AppSheet` 로 옮김) |
| `quote-checkout/views.tsx` | `ExpiredView`, `PayErrorView`. 잔액 부족은 `_common/WalletInsufficient.tsx`(R2-10) |

### `measure-payment/index.tsx` (313줄)

크기는 괜찮다. `FeeCard`·`CancelRuleCard` 를 따로 떼고, 잔액 부족 블록을 공용 `WalletInsufficient` 로 바꾸면 약 180줄이 된다. `PaymentFailedView` 는 quote-checkout 의 `PayErrorView` 와 구조가 같으니(예외 머리글 → Callout → 청구 없음 → 재시도 + 다른 수단) `_common/PayFailed.tsx` 하나로 합칠 수 있다.

### `home/index.tsx` (298줄)

`HomeLoading.tsx`, `OrderCard.tsx`(+ `OrderCarousel` 과 `useSnapPage`), `DoorGrid.tsx` 로 나눈다. `HomeBody` 의 kind 분기는 R2-17 의 키 정리와 같이 하면 단순해진다.

## 잘 된 점

1. **비동기 경쟁 처리가 일관된다.** `useResource`·`EstimateView`·`Splash` 모두 `alive` 플래그로 언마운트 뒤의 setState 와 늦게 도착한 응답을 막는다. case-list 처럼 칩을 빠르게 바꿔도 이전 응답이 화면을 덮지 않는다.
2. **문구와 서식이 한곳을 거친다.** 화면에 직접 쓴 한국어 문자열이 거의 없고, 금액·날짜·기간은 `won`·`range`·`dateLabel`·`slotLabel`·`remaining` 를 거친다. 동적 키 조합(단계별 ns, `estimate`/`estimate-unsure`, 금액 라벨, home kind×키 등 200여 개)을 스크립트로 확인했는데, **실제로 렌더되는 조합에서 빠진 키는 없었다.**
3. **결제 관련 공용 부품이 이미 있다.** `PaymentMethodRow`·`PaymentMethodSheet`·`ChargeSheet`(`_common/pay.tsx`), `PayBar`, `AmountRows` 가 세 결제 화면에서 함께 쓰인다. 시트의 임시 선택값(draft)은 열 때 다시 맞춘다(`pay.tsx:42-44`).
4. **결제 뒤 기록 정리.** `navigate("order-detail", undefined, { replaceWith: "home" })`(`measure-payment:78`)로 결제 화면에 다시 들어오는 길을 막았다(R2-09 의 요청 제출 쪽에는 아직 빠져 있다).
5. **접근성의 기본기.** 장식 이미지는 `NO_ALT`, 클릭되는 카드는 `<button>`(CaseCard, `ordercard__open`), 옵션 차액은 `aria-describedby` 로 연결했다. ProgressCircle 에 `aria-label` 이 있고, 동의 안내 힌트를 누르면 체크박스로 포커스가 간다. case-list 는 주석대로 "캡처용 분기 없음"을 지켰다.

## 확인하지 못한 것

- 앱 실행, `tsc`·eslint, 테스트는 돌리지 않았다(읽기 전용 리뷰). R2-01 의 중복 클릭과 R2-02 의 어긋남은 코드를 읽고 추론한 것이라 실제 기기에서 재현해 봐야 한다.
- SEED `BottomSheet` 의 포커스 트랩과 닫힌 뒤 포커스 복귀, `ActionButton loading` 이 클릭을 막는지는 라이브러리 내부라 확인하지 못했다.
- `_common/LoginSheets.tsx`(439줄)와 `components/custom/*`(SelectTile, PayBar, AmountRows 등)의 내부 구현, CSS·토큰 파일은 범위 밖이라 쓰이는 방식만 봤다.
- `as-request` 는 범위 밖이다. 잔액 부족 블록이 복사돼 있다는 것만 확인했다(R2-10).
- msw 핸들러(`handlers*.ts`)는 시나리오 표와 견적 목 데이터만 읽었다. 서버 쪽 멱등성이나 금액 검증이 있다고 가정하지 않았다.
