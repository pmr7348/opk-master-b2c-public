# 모션·인터랙션 검토 (사용자 결정 반영 — 2026-11-09)

- 상태: **결정 반영됨** — 사용자가 체크리스트 A~H 를 "제안대로"로 결정(2026-11-09). 규칙은 `design-rules.md` §6 으로 개정했고(status draft — `/approve G3` 재승인 필요), `custom-registry.json` 에 `--op-motion-slow` 토큰을 등록했다. 이 문서의 후보 표(§2)·피해야 할 것(§4)은 근거 자료로 남기고, 결정과 다른 부분(카운트업 · 반복 · Blender 범위)은 아래 "결정 결과"가 우선한다.
- 시각 스타일은 그대로 — 토스 스타일 원칙(B안 소프트 카드 · 흰 바탕 · OPK 진녹 · SEED). 토스 브랜드 요소는 쓰지 않는다.
- 데모(직접 눌러 보기): `http://localhost:5412/src/preview/motion/index.html` (dev 서버 5412 · 390 폭 기준, 360 폭에서 가로 넘침 없음 확인)
- 기준 데이터: `screens.json` 화면 **20개** · 필수 상태 135개 · 오버레이(화면 안 고유) 시트 61 · 다이얼로그 14 · 토스트 15. (요청에 "21개 화면"이라고 되어 있으나 계약은 20개다 — 21번째가 있다면 계약에 없는 화면이다.)

## 요약

| 우선순위 | 개수 | 후보 |
|---|---|---|
| 필수 | **11** | mo-01 02 03 04 05 08 09 16 24 27 35 |
| 권장 | **22** (code 20 · blender 2) | mo-06 07 10 11 12 13 15 17 20 21 23 25 26 31 32 33 36 38 39 43 · 45 46 |
| 선택 | **15** (code 13 · blender 2) | mo-14 18 19 22 28 29 30 34 37 40 41 42 44 · 47 48 |
| 합계 | **48** | code 44 · blender 4 · (정지 유지 규칙은 후보가 아니라 별도 표 — §6) |

- 필수 11개 중 5개(mo-01·03·04·05·09)는 **SEED 기본 동작을 그대로 두는 것** — 새로 만들 일이 아니라 "건드리지 않기 + 누락 점검"이다. 새로 만들어야 하는 필수는 6개(mo-02 화면 전환 · 08 오류 흔들기 · 16 선택 타일 · 24 질문 전환 · 27 상태 카드 전환 · 35 새 말풍선).
- 지금 앱이 정적인 까닭: `src/` 의 CSS 에서 모션 규칙은 `round12.css` 의 사례 카드 눌림과 `showpick-in` 뿐이다 (확인: `transition`·`animation` 검색). 시트 · 다이얼로그 · 토스트 · 눌림은 SEED 가 주지만, **화면 전환 · 상태 전환 · 진행 · 완료 순간에는 모션이 전혀 없다.** 사용자가 느낀 "정적"은 이 네 군데다.

### 결정 결과 (체크리스트 A~H · 2026-11-09 "제안대로")

- [x] **A. 범위**: 필수 11 + 권장 code 20 중 mo-11 을 뺀 **30개**. 선택 15 · Blender 권장 2(mo-46) 제외.
- [x] **B. 화면 전환(mo-02)**: 오른쪽에서 들어옴, 뒤로 가기는 반대 방향. 모션 줄이기면 페이드.
- [x] **C. 축하**: mo-33 코드판 먼저. Blender 판(mo-45)은 나중에 같은 자리 교체 — 자리 · 크기 · 정지 대체 규칙은 `design-rules.md` §6.6.
- [x] **D. 카운트업(mo-11)**: 쓰지 않음. 금액은 끝값을 바로 표시 (mo-25 · mo-39 도 끝값 표시, 나머지 모션은 유지).
- [x] **E. 반복**: mo-38(안심번호 연결 중)만 허용. mo-28 · 47 · 48 은 제외, mo-37 도 제외(선택).
- [x] **F. Blender**: 완료 축하(mo-45) 1개만 시범 제작(제작은 코디네이터가 별도). 규칙에는 파일 형식(투명 webm + 정지 PNG) · 자리만.
- [x] **G. `--op-motion-slow`(500ms)**: 등록. 축하(mo-33)에만 사용 — 카운트업이 빠졌으므로 단독 용도.
- [x] **H. 앱 전체 `모션 줄이기` CSS**: 넣음 (ProgressCircle 제외). `design-rules.md` §6 의 "SEED 기본 동작" 문구 정정 완료(§6.7).

### 최종 구현 대상 — 30개

| 구분 | id |
|---|---|
| 필수 11 | mo-01 02 03 04 05 08 09 16 24 27 35 |
| 권장 code 19 | mo-06 07 10 12 13 15 17 20 21 23 25 26 31 32 33 36 38 39 43 |
| 구현 제외 | mo-11(결정 D) · 선택 code 13(mo-14 18 19 22 28 29 30 34 37 40 41 42 44) · Blender mo-46 47 48 |
| 자리만 예약 | mo-45 (Blender 완료 축하 — 코드판 mo-33 자리 교체) |

## 1. 공통 모션 토큰 제안

SEED 에 모션 토큰이 있다 — `@seed-design/css/vars/duration` · `timing-function` (확인: `node_modules/@seed-design/css/vars/duration.mjs` · `timing-function.mjs`). 이 토큰을 그대로 쓴다.

| 이름(제안) | 값 | 출처 | 쓰는 곳 |
|---|---|---|---|
| 짧음 `--mo-short` | `--seed-duration-d3` (150ms) | SEED | 눌림 · 면색 · 선택 면 |
| 보통 `--mo-base` | `--seed-duration-d5` (250ms) | SEED | 입장 · 교체 · 진행 칸 · 페이드 |
| 김 `--mo-long` | `--seed-duration-d6` (300ms) | SEED | 펼침 · 튀어 오름 · 시트 |
| 아주 김 `--mo-slow` | **500ms** | **Custom 후보** (SEED 에 300ms 보다 긴 값 없음) | 카운트업 · 축하만 |
| 이징 · 들어옴 | `--seed-timing-function-enter` | SEED | 나타남 · 이동 |
| 이징 · 나감 | `--seed-timing-function-exit` | SEED | 사라짐 |
| 이징 · 일반 | `--seed-timing-function-easing` | SEED | 색 · 투명도 |
| 이징 · 튀어 오름 | `--seed-timing-function-enter-expressive` | SEED | 체크 · 아이콘 · 별 |
| 눌림 | `--seed-duration-pressed-scale` · `--seed-timing-function-pressed-scale` · `--seed-scale-s98` | SEED | 눌림 |
| 거리 · 큼 `--mo-shift` | `--seed-dimension-x6` (24px) | SEED | 화면 · 단계 옆 이동 |
| 거리 · 작음 `--mo-shift-s` | `--seed-dimension-x2` (8px) | SEED | 올라옴 · 안내 박스 |
| 흔들림 `--mo-shake` | `--seed-dimension-x1` (4px) | SEED | 오류 흔들기 |
| 튀어 오름 시작 크기 | 0.85 | Custom 값(토큰 아님) | 체크 · 아이콘 |

- 이 토큰 이름(`--mo-*`)은 데모 `src/preview/motion/motion.css` 에서 실제로 쓴 이름이다. 구현 시에는 SEED 토큰을 직접 쓰거나 한 파일(`app-motion.css`)에 위 별칭을 모아 둔다.
- SEED 값으로 못 만드는 것은 `--mo-slow` 하나와 시작 크기 0.85 하나. 둘 다 숫자 하나이고 새 컴포넌트가 아니므로 `custom-registry.json`(컴포넌트 등록부)이 아니라 토큰 항목으로 등록하면 충분하다고 본다 (판단은 사용자 · 선택지 G).

## 2. 후보 표 (48개)

순간 약어: 누름 · 등장 · 상태 전환 · 화면 전환 · 진행 · 완료 · 오류. 길이는 ms, 이징은 SEED 이름 줄임(in = enter · out = exit · pop = enter-expressive).

| id | 화면.상태 / 요소 | 순간 | 모션 설명 | 목적 | 근거 태그 | 우선 | 수단 |
|---|---|---|---|---|---|---|---|
| mo-01 | 전 화면 · 버튼 · 카드 · 타일 · 줄 | 누름 | 98%로 줄고 눌린 면색, 150 `pressed-scale`. 직접 만든 button(주문 카드 · 메뉴 줄 · 탭)에 빠짐 없는지 구현 때 점검 | 피드백 | law:도허티 임계 · usability:시스템 상태 가시성 · ds-spec | 필수 | code (SEED 기본) |
| mo-02 | 전 화면 · 화면 이동 | 화면 전환 | 앞으로: 새 화면이 오른쪽 24px + 투명 → 250 in. 뒤로: 왼쪽에서. 나가는 화면은 따로 움직이지 않음 | 이어짐 | law:게슈탈트 연속성 · usability:시스템 상태 가시성 · ref:toss | 필수 | code |
| mo-03 | 시트 61개(전 화면) | 등장 | SEED BottomSheet 기본 유지 — 열림 300 pop · 닫힘 200 out · 가림막 페이드 | 이어짐 | ds-spec · design-rules §6 | 필수 | code (SEED 기본) |
| mo-04 | 다이얼로그 14개 | 등장 | SEED Dialog 기본 유지 — 열림 200 · 닫힘 100. 장식 추가 안 함 | 주의 끌기 | ds-spec · design-rules §6 | 필수 | code (SEED 기본) |
| mo-05 | 토스트 15개 | 등장 | SEED Snackbar 기본 유지 — 150 in / out | 피드백 | ds-spec · usability:시스템 상태 가시성 | 필수 | code (SEED 기본) |
| mo-06 | `loading` 필수 16개 화면 | 상태 전환 | 뼈대 → 내용: 내용이 250 페이드로 들어옴 (뼈대 반짝임 1.5초 반복은 SEED 기본) | 이어짐 · 진행감 | law:도허티 임계 · usability:시스템 상태 가시성 | 권장 | code |
| mo-07 | 안내 박스: measure-payment.wallet-insufficient · quote-checkout.pay-error · wallet-insufficient · as-request.out-of-warranty · pay-error · order-detail.issue-reported · unassigned-24h 등 | 등장 | 안내 박스가 300 펼쳐지며 아래 내용을 밀어 내림 + 250 페이드 (높이가 튀지 않음) | 주의 끌기 | usability:시스템 상태 가시성 · usability:오류 방지 | 권장 | code |
| mo-08 | 입력 오류: login-start.sms-verify-error · name-save-error · measure-payment.sms-verify-error · name-save-error · profile-edit.reauth · (측정 의뢰 사진 올리기 오류) | 오류 | 입력칸이 좌우 4px, 300 · 한 번. 오류 선(빨강)은 흔들림이 끝나도 남음 | 주의 끌기 | usability:오류 메시지 · law:도허티 임계 | 필수 | code |
| mo-09 | 처리 중: login-start.signing-in · name-saving · measure-payment.name-saving · quote-checkout.paying · as-request.paying · wallet.charging · refund-requesting | 진행 | SEED ActionButton `loading`(버튼 잠금) + 버튼 없는 화면은 ProgressCircle(1.2초 회전, SEED 기본) | 진행감 | law:도허티 임계 · usability:시스템 상태 가시성 | 필수 | code (SEED 기본) |
| mo-10 | 완료 체크: measure-payment.account-linked-sheet · as-request.submitted · submitted-paid · issue-result.revisit-confirmed · appeal-submitted · wallet.refund-requested · deposit.released | 완료 | 체크 원이 85→100% 로 튀어 오름 300 pop + 문구가 8px 올라옴 (한 번) | 보상 | law:피크엔드 · usability:시스템 상태 가시성 | 권장 | code |
| mo-11 | 금액: wallet.charge-done 잔액 · issue-result.compensation-received 보상금 · measure-request.estimate 가격대(mo-25) | 완료 | 숫자가 이전 값(또는 0)에서 끝값까지 500 ease-out 으로 올라감. **사용자가 행동한 직후 한 번만** — 화면에 들어올 때마다 하지 않음. 스크린리더는 끝값만 읽음 | 보상 | law:피크엔드 · ref:toss | 권장 | code (`--mo-slow` 필요) |
| mo-12 | 값 바뀜: wallet 내역 새 줄 · quote-checkout.recalculating→default 바뀐 금액 줄 · deposit 상태 변경 줄 | 상태 전환 | 새 줄은 300 펼침 + 옅은 진녹 면이 900ms 에 걸쳐 사라짐 (바뀐 곳이 어딘지 눈에 남김) | 피드백 · 이어짐 | usability:시스템 상태 가시성 | 권장 | code |
| mo-13 | 진행 막대: StageProgress(issue-result · as-request.status) · StepProgress(order-detail 진행 상태 전부) | 진행 | 새로 채워지는 칸이 왼쪽→오른쪽 250 in. 칸마다 80ms 간격 (transform 만) | 진행감 | law:목표 기울기 효과 · usability:시스템 상태 가시성 | 권장 | code |
| mo-14 | 목록 진입: home 카드 묶음 · my-orders 줄 · wallet 내역 · my 메뉴 | 등장 | 위에서 아래로 40ms 간격(최대 5개), 8px 올라오며 250 페이드. 화면에 들어올 때 한 번 | 이어짐 | ref:toss · llm-inferred | 선택 | code |
| mo-15 | my-orders.default · finished 탭 | 상태 전환 | 탭 막대 이동은 SEED Tabs 기본(200) + 목록이 8px 올라오며 250 로 교체 | 이어짐 | usability:시스템 상태 가시성 | 권장 | code |
| mo-16 | 선택: measure-request 질문 타일 · 일정 칸 · 사유 시트 옵션 · wallet 충전 금액 · 환불 은행 | 누름 | 선택 면 150 로 바뀜 + 체크가 300 pop 으로 튀어 오름 + 누름 98% | 피드백 | usability:시스템 상태 가시성 · law:도허티 임계 | 필수 | code |
| mo-17 | notification-settings.order-notify-locked-toast · toggle-save-error-toast | 오류 | 끌 수 없는 줄을 누르면 그 줄이 한 번 흔들림(4px 300) + 이유 토스트. 저장 실패는 스위치가 제자리로 돌아감(SEED 기본 150) | 주의 끌기 | usability:시스템 상태 가시성 · usability:오류 방지 | 권장 | code |
| mo-18 | 하단 탭(home · my-orders · my) | 상태 전환 | 아이콘 색 150. 앱이 탭 이동 때 화면을 새로 그려서 눈에 띄는 모션은 mo-02 가 담당 — 중복이라 선택 | 피드백 | ref:toss · llm-inferred | 선택 | code |
| mo-19 | home.default · my-orders.default | 당겨서 새로고침 | 60px 당기면 ProgressCircle 이 나타나고 놓으면 다시 불러옴. 데이터가 목업이고 모바일 브라우저 기본 새로고침과 부딪힐 수 있어 선택 | 피드백 | ref:toss · llm-inferred | 선택 | code |
| mo-20 | splash.default | 등장 | 로고가 85→100% 300 pop, 이어서 홈이 250 페이드. 전체 1.5초 안 (PRD) | 이어짐 · 첫인상 | prd · law:피크엔드 | 권장 | code |
| mo-21 | onboarding.default · page-2 · page-3 | 화면 전환 | 그림은 48px · 글은 8px 올라오며 바뀜 300/250, 현재 점이 250 로 길어짐 | 이어짐 | usability:시스템 상태 가시성 · ref:toss | 권장 | code |
| mo-22 | login-start.default | 등장 | 간편 로그인 버튼 묶음이 위에서 60ms 간격으로 8px 올라옴 | 이어짐 | ref:toss · llm-inferred | 선택 | code |
| mo-23 | 로그인·가입 시트 단계(login-start 14개 · measure-payment 13개) | 상태 전환 | 시트 안 내용이 옆으로 24px 이어지고 시트 높이가 250 로 같이 변함 (높이가 툭 점프하지 않음) | 이어짐 | law:게슈탈트 연속성 · usability:시스템 상태 가시성 | 권장 | code |
| mo-24 | measure-request.default 질문 단계 | 화면 전환 | 다음 질문은 오른쪽에서, 이전 질문은 왼쪽에서 250 + 위 막대 한 칸이 차오름(mo-13) | 이어짐 · 진행감 | law:목표 기울기 효과 · usability:시스템 상태 가시성 · ref:toss | 필수 | code |
| mo-25 | measure-request.loading → estimate | 완료 | 계산 중 표시 → 카드가 300 pop 으로 나타나고 금액이 0에서 600 올라감 | 보상 | law:피크엔드 · law:도허티 임계 | 권장 | code (`--mo-slow`) |
| mo-26 | measure-request.out-of-area → out-of-area-applied | 상태 전환 | 회색 안내 면이 250 로 옅은 진녹 면이 되고 체크가 튀어 오름 (회색 막힌 버튼으로 성공을 표현하지 않는다는 기존 규칙과 같은 방향) | 피드백 | usability:시스템 상태 가시성 · prd | 권장 | code |
| mo-27 | order-detail 상태 카드(진행 상태 전부: payment-pending · measure-scheduled · quote-ready · production · measuring · schedule-confirmed · in-progress · confirm-pending · done …) | 상태 전환 | 진입 또는 다른 상태로 갱신될 때 상태 그림 300 pop → 제목 · 설명이 80ms 간격으로 올라옴 + 진행 막대 새 칸만 차오름(mo-13) | 피드백 · 이어짐 | usability:시스템 상태 가시성 · pyramid-1 | 필수 | code |
| mo-28 | order-detail.in-progress · production · measuring 의 현재 진행 칸 | 진행 | 현재 칸이 투명도 60↔100% 로 천천히 숨 쉼, 2초 주기, **세 번만** 하고 멈춤 | 진행감 | usability:시스템 상태 가시성 · llm-inferred | 선택 | code |
| mo-29 | home 주문 카드 · my-orders 줄 → order-detail | 화면 전환 | 썸네일이 상세 머리로 이어지는 공유 요소 전환(View Transitions). 지원 안 되는 브라우저는 mo-02 | 이어짐 | law:게슈탈트 연속성 · ref:toss | 선택 | code |
| mo-30 | quote-checkout.default | 상태 전환 | 동의 체크를 마쳐 결제 버튼이 켜지는 순간 버튼이 한 번 102% 로 커졌다 돌아옴 (주 행동 강조) | 주의 끌기 | usability:시스템 상태 가시성 · ui-detail:F | 선택 | code |
| mo-31 | 사진: home 사례 카드 · completion-review PhotoCompare · my-orders 썸네일 · chat 사진 | 등장 | 사진이 늦게 와도 빈 칸 색 위에서 250 페이드로 나타남 (튀어나오지 않음) | 이어짐 | usability:시스템 상태 가시성 | 권장 | code |
| mo-32 | completion-review.review 별점 | 누름 | 고른 별까지 40ms 간격으로 하나씩 300 pop, 라벨이 바뀜 | 보상 · 피드백 | law:피크엔드 · ref:toss | 권장 | code |
| mo-33 | order-detail.done · as-requested · as-request.submitted · submitted-paid · completion-review.review(제출) | 완료 | 3D 아이콘이 500 로 튀어 오르고(−6°→+2°→0°) 점 10개가 한 번 퍼짐 → 제목 올라옴. **그 순간 한 번만** | 보상 | law:피크엔드 · usability:시스템 상태 가시성 | 권장 | code (`--mo-slow`) · mo-45 로 대체 가능 |
| mo-34 | home.multiple 가로 넘김 | 상태 전환 | 한 장씩 멈춰 서는 스크롤(scroll-snap) + 다음 카드가 살짝 보이는 지금 구성 유지 | 이어짐 | usability:시스템 상태 가시성 · ref:toss | 선택 | code |
| mo-35 | chat.default 새 말풍선 | 등장 | 새 말풍선이 8px 올라오며 250 페이드, 대화창이 맨 아래로 부드럽게 따라감. 처음 열 때 있던 말풍선은 움직이지 않음 | 이어짐 | usability:시스템 상태 가시성 · law:게슈탈트 연속성 | 필수 | code |
| mo-36 | chat.number-warning | 오류 | 보내기를 누르면 입력창 테두리가 빨갛게 켜졌다 1.4초에 걸쳐 사라짐 + 안내 토스트 | 주의 끌기 | usability:오류 방지 · prd | 권장 | code |
| mo-37 | chat 상대 입력 중 | 등장 | 점 3개가 차례로 투명도 변화. 서버 신호가 없는 목업이라 연출용 | 피드백 | llm-inferred | 선택 | code |
| mo-38 | masked-call.connecting | 진행 | 연결되는 동안만 퍼지는 원 2개가 1.6초 주기로 반복, 연결되면 멈추고 체크가 튀어 오름. **이 반복이 허용하는 유일한 루프** | 진행감 | usability:시스템 상태 가시성 · law:도허티 임계 | 권장 | code |
| mo-39 | wallet.charging → charge-done | 완료 | 잔액 카운트업(mo-11) + 새 내역 줄 펼침(mo-12) + 반짝임을 한 번에 | 보상 · 피드백 | law:피크엔드 · usability:시스템 상태 가시성 | 권장 | code (`--mo-slow`) |
| mo-40 | wallet.refund-requesting → refund-requested | 상태 전환 | 상태 칩 색 150 전환 + 체크(mo-10) | 피드백 | usability:시스템 상태 가시성 | 선택 | code |
| mo-41 | deposit.default → released · compensated | 상태 전환 | 상태 아이콘 300 pop + 바뀐 금액 줄 반짝임(mo-12) | 피드백 | usability:시스템 상태 가시성 | 선택 | code |
| mo-42 | profile-edit.default 저장 후 | 완료 | 저장된 값 줄이 옅은 진녹으로 한 번 반짝(mo-12) + 저장 토스트(mo-05) | 피드백 | usability:시스템 상태 가시성 | 선택 | code |
| mo-43 | `error` 필수 19개 화면(예외 머리글 + Callout) | 오류 | 3D 아이콘이 300 pop(**흔들지 않음**), 제목 → 할 일 안내가 80ms 간격으로 올라옴. 오류에서 불안을 키우지 않음 | 주의 끌기 | usability:오류 메시지 · usability:시스템 상태 가시성 | 권장 | code |
| mo-44 | withdraw.withdrawn (비필수 상태) | 완료 | 조용한 400 페이드 + `withdraw-wave` 아이콘 한 번 인사. 다른 화려한 모션 없음 | 이어짐 | law:피크엔드 · llm-inferred | 선택 | code |
| mo-45 | 완료 축하 — Blender (§5 B1) | 완료 | mo-33 의 고품질 판 | 보상 | law:피크엔드 | 권장 | blender |
| mo-46 | 빈 화면 — Blender (§5 B2) · my-orders.empty · wallet.empty · deposit.empty · chat.empty | 등장 | 빈 상태 3D 가 1.2초 한 번 움직이고 멈춤 | 이어짐 · 따뜻함 | law:피크엔드 · ref:toss | 권장 | blender |
| mo-47 | 온보딩 3장 — Blender (§5 B3) | 등장 | 3D 그림이 4초 이음새 없는 반복으로 아주 천천히 둥실 | 첫인상 | ref:toss · llm-inferred | 선택 | blender |
| mo-48 | order-detail.default(기사 찾는 중 · `finding`) — Blender (§5 B4) | 진행 | 돋보기 훑기 3초 반복. 상태가 바뀌면 정지 | 진행감 | usability:시스템 상태 가시성 | 선택 | blender |

## 3. 데모와 이 표의 대응

- 데모 카드는 **필수 11 + 권장 code 20 = 31장** + Blender 4장(정지 이미지 + "Blender 제작 예정" 표시). 선택 13개(code)는 데모에 넣지 않았다 — 필요하다고 판단되면 말해 주면 추가한다.
- 카드마다: mo-id · 이름 · 설명 · `모션 없음 / 모션 있음` 토글(없음 = 지금 앱 그대로) · `다시 재생`. 화면 맨 위 `모션 줄이기 켜기` 스위치로 이동 · 확대 · 반복이 꺼진 모습을 전부 같이 볼 수 있다. 실제 `prefers-reduced-motion` 설정도 같은 방식으로 반응한다.
- 실제 앱 컴포넌트(`StageProgress` · `StepProgress` · `QuestionProgress` · `PageDots` · `SelectTile` · `StarRating` · `ChatBubble` · `AmountRows` · `Card` · `ErrorCallout` · `AppSheet` · `ConfirmDialog` · 3D 아이콘 · 앱 CSS)를 그대로 불러다 쓴다. 모션 규칙은 `motion.css` 에 `[data-motion="on"]` 범위로만 얹어서 `src/` 원본은 고치지 않았다.
- SEED 기본 그대로인 카드(mo-03 · 04 · 05 · 09)는 전/후 토글이 없다 (SEED 기본을 끌 수 없어서).
- SEED Tabs 막대 이동(mo-15) · 뼈대 반짝임(mo-06) · 스위치 이동(mo-17)은 SEED 기본이라 `모션 없음`에서도 남는다.

## 4. 피해야 할 것 · 성능 · `모션 줄이기`

### 피해야 할 것

1. **읽기 방해**: 본문·금액이 움직이는 동안 읽게 만들지 않는다. 입장 모션은 모두 250~300ms, 이동 24px 이하. 카운트업은 사용자가 행동한 직후 1회만(화면 진입마다 X).
2. **반복(루프) 금지가 기본**: 허용은 연결 중(mo-38) 하나와 SEED 기본(스켈레톤 · ProgressCircle)뿐. mo-28 숨쉬기는 세 번 후 멈춤. 반복은 "진행 중"이라는 뜻이 있을 때만.
3. **오류 · 거절 · 취소 · 탈퇴 확인에는 장식을 얹지 않는다** (§6 정지 유지). 오류의 흔들기는 입력칸 하나에만, 한 번.
4. **한 화면에 동시에 움직이는 곳은 둘까지**: 새 모션이 겹치면 하나(가장 중요한 것)만 남긴다. 예: 완료 화면은 mo-33 하나 + 진행 막대.
5. **주 행동을 가리지 않는다**: 모션 때문에 버튼이 늦게 눌리면 안 된다 — 입장 모션 중에도 버튼은 즉시 눌린다(`pointer-events` 건드리지 않음).
6. **토스 브랜드 요소 금지**: 토스의 고유 연출(색 · 로고 · 캐릭터)은 쓰지 않고 원칙(짧고 즉각적인 피드백 · 이어짐)만 쓴다.

### 성능 (60fps)

- 움직이는 속성은 `transform` · `opacity` 만 쓴다 (`will-change` 는 쓰지 않음 — 짧은 모션이라 불필요).
- 예외 3가지(모두 짧고 한 번): ① 안내 박스 · 새 줄 펼침(`grid-template-rows`, mo-07 · 12) ② 시트 안 높이 보간(`height`, mo-23) ③ 색 · 면 전환(`background-color` · `outline-color`, 150ms 이하 또는 mo-36 1.4초 한 번). 이 셋은 레이아웃·페인트가 일어나므로 **저사양에서 확인 필요**하다(구현 뒤 측정).
- 진행 막대 칸 채움은 칸의 색 면(`::after`)을 `scaleX` 로 늘려서 만든다 (`width` 보간 아님).
- 카운트업은 `requestAnimationFrame` 한 개, 값이 끝에 닿으면 멈춤. 동시에 2개 이상 돌리지 않는다.

### `prefers-reduced-motion` — 줄이면 무엇으로 대체

| 모션 | 줄이면 |
|---|---|
| 화면 · 단계 · 목록의 이동(mo-02 · 14 · 21 · 22 · 23 · 24) | 이동 0, **페이드만**(250ms → 150ms 로 줄여도 됨) |
| 튀어 오름(mo-10 · 16 · 20 · 26 · 27 · 32 · 43) | 확대 없이 나타남(투명도만) |
| 펼침(mo-07 · 12) | 즉시 펼침(높이 보간 없음), 반짝임은 투명도 페이드만 |
| 오류 흔들기(mo-08 · 17) | 흔들림 없음 — **빨간 선 + 오류 문구가 남아 있으므로 정보는 그대로** |
| 카운트업(mo-11 · 25 · 39) | 끝값을 바로 표시 |
| 진행 막대 채움(mo-13) | 즉시 채워진 상태 |
| 축하(mo-33 · 45) | 폭죽 끔, 정지 이미지 (mo-45 는 정지 대체 이미지) |
| 반복(mo-28 · 38 · 47 · 48) | 반복 끔. mo-38 은 원 대신 `연결하고 있어요` 문구만 |
| 숨쉬기 · 입력 중 점(mo-28 · 37) | 정지 상태 |

- 중요한 발견: SEED CSS 에서 `prefers-reduced-motion` 을 처리하는 곳은 **눌림 크기(`--seed-scale-*` · `seed-scale-feedback`) 두 군데뿐**이다 (확인: `node_modules/@seed-design/css/all.css` 의 `@media (prefers-reduced-motion: reduce)` 2개). 시트 · 다이얼로그 · 토스트 · 스켈레톤 · 탭 · ProgressCircle 은 모션 줄이기를 켜도 그대로 움직인다. `design-rules.md` §6 의 "사용자가 모션 줄이기를 켜면 전환을 줄이는 SEED 기본 동작을 따른다" 는 눌림 크기에만 맞는 말이다.
  - 제안(선택지 H): 앱 전체에 한 번만 — `@media (prefers-reduced-motion: reduce)` 안에서 `animation-duration` · `transition-duration` 을 `0.01ms` 로, `animation-iteration-count` 를 `1` 로. 단 ProgressCircle 회전은 "처리 중" 표시라 **제외**(필수 모션 — 접근성 기준에서도 정보 전달용은 예외).

## 5. Blender 3D 모션 후보 (4개 · 소수만)

조건: 스타일은 `design/3D icon reference/` 의 통통한 플라스틱 3D 이모지 계열. 기존 `public/assets/3d-icon-gpt/` 아이콘과 같은 모양 · 같은 정사각 캔버스로 맞춘다. 결과물 위치 제안: `public/assets/3d-blender/motion/` (지금 비어 있음). 앱에 넣는 방식은 `<video>`(투명 webm) 또는 이미지 시퀀스 → 코드에서 정지 이미지로 대체 가능하게.

| id | 순간 | 길이 · 반복 | 정지 대체 이미지 | 파일 형식 | 기존 3D 아이콘과의 관계 | 쓰는 곳 |
|---|---|---|---|---|---|---|
| mo-45 / B1 | 완료 · 축하 | 1.6초 · **한 번** (끝에 정지) | 마지막 프레임 = `3d-icon-gpt/status/celebrate.png` | 투명 webm(VP9 alpha) 256px + 이미지 시퀀스 백업(PNG 48장 · 30fps) | `celebrate.png` 를 **확장** — 선물 상자가 열리며 리본이 풀림 | order-detail.done · as-requested · as-request.submitted · submitted-paid · completion-review 후기 제출 |
| mo-46 / B2 | 빈 화면 | 1.2초 · **한 번**, 이후 정지 | 첫 프레임 = 기존 `empty-orders.png` · `empty-history.png` · `empty-chat.png` | 투명 webm 192px ×3 (아이콘별) | 세 아이콘을 **확장** (뚜껑이 살짝 열렸다 닫힘 · 말풍선이 통통 튐 등 아이콘마다 한 동작) | my-orders.empty · wallet.empty · deposit.empty · chat.empty |
| mo-47 / B3 | 온보딩 히어로 | 4초 · **반복**(이음새 없이) · 모션 줄이기면 정지 | 기존 `onboarding/onboard-price.png` · `onboard-master.png` · `onboard-care.png` | 투명 webm 288px ×3 | 세 아이콘을 **확장** (아주 느린 둥실 + 회전 ±4°) | onboarding 3장 (선택) |
| mo-48 / B4 | 기사 찾는 중 | 3초 · **반복** · 상태가 바뀌면 정지 | 기존 `status/finding.png` | 투명 webm 192px | `finding.png` 를 **확장** (돋보기가 좌우로 훑음) | order-detail.default (선택) |

- 필수 판단: 이 4개는 어느 것도 서비스가 못 쓰게 되는 것이 아니다. B1 · B2 는 "완료 · 빈 화면"이라는 감정이 큰 순간이라 권장, B3 · B4 는 반복이 들어가서 선택.
- Blender 판이 나오기 전에는 B1 은 mo-33 코드판으로, 나머지는 정지 이미지로 두면 된다 (모두 정지 이미지를 정상 상태로 가정해 설계됨).
- 데모에서는 정지 이미지 + "Blender 제작 예정" 표시만 한다 (`mo-45 ~ mo-48` 카드).

## 6. 정지 유지 규칙 (모션을 넣지 않는 곳)

| 대상 | 이유 |
|---|---|
| issue-result.rejected · appeal-rejected · order-detail.cancelled · closed | 거절 · 취소 소식에 장식을 얹으면 가벼워 보인다. 기본 입장(mo-02)과 SEED 기본만 |
| withdraw.blocked · withdraw 확인창 | 되돌릴 수 없는 일. 확인창은 SEED 기본(mo-04)만 |
| quote-checkout.expired · masked-call.out-of-hours · my.support-after-hours | 시간·기한 안내 — 숫자 카운트다운 연출 없음 (불안을 키움) |
| 금액이 크게 보이는 줄(견적 · 결제 합계)의 처음 진입 | 계산이 끝난 값은 그대로 보인다 (카운트업은 충전 · 보상 · 예상 가격대에만) |
| 입력 중인 필드 · 약관 본문 | 읽는 중에는 움직이지 않는다 |
| 앱 바 · 하단 행동 영역 · 하단 탭 | 늘 같은 자리 — mo-02 에서도 움직이지 않는 영역으로 고정 (화면 본문만 이동) |

## 7. 화면 20개 × 적용 지도

(각 화면의 **필수 상태 전체**에는 mo-01 · 02 가 기본으로 깔린다. 아래는 그 위에 얹히는 것.)

| 화면 | 필수 상태 수 | 적용 모션 | 정지 유지 |
|---|---|---|---|
| splash | 2 | 20 · 43(error) | — |
| onboarding | 3 | 21 · 47(선택) | — |
| login-start | 6 | 22 · 23(시트 14) · 08(sms-verify-error · name-save-error) · 09(signing-in · name-saving) · 10(account-linked) · 43 | — |
| measure-request | 8 | 24 · 16 · 25 · 26 · 06 · 43 · 05(open-alert-toast) | — |
| measure-payment | 7 | 23(시트 13) · 08 · 09 · 07(wallet-insufficient) · 10(account-linked-sheet) · 16(결제 수단) · 06 · 43 | — |
| order-detail | 20 | 27 · 13 · 12 · 07(unassigned-24h · issue-reported) · 33(done · as-requested) · 29(선택) · 28(선택) · 48(default · 선택) · 06 · 43 · 03·04·05(시트 2 · 다이얼로그 9 · 토스트 1) | cancelled · closed |
| quote-checkout | 8 | 16 · 12(recalculating) · 09(paying) · 07(pay-error · wallet-insufficient) · 30(선택) · 06 · 43 | expired |
| completion-review | 5 | 31 · 32 · 33 · 06 · 43 · 03·05(시트 5 · 토스트 3) | — |
| home | 6 | 14(선택) · 29(선택) · 31 · 34(선택, multiple) · 19(선택) · 06 · 43 | — |
| my-orders | 6 | 15 · 14(선택) · 31 · 46(empty) · 19(선택) · 06 · 43 | — |
| issue-result | 10 | 13 · 07 · 10(revisit-confirmed · appeal-submitted) · 11(compensation-received) · 06 · 43 | rejected · appeal-rejected |
| as-request | 10 | 13(status) · 10(submitted · submitted-paid) · 33 · 09(paying) · 07(out-of-warranty · pay-error · wallet-insufficient) · 16(슬롯 시트) · 06 · 43 | — |
| chat | 6 | 35 · 36 · 31 · 37(선택) · 46(empty) · 06 · 43 | closed |
| masked-call | 4 | 38 · 43 | out-of-hours |
| my | 5 | 14(선택) · 06 · 43 · 03·04(시트 3 · 로그아웃 확인창) | support-after-hours |
| profile-edit | 4 | 08(reauth) · 42(선택) · 06 · 43 · 05 | — |
| notification-settings | 4 | 17 · 06 · 43 · 05 | — |
| wallet | 10 | 39(charging→charge-done) · 11 · 12 · 16(충전 금액) · 40(선택) · 09 · 46(empty) · 06 · 43 | — |
| deposit | 6 | 41(선택) · 12 · 46(empty) · 06 · 43 · 03(시트 4) | — |
| withdraw | 5 | 06 · 43 · 04(확인창 2) · 44(withdrawn · 선택) | blocked · 확인창 |

## 8. 오버레이 지도

| 종류 | 고유 개수(화면별) | 적용 |
|---|---|---|
| 시트 | 61 | mo-03(SEED 기본). 단계가 있는 가입 시트(login-start 14 · measure-payment 13)만 mo-23 추가. 시트 안 선택 옵션은 mo-16, 시트 안 완료는 mo-10 |
| 다이얼로그 | 14 (order-detail 9 · withdraw 2 · as-request 1 · my 1 · profile-edit 1) | mo-04(SEED 기본)만 — 되돌릴 수 없는 일에 장식 없음 |
| 토스트 | 15 | mo-05(SEED 기본). 오류 토스트(notification-settings · profile-edit.reauth-error · chat.number-warning)는 각각 mo-17 · mo-08 · mo-36 이 입력 쪽에서 같이 반응 |

## 9. 반영 현황 (G3 와의 관계)

- **2026-11-09 반영 완료**: `design-rules.md` §6 개정 · `custom-registry.json` `motionTokens` 등록 · 데모 정리. status 는 draft — `/approve G3` 재승인 필요. 아래는 원래 제안 때의 순서(참고).


- 이번 작업은 **제안 + 데모**다. 승인된 `design-rules.md`(G3)는 고치지 않았다. 원하는 범위를 정해 주면 다음 순서로 반영한다:
  1. `design-rules.md` §6 모션 절을 이 문서의 토큰 · 규칙으로 개정(+ 3번 "SEED 기본 동작" 문구 정정) — **status 는 draft 로 되돌아가므로 `/approve G3` 재승인이 필요**하다.
  2. (선택지 G 를 승인하면) `--mo-slow` · 시작 크기 0.85 를 토큰 항목으로 등록.
  3. `/build` 가 `src/styles/app-motion.css` 한 파일에 모션 규칙을 모아 넣는다 — 데모 `motion.css` 의 `[data-motion="on"]` 만 떼어 내면 거의 그대로다. 화면 코드의 마크업 변경은 mo-02(화면 전환 래퍼) · mo-27(상태 카드 key) · mo-35(말풍선 key) · mo-11/12(카운트업 훅) 정도다.
  4. 구현 뒤 `measure` 로 모션 길이 · 거리를 `design/04-build/evidence/` 에 남기고, 예외 3가지(§4 성능)는 저사양 확인.
- `seed-map.json` · `custom-registry.json` 은 바꿀 필요가 없다 (새 컴포넌트가 아니라 기존 요소에 모션 규칙을 얹는 것).
- Blender 4종(§5)은 선택지 F 에서 고른 것만 별도로 만든다 (`/rules` 가 아니라 3D 제작 흐름 · `asset-tool-split` 규칙대로 Blender).

- **2026-11-09 라운드 14 반영**: 구현 축소를 규칙에 맞춤(design-rules §6.3) — mo-07 올라옴+페이드 · mo-08 입력칸 있는 오류(충전 금액)만 · mo-12 deposit 줄 제외 · mo-26 체크 튀어 오름만 · mo-38 연결 완료 체크 없음 · mo-06 데이터 불러오는 화면만. §6.7 모션 줄이기는 transform 제거 + `--seed-duration-d3` 짧은 페이드로 정리, 500ms 는 §6.2 의 유일한 직접값 예외(별칭 변수 없음).
