# 코드 리뷰 ③ 화면 B (주문 진행 · 시공 · A/S · 계정)

검토 범위: `src/screens/order-detail/**`, `completion-review`, `as-request`, `issue-result`, `chat`, `masked-call`, `my`, `my-orders`, `wallet`, `deposit`, `withdraw`, `profile-edit`, `notification-settings` (+ 필요한 만큼 `src/lib/*`, `src/screens/_common/*`, `src/mocks/*`). 소스는 고치지 않았다(읽기 전용).

## 요약

- **발견 26건**: 🔴 12 · 🟠 9 · 🟡 5. 잘 된 점 5가지.
- **가장 큰 위험은 돈 계산(P-04)**:
  - 시공 대금을 낸 뒤(production · schedule-*) 취소하면 확인창은 "570,000원 / 3,020,000원 환불"이라고 하는데, 취소한 뒤 화면은 "실측비는 환불되지 않아요"라고 보인다(R3-01).
  - "24시간 안 전액 환불"은 클라이언트가 시각을 전혀 검증하지 않는다. 마감 시각도 모의 데이터에 손으로 적은 값이다(R3-02).
- **이중 제출 · 타이머 · 입력 버그가 6곳 있다**:
  - 후기 제출 뒤 3.2초 동안 다시 누를 수 있다.
  - 채팅에서 한글 IME로 Enter를 누르면 두 번 보내진다.
  - StrictMode에서 A/S 결제가 두 번 요청된다.
  - 재방문 확정은 서버 응답 전에 성공 토스트를 띄운다.
  - 지갑 날짜가 UTC 기준이다.
  - 환불 금액이 화면 이동 때 넘겨받은 값에 고정된다.
- **order-detail(866줄)의 문제는 길이가 아니라 구조다**:
  - `s === "…"` 분기가 약 45곳, `useState`가 11개다.
  - "content 키는 있는데 화면이 조건문으로 숨기는" 패턴이 3곳 있다. 과거 `!matching && head.meta` 버그와 같은 꼴이다.
  - 같은 상태 목록이 status.ts · my-orders · home에 흩어져 있다.
  - 상태 → 구역 설정표 + 구역 컴포넌트 + 훅 3개로 나누는 안을 아래에 적었다.
- **모의 서버와 화면이 강하게 묶여 있다**:
  - 화면이 화면 단계(`phase`)를 서버에서 받는다.
  - 다른 화면으로 가기 전에 `/api/as/select` · `/api/orders/select {status}`로 모의 서버를 조종한다.
  - 주문을 번호가 아니라 상태로 식별한다.
  - 실제 API로 바꿀 때 가장 많이 다시 써야 할 부분이다.

## 발견

| id | 심각도 | 위치 | 문제 | 왜 문제인가 | 제안 | 노력 |
|---|---|---|---|---|---|---|
| R3-01 | 🔴 | `order-detail/index.tsx:567-582`, `lib/types.ts:108` (`closed.refund`), `mocks/handlers.ts:75-79` (`closedFor`) | 시공 대금을 낸 뒤(production · schedule-pick · schedule-confirmed · schedule-change-requested) 취소하면 `closedFor`가 `{refund:"none-measured"}`를 돌려준다. 그래서 취소됨 카드에 `cancel-refund-none-measured`("실측을 이미 진행해서 실측비는 환불되지 않아요")가 보인다. 결제 카드(`index.tsx:198-201`)의 시공 대금 줄도 "결제 완료"로 남는다. | 확인창(`index.tsx:738-752`)은 "환불 금액 570,000원 · 시공비와 추가 작업비만 돌려받아요"(24시간 안이면 3,020,000원 전액)라고 약속했다. 그런데 결과 화면은 시공 대금 환불을 말하지 않는다. 고객이 가장 민감하게 보는 금액이 앞뒤로 다르다. 타입(`"full" \| "none-unpaid" \| "none-measured"`)이 실측비 환불만 표현할 수 있어 생긴 모델 결함이다. 시나리오에도 "시공 결제 후 취소됨"이 없어서 캡처 검수에 걸리지 않는다. | `closed.refund`를 `{ kind: "full" \| "partial" \| "none"; amount; breakdown?: {labor, extra, product}; method }`로 바꾸고, 취소 API 응답에 확정 환불 금액을 담는다. 취소됨 카드는 이 값으로 `RefundInfo`를 그린다. `cancelled-after-construction-24h` · `cancelled-after-construction-partial` 시나리오를 추가한다. | M |
| R3-02 | 🔴 | `order-detail/index.tsx:410-414, 731-752`, `mocks/data/orders.ts:54-55`, `lib/format.ts:47-56` | 24시간 규칙이 서버의 `cancelPlan.kind`만 보고 정해진다. `deadline: "2026-11-12T15:00:00"`은 결제 시각 없이 손으로 적은 값이다(Order에 `paidAt`가 없다). 마감이 지나도 확인창과 production 카드에 "{date}까지 전액 환불"이 그대로 남는다. 환불 문장은 `order.cancelRefund`로, 내역은 `plan.labor/extra/product`로 따로 그린다. `plan.refund`는 쓰지 않는다. | 마감 = 결제 + 24h라는 규칙을 코드 어디에서도 계산하거나 검증하지 않는다. 금액이 세 군데(`cancelRefund` · `plan.refund` · `labor+extra`)에 있어서 하나만 바뀌면 문장과 내역이 서로 어긋난다. 그래도 아무도 알아채지 못한다. `dateTimeLabel`은 날짜를 문자열 앞 10자로, 시각을 로컬 `Date`로 읽는다. 그래서 오프셋(Z)이 붙은 ISO가 오면 자정 근처에서 날짜와 시각이 다른 날로 갈린다. | `lib/refund.ts`에 `cancelPlanOf(order, now)`를 순수 함수로 둔다. `paidAt + 24h`로 kind · deadline을 만들고 `refund = labor + extra`를 단언한다. 화면은 이 결과 하나만 쓴다. 금액 필드를 하나(`plan.refund`)로 줄인다. `dateTimeLabel`은 `Date` 하나로 날짜와 시각을 함께 뽑는다. 마감 직전 · 직후 단위 테스트 2개를 둔다. | M |
| R3-03 | 🔴 | `completion-review/index.tsx:311-312, 328`, `mocks/handlers.ts:205-217`, `order-detail/index.tsx:654-661` | 후기 사진을 `URL.createObjectURL`(blob:)로 만들어 `photos` · `showcasePhotos`로 서버에 보낸다. 컴포넌트가 사라질 때 `revokeObjectURL`로 지운다. 모의 서버는 이 blob URL을 `flow.review.photos`에 저장하고, 주문 상세의 "내 후기" 카드가 이 값을 그린다. | 후기를 내고 주문 상세로 넘어가는 순간 URL이 무효가 된다. 그래서 내 후기 사진이 깨진 이미지로 보인다. 실제 서버로 바꿔도 blob URL은 전송할 수 없는 값이다. | 업로드 단계를 따로 둔다(모의: 파일 → 고정 asset 경로 또는 dataURL 반환). 서버에는 업로드 id만 보낸다. 미리보기용 blob URL은 화면 안에서만 쓴다. | M |
| R3-04 | 🔴 | `completion-review/index.tsx:321-339` (특히 333), `116`, `profile-edit/index.tsx:301` | 성공 뒤 `window.setTimeout(navigate, 3200)`을 걸고 `finally`에서 `busy=false`로 되돌린다. 후기 화면에서는 이 3.2초 동안 [후기 남기기]가 다시 활성이다. 타이머는 정리(cleanup)되지 않는다. | 다시 누르면 `/api/reviews`가 두 번 가고 토스트도 두 번 뜬다. 그 사이 사용자가 다른 곳으로 가도 3.2초 뒤 강제로 order-detail로 끌려간다. 같은 패턴이 3곳에 복사돼 있다. | `submitted` 상태를 두어 성공 뒤에는 버튼을 잠근다. 이동은 `useEffect` 안의 타이머로 하고 cleanup에서 지운다. 지연값은 토스트 지속 시간 상수 하나(`TOAST_MS`)로 공유한다. `useSubmitThenLeave()` 훅으로 묶는다. | S |
| R3-05 | 🔴 | `chat/index.tsx:205` | `onKeyDown={(e) => e.key === "Enter" && void send()}`에 IME 조합 검사가 없다. | 한국어 입력 중 Enter를 누르면 조합 중 이벤트와 확정 이벤트가 둘 다 와서, 메시지가 두 번 가거나 마지막 글자만 따로 간다. 한국어 앱에서는 흔히 재현된다. | `if (e.nativeEvent.isComposing \|\| e.keyCode === 229) return;`를 넣는다. 가능하면 `<form onSubmit>`으로 바꾼다. 전송 중에는 잠그는 플래그도 둔다. | S |
| R3-06 | 🔴 | `as-request/index.tsx:86-99` | `phase === "paying"`으로 열리면 `useEffect(() => void pay(), [])`가 결제를 다시 요청한다. `main.tsx`가 `<StrictMode>`라서 개발 모드에서는 effect가 두 번 돌고, `/api/as/pay`가 두 번 간다. `pay()`에는 진행 중 여부 확인이 없다. | 결제 API의 이중 호출이다. 캡처 · 시연 환경(dev)에서 바로 일어난다. 실제 연동에서 같은 코드를 쓰면 이중 결제가 될 수 있다. | `useRef` in-flight 플래그와 결제 요청 idempotency key를 둔다. "결제 처리 중 화면으로 열기"는 결제를 다시 요청하지 말고 결제 상태를 조회(GET)하도록 바꾼다. | S |
| R3-07 | 🔴 | `issue-result/index.tsx:85-91` | `confirmRevisit`가 `void api(...)`로 요청을 던지기만 하고 기다리지 않는다. 그 전에 `setRevisit` · 시트 닫기 · 성공 토스트를 먼저 실행한다. | 서버가 실패해도 "방문 일정이 확정됐어요"가 보이고 화면도 확정 상태로 바뀐다. 일정 확정은 되돌리기 어려운 약속이라 낙관적 업데이트(먼저 성공으로 보이기)를 쓰면 안 된다. 실패하면 unhandled rejection도 남는다. | `async`로 바꾸고 `busy` · `loading`을 둔다. 성공한 뒤에만 상태를 바꾸고 토스트를 띄운다. 실패하면 시트 안에 오류 Callout을 보인다(InstallSheets와 같은 패턴). | S |
| R3-08 | 🔴 | `wallet/index.tsx:103, 212` | 새 내역 줄의 날짜를 `new Date().toISOString().slice(0, 10)`로 만든다. | UTC 날짜다. 한국 시간 0~9시에 충전 · 환불하면 어제 날짜로 찍히고, 월 묶음도 틀어질 수 있다. 다른 곳은 `toIso(new Date())`(로컬)를 쓰는데 여기만 다르다. | `toIso(new Date())`(`lib/format.ts:93`)로 바꾼다. 가능하면 서버 응답에서 받은 줄을 그대로 쓴다. | S |
| R3-09 | 🔴 | `wallet/index.tsx:78, 90-92, 143` | `requestAmount = nav.refundAmount ?? refundTotal`. nav 값(issue-result에서 넘어온 보상금 150,000원)이 컴포넌트가 살아 있는 동안 계속 남는다. | 카드 줄에는 `won(refundTotal)`이 보이는데, 시트와 실제 요청은 nav 금액이다. 신청을 한 번 마친 뒤 다시 [환불 받기]를 누르면 같은 150,000원을 또 요청한다. 잔액보다 큰 금액도 막지 않는다. | nav 금액은 시트를 처음 열 때 한 번만 쓰고, 신청이 끝나면 비운다. `Math.min(nav, refundTotal)`로 상한을 둔다. 금액 계산은 `refundableOf(balance, charge)` 하나로 모은다. | S |
| R3-10 | 🔴 | `profile-edit/index.tsx:298, 320-323`, `mocks/handlers.v2.ts:186-191` | 번호 재인증 성공 뒤 `onDone`이 `{ name, address, addressDetail }`만 보낸다. 바뀐 `phone`이 빠진다. 주소를 바꿔도 `data.addressDetail`(예전 상세 주소)을 그대로 붙여 보낸다. | 사용자는 인증까지 마쳤는데 번호가 저장되지 않는다(모의 GET도 고정값 010-1234-5678). 새 도로명 주소에 예전 동 · 호가 붙어 잘못된 주소가 만들어진다. | 요청 body에 `phone`을 넣는다. 주소를 다시 고르면 `addressDetail`을 비우고 상세 주소 입력 칸을 보인다. | S |
| R3-11 | 🔴 | `notification-settings/index.tsx:537-566`, `mocks/data/orders.ts` `orderFor` (`notifOff`), `order-detail/index.tsx:101-111, 152-158` | 잠긴 "주문 진행 알림" 줄에 `onClick`(toggle 호출)과 `onCheckedChange`(toggle 호출)가 둘 다 걸려 있다. 그래서 한 번 누르면 토스트가 두 번 뜬다. 또 설정 화면은 "끌 수 없다"고 하는데, 주문 상세에는 `default-notif-off` 상태(주문 알림이 꺼짐 → [알림 켜기])가 있다. | 동작 버그와 정책 모순이 겹친다. 알림이 꺼진 사용자가 설정 화면에서는 켤 수 없다(잠긴 줄은 `state.order=false`로 꺼져 보이고, 눌러도 토스트만 뜬다). shake 타이머도 정리되지 않는다. | 잠긴 줄은 `onClick` 하나만 남긴다. `disabled` 대신 `aria-disabled`를 쓰고 `onCheckedChange`를 막는다. 정책은 하나로 정한다. "OS 권한이 꺼진 경우"라면 설정 화면에 [기기 알림 켜기] 갈래를 두고, 주문 상세와 같은 API를 쓴다. | S |
| R3-12 | 🔴 | `order-detail/index.tsx:84-123, 452-455, 520-523`, `chat/index.tsx:74-91`, `masked-call/index.tsx:41-49` | 쓰기 요청(act · unpublish · enableNotifications · request-as · view-as-status · chat send)에 `catch`가 없다. `request-as`와 `view-as-status`는 `busy`도 없이 POST 두 번 + navigate를 한다. 채팅은 메시지를 먼저 목록에 붙이고, 실패를 알리지 않는다. | 취소 · 환불 요청이 실패해도 확인창은 열린 채 로딩만 꺼진다. 오류 문구가 없어 사용자는 다시 누르게 되고, 두 번 누르면 POST도 두 번 간다. 채팅은 보내지 않은 메시지가 보낸 것처럼 보인다. | 공통 `useMutation(fn, { onError })` 훅을 둔다. busy 잠금 · 오류 토스트(또는 확인창 안 Callout) · 언마운트 안전을 한 곳에서 처리한다. 채팅 메시지에는 `status: "sending" \| "failed"`와 [다시 보내기]를 둔다. | M |
| R3-13 | 🟠 | `order-detail/index.tsx` 전체 (`Detail` 66-866) | 한 함수가 800줄이다. `useState` 11개, `s === …` 분기 약 45곳, 확인창 · 시트 5개, JSX 안 즉시 실행 함수 3개(`actions`, `reasonText`, 리뷰 프롬프트)가 들어 있다. | 상태 하나를 더하려면 파일 전체를 읽어야 한다. 같은 상태 조건이 머리글 · 카드 · 하단 버튼 · 확인창에 흩어져 있어 하나만 고치고 나머지를 빠뜨리기 쉽다. 38라운드 동안 여러 에이전트가 덧붙인 흔적이 그대로 남았다. | 아래 "order-detail 분해 제안"을 따른다(설정표 + 구역 컴포넌트 + 훅). | L |
| R3-14 | 🟠 | `order-detail/index.tsx:277, 288, 352`, `status.ts:101-116` | content에 키가 있는데 화면 조건문이 숨긴다. `!matching && head.lines[0]`은 `default.status-line-1`을 숨기고, `head.meta && s !== "schedule-change-requested"`는 `status-meta`를 숨긴다. 이 값은 배너(352)로 옮겨 그리는데, `changeRequest.from`이 없으면 아무 데도 나오지 않는다. | 과거 `!matching && head.meta`가 환불 줄을 숨긴 버그와 같은 꼴이다. "무엇이 보이는가"를 status.ts와 index.tsx 두 곳이 나눠 정한다. 그래서 content 작성자는 키를 넣었는데 왜 안 보이는지 알 수 없다. 같은 `statusCard`를 쓰는 chat · my-orders에서는 이 줄이 보인다. | `statusCard(order, { surface: "detail" \| "list" \| "chat" })`가 실제로 그릴 줄만 돌려주게 한다. 숨김 규칙은 설정표(`HERO_LINES[status]`)로 옮긴다. 화면에서 `has()` 뒤에 조건문으로 숨기는 것은 금지한다. 상태별 "보여야 하는 testid" 스냅샷 테스트를 둔다. | M |
| R3-15 | 🟠 | `order-detail/index.tsx:63-64, 102, 727-765`, `design/03-rules/content.json` `screens.order-detail` | 취소 확인창 키 이름이 세 가지 규칙(`default.cancel-refund-dialog-*` · `default-notif-off.*` · `{status}.cancel-refund-dialog-{status}-*`)으로 나뉜다. order-detail 키 330개 가운데 175개가 같은 문구의 반복이다(예: "주문을 취소할까요" 9벌, "계속 진행하기" 10벌). 조합 일부가 빠져 있다(schedule-*에 `description-within-24h` · `refund-full-line-within-24h` 없음, production에 `refund-none-line` 없음). | 문구 하나를 바꾸려면 9~10곳을 고쳐야 한다. 데이터가 조금만 달라져도(schedule-pick인데 24시간 안) 화면에 키 이름이 그대로 보인다(`t()`는 키 문자열을 돌려준다). | 확인창 문구를 상태가 아니라 환불 종류로 묶는다. 기본은 `common.order.cancel.{full-before-assign \| full-24h \| partial \| none-visit-day \| none-unpaid}.*`에 두고, 상태별로 다를 때만 덮어쓴다. `dialogKey`를 지운다. CI에 "도달할 수 있는 키 조합이 모두 있는지" 검사를 추가한다. | M |
| R3-16 | 🟠 | 아래 여러 곳 | 같은 UI를 복사해 쓴 곳이 많다. ① A/S 방문 일정 블록: `order-detail:484-510` ↔ `as-request:497-521`(STAGE_KEY도 중복). ② 내 후기 카드 2벌: `order-detail:619-672` ↔ `674-690`. ③ 보관금 안내 시트: `completion-review:234-260` ↔ `deposit:460-476`. ④ 일정 고르기 시트: `order-detail:803-833`(SlotPicker) ↔ `as-request:372-405` ↔ `InstallSheets` ↔ `issue-result:275-294`(SelectTile 2열; InstallSheets 주석은 "같은 패턴, 한 줄에 하나"라고 한다). ⑤ 확인창: `ConfirmDialog`가 있는데 `order-detail:722-779, 835-861`, `SupportSheet:57-74`가 `Dialog`를 직접 조립한다. ⑥ 시트: `AppSheet`가 있는데 `order-detail:803`, `completion-review:262`, `wallet:218`이 `BottomSheet`를 직접 조립한다. ⑦ chat 상태 카드 2벌: `chat:114-141`. | 디자인 규칙(§20.7b · §21.6)을 고칠 때마다 3~4곳을 따로 맞춰야 한다. 이미 어긋난 곳도 있다(재방문 시트 2열 vs 시공 시트 1열). | `AsVisitBlock`, `MyReviewCard({ variant })`, `DepositInfoSheet`, `SlotSheet({ mode: "candidates" \| "free" })`로 뽑는다. `ConfirmDialog`에 `body` 슬롯이 이미 있으니 취소 · 환불 확인창도 이것으로 바꾼다. `AppSheet`에 `steps`(은행 고르기 단계) 슬롯을 더해 wallet도 옮긴다. | M |
| R3-17 | 🟠 | `status.ts:17-70, 139-140, 184`, `order-detail/index.tsx:100, 222, 271`, `my-orders/index.tsx:326`, `home/index.tsx:120` | 상태 목록이 7곳에 따로 있다. `CANCELABLE` · `WITH_MASTER` · `WARN_LINE` · `afterQuote` · `measureAt` · `buildAt` · `isAfterDone`, 그리고 my-orders와 home의 `urgent` 목록이다. `TONE`에서 `neutral`로 적은 상태가 배지에서는 `positive`로 바뀐다(271). `ICON` 표(50-68)는 어디서도 쓰지 않는다. | 상태를 하나 더하면 7곳을 고쳐야 한다. 하나라도 빠지면 기사님 카드나 취소 메뉴가 조용히 사라진다. `TONE`은 이름과 실제 의미가 달라 읽는 사람을 속인다. | `STATUS_META: Record<OrderStatus, { tone, phase: "measure" \| "build" \| "closed", step, cancel: boolean, master: boolean, urgent: boolean, icon }>` 한 표로 모은다. 나머지는 이 표에서 계산한다. `satisfies Record<OrderStatus, …>`로 빠진 상태를 컴파일 단계에서 잡는다. 쓰지 않는 `ICON` 표는 지운다. | M |
| R3-18 | 🟠 | `order-detail/index.tsx:453, 521`, `my-orders/index.tsx:383, 397-398`, `lib/orders.ts:22-25`, `as-request:65-68`, `withdraw:52`, `wallet:79, 92-93`, `masked-call:38`, `chat:61` | 화면이 다른 화면으로 가기 전에 모의 서버를 조종한다(`/api/as/select {phase}`, `/api/orders/select {status}`). 주문 식별자는 주문번호가 아니라 상태다. 다음 화면은 서버가 보낸 UI 단계(`phase`, `kind`, `charge_state`, `refund_state`)로 그린다. | 실제 API에는 "다음 화면 단계를 골라 달라"는 엔드포인트가 없다. 연동할 때 이 화면들의 진입 로직을 모두 다시 써야 한다. 같은 상태의 주문이 두 건이면 구분할 수 없다. 화면 단계가 서버 데이터라서, 앱 안에서 단계를 넘기는 흐름(withdraw default → refund-account)을 만들 수 없다. | 화면 단계는 라우트 파라미터 또는 화면 안 상태로 옮기고, 서버는 도메인 사실만 준다(`inWarranty`, `walletBalance`, `asRequest?`). 주문은 `navigate("order-detail", { orderNo })`로 연다. `?state=`는 msw 시나리오가 도메인 데이터를 바꾸는 방식으로만 만든다. | L |
| R3-19 | 🟠 | `order-detail/InstallSheets.tsx:118`, `order-detail/index.tsx:402` | 고를 수 있는 첫 날을 `오늘 + (weeks ?? 3) × 7`로 정한다. schedule-confirmed의 [일정 바꾸기]에도 같은 식을 쓴다. | 일정을 바꾸는 시점에는 제작이 거의 끝났다(후보는 제작 완료 1주 전에 온다). 그런데 오늘부터 3주 뒤 날짜만 고를 수 있다. 모의 데이터 기준(오늘 11-11)으로는 12-02부터라서, 확정 일정(12-01)보다 앞당길 수 없다. `weeks`가 없으면 조용히 3을 쓴다. | 서버가 `installEarliest`(제작 완료 예정일)를 내려주게 한다. 없으면 시트를 열지 않고 오류를 보인다. 3이라는 기본값을 지운다. | S |
| R3-20 | 🟠 | `order-detail/index.tsx:558, 643, 682`, `as-request/index.tsx:247`, `lib/orders.ts:7, 19`, `chat/index.tsx:12`, `my-orders/index.tsx:170` | 다른 화면의 content 키를 빌려 쓴다(`screens.quote-checkout…decline-reason-*`, `screens.completion-review.review.benefit-tag-*`, as-request → `screens.order-detail.unassigned-24h.change-date-*`). `lib/`와 다른 화면이 `screens/order-detail/status.ts`를 import한다. | 한 화면의 문구나 폴더를 정리하면 다른 화면이 조용히 깨진다(`t()`는 키 이름을 그대로 보여 줄 뿐이다). `lib`가 `screens`에 기대는 의존 방향은 거꾸로다. | 함께 쓰는 문구는 `common.*`(`common.review.tag.*`, `common.slot-picker.*`, `common.decline-reason.*`)으로 옮긴다. `status.ts`는 `src/lib/order/status.ts`로 옮긴다. ESLint `no-restricted-imports`로 `screens/*` 사이의 import를 막는다. | S |
| R3-21 | 🟠 | `order-detail/InstallSheets.tsx:63-79`, `chat/index.tsx:220, 224` | 테스트를 위한 코드가 제품 코드에 들어 있다. MutationObserver가 DatePicker의 DOM을 계속 훑어 `data-testid`를 붙인다. 사진 첨부는 실제 파일 대신 고정 asset 경로를 보낸다. | 렌더할 때마다 DOM을 훑어서 비용이 든다. SEED 내부 마크업(`[data-date-picker-day]`)이 바뀌면 깨진다. 모의 동작이 화면 코드에 섞여 실제 연동 때 찾아 지워야 한다. | 테스트는 `getByRole("button", { name: /일/ })` 같은 역할 기반 선택자로 바꾸고 observer를 지운다. 사진 첨부는 `PhotoPicker`(실제 파일 입력)를 쓰고, 모의 서버가 고정 URL을 돌려주게 한다. | S |
| R3-22 | 🟡 | `order-detail/index.tsx:211` (`minutes: 30`), `:402` 및 `InstallSheets:118` (`weeks ?? 3`), `WarrantySheet.tsx:7` (`VISIT_FEE = 50000`; 모의 `paidVisitFee: 50000`과 중복), `lib/format.ts:86-91` (보증 1년), `status.ts:153, 166` (`total: 5`), `profile-edit:451` (`remaining(180)` 고정 타이머), `issue-result:206` (날짜 + 오전/오후 직접 조립), `chat:23` (`toLocaleTimeString`) | 업무 값과 표기 형식이 코드에 직접 박혀 있어 content.json · 서버 데이터를 거치지 않는다. | 방문비가 바뀌면 보증 시트(50,000원)와 A/S 결제(서버 값)가 서로 다른 금액을 보인다. 인증 타이머는 줄지 않는 "3분"이다. `slotLabel` · `common.format.time`을 거치지 않아 날짜 표기 규칙(rv-80 연도 · 줄바꿈 없는 공백)이 빠진다. | 정책 값(결제 기한 분 · 방문비 · 보증 기간 · 제작 주)은 서버 응답이나 `src/lib/policy.ts` 한 곳으로 모은다. `total`은 `MEASURE.length`로 쓴다. 인증 타이머는 `useCountdown` 훅으로 만든다. 날짜와 시간대 조합은 `slotLabel`로 통일한다. | S |
| R3-23 | 🟡 | `order-detail/index.tsx:35, 99, 231, 692-699`, `status.ts:15, 50-68, 121` | 쓰지 않거나 의미 없는 코드가 남아 있다. `DECLINE_KEY`는 키와 값이 같은 표다. `showContact = true` 상수 때문에 조건문이 늘 참이다. `ScreenPrimary`의 `"write-review"`는 어디서도 처리하지 않는다. `ICON` 표와 아이콘 import 10개, `plan.refund`도 쓰지 않는다. | 읽는 사람이 "여기서 무슨 갈래가 있나"를 추적하느라 시간을 쓴다. 죽은 갈래는 다음 에이전트가 살아 있다고 믿고 고친다. | 지운다. `tsc --noUnusedLocals`와 `knip`(쓰지 않는 export 찾기)을 CI에 넣는다. | S |
| R3-24 | 🟡 | `lib/useResource.ts:117-130`, `order-detail/index.tsx:90, 107, 119` | 쓰기가 성공하면 `reload()`(= `retry`)를 부르고, 이것이 `status: "loading"`으로 바뀐다. 그래서 화면 전체가 뼈대로 바뀌고 `Detail`이 다시 마운트된다. | 취소나 일정 확정 뒤 화면이 깜빡이고 스크롤 위치를 잃는다. 열려 있던 시트 · 토스트 흐름이 끊긴다. 화면 리듬(mo-06)과도 맞지 않는다. | `useResource`에 `refresh()`(뒤에서 다시 받기 · 이전 데이터 유지)를 더하고 쓰기 뒤에는 이것을 부른다. 서버가 새 주문을 응답으로 돌려주면 `setData`만 해도 된다. | S |
| R3-25 | 🟡 | `order-detail/index.tsx:265, 402, 438, 722-779`, `wallet/index.tsx:218`, `chat/index.tsx:210`, `notification-settings:559-574` | 접근성 문제가 있다. ① `Card label`이 보이는 문장과 같아서 스크린리더가 같은 말을 두 번 읽는다(production 카드 · 보증 카드). 머리글 `section aria-label`도 h1과 같다. ② 되돌릴 수 없는 취소 · 환불 확인창이 `alertdialog`가 아니다. ③ 지갑 환불 처리 중에는 시트 닫기(X)가 보이는데 눌러도 아무 일이 없다. ④ 채팅 [보내기]는 `data-locked`일 때도 활성이라 눌러야 경고가 보인다. ⑤ 잠긴 스위치에 `aria-disabled`가 없다. | 보조 기술 사용자는 반복 낭독을 듣고, 반응하지 않는 버튼을 만난다. 파괴적 확인창은 역할 정보가 없어 알림으로 읽히지 않는다. | 제목이 있는 카드는 `aria-labelledby`로 h2를 가리키고, 제목이 없으면 label을 짧은 구역 이름으로 바꾼다. `ConfirmDialog`에 `role="alertdialog"` 옵션을 둔다. 처리 중에는 CloseButton을 숨기거나 `disabled`로 둔다. 잠긴 컨트롤에 `aria-disabled="true"`와 이유를 담은 `aria-describedby`를 단다. | S |
| R3-26 | 🟡 | `completion-review/index.tsx:280`, `as-request/index.tsx:241, 295` | 문제 신고와 A/S 접수의 `PhotoPicker`는 개수만 받는다(`onCountChange`). 파일은 요청에 담기지 않는다. A/S는 "사진 1장 이상"을 필수 조건으로 거는데도 보내지 않는다. 신고 사진도 버려진다. | 프로토타입에서는 티가 나지 않지만, 화면 계약("사진 필수")과 데이터 계약이 어긋난다. 연동할 때 놓치기 쉽다. | R3-03의 업로드 단계를 함께 쓴다. `PhotoPicker`가 `onFilesChange`로 업로드 id 배열을 돌려주게 한다. | S |

## order-detail 분해 제안

목표: 상태를 하나 더할 때 **설정표 한 줄 + content 키**만 고치면 되게 한다. 화면 코드에서 `s === "…"`를 없앤다.

### 1) 상태 설정표 (`src/lib/order/statusMeta.ts`)

```ts
type Section =
  | "match-guide" | "dispute-banner" | "change-request-banner" | "change-notes"
  | "production-info" | "prep" | "warranty" | "review-prompt" | "installed-photos"
  | "as-progress" | "progress" | "master" | "closed-reason" | "cancelled-refund"
  | "schedule" | "request" | "payment" | "my-review" | "help";

export const STATUS_META = {
  production: {
    tone: "positive", icon: "production", phase: "build", step: 0,
    primary: null, cancel: "construction", master: true,
    sections: ["production-info", "progress", "master", "schedule", "request", "payment", "help"],
    heroLines: ["line1", "line2", "meta"],
  },
  // … 17개 상태 모두
} satisfies Record<OrderStatus, StatusMeta>;
```

- `CANCELABLE` · `WITH_MASTER` · `WARN_LINE` · `TONE` · `PRIMARY` · `measureAt` · `buildAt` · my-orders `urgent`가 모두 이 표의 필드가 된다(R3-17).
- 같은 상태 안의 작은 변형(notif-off · no-slot · renewed · review 공개 상태)은 `variantOf(order)`가 한 곳에서 정한다. `contentState`를 확장한다.
- 숨김 규칙(R3-14)은 `heroLines`에서만 정한다.

### 2) 구역 컴포넌트 (`screens/order-detail/sections/*.tsx`)

`index.tsx`는 아래 정도로 줄어든다.

```tsx
const meta = STATUS_META[order.status];
return (
  <Page bar={bar} actions={<OrderActions order={order} ui={ui} />}>
    <OrderHero order={order} meta={meta} onChangeDate={ui.open.change} />
    {meta.sections.map((id) => { const C = SECTIONS[id]; return <C key={id} order={order} ui={ui} />; })}
    <OrderDialogs order={order} ui={ui} />
  </Page>
);
```

나누는 단위(대략 줄 수):

| 파일 | 옮겨 갈 코드 (현재 줄) | 비고 |
|---|---|---|
| `OrderHero.tsx` | 265-312 | 아이콘 · 배지 · 줄 · [일정 바꾸기] |
| `ScheduleChangeNotes.tsx` | 315-363 | 결과 Callout 4갈래 + 요청 중 배너 |
| `MatchGuide.tsx` · `DisputeBanner.tsx` | 365-396 | |
| `ProductionInfoCard.tsx` · `PrepCard.tsx` | 401-434 | 24h 마감 줄은 `cancelPlanOf()` 결과를 쓴다 |
| `WarrantyCard.tsx` | 437-462 | A/S 진입은 `useMutation` |
| `ReviewPromptCard.tsx` · `MyReviewCard.tsx` | 241-258, 619-690 | 2벌을 `variant`로 합친다(R3-16) |
| `AsProgressCard.tsx` | 477-528 | `AsVisitBlock`을 as-request와 함께 쓴다 |
| `ClosedReasonCard.tsx` · `CancelledRefundCard.tsx` | 204-218, 552-582 | R3-01 새 `closed.refund` 모델 |
| `ScheduleCard.tsx` · `RequestCard.tsx` · `PaymentCard.tsx` | 179-202, 584-617 | 결제 줄 계산은 `paymentLinesOf(order)` 순수 함수로 |
| `HelpCard.tsx` | 692-707 | `showContact` 상수 제거 |
| `OrderActions.tsx` | 125-177 | `meta.primary` → `ACTION_TARGET` 표 |
| `dialogs/CancelDialog.tsx` | 721-780 | `ConfirmDialog` + `RefundInfo`, 문구는 환불 종류 키(R3-15) |
| `dialogs/UnassignedSheets.tsx` | 800-863 | 날짜 변경 시트 → 공통 `SlotSheet` |

### 3) 훅 3개

- `useOrderUi()`: 열림 상태 8개(`cancel/date/refund/support/unpublish/install/change/warranty`)를 `const [open, setOpen] = useState<SheetId \| null>(null)` 하나로 줄인다. 시트와 확인창은 한 번에 하나만 열린다는 규칙을 타입이 보장한다.
- `useOrderMutations(reload)`: `cancel`, `refund`, `reschedule`, `unpublish`, `enableNotifications`, `selectAs`를 `useMutation`으로 감싼다. busy 잠금 · 오류 표시 · `refresh()`(R3-12, R3-24)를 여기서 처리한다.
- `useCancelPlan(order, now)`: R3-02의 `cancelPlanOf`를 감싸고, 마감이 지나면 다시 계산한다(마감 시각에 타이머 1개, cleanup 포함).

### 4) 순서 (각 단계 끝에 캡처 회귀 비교)

1. **S**: `STATUS_META` 표를 만들고 기존 상수를 표에서 계산하게 바꾼다(동작 변경 없음).
2. **M**: `CancelDialog`와 `cancelPlanOf`를 뽑고, R3-01 · R3-02 · R3-15를 함께 고친다. 돈과 관련된 버그를 먼저 막는다.
3. **M**: 구역 컴포넌트를 위에서 아래 순서로 하나씩 옮긴다. 옮길 때마다 `?state=` 전체 캡처와 비교한다.
4. **S**: `index.tsx`에 남은 `s ===`를 0개로 만들고 ESLint 규칙으로 지킨다(`no-restricted-syntax`: `BinaryExpression[left.name='s']`).

예상 결과: `index.tsx` 약 120줄, 구역 파일당 30~80줄. 상태 추가 비용은 "표 1줄 + 필요하면 구역 1개 + content 키"로 줄어든다.

## 잘 된 점

1. **문구 경로가 한 곳뿐이다**: `t()` · `has()`가 `design/03-rules/content.json`을 직접 읽는다(복사본 없음, `lib/content.ts:2`). 키가 없으면 개발 모드에서 콘솔 오류를 낸다. 화면 코드 안에 한국어 문장이 거의 없다(모의 데이터 제외).
2. **상태 → 문구 · 진행 표시가 순수 함수로 나뉘어 있다**: `statusCard` · `progress` · `scheduleFacts`(`status.ts`)가 React 밖에 있어 테스트와 재사용이 쉽다. 분해를 시작하기 좋은 출발점이다.
3. **불러오기 · 오류 · 다시 시도 패턴이 일관된다**: 모든 화면이 `useResource` + `ErrorScreen` + 화면 모양 뼈대를 같은 순서로 쓴다. 언마운트 뒤 상태 갱신도 `alive` 플래그로 막는다.
4. **공통 조각을 잘 뽑아 두었다**: `RefundInfo`(금액 → 받는 곳 → 시기 순서 고정), `CustomerSupportSheet`(진입점 10곳이 같은 컴포넌트), `AppSheet` · `ConfirmDialog` · `SheetHeader`(닫기 버튼에 `aria-label`)가 규칙 문서와 연결돼 있다. 남은 일은 아직 옮기지 않은 곳을 이리로 모으는 것뿐이다.
5. **작성 중인 내용과 비동기 정리를 신경 쓴 곳이 있다**: as-request는 결제 실패 · 충전을 거쳐도 입력을 지킨다(pc-55). notification-settings는 낙관적 토글이 실패하면 되돌리고 토스트를 띄운다. completion-review는 blob URL을 정리한다. wallet은 처리 중에 시트를 닫지 못하게 막는다. StarRating은 `radiogroup` · `radio` 역할을 쓴다.

## 확인하지 못한 것

- **실행 확인은 하지 않았다**. 모두 코드를 읽고 추론했다. 특히 다음은 SEED 내부 동작에 따라 결과가 달라질 수 있어 실제 실행으로 확인해야 한다.
  - R3-11: 잠긴 스위치에서 `onClick`과 `onCheckedChange`가 둘 다 실행되는지.
  - R3-05: IME Enter 이중 전송이 실제로 재현되는지.
  - R3-25: SEED Dialog · BottomSheet의 포커스 가두기(focus trap)와 포커스 복귀.
- **CSS · 토큰은 보지 않았다**. `src/styles/round11 · 12 · 23 · 31 · 36.css` 같은 라운드별 스타일 파일과, 토큰을 거치지 않고 직접 적은 색 · 간격은 범위 밖이라 살피지 않았다(다른 리뷰 담당).
- **공통 커스텀 컴포넌트 내부는 보지 않았다**: `components/custom/*`(MasterCard · AmountRows · StepProgress · SelectTile 등), `_common/pay.tsx`(ChargeSheet · PaymentMethodSheet), `LoginSheets.tsx`.
- **content.json 전체의 남은 키는 세지 않았다**. order-detail 안의 중복만 셌다(330개 중 175개). 다른 화면의 중복 · 쓰지 않는 키는 세지 않았다.
- **P-04 정책 원문(PRD · design-rules)과는 대조하지 않았다**. 모의 데이터 주석과 문구 기준으로만 판단했다. 그래서 다음 해석은 확인이 필요하다.
  - 실측비 30,000원을 시공 대금에서 빼 준다는 안내(`deduct-note-after`)가 전액 환불 금액(3,020,000원)에 반영돼야 하는지.
  - "제작 시작"을 24시간 경과와 같은 것으로 보는지.
