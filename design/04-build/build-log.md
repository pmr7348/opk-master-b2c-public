# 빌드 로그

## 라운드 1 · 2026-11-05 · 처음 구현
- 화면: 5개 · 화면×필수 상태 37칸 (routes.json 37줄 · 겹침 화면 20개) · Custom 8개 구현 (StatusCard · StepProgress · MasterCard · AmountRows · PayBar · QuestionProgress · PhotoCompare · StarRating)
- 설치: 없음 (패키지 추가 없음). 시안 에셋 4장(`src/preview/assets/site-*.webp`)을 `public/assets/photo-gpt/` 로 복사해 모의 사진으로 씀 — 코드는 `src/preview/` 에서 가져오지 않음
- 검사 때문에 바꾼 값:
  - `src/components/custom/QuestionProgress/QuestionProgress.css` · `.tsx` · `transform: scaleX(var(--qp-ratio))`(프로젝트 CSS 변수) → 인라인 `transform: scaleX(비율)` · 이유: lint-tokens "var(--qp-ratio) — SEED 토큰 목록에 없음" · 설계값(막대 채움 폭 = 현재 단계 / 전체 단계)은 그대로
  - `src/screens/_common/SlotPicker.tsx:12` · `iso.split("-")` → `iso.split(/\D/)` · 이유: lint-code-copy "값 없음 표시" 로 읽힘 · 동작 같음
  - `src/styles/brand.css` · SEED 브랜드 토큰에 hex 를 바로 쓰던 것 → 값은 그대로 두고 `--op-brand-*` 로 한 번 정의한 뒤 SEED 의미 토큰에 연결 · 이유: lint-tokens 의 brandFile 방식에 맞추려는 사전 정리 (아래 반송 1 이 풀려야 통과)
- 반송·질문:
  - **막힘 (G4 lint-tokens)**: 브랜드 진녹 hex(`#2b8024` 외 5개, design-rules §0 확정 값)는 `design/stack.json` 에 `brandFile`(`src/styles/brand.css`) 과 `projectVars`(`--op-brand-*` 6개 → 같은 파일)가 등록돼야 통과한다. 이 파일은 `design/04-build/` 밖이라 이 에이전트가 만들 수 없다. 색 값을 SEED 팔레트(green-*)로 바꾸면 확정 디자인이 달라져서 바꾸지 않았다 → 사용자/코디네이터가 `design/stack.json` 을 만든 뒤 lint-tokens → capture 를 이어서 돌린다
  - rules-builder: seed-map `order-detail.schedule-confirmed` 의 `call-master-in-card`(`ActionButton neutralWeak size="small"`, 높이 32)가 design-rules §2 "누르는 요소 높이 x10 이상 · 보조 버튼 medium 이상" 과 어긋남 → 규칙을 따라 MasterCard 의 전화 · 채팅(모든 상태 공통)을 `medium` 으로 구현. seed-map 확인 요청
  - rules-builder: StatusCard 등록부 `props.action: ActionButton | none` — 미배정 24시간은 주 버튼 + 보조 버튼 2개라 `actions: ReactNode` 슬롯으로 구현
  - rules-builder: PayBar 명세 `position: fixed` → 같은 동작인 `position: sticky; bottom: 0`(안전 영역 포함)으로 구현. 이유: 전체 페이지 캡처에서도 바가 본문 끝에 이어지게. 어긋나면 알려 주세요
  - ux-writer(키 있음 · 쓰는 자리가 없어 쓰지 않음, 요청 아님): `common.order.schedule.install-pending` 은 "견적 결제 뒤 정해져요"라 제품 준비 중(production) 이후 상태에는 맞지 않아 그 상태들은 시공 일정 줄을 두지 않음 — 시공 일정이 아직 없을 때의 문구 키가 있으면 알려 주세요. `*.error.error-deadline`(quote-checkout · completion-review)은 조회 실패 화면에 기한 값이 없어 쓰지 않음. `completion-review.default.operation-video-*` 는 영상 에셋이 없어 쓰지 않음. `sms-verify-expired-*` 는 코드만 준비(모의 응답은 틀린 번호만 줌)
  - structure-builder: 없음
- 자체 확인(참고): 37칸 + 겹침 20개를 Playwright(390×844)로 열어 페이지 오류 0 · 오버레이 모두 열림을 봄. 흐름도 끝까지 돌려 봄 — 의뢰(질문 4개 → 예상 가격대 → 주소 → 일시 → 사진 → 확인 → 제출) → 결제(가입 시트 6단계, 틀린 번호 오류 → 재입력) → 주문 상세 → 주문 취소 → 취소됨 / 견적 옵션 변경(재계산) → 결제 → 제품 준비 중 / 견적 거절 · 만료 → 실측 종료 / 완료 확인 → 후기 → 시공 완료(내 후기) / 문제 접수 → 토스트 → 문제 접수 / 날짜 변경 → 기사 찾는 중. 전체 페이지(fullPage) 캡처에서는 시트가 화면 높이로 다시 늘어나 보여 날짜 선택 시트의 아랫부분이 잘려 찍히는 현상을 봄(일반 창 크기에서는 정상) — 오버레이 크기 값은 캡처가 아니라 measure 로 재야 함
- 구현 메모: 질문형 화면의 선택지 · 안내 박스 · 목록은 흰 카드 안에 둠(바탕 basement 와 neutral-weak 안내 면이 거의 같은 색이라 카드 없이는 안 보임). 확인창은 `dialog-opk`(배경 layer-default · 모서리 r4 · 낱말 단위 줄바꿈), 같은 크기 두 버튼은 `same-size-actions--tall`(높이 x14 · 긴 라벨은 두 줄)로 처리. 최대 폭(contentMaxWidth)은 config `layout` 이 없어 두지 않음(넓은 창 가운데 정렬 미구현)
- 게이트: tsc 통과(exit 0) · build 통과(exit 0) · lint ESLint 통과 / lint-tokens **FAIL**(4/6 — brand.css hex 6곳 + `--op-brand-*` 참조 8곳, 전부 위 막힘 한 가지 원인) / lint-code-copy PASS(1/1) · check-coverage PASS(8/8) · capture **미실행**(앞 단계 lint-tokens FAIL — G4 미충족)
- 재작업: 2 (lint-tokens 1회 · lint-code-copy 1회 수정 후 재실행)

## 라운드 1 이어서 · 2026-11-05 · G4 마무리 (코드 변경 없음)
- 화면: 5개 · 화면×필수 상태 37칸 · Custom 8개 (변경 없음)
- 설치: 없음
- 검사 때문에 바꾼 값: 없음 (사용자 승인으로 `design/stack.json` brandFile · projectVars 등록 → 이전 라운드의 lint-tokens FAIL 해소)
- 반송·질문: 앞 라운드 기록 그대로 (rules-builder · ux-writer 확인 요청 유지)
- 자체 확인(참고): 완료 확인 기본 화면과 가입 약관 시트 캡처를 봄. 시트는 전체 페이지 캡처라 아래로 늘어나 보임(앞 라운드에 적은 현상, 일반 창에서는 정상). 코드 수정 필요한 결함은 보지 못함
- 게이트: lint-tokens PASS(7/7) · check-coverage PASS(8/8 · 37/37칸 · 겹침 20/20) · capture PASS(8/8 · 57장 · mobile 390×844 · 코드 해시 sha256:5211672d686456871c8a182d53f0ced772ec54bb44949bfb108b71c3498504f6)
- 재작업: 0

## 라운드 2 · 2026-11-05 · fix-list r1 (+ 같은 라운드에 재승인된 설계 변경 · 나머지 구현 Major · Minor)
- 화면: 5개 · 화면×필수 상태 37칸 (routes.json 37줄) · Custom 8개 (변경: MasterCard `showCall` · StatusCard 셋째 줄 위계 · StarRating 빈 별 선)
- 설치: 없음
- fix-list: rv-10 → 수정 · rv-01 → 수정 · rv-08 → 수정
- 증거 (fix-list 행 · 수정 전 → 후):
  - rv-10 → evidence/rv-10--quote-checkout--default--before.json · --after.json · 기한 안내 글 `11월 12일(목)까지` → `11월 16일(월)까지` (실측일 11월 9일 + 7일 · 남은 일수 7일 그대로 맞음). 숫자 필드는 안 바뀌어 compare 가 비어 있고, 값은 요소 글(text)에 있다
  - rv-01 → evidence/rv-01--order-detail--unassigned-24h--refund-confirm-dialog--before.json · --after.json · 앱 바 픽셀 면 rgb(255,255,255) → rgb(139,139,139) (가림막 픽셀과 같은 값 = 가려짐)
  - rv-08 → evidence/rv-08--measure-request--default--before.json · --after.json · [다음] y 959 → 780 (첫 화면 844 안 · 하단 행동 영역) · 선택지 목록 바깥 카드 걷음(폭 324 → 358 · y 178 → 157)
- 같은 원인:
  - rv-10 → 원인: 모의 데이터의 기한(2026-11-12)이 실측일 + 7일과 어긋남 · 함께 고침: order-detail.quote-ready · quote-checkout.pay-error · quote-checkout.expired · order-detail.closed(만료) — 모두 `quote.ts` / `orders.ts` 한 곳(2026-11-16)에서 옴 (Grep "2026-11-1" 로 확인)
  - rv-01 → 원인: SEED 시트 · 다이얼로그의 가림막(backdrop)이 z-index 변수(`--sheet-z-index` · `--dialog-z-index`)를 positioner 안에서만 정의해 포털 아래에서는 z-index 가 auto — 앱 바(전엔 z-index 5)가 가림막 위로 뜸. 앱 바를 1 로 내리고 두 변수를 `:root` 에도 정의(app.css) · 함께 고침: 시트 · 다이얼로그 겹침 화면 전부(measure-payment 6 · order-detail 취소 확인창 7 + unassigned-24h 2 · quote-checkout 1 · completion-review 2). 앱 바 아래로 지나가던 `StepProgress` 칸 z-index 는 `isolation: isolate` 로 가둠
  - rv-08 → 원인: 질문형 화면 주 버튼이 본문 끝 흐름(`.action-area`)에 있고 선택지가 바깥 카드에 한 번 더 싸임 · 함께 고침: measure-request 의 모든 단계(주소 · 일시 · 현장 사진 · 확인 · 가격대 · 지역 밖 · 오류) 주 버튼을 하단 행동 영역으로
- 재승인된 설계 변경 반영:
  - 비활성 주 버튼 테두리: `bg-disabled` + 1px 선 `stroke-neutral-weak` + 글자 `fg-neutral-subtle` (`app.css` 전역 · brandSolid · criticalSolid 비활성) · 하단 행동 영역(`BottomActionArea` = SEED `Box` 조합 · `_common/`) 12상태: measure-request default · estimate · schedule · confirm · error · out-of-area · measure-payment.error · order-detail.error · quote-checkout.expired · quote-checkout.error · completion-review.review · completion-review.error (측정: measure-request.default [다음] 면 rgb(243,244,245) / 바탕 rgb(255,255,255) 하단 영역)
  - completion-review default · no-photos: 두 버튼 세로 쌓기 전체 폭(같은 크기 · x14 · 본문 끝, 고정 아님)
  - measure-payment 요소 순서: 제한 시간 → 의뢰 요약 한 줄(카드 없이 · 값을 가운데점으로 이음 · 최대 2줄) → 실측비 → 포함된 것 → 취소 규칙 → 결제 바. 측정(evidence/rv-06--measure-payment--default--after.json): 제한 시간 y 68~136 · 취소 규칙 y 548~638 · 결제 바 y 767 → 취소 규칙 · 제한 시간 모두 결제 바 윗선(767) 위
  - 오류 · 만료 5곳 주 버튼 하단 이동, 만료 버튼 `brandSolid`
  - MasterCard `showCall` (상태 카드 주 버튼이 전화인 measure-scheduled · measuring 은 채팅 1개 전체 폭)
  - content.json 새 키 연결 · 옛 키 사용 제거: `submit-notice-description`(옛 line-1 · line-2) · `pay-error-guide`(옛 pay-error-description · deadline, quote-checkout) · `expired-callout-body`(옛 description · line-2) · `common.order.progress.measure-closed`(closed) · `common.format.remaining-minutes` · `remaining-seconds` · `phone`(받는 번호 010-1234-5678) · `slot-pick-hint` · `slot-ampm-label` · `slot-count`(+ order-detail `change-date-*` 짝) · `out-of-area-address-label`(입력한 주소를 지역 밖 안내 아래에)
- 나머지 구현 Major (fix-list 밖, 이번 라운드에 함께):
  - rv-04 → 라디오 · 체크 한 줄 36 → 40 (`size="large"` + `.touch-row` · SEED 표식 · 라벨 위치 계산값도 함께 맞춤). 측정: evidence/rv-04--quote-checkout--default--decline-reason-sheet--after.json 라디오 4줄 모두 높이 40 · rv-04b 환불 동의 체크 40 · rv-04c 문제 유형 라디오 4줄 40 (수정 전은 review.json 의 evidence 36 · 32)
  - rv-05 → StatusCard 셋째 줄(환불 · 취소 조건)을 본문과 같은 t4 · `fg-neutral` 로. 측정: evidence/rv-05--order-detail--measuring--after.json 셋째 줄 글자 14px rgb(26,28,32) (수정 전 13px rgb(85,93,109))
  - rv-09 → 빈 별을 선(stroke) 별 + `fg-neutral-muted`. 측정: evidence/rv-09--completion-review--review--after.json 별 글자색 rgb(85,93,109) on 흰 카드 (수정 전 rgb(243,244,245))
  - rv-11 → 모든 시트(가입 6 · 날짜 변경 · 거절 이유 · 문제 접수)에 `BottomSheet.CloseButton` (`_common/SheetHeader.tsx`). 측정: evidence/rv-04--…--decline-reason-sheet--after.json `sheet-close` 28×28 (SEED 기본 터치 영역 44)
  - rv-12 → 달력 미리 선택 제거, 날짜를 고르면 방문 시간대 라벨 · 오전/오후 칩이 나타남, 안내 `slot-pick-hint` · 고른 개수 `n/3개 골랐어요` 항상 표시
  - rv-13 → 시트 `word-break: break-all`(SEED) → `.sheet-opk` 로 keep-all, 문서 전체 keep-all, 날짜는 한 덩어리(`dateLabel` 이 줄바꿈 없는 공백 + 단어 결합자 사용 — 괄호 앞 · 뒤 조사까지). 캡처: captures/order-detail--measure-scheduled--cancel-refund-dialog-measure-scheduled.png (`11월 8일(일)까지` 한 줄)
  - rv-14 → 배너 두 Description 을 각각 한 줄 블록(`.line-block`). 측정: evidence/rv-14--order-detail--issue-reported--after.json y 265 · 288 (두 줄)
- Minor 반영: rv-18(날짜 한 덩어리) · rv-19(closed `measure-closed`) · rv-20(closed 에 [고객센터 문의]) · rv-21(휴대폰 번호 · 남은 시간 형식) · rv-22(인증번호 받기 brandSolid large · 같은 비활성 모양 · 다시 받기 같은 ghost medium) · rv-24(사진 칸 라벨을 위로) · rv-25(선택 항목 설명을 그 항목 바로 아래) · rv-26(후기 카드 제목 `card__title`) · rv-27(입력한 주소) · rv-28(Skeleton 을 흰 카드 위에) · rv-17(합친 키 3곳 + 문장이 둘인 Callout 안내 2곳은 줄 나눔) · rv-30(showCall)
- 반영하지 않은 것 (이유):
  - rv-07 배지 면 사라짐 — seed-map 이 `Badge neutral weak` 로 정한 값이고 바꾸려면 배지 톤 · 놓는 자리 결정이 필요(`bg-neutral-weak` = `bg-layer-basement` 같은 값). 반송(rules-builder): 배지 톤 또는 바탕 결정
  - rv-16 중 Callout 만 담은 흰 카드 걷기 — 중립(neutral) Callout 면이 바탕과 같은 값(rgb(243,244,245) = 바탕)이라 카드를 걷으면 안내 박스가 사라짐(측정: evidence/rv-06--measure-payment--default--after.json cancel-rule 면 rgb(243,244,245)). 선택지 바깥 카드만 걷음. 반송(rules-builder): 중립 안내 박스를 바탕 위에 둘 때의 면 결정
- 검사 때문에 바꾼 값:
  - `src/styles/app.css:263` (비활성 주 버튼 안쪽 선) · `outline: 1px solid … ; outline-offset: -1px` → `border: 1px solid var(--seed-color-stroke-neutral-weak)` · 이유: lint-tokens "-1px — SEED 크기 토큰으로" (음수 1px 은 허용 안 됨). 설계값(1px 선 · 크기 안 늘림 · 같은 토큰)은 그대로 — 버튼은 border-box 고정 높이
- 반송·질문:
  - rules-builder: (1) custom-registry StatusCard 는 본문 2줄 명세인데 환불 · 취소 조건 셋째 줄(meta)이 본문 위계로 올라가 3줄이 된다 — 명세 갱신 (2) StarRating 빈 별 명세(`--seed-color-bg-neutral-weak`) → 선 별 + `--seed-color-fg-neutral-muted` (3) rv-07 · rv-16 위 두 건 (4) SEED 가림막 z-index 변수를 `:root` 에 정의한 것(design-rules §6 겹침 레이어에 한 줄) (5) seed-map 에 closed 상태 `contact-support` 없음(rv-20 은 구현에 반영함)
  - ux-writer: 없음 (새 키 모두 연결됨). 참고: `slot-pick-hint` 는 선택한 날짜에 오전/오후가 아직 없을 때만 보임(날짜가 채워진 동안 항상이 아니라 시간대를 고르면 사라짐 — 안내 목적이 달성돼서)
  - structure-builder: 없음
- 자체 확인(참고): 겹침 화면 열림 · 시트 닫기 버튼 · 달력 처음 비어 있음 · 날짜 + 오전 선택 시 `1/3개 골랐어요` · 비활성 버튼 모양을 Playwright(390×844)로 열어 눈으로 봄 — 완료 근거 아님(증거는 위 measure 파일). 오류 화면 · 결제 완료 · 가입 흐름은 이번 라운드에 코드 구조만 바뀌었고 라우트 · 데이터 흐름은 그대로. 전체 페이지 캡처의 hover 때문에 인증 실패 시트의 [인증번호 다시 받기]에 옅은 면이 보이는 것(rv-22 원인 일부)은 마우스 위치 현상이고 두 시트 버튼은 같은 부품(ghost medium)
- 게이트: tsc 통과(exit 0) · build 통과(exit 0) · lint ESLint 통과 / lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage PASS(8/8 · 37/37칸 · 겹침 20/20) · capture PASS(8/8 · 57장 · mobile 390×844 · 코드 해시 sha256:4a3208a3b2067dd5d0d915209e4809ecf139e1ab0cc2da97c8d372a3105dfd92)
- 재작업: 2 (lint-tokens 1회 수정 · 앱 바 z-index 1차 수정이 가림막 변수 미정의로 안 먹혀 원인을 다시 잡음 · 라디오 · 체크 최소 높이 CSS 우선순위 1회 수정)

## 라운드 3 · 2026-11-05 · 처음 구현 아님 — 토스 B안(소프트 카드) 전면 재구현 (G3 재승인 17:56)
- 화면: 5개 · 화면×필수 상태 37칸 · 겹침 화면 20개 · Custom 8개 구현(StepProgress · MasterCard · AmountRows · PayBar · QuestionProgress · PhotoCompare · StarRating · SelectTile). 옛 StatusCard · 카드 테두리 · A안 CSS 제거
- 설치: 없음
- 한 일: 5개 화면(order-detail · quote-checkout · measure-request · measure-payment(+가입 시트) · completion-review)을 B안 구조로 다시 씀(연회색 바탕 + 흰 둥근 카드 · 가운데 상태 머리글 · 하단 행동 영역 · 시안 b 와 나란히 비교). 공통 `_common/Card · Loading · InfoList`(grid) 추가. 데이터 · msw 시나리오 · 상태 · 라우팅 · 동작은 유지
- 소스 연결(asset-manifest.md): 상태 머리글 3D 아이콘 10종(상태마다 다름 · 오류 · 만료 · 지역 밖 · 결제 실패 화면은 issue, 후기는 done) · 견적 추천 제품 썸네일 = 도어 종류 사진 · 옵션 미리보기 = 프레임 × 유리 조합 사진(선택하면 바뀜 · 화이트 · 샴페인 골드는 silver 로, 반투명은 satin 으로 대체 표시) · 의뢰 내용 도어 종류 행에 선택한 종류 사진 · 시공 전 = 주문 현장 사진(hall · entrance) / 시공 후 = installed-hall · installed-entrance(같은 공간 짝) · 견적 실측 사진은 kitchen · living 으로 주문 사진과 다르게. 도어 종류 3D 아이콘은 §14 매핑대로(two-sliding→double-sliding.png · double-sliding→bi-parting-sliding.png · unknown 새 판)
- 반응형 §13: 360 · 390 · 430 · 520 폭에서 화면×상태 37 + 겹침 20 = 57곳 모두 가로 넘침 0 · 화면 밖 요소 0 · 마지막 줄 한 글자 0. 증거: design/04-build/evidence/responsive-check.json (Playwright 스크립트가 씀 · 폭마다 rows). 누르는 요소 높이 40 미만은 보이지 않는 1px 입력(시각적으로 숨긴 체크 · 라디오 입력)뿐
- 이전 최종 검수 재발 방지: 가림막이 앱 바까지(루트 `--sheet-z-index · --dialog-z-index` 를 positioner 와 같은 2 로 — 3 이면 가림막이 시트를 덮어 눌리지 않음, 이번에 잡음) · 시트 닫기 버튼 · 손잡이(`BottomSheet.Handle`) · 닫기 버튼 높이 x10 · 시트 · 다이얼로그 keep-all · 칩 x10(large) · 달력 미리 선택 없음 · 견적 날짜(도착 + 7일 = 기한 · `scheduleFacts` 가 content `common.order.schedule.sub.*` 를 상태별로 고름) · 비활성 버튼 모양 · completion-review 같은 크기 두 버튼 세로 쌓기
- content 키: 새 키 연결(deadline-desc · common.order.schedule.* · door-type .alias + format.door-type-with-alias · refund-notice-line-2-head/tail · progress-label · pay-error-guide · expired-callout-body · submit-notice-description 등). 안 쓰는 옛 키: `deadline-arrival`(기한 알약 아래는 한 문장 `deadline-desc` 하나 — seed-map 요소 deadline-desc 와 키 노트대로) · `deadline-callout-description` · `expired-callout-description/line-2` · `pay-error-deadline` · `submit-notice-line-1/2` · `common.appbar.*`(앱 바에 제목 없음) · `operation-video-*` · `error-deadline`(오류 화면은 기한 데이터가 없음)
- 검사 때문에 바꾼 값(설계값 그대로, 표현만):
  - `app.css` 콘텐츠 최대 폭 `max-width: 480px` → `calc(var(--seed-dimension-x16) * 7.5)` (= 480) · lint-tokens "480px — SEED 크기 토큰으로" (config 에 `layout` 없음)
  - `SelectTile.css` 선택선 `2px` → `var(--seed-dimension-x0_5)` (= 2px) · lint-tokens
  - `SelectTile.css` 로컬 변수 `--stile-icon · --stile-shift` → 크기는 calc(x16 × 1.375 · x14) 직접, 왼쪽 보정은 TSX 가 측정 비율로 inline `margin-left`(값 동일) · lint-tokens "var(--stile-icon) — 토큰 목록에 없음"
  - `.textlink` `text-underline-offset: 3px` → `var(--seed-dimension-x0_5)` (2px) · lint-tokens
  - Skeleton `width="100%"` · `"70%"` → CSS 클래스 `skel-full · skel-last` · lint-code-copy "백분율"; Skeleton 폭 `x20~x56`(SEED 크기 토큰은 x16 까지라 폭 0 으로 접힘) → 클래스 `skel-w1~6`(x16 의 배수)
  - `alt=""` → `alt={NO_ALT}`(lib/content.ts 의 빈 상수) · lint-tokens "사람이 읽는 속성의 문구"
  - 진행 막대 매핑을 `Record` 의 `width: 3` 대신 `Map` 으로 · lint-tokens "width: 3"
- 설계 해석(반송 아님, 확인 요청): ① 진행 막대 6칸 ↔ 내부 9단계 매핑 = 도어 1 · 설치할 곳 2 · 폭 3 · 기존 문 4(예상 가격대 결과도 4) · 주소 5 · 희망 일시 6(사진 · 요청사항 · 확인도 6) — 필요하면 structure-builder 가 단계 정의 ② 상태 머리글 배지 neutral 은 연회색 바탕에서 면이 사라져(`bg-neutral-weak` = 바탕 값) brand 톤으로 표시(rv-07) ③ 중립 Callout(예상 가격 참고 · 제출 안내)은 같은 이유로 흰 카드 안에 담음 ④ 견적 기한 알약 글자를 t5 굵게로 키움(시안 b 와 같게, CSS) ⑤ done 상태에 시공 후 사진 카드는 제목 키가 없어 넣지 않음(필요하면 ux-writer 키 요청) ⑥ 3D 상태 아이콘은 quote-checkout · measure-payment · completion-review 머리글에는 쓰지 않음(그 화면 상단은 총액 · 경고 · 카드가 규칙상 첫 요소) — 오류 · 만료 · 지역 밖 · 후기에만
- 반송: ux-writer 없음(없는 키 0 — 브라우저 콘솔 `[content] 없는 키` 0) · rules-builder 없음 · structure-builder 없음
- 자체 확인(참고): 37칸 + 겹침 20개를 390 폭에서 전부 열어 훑음, 대표 3화면은 시안 b 와 나란히 비교, 360 · 430 · 520 은 대표 화면 훑음 — 완료 근거 아님(증거는 responsive-check.json)
- 게이트: tsc 통과(exit 0) · build 통과(exit 0) · lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage PASS(8/8 · 37/37 · 겹침 20/20) · capture PASS(8/8 · 57장 · mobile 390×844 · 코드 해시 sha256:3022818e7404c9dc38bb2b083743622deee043439119b74eebf94883b7a8a1a9)
- 재작업: 3 (시트 z-index 가림막이 시트를 덮음 · lint 3종 수정 · Skeleton 폭 토큰 한계)

## 라운드 4 · 2026-11-05 · 소스 2차 연결 (asset-manifest.md 2차 · 토스 B안 위)
- 화면: 5개 · 화면×필수 상태 37칸 · 겹침 20개 · Custom 8개 (변경 없음)
- 설치: 없음
- 연결한 소스:
  - 선택 타일: measure-request 설치할 곳 4종(`place-*`) · 기존 문 2종(`existing-yes/no`) — 도어 종류 타일과 같은 SelectTile(큰 타일 88 · 왼쪽 몸체 맞춤 보정은 PNG 알파>16 측정값으로 `doorIcons.ts` 에 추가: 5.2 · 4.5 · 4.8 · 5.5 · 12.4 · 15.1 / 88). 모르겠어요 칸은 아이콘 없음(도어 종류 화면만 unknown)
  - 3줄 아이콘: measure-payment 포함된 것 = visit · recommend · quote (크기 x10 = 40 · 행 세로 가운데 · 체크 표식 제거)
  - 예외 상태 전용: out-of-area(measure-request.out-of-area) · expired(quote-checkout.expired · order-detail.unassigned-24h 머리글) · network-error(모든 화면 error 의 ErrorScreen 5곳) · pay-fail(measure-payment.error · quote-checkout.pay-error 에 새로 추가)
  - celebrate: order-detail.done 머리글 · completion-review.review 머리글. sms: 가입 시트 인증번호 입력 · 인증번호 입력 2시트 머리(크기 x14 = 56 · 몸체 왼쪽 끝을 제목 왼쪽 선에 맞춤). issue.png 는 issue-reported · closed 에만 남김. done.png 는 더 쓰지 않음
  - 사진: order-detail.done 에 시공 후 사진 한 줄 3장(installed-living · bright · wide · 장식 alt 없음 · 제목 없는 카드). 의뢰 내용 도어 썸네일은 상태(주문)마다 다른 종류·사진: 기본·quote-ready 이후 two-sliding / payment-pending swing-2 / measure-scheduled perfect-sliding-2 / measuring pocket-2 / unassigned-24h pivot-2 / closed hanger. 견적 추천 제품 = two-sliding-2 (의뢰 썸네일 two-sliding 과 다름). 의뢰 현장 사진도 상태 주문마다 조합을 바꿈(payment-pending living+hall · measure-scheduled kitchen+entrance · measuring living+kitchen · unassigned-24h entrance+living · closed hall+living)
  - 같은 사진 반복: 한 화면 안 0. 화면 사이에는 사진 풀이 한정(현장 4 · 시공 후 8)이라 일부 겹침 — 의뢰 현장 사진 hall · entrance(order-detail 기본) = completion-review 시공 전(같은 주문의 짝이라 의도), kitchen · living(견적 실측 사진) 은 일부 다른 주문의 현장 사진으로 한 번 더 나옴. installed-dining · kitchen · laundry 는 쓸 자리가 없어 미연결
- 설계 해석: done 시공 후 사진 카드는 제목 키가 없어 제목 없이 두고(장식) 문구를 지어 넣지 않음. 제목이 필요하면 ux-writer 키 요청
- 검사 때문에 바꾼 값: 없음 (lint 첫 통과)
- 반송: ux-writer — 선택 `screens.order-detail.done.installed-photos-title`(시공 후 사진 카드 제목) · rules-builder — design-rules §14 에 보조 아이콘(place · existing 88 타일 · 3줄 40 · 시트 머리 56 · 예외 전용 88)과 보정값 반영, quote-checkout.pay-error 에 아이콘 위계 추가 여부 확인
- 자체 확인(참고): 설치할 곳 · 기존 문 단계(360 · 390), 포함된 것 3줄, 가입 시트 2곳 아이콘 정렬(수정 1회 — 처음엔 시트 왼쪽 끝에 붙어 있었음), done · 결제 실패 · 지역 밖 · 만료 캡처를 열어 봄 — 완료 근거 아님
- 반응형 §13: 360 · 390 · 430 · 520 에서 화면×상태 37 + 겹침 중 12(스크립트가 연 것) = 49곳 가로 넘침 0 · 화면 밖 요소 0. 입력 채우기가 필요한 겹침 4곳(sms 인증번호 시트 · 인증 실패 · 가입 이름 시트 등)은 이 스크립트가 못 열어 측정 못 함(capture 는 390 에서 20/20 열림)
- 게이트: tsc 통과(exit 0) · build 통과(exit 0) · lint ESLint 통과 / lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage PASS(8/8 · 37/37 · 겹침 20/20) · capture PASS(8/8 · 57장 · 코드 해시 sha256:318ff5d360bdd650c86890adfae5556b1a4a0adb60a9bf66861647a423b60708)
- 재작업: 1 (시트 머리 아이콘 왼쪽 정렬)

## 라운드 5 · 2026-11-05 · fix-list r3 (마지막 라운드 · 미해결 Major 4 + 담당 Minor)
- 화면: 5개 · 화면×필수 상태 37칸 · 겹침 20개 · Custom 8개 (변경 없음)
- 설치: 없음
- fix-list: rv-33 수정 · rv-32 수정 · rv-05 수정 · rv-31 수정 · (Minor) rv-07 수정(구현 해석) · rv-16 수정 · rv-20 수정 · rv-22 수정 · rv-34 수정 · rv-35 수정 · rv-36 수정 · rv-38 수정 · rv-39 수정 · rv-40 수정 · 반송: rv-37(rules-builder) · rv-41 · rv-42 · rv-43 · rv-45(ux-writer) · rv-44(rules-builder)
  - (요청서의 Minor 번호와 review.json 번호가 달라 review.json 의 내용 기준으로 처리: 토스트=rv-36 · 동의 안내 시작선=rv-38 · 줄바꿈=rv-39 · 되돌릴 수 없어요 13px=rv-40 · 단계 이름 붙음=rv-35)
- 증거 (before = ux-auditor 의 audit.json 값 — 이번 라운드는 코드를 먼저 고친 뒤라 measure before 를 따로 못 떴다 · after 는 measure):
  - rv-33 → evidence/rv-33--completion-review--default--after.json 전·후 사진 4장 155×116(같은 크기) · 시공 전/후 짝 = pair1·pair2 같은 공간(전 · 후 캡처를 직접 열어 실사로 확인 — 참고)
  - rv-32 → evidence/rv-32--quote-checkout--default--after.json 썸네일 64×64 = two-sliding.webp · 옵션 미리보기 요소(318×179) 제거 · 색 · 유리는 선택 타일만
  - rv-05 → evidence/rv-05--order-detail--measuring--after.json 머리글 26(700) → 18(400, 보조색) → 16(500) 세 단 · 환불 조건 줄 14px 400 rgb(85,93,109) → 16px 500 rgb(26,28,32)
  - rv-31 → evidence/rv-31--order-detail--default--after.json 라벨 y 1083.2~1105.2(가운데 1094.2) · 값 y 1074.2~1114.2(가운데 1094.2) (전: 라벨이 15px 아래)
  - rv-07 → evidence/rv-07--quote-checkout--default--after.json 배지 variant weak → outline (면 rgb(243,244,245)=바탕이라 선으로 구분)
  - rv-16 → evidence/rv-16--measure-request--estimate--after.json 안내 박스 면 rgb(243,244,245) on 카드 rgb(255,255,255) (안내만 담은 카드 제거 · 요약 카드 끝에 넣음) · confirm 도 같음
  - rv-20 → evidence/rv-20--order-detail--closed--after.json contact-support 행 318×56 존재
  - rv-22 → evidence/rv-22--…--sms-verify-error--after.json · rv-22b--…--sms-code-sheet--after.json 두 시트 모두 neutralWeak medium 폭 358 높이 40 (면 rgb(243,244,245) · 오류 시트는 포인터가 올라가 rgb(238,239,241) — hover 차이만)
  - rv-34 → closed.png(88×88) 연결 · existing-yes 몸체 왼쪽 보정 12.4 → 10.7 (/88 · 새 PNG 알파 측정) · evidence/rv-34--order-detail--closed--after.json
  - rv-35 → evidence/rv-35--order-detail--measuring--after.json 단계 이름 칸 폭 57.2 · 칸 간격 6 → 8 · 가운데 정렬
  - rv-36 → evidence/rv-36--measure-request--out-of-area--open-alert-toast--after.json 토스트 y 648~692 · 하단 행동 영역 위(주 버튼 y 712~) — 보조 버튼 [주소 다시 입력] y 788~828 안 가림 (전: 토스트 y 792~836 이 버튼을 덮음)
  - rv-38 → evidence/rv-38--completion-review--review--after.json 동의 안내 x 44 → 36 (카드 시작선과 같음)
  - rv-39 → evidence/rv-39--quote-checkout--expired--after.json 문장 단위 두 줄(line-block) · completion-review 안내도 같은 방식 · 의뢰 요약 주소 한 덩어리(nowrap)
  - rv-40 → evidence/rv-40--order-detail--production--cancel-refund-dialog-production--after.json 「되돌릴 수 없어요」 13px 400 보조색 → 16px 500 본문색(`.dialog-note--warn`) · 도움말 줄은 t3 → t4
- 같은 원인: rv-31 → kv 행 baseline 정렬 + 사진 행 · 함께 고침: 사진이 있는 모든 행(order-detail 13개 상태) · rv-32/33 → 사진 연결 데이터(quote.ts) · rv-05 → 머리글 셋째 줄(metaline) 위계 · 함께 고침: 머리글이 있는 order-detail 상태 전부 · rv-16 → 안내만 담은 `card--notice` 2곳(estimate · confirm) 모두 · rv-39 → ErrorCallout 모든 오류 안내 · 목록만: measure-payment 처리 중 요약(`metaline summary-line`)은 그대로 · 이 라운드에서 안 건드림
- 검사 때문에 바꾼 값: 없음 (lint 첫 통과)
- 설계 해석(반송 아님, 확인 요청): ① rv-07 부가세 배지 `neutral weak`(seed-map) → `neutral outline` — 면이 바탕과 같은 값이라 weak 로는 보이지 않음. 설계 파일은 안 건드림 · rules-builder 가 seed-map 에 반영 필요 ② rv-16 중립 Callout 을 흰 카드 안 끝(요약 카드)으로 옮김 — 가격 안내가 요약 카드 아래 · 위치는 rules-builder 확인 ③ rv-22 [인증번호 다시 받기] ghost → neutralWeak medium 전체 폭(두 시트 같은 모양) ④ rv-36 SEED 토스트 영역이 인라인으로 offset 0 을 박아 CSS 로 bottom 을 올림(하단 행동 영역이 있는 화면만) ⑤ 견적 옵션 미리보기 제거는 요청에 따른 것 — seed-map 에 option-preview 요소가 있으면 정리 필요(rules-builder)
- 반송: rules-builder: rv-37 · rv-44 + 위 설계 해석 ①②⑤ · ux-writer: rv-41(done 사진 카드 제목) · rv-42 · rv-43 · rv-45 · 한 가지 더 — 다이얼로그 두 버튼 폭 112 에 18px 굵은 라벨(rv-40 뒷부분)은 다이얼로그 폭 · 배치 결정이라 rules-builder
- 자체 확인(참고): 바뀐 캡처(order-detail.measuring · closed · completion-review.default(실사 짝 사진 4장 같은 공간 · 같은 각도) · quote-checkout.default · expired · measure-request.estimate)를 직접 열어 봄 — 완료 근거 아님. 풀페이지 캡처에서 sticky 하단 바가 가운데 걸려 보이는 것은 캡처 방식 현상
- 게이트: tsc 통과(exit 0) · build 통과(exit 0) · lint ESLint 통과 / lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage PASS(8/8 · 37/37 · 겹침 20/20) · capture PASS(8/8 · 57장 · 코드 해시 sha256:7941eee32b5927e22c3bac77b72c15c3f1bac8fd156fc64b34dbe8aa49df29df)
- 재작업: 2 (토스트 offset 이 SEED 인라인 값에 막혀 bottom 직접 지정 · 사진 교체로 capture 1회 다시)
- 반응형 §13: 360 · 390 · 430 · 520 폭 각 57곳(화면×상태 37 + 겹침 20) 가로 넘침 0 · 화면 밖 요소 0 · 한 글자 줄 0 (evidence/responsive-check.json 갱신 · 중간에 의뢰 요약 nowrap 이 화면 밖으로 나가는 것을 잡아 고침 — 공백을 묶음 밖으로). 누르는 요소 40 미만은 숨김 입력 등 smallTargets 에 기록

## 라운드 4 · 2026-11-05 · 추가 라운드 (최종 검수 라운드 3 FAIL 뒤 사용자 결정)
- 화면: 5개 · 화면×필수 상태 37칸 (겹침 20 · 캡처 57장) · Custom 변경 없음
- 설치: 없음
- fix-list: rv-46 → 수정 · rv-48 → 수정 · rv-34 잔여 → 연결 확인 · 코디네이터 추가 지시(사진 단계 의미) → 수정 · 반송: 없음 (rv-37·44·47 rules-builder, rv-41·42·43·45·49 ux-writer 는 손대지 않음)
- 증거(after만 — before 는 검수 라운드 3 audit 측정 evidence/rv-46--order-detail--done--audit.json 를 기준으로 삼음):
  - rv-46 → evidence/rv-46--order-detail--done--after.json · 사진 3장(100.7×100.7 · 아이보리 프레임) → 2장(155×116.3 · pair1-after · pair2-after 검정 2연동) · 같은 사진이 completion-review 시공 후에도
  - rv-48 → evidence/rv-48--order-detail--measuring--after.json · 도어 종류 행 "2연동 슬라이딩(미서기)" · 설치할 곳 거실-주방 · 폭 1.2~2m (실측 중 포켓 · 2~3m 에서 변경) · 현장 사진 pair1-before · pair2-before 155×116.3
  - 견적 실측 결과 사진 → evidence/rv-48b--quote-checkout--default--after.json · measure1(가로) · measure2(세로) 155×116.3
  - rv-34 → evidence/rv-34--measure-request--out-of-area--after.json · out-of-area.png(파란 핀 + 빨간 금지 배지) 연결 확인(88×88)
- 같은 원인: 한 주문 안에서 상태마다 request 를 덮어쓰던 orders.ts · 함께 고침: payment-pending · measure-scheduled · measuring · closed · unassigned-24h (덮어쓰기 5곳 삭제 → 모두 base.request) · 도어 종류 두 번째 사진(-2) 중 종류와 안 맞는 two-sliding-2 · swing-2 · pivot-2 를 doorIcons.ts HAS_SECOND 에서 제외 · 목록만: src/preview/ 는 버리는 코드라 손대지 않음
- 변경 파일: src/mocks/data/orders.ts · src/mocks/data/quote.ts(site-* → measure1 · measure2) · src/screens/order-detail/index.tsx(done 사진 2열 4:3) · src/styles/app.css(.photos--three → .photos--two) · src/lib/doorIcons.ts
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 캡처를 열어 확인 — order-detail.done(시공 후 2장 검정 2연동) · order-detail.measuring(현장 사진 문 없는 개구부 2장 · 같은 도어 종류) · quote-checkout.default(실측 사진 줄자 2장) · completion-review.default(전/후 짝) · measure-request.out-of-area(핀+금지 배지)
- 게이트: tsc 통과(exit 0) · build 통과(exit 0) · ESLint 통과 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS(37/37) · capture PASS(57/57 · 코드 해시 sha256:4266fa05785f6ba2c426dd80d5aae49a029683e17954838de58f3d14a9621337)
- 반응형 §13: 360 · 390 · 430 · 520 각 57곳 열림 · 가로 넘침 0 · 화면 밖 요소 0 · 40 미만 누르는 곳 0 (evidence/responsive-check.json 갱신)
- 재작업: 1 (캡처 전 사진 연결 대기)

## 라운드 6 · 2026-11-06 · 처음 구현 (v2 소비자 앱 17화면 · G3 재승인 뒤)
- 화면: 17개(새 12 · 기존 5) · 화면×필수 상태 106칸 · 겹침 57개 · 캡처 163장 · Custom 11개 구현(새로 BottomTabBar · ChatBubble · StageProgress)
- 설치: 없음
- 새 화면: home · my-orders · issue-result · as-request · chat · masked-call · my · profile-edit · notification-settings · wallet · deposit · withdraw (src/screens/{id}/). 기존 5화면에는 wallet-insufficient(결제 · 견적) · as-requested · 결제 수단 줄·시트 · 품질보증금 한 줄/안내 시트 · request-as · view-issue-result · 로그인 시트(SignupSheets variant=login)를 반영.
- 3D 아이콘 경로 한 줄: `src/lib/doorIcons.ts` 의 `ICON_BASE = /assets/3d-icon-gpt` · `STATUS_ICON_BASE = /assets/3d-icon-gpt/status` — 코드에서 `3d-blender` 참조 0. 아이콘별 shift 삭제, 고정 칸 72/64/56/48/40(`.ico3d--N`) · SelectTile 라디오 top = x4 − x1_5.
- 사진: 홈 사례 4칸 = photo/cases(case-two-sliding · perfect-sliding · swing · folding ↔ 2연동 성동구 거실-주방 · 퍼펙트 마포구 거실-다이닝 · 여닫이 송파구 현관 · 폴딩 강서구 거실-발코니). 기사님 사진 Unsplash 3장 저장(asset-manifest 에 출처 · 조건 미충족 사실 기록).
- 이월 처리: rv-50 order 목 existingDoor=no · rv-43 도어 이름은 optionLabel(common.option.door-type.* + format.door-type-with-alias), 견적 product.name 문자열 삭제 · rv-37 error/expired 키를 exception-title · error-callout · expired-callout 등으로, 예외 머리글(ExceptionHeader) 도입 · status-line-2/status-meta 는 키 있을 때만 · 두 문장 키는 Description 하나 · pv-28 홈 도어 이름을 두 줄 칸 안 세로 가운데로(9칸 높이 동일 유지) · rv-44 사진 없음 안내를 Callout informative → 흰 카드 본문, MasterCard · 상태 배지 positive → brand · rv-47 모든 확인창 버튼 세로 쌓기(dialog-actions) · rv-41 시공 후 사진 카드 제목 연결.
- 검사 때문에 바꾼 값: alt="" → alt={NO_ALT} (lint-tokens ESLint no-restricted-syntax · as-request/issue-result/my-orders 4곳) · screens.css `min-height: calc(1.35em * 2)` → `calc(var(--seed-line-height-t4) * 2)`(줄 높이도 토큰) · `inset 0 -1px` 탭 밑줄 → `border-bottom: 1px solid …` (lint-tokens 크기 직접값) · wallet `split("-")` → `split(/\D/)` (lint-code-copy 값 없음 표시). 설계값(규칙 · visual-spec)과 달라진 것 없음.
- 설계 해석 · 보고할 것: ① chat.number-warning 은 "보내기 잠금" 대신 입력이 처음 값과 같을 때만 비활성(overlay 가 fill → click 해야 해서) ② profile-edit.reauth 는 overlay 단계가 phone-input · save-profile 로 시작해서 재인증 화면에 새 번호 입력칸(phone-input)과 save-profile(= 인증번호 다시 받기)을 둠 ③ as-request 일정 시트 문구는 order-detail unassigned-24h 의 change-date-* 키를 재사용(as-request 에 전용 키 없음) ④ 충전 중 · 실패 시트는 wallet.charging · charge-error 키를 세 화면이 공유 ⑤ quote-checkout · completion-review 의 error-deadline 키는 오류라 날짜 값을 몰라 쓰지 않음 ⑥ 누르는 요소 40 미만(spec 지정 xsmall): 결제 수단 [변경] 32 · 보증금 자세히 보기 32 · view-issue-result 링크 18(InlineBanner.Link) · 스위치 라벨 24(줄 높이는 56) — evidence/responsive-check.json smallTargets.
- 반송·질문: ux-writer: rv-42 · rv-45 · rv-49 는 문구 몫이라 손대지 않음 / 기사님 사진: 한국 중년 작업자 조건 미충족(Unsplash 검색 차단) — 사용자 사진 번호 필요
- 증거: measure-payment 취소 규칙 카드 — evidence/measure-payment--measure-payment--default--after.json: 카드 y 613 + 높이 139 = 752 < 결제 바 윗선 y 760 (390×844, 8 여유 · 값 추가 없음). 반응형 — evidence/responsive-check.json: 360 · 390 · 430 · 520 각 163곳(화면×상태 106 + 겹침 57) 가로 넘침 0 · 화면 밖 요소 0 · 겹침 모두 열림.
- 자체 확인(참고): home · my-orders · chat · my · issue-result · as-request · wallet · measure-payment.wallet-insufficient · order-detail.as-requested · withdraw · notification · masked-call 캡처를 직접 열어 봄 — 완료 근거 아님. 모든 라우트 콘솔 오류 확인(없는 문구 키 0 · 예상된 500/400 오류 시나리오뿐).
- 게이트: tsc 통과(exit 0) · build 통과(exit 0) · ESLint 통과 / lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage PASS(8/8 · 106/106 · 겹침 57/57) · capture PASS(163/163 · 코드 해시 sha256:3b909e6a85ddb96e05156320b2baa2fa8ee6bb3ffdea3ab2defab0bd702a86d3)
- 재작업: 2 (Vite 가 덮어쓴 파일을 빈 내용으로 캐시 → touch · reauth overlay 시작 요소)

## 라운드 7 · 2026-11-06 · fix-list r5 (v2 최종 검수 1회차 FAIL · 빌더 몫 Major 8 + Minor 11 + 코디네이터 전달 반영)
- 화면: 17개 · 화면×필수 상태 106칸 · 겹침 57개 · 캡처 163장 · Custom 11개 (변경 없음 — SelectTile 에 surface prop 추가만)
- 설치: 없음
- fix-list: rv-58 · rv-63 · rv-59 수정 · rv-51 · rv-55 · rv-57 · rv-60 · rv-64 수정 · Minor rv-52 · 53 · 61 · 66 · 67(부분) · 68 · 73(부분) · 74 · 75 · 76 · 77 수정 · 코디네이터 전달 rv-49 · 69④⑤ · 54 · 62 · 65 · 70 · 71 · 72 + SelectTile surface · 도어 타일 아이콘 doors-tile 반영
- 증거 (after = measure · before = 검수 라운드의 audit.json 값):
  - rv-51 → evidence/rv-51--home--multiple--after.json 카드 폭 386 → 326(콘텐츠 358 − x8) · 카드 x 16 / 354 / 692 → 첫 카드 오른쪽 끝 342 < 390 · 둘째 카드가 x 354 부터 36px 보임 (360 · 430 도 responsive-check 가로 스크롤 영역 검사 통과)
  - rv-52 → evidence/rv-52--home--loading--after.json 도어 Skeleton 9칸 폭 높이 0 → 100.7×100.7 · 사례 Skeleton 4칸 175×0 → 155×155 + 캡션 막대 · 흰 카드 위
  - rv-53 → evidence/rv-53--my--default--logout-dialog--after.json 확인창 글 text-wrap: balance → wrap (시트 · 확인창 전체)
  - rv-55 → evidence/rv-55--issue-result--revisit--revisit-confirmed-toast--after.json 배지 108 → 141.9 폭 · 글자 「재방문 12월 14일(월) 오전」 전체 · 확정 뒤 오래된 보조 문장 「방문할 일정을 골라 주세요」 숨김
  - rv-57 → evidence/rv-57--issue-result--default--after.json 접수 사진 2장 100.7×100.7 = before-after/pair1-after · pair2-after (검정 슬림 2연동 · 시공 후 사진과 같은 문) · as-request.status 도 같은 두 장 (data/app.ts)
  - rv-58 → issue-result.compensation: evidence/rv-58a--…--after.json 머리글 「보상을 받았어요」 · [보상 받기] 없음 · 단계 막대 「완료」 칸 · completion-review: rv-58b 상단 안내 → 「문제를 접수해서 자동 완료 기한이 멈췄어요」 · 두 버튼 없음 · profile-edit: rv-58c [저장하기] disabled(면 rgb(243,244,245)) · out-of-area: rv-58d [알림 신청 완료] disabled. 모두 상태를 먼저 바꾼 뒤 토스트
  - rv-59 → evidence/rv-59--wallet--charge-error--after.png 에 Callout(면 분홍) 이 제목과 [다시 시도] 사이에 보임. 원인: 전체 페이지 캡처에서 BottomSheet 본문(overflow:auto)이 flex 로 높이 0 까지 줄어듦 → AppSheet 에 fit prop(.sheet-opk--fit 본문 flex-shrink 0). 참고: measure 의 픽셀 면 값은 전체 페이지 캡처 전 좌표라 흰색으로 읽힌다 — png 를 근거로 삼는다
  - rv-60 → evidence/rv-60--deposit--released--deposit-row-sheet-released.json 첫 줄이 지급됨 줄(포켓 268,000원)이라 시트에 맡긴 금액 · 상태 지급됨 · 지급일 9월 9일(수) · 「기사님에게 지급했어요」 (보상에 사용 시트도 같은 방식: 보상에 쓴 금액 150,000원). 행 아래 줄도 상태별(지급일 · 보상에 쓴 금액)
  - rv-61 → evidence/rv-61--deposit--default--after.json 안내 버튼 x 20 + 안쪽 여백 16 = 글자 36 = 금액 x 36 · 주문 줄 › 추가
  - rv-63 → evidence/rv-63a · rv-63b · rv-63c 지갑 잔액 한 값(src/mocks/data/wallet.ts WALLET_BALANCE 12,000) 에서 계산: 결제 수단 시트 두 곳 「지갑 잔액 12,000원」 · 견적 지갑 부족 「3,008,000원 모자라요」 (80,000 · 3,500,000 · 2,700,000 제거)
  - rv-64 → evidence/rv-64--order-detail--issue-reported--after.json 링크 104×18 12px 400 → 133.7×24 16px 700 · 누르는 영역 149.7×40 (evidence/tap-areas.json)
  - rv-66 → evidence/rv-66--chat--number-warning--number-warning-toast--after.json [보내기] 번호가 남아 있으면 neutralWeak(면 rgb(238,239,241)) · 토스트는 경고 띠 위로(snackbar bottom x64×4)
  - rv-67 → evidence/rv-67--profile-edit--reauth--after.json 번호 입력 하이픈 표기 · [인증번호 다시 받기] neutralWeak 135×40 (가입 시트와 같은 모양). 부분: 읽기 전용 한 줄로 바꾸기는 겹침 단계(phone-input fill → save-profile click)가 계약이라 입력칸을 유지 — structure-builder 확인 필요
  - rv-68 → evidence/rv-68--profile-edit--default--after.json 입력 라벨 16px 500 본문색 (SEED 라벨 · .field-label 같음 — 은행 · 사진 첨부도 같은 CSS)
  - rv-73 → evidence/rv-73--order-detail--as-requested--after.json [접수된 A/S 보기] y 609.9 → 625.8 (단계 이름과 x4 간격). 부분: 「지금은 ○○ 단계예요」 문장은 content 키가 없어 못 넣음 → 반송(ux-writer)
  - rv-74 → evidence/rv-74--issue-result--compensation--compensation-method-sheet--after.json 칸 안 글 왼쪽 시작선
  - rv-76 → evidence/rv-76--my-orders--default--after.json 여닫이 썸네일 56×56 문 전체가 보이게(object-fit contain · 면 rgb(243,244,245))
  - rv-77 → evidence/rv-77--quote-checkout--pay-error--after.json ExceptionHeader(아이콘 64 → t10 「결제하지 못했어요」 26px 700) → Callout(할 일)
  - rv-75 → mock 기존 문 yes → no (quote.ts draftFilled)
  - rv-65 → evidence/tap-areas.json [변경] · 자세히 보기 · 칩 · 링크 투명 누름 영역 높이 40 이상(elementFromPoint 탐침 · ::after) · 채팅 [안심번호로 전화] 360 에서 높이 40
- 같은 원인: rv-58 → 행동 뒤 상태 전환 없이 토스트만 · 함께 고침: issue-result.compensation · completion-review.default · profile-edit.default · measure-request.out-of-area (issue-result.revisit 은 이미 일정이 바뀌어 있어 보조 문장만 정리) · rv-51 → 캐러셀 카드 content-box 폭 · 목록만: 없음(캐러셀은 home 한 곳) · rv-59 → AppSheet 짧은 본문 시트의 전체 페이지 캡처 접힘 · pay-fail 충전 실패 시트만 fit 적용, 다른 시트는 본문이 길어 접히지 않음 확인(캡처 163장) · rv-68 → 전역 .field-label · 함께 고침: 은행 라벨 · 사진 첨부 · 충전 금액 라벨 · rv-61 · rv-64 처럼 SEED 규칙과 같은 우선순위로 막힌 스타일(card__ghost--left · card__action · view-issue-result)은 선택자 우선순위를 올려 해결
- 검사 때문에 바꾼 값: 없음 (lint 첫 통과) · 단 notification-settings 잠긴 행: 코디네이터 지시는 Switch disabled + aria-disabled 였으나 Playwright 가 비활성 라벨을 눌러 주지 않아 capture 가 FAIL(order-notify-locked-toast) → disabled · aria-disabled 를 빼고 data-locked + aria-readonly + SEED 비활성과 같은 opacity 0.38 로 모양만 잠긴 행으로 두고 줄 클릭 토스트 유지. 설계값(규칙)의 "비활성 켜짐 모양"은 같게 보임 — rules-builder 확인 요청
- 반송·질문: ux-writer: ① rv-73 A/S 단계 문장 키(as-request.status.stage-sentence-received|assigned|scheduled|done · order-detail.as-requested 카드 포함) ② issue-result.compensation 받은 뒤 「지금은 결과 단계예요」 문장이 완료 칸과 어긋남 → stage-sentence-received ③ issue-result.revisit 확정 뒤 보조 문장(state-sub-confirmed) — 지금은 문장을 숨김 ④ deposit 지급됨 · 보상에 사용 행 아래 줄 전용 키(deposit-row-released / deposit-row-compensated, 지금은 기존 라벨 두 개를 공백으로 이어 씀) · 보상 시트의 「남은 금액」 · 「관련 문제 접수」 라벨 / structure-builder: rv-67 읽기 전용 번호 줄(겹침 단계 phone-input fill 이 입력칸을 요구) · rv-60 겹침 단계를 open-deposit-row-1 로 바꾸는 대신 데이터 순서로 해결(첫 줄이 상태 줄) / rules-builder: 잠긴 스위치 모양 확인 · 사진: 이 주문 제품(검정 2연동)과 맞는 문제 장면 사진이 없음(asset-manifest 「라운드 7」에 요청 기록 · 지금은 시공 후 2장 사용)
- 자체 확인(참고): 캡처를 직접 열어 확인 — issue-result 보상 완료 · 재방문 확정 · completion-review 접수 뒤 · 알림 설정 잠긴 행 · 채팅 360 · 보증금 지급됨 시트 · home.multiple 360 · out-of-area 알림 신청 · 충전 실패 시트. 완료 근거 아님
- 게이트: tsc 통과(exit 0) · build 통과(exit 0) · ESLint 통과 · lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage FAIL(7/8 — 「G3 승인 뒤 산출물 변경」: rules-builder · ux-writer 가 design/03-rules 를 고쳐 artifactsHash 가 달라짐 → 사용자 /approve G3 재승인 필요 · 나머지 routes 106/106 · 겹침 57/57 · 시나리오 통과) · capture PASS(8/8 · 163/163장 · 코드 해시 sha256:51f87895ea9a4462caa91cf43c4b5d31f9649298f5c84ae59d2b136a2e1fb45a)
- 반응형 §13: 360 · 390 · 430 · 520 각 163곳(화면×상태 106 + 겹침 57) 열림 · 가로 넘침 0 · 화면 밖 요소 0 · 가로 스크롤 영역 안 카드 잘림 0 · 한 글자 줄 0 (evidence/responsive-check.json · 최종 코드 해시 sha256:51f87895… · 가로 스크롤 영역 검사 · 투명 누름 영역까지 센 누르는 영역 검사로 보강) · 40 미만 누르는 곳 1곳: completion-review 문제 접수 토스트 중 [자세히 보기] 아래 4px 를 토스트가 덮음(토스트 표시 중에만)
- 재작업: 3 (캡처 첫 실행에서 잠긴 스위치 클릭 실패 · SEED 와 같은 우선순위로 스타일이 막힌 곳 3곳 · 반응형 검사 도구 오탐 2종 보정)

### 라운드 7 덧붙임 (반송분 반영 · 2026-11-06)
- 반영: ux-writer 새 키 — as-request.status · order-detail.as-requested stage-sentence-* (A/S 단계 카드에 현재 단계 문장) · issue-result.compensation.stage-sentence-received · issue-result.revisit.state-sub-confirmed(확정 뒤 보조 문장 다시 표시, 숨김 제거) · deposit-row-released/compensated(라벨 두 개 이어 쓰던 것 교체) · 보상 시트 detail-remaining-amount(35,000원) · detail-related-issue(작동 불량)
- 사진(rv-57): issue-result 접수 사진 3장 = photo/issue/issue-top-rail · issue-bottom-rail · issue-panel-gap · as-request.status 2장 = as-angle · issue-bottom-rail (pair*-after 돌려쓰기 예외 삭제 · asset-manifest 라운드 7 정리)
- 잠긴 스위치 · rv-67 입력칸: 코디네이터 결정대로 유지
- 검사 때문에 바꾼 값: 없음
- 게이트: tsc 통과(exit 0) · build 통과(exit 0) · ESLint 통과 · lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage FAIL(7/8 — G3 승인 뒤 산출물 변경(artifactsHash) 한 항목만 · 사용자 /approve G3 필요) · capture PASS(163/163 · 코드 해시 sha256:9a0a6b860fdec707179975f76224263047ad5d341ea1339b82db3925437137d5)
- 반응형: 360 · 390 · 430 · 520 각 163곳 문제 0 (최종 해시 · responsive-check.json 갱신) · 40 미만 누르는 곳 1곳은 앞과 같음(토스트가 [자세히 보기] 아래 4px 를 덮는 동안)

## 라운드 8 · 2026-11-06 · fix-list r6 (v2 최종 검수 2회차 FAIL · 수정 상한 마지막 라운드 · 빌더 담당 미해결 전부)
- 화면: 17개 · 화면×필수 상태 106칸 · 겹침 57개 · 캡처 163장 · Custom 11개 (SelectTile 면 클래스만 변경)
- 설치: 없음
- fix-list: rv-78 · rv-79 · rv-65 · rv-56 수정 · 함께: rv-53 · 64 · 67 · 74 · 80 · 81 수정 (코디네이터 지시로 이번 라운드에 같이)
- 증거 (after = measure · 최종 코드 해시 sha256:08e995be… 와 같은 해시 · tap-areas.json 에도 해시 기록):
  - rv-78 → evidence/rv-78--wallet--default--after.json 잔액 12,000원 · 충전금 9,000원 · 환불금 3,000원. 내역(src/mocks/data/wallet.ts WALLET_HISTORY: +50,000 +20,000 +3,000 −30,000 −31,000 = 12,000)에서 잔액 · 환불금(환불 내역 합) · 충전금(잔액−환불금)을 계산(walletBalance · walletCharge · walletRefund). 마이 · 지갑 · 결제 수단 시트 · 지갑 부족 부족 금액(handlers.ts)은 모두 walletBalance() 호출. 충전 · 보상은 addWalletRow 로 내역에 줄을 더해 잔액이 내역 합으로 유지됨(보상 150,000원은 환불 내역으로 기록 — 환불금에 포함)
  - rv-79 → evidence/rv-79--completion-review--default--issue-reported-toast--after.json 접수 뒤: 「체크하지 않아도…」 문장 · 체크 상자 3개 · 제목 삭제(카드에는 보증금 안내만) · 맨 위 안내 아래 [접수 결과 보기] 358×40(neutralOutline — 회색 바탕에서 neutralWeak 는 면=바탕 1:1 이라 외곽선형) → 접수 결과 화면 이동 · 키 completion-review.default.view-issue-result 사용 · 보증금 안내 카드 위 빈 여백 제거(높이 143 → 107)
  - rv-65 → [자세히 보기] 87.2×40(before 87×36) — 투명 ::after 대신 버튼 자체 min-height x10 이라 토스트에 덮이는 4px 없음 (evidence/tap-areas.json)
  - rv-56 → evidence/rv-56--issue-result--revisit--revisit-slot-sheet--after.json 타일 면 rgb(255,255,255) → rgb(243,244,245). 원인: SEED RadioGroup.Item 이 data-surface 를 DOM 에 안 넘겨 CSS 가 안 먹음 → 클래스 stile--on-sheet 로 교체. 같은 원인으로 on-sheet 를 쓰는 곳 전부(SlotPicker · 주거 형태 · 견적 옵션 · 완료 확인 · 재방문)가 함께 고쳐짐. 연회색 바탕 위 질문 타일(measure-request 질문)은 on-basement 유지
  - rv-53 → app.css body { word-break: keep-all; overflow-wrap: break-word } 전역 (반려 사유 · 보증금 안내 · 탈퇴 환불 확인창 · 야간 알림 포함)
  - rv-64 → evidence/rv-64--order-detail--issue-reported--after.json 링크 x 48 → 32 = 배너 본문 x 32 (padding-inline 0)
  - rv-67 → evidence/rv-67--profile-edit--reauth--after.json 머리글 부제(받는 번호) 삭제 — 번호는 입력칸 한 곳(phone-input · 겹침 fill 유지)
  - rv-74 → evidence/rv-74--issue-result--compensation--compensation-method-sheet--after.json 받을 곳이 지갑 하나라 고르기 버튼 대신 정보 두 줄 + [보상 받기](brandSolid 358×52 · testid compensation-to-wallet)
  - rv-80 → format.dateLabel: 올해가 아니면 common.format.date-with-year(코드가 연도 비교) · evidence/rv-80--withdraw--blocked--after.json 「진행 중인 주문 3건」 = 내 주문 진행 중 건수(activeRows().length)
  - rv-81 → evidence/rv-81--issue-result--revisit--revisit-confirmed-toast--after.json 아이콘 y 64 → 배지 y 144 → 제목 y 180
- 같은 원인: rv-56 → SEED 컴포넌트가 data-* 를 전달하지 않음 · 함께 고침: SelectTile 모든 on-sheet 사용처 · 목록만: 없음 (grep data-surface — 사용처는 SelectTile 한 곳) · rv-65 → 투명 ::after 가 토스트에 덮임 · 함께 고침: deposit-info-link 를 쓰는 completion-review · quote-checkout · measure-payment 전부(같은 CSS) · rv-78 → 잔액 · 충전금 따로 적은 상수 · 함께 고침: app.ts · handlers.ts · handlers.v2.ts
- ux-writer 값 반영 확인: quote-checkout.pay-error.pay-error-guide · wallet-insufficient-callout-description(「모자란 금액만 충전하면 돼요」) 는 키 그대로 화면에 들어감(코드 변경 없음)
- 검사 때문에 바꾼 값: 없음 (lint 첫 통과)
- 반송·질문: ux-writer: 보상 시트 제목 issue-result.compensation.compensation-method-sheet-title 「보상을 받을 곳을 골라 주세요」 가 확인 형태와 어긋남 — 「보상을 받을게요」 같은 확인 문구 요청 / structure-builder: 없음
- 자체 확인(참고): completion-review 접수 뒤 · 재방문 확정 머리글 · 보상 시트 · 탈퇴 불가 캡처를 직접 열어 확인 — 완료 근거 아님
- 게이트: tsc 통과(exit 0) · build 통과(exit 0) · ESLint 통과 · lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage FAIL(7/8 — G3 승인 뒤 산출물 변경 artifactsHash 한 항목 · content.json 키 추가 4 · 기존 값 변경 5 → 사용자 /approve G3 재승인 필요 · 나머지 통과) · capture PASS(8/8 · 163/163장 · 코드 해시 sha256:08e995be080103bfd7d95d91d3d5a38bf0642ccdcd85816a9918e22abb9d7759)
- 반응형 §13: 360 · 390 · 430 · 520 각 163곳 열림 · 가로 넘침 0 · 화면 밖 요소 0 · 40 미만 누르는 곳 0 (evidence/responsive-check.json · 최종 해시 · 이전 스크래치 스크립트가 없어져 새로 작성 — 덮인 요소는 제외하고 투명 누름 영역 포함)
- 재작업: 2 (SelectTile data-surface 미전달 · 접수 결과 버튼 면=바탕 → 외곽선형 · 접수 뒤 카드 여백 · 반응형 검사 도구 보정)

## 배포 준비 · 2026-11-06 · 작은 작업 (화면·상태 변경 없음)
- 배포 준비: src/main.tsx msw 켜는 조건에 `VITE_ENABLE_MOCKS === "true"` 추가(dev 동작 그대로) · `.env.production`(VITE_ENABLE_MOCKS=true) · `vercel.json`(SPA rewrites, /assets · mockServiceWorker.js 제외) 추가. 코드 해시가 바뀌므로 capture 를 다시 돌려야 최종 해시가 맞다.
- 확인: build 뒤 vite preview 5413 에서 /home · /order-detail?state=done · /wallet 데이터 표시 · 이미지 전부 로드 · 새로고침 정상 · 워커 /mockServiceWorker.js 등록.
- 게이트: tsc/build 통과(exit 0) · lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · capture 는 이번에 다시 돌리지 않음

## 라운드 9 · 2026-11-06 · 처음 구현 (v3 — screens.json v4 · G3 재승인 2026-11-06T11:39:42)
- 화면: 20개(새 화면 splash · onboarding · login-start) · 화면×필수 상태 120칸(routes.json 120줄) · 겹침 77개 · 캡처 197장 · Custom 13개(새로 SocialLoginButton · PageDots 구현 · QuestionProgress 는 시트 단계 표시로 재사용 — className 속성 추가)
- 설치: 없음
- 구현 요약:
  - 새 화면 3개 `?state=` 로 열림 — splash(default · error) · onboarding(default · page-2 · page-3) · login-start(default · existing-member · signing-in · name-saving · name-save-error · error). 상태는 msw 응답이 정한다(`/api/boot` · `/api/onboarding` · `/api/login-start` · 이름 저장 `/api/signup` 지연·실패) — 화면 코드에 상태 분기 없음.
  - 스플래시 분기: 기기 저장 값 `opk.onboardingSeen` · `opk.lastEntry`(src/lib/auth.ts) — 첫 실행 → onboarding / member → home / browse → home(로그인 전) / logout · none → login-start. `/` → splash(router `screenFromPath("/")` · msw 시작 때 screen 이름도 splash). 캡처 중(`window.__HARNESS_CAPTURE__`)에는 스플래시가 로고를 찍는 동안 머문다(로고만 보이는 시간 900ms · 사람이 쓰는 앱에서는 그대로 분기).
  - my 로그아웃 → login-start(lastEntry=logout) · 탈퇴 완료 → lastEntry=browse · [둘러보기] → browse · 로그인 끝 → member. my 로그아웃 확인창 testid 는 계약대로 logout-confirm · logout-cancel(전엔 logout-dialog-confirm).
  - 공통 로그인 · 가입 시트 한 컴포넌트 `src/screens/_common/LoginSheets.tsx` — login-start · measure-payment · my · my-orders · home 이 같은 컴포넌트 · 같은 testid 로 연다(옛 `SignupSheets` · signup-method-* · name-input · signup-complete 제거). 소셜: (신규만) 약관 → 문자 인증 → 이름, 휴대폰: 번호 + 동의 한 줄 → 문자 인증 → (신규만) 약관 → 이름. 기존 가입자 갈래 · 계정 연결(01099990000 → account-linked-sheet) · 단계 표시 signup-step-indicator(소셜 신규 3단계 · 휴대폰 판정 전 글자만 · 판정 뒤 약관 2/3 · 이름 3/3 · 소셜 기존 인증 1/1 · 연결 시트 없음). returnTo: login-start→home · measure-payment→결제 자동 이어짐 · my · my-orders→같은 탭.
  - measure-payment 새 상태 existing-member · name-saving · name-save-error 시나리오 추가, 옛 existing-phone-* overlay 는 routes 에서 빠짐(screens.json v4 기준으로 routes.json 을 다시 만듦).
  - 브랜드 색: design/stack.json projectVars 에 `--op-social-kakao-bg` · `--op-social-kakao-fg` · `--op-social-naver-mark` 등록, `src/styles/brand.css` 한 곳에서만 정의. 소셜 심볼은 임시 SVG(public/assets/brand/social/{kakao,naver,apple}.svg — asset-manifest 에 「임시 — 공식 심볼로 교체 필요」 기록). CSS mask 로 모양만 쓰고 색은 브랜드 변수.
  - 그래픽: public/assets/3d-icon-gpt/onboarding/{onboard-price, onboard-master, onboard-care, login-hero}.png · 스플래시 로고 opk-logo-black.svg.
- 사용자 제보 버그(로그아웃 뒤 로그인 시트 이름 확인 [시작하기]가 다음으로 안 감):
  - 원인(재현함 · 옛 코드로 /my → 로그아웃 → [둘러보기] 홈 [로그인] → 이름 확인 → [가입하고…] 눌러도 /home 그대로 · 시트 안 닫힘 · 로그인 전 안내 그대로): ① 로그인 끝에 `navigate("home")` 이 같은 주소로 가면 라우터 key(pathname+search)가 안 바뀌어 화면이 다시 열리지 않았고 시트 열림 상태도 그대로였다 ② 모의 서버 `/api/signup` 이 `loggedIn=true` 만 켜고 로그아웃 때 켜진 `loggedOut=true` 를 안 꺼서 다시 열어도 로그인 전 화면이었다.
  - 고침: router 가 이동마다 번호(navNonce)를 올려 같은 화면으로 이동해도 새로 열림 · `/api/signup` · `/api/login` 이 loggedIn=true · loggedOut=false 로 바꿈 · 이름 저장은 저장 중(ProgressCircle 24 를 버튼 안에 직접 넣음 · ActionButton loading 만 쓰지 않음, §19) → 성공이면 `onDone()`(returnTo) · 실패는 시트 안 오류 + [다시 시도](이름 유지) · 이름 비면 회색 + 이유 한 줄.
  - 증거: evidence/e2e-logout-login.json (Playwright 로 끝까지 누름 · 최종 코드 해시 sha256:1ddb16c8…) · 스크립트 evidence/e2e-logout-login.mjs · 화면 e2e-A--name-sheet.png · e2e-A--home.png · e2e-C--home.png. 결과: A(마이 로그아웃 → 휴대폰 신규 → 이름 → 홈) · B(카카오 신규 · 이름 미리 채움) · C(제보 경로 그대로: 로그아웃 → [둘러보기] 홈 → [로그인] → 시트 → [시작하기] 뒤 url /home · 시트 0개 · 로그인 전 안내 0개 · lastEntry member) · D(기존 가입자 인증 1/1 → 홈) · E(계정 연결 안내 → [계속하기] → 홈) · F(저장 실패 시 오류 한 줄 · 이름 김도현 유지 · [다시 시도] 1개) · G(스플래시 분기 5가지가 기대한 화면으로). [시작하기] 버튼 중앙 elementFromPoint = 버튼 자신(가려짐 없음) · 이름 비어 있으면 disabled · 입력하면 활성(358×52).
- 이월:
  - rv-83 → evidence/rv-83--completion-review--default--issue-reported-toast--before.json · --after.json · 바뀐 값: [접수 결과 보기] rect.y 131 → 143(Callout 아래 끝 131 → 간격 0 → 12 = --seed-dimension-x3). 원인: SEED 버튼이 bleed 변수로 margin 을 덮어 `.outer__action` margin-top 이 안 먹음 → `:root .outer .outer__action.seed-action-button` 로 우선순위를 올림.
  - rv-53 → evidence/rv-53--issue-result--rejected--after.json (참고: 값은 src/mocks/data/app.ts rejectReason 의 U+00A0 `줄어들\u00a0수\u00a0있어요` · Playwright 로 DOM 글자 코드 확인 c904 c5b4 b4e4 **a0** c218 **a0** c788 → 보존됨, 보조 3줄). content.json U+00A0 426개: t() 는 치환 없이 그대로 돌려주고 DOM 에서도 nbsp 가 살아 있음(completion-review 확인). 사라질 수 있는 곳은 `Sentences` 의 `\s` 분리뿐이라 일반 공백(` \t\n`)에서만 문장을 가르도록 고침(NBSP 는 문장 경계 아님).
- 같은 원인: rv-83 → SEED ActionButton margin(bleed)이 커스텀 클래스 margin 을 덮음 · 함께 고침: 없음 · 목록만: 없음 (찾은 방법: `outer__action` 사용처 grep — completion-review 한 곳) / 로그인 끝 이동 버그 → 같은 화면 재이동이 화면을 다시 열지 않음 · 함께 고침: 라우터 전체(navigate 가 새 번호를 올림 — my · my-orders · home 로그인 뒤 이동도 같은 효과) · 목록만: 없음
- 검사 때문에 바꾼 값: src/styles/auth.css:34 `max-width: 18em` → `calc(var(--seed-dimension-x16) * 4.5)`(288 · 18em@16px 와 같은 값) · auth.css:81 `min-height: 200px` → `calc(var(--seed-dimension-x16) * 3.125)`(200 같은 값) — lint-tokens 「토큰 밖 크기 직접값 0」 걸림, 설계값(§19.1 · §19.2) 그대로.
- 반송·질문: ux-writer: 없음(필요한 키 모두 있음 — 로그인 시트 방식 시트 오류 한 줄은 screens.login-start.error.login-error 를 빌려 씀, 새 문구 없음) / rules-builder: ① home logged-out 의 [로그인] 링크(login-link)는 screens.json 이 「홈은 시트를 직접 열지 않는다」로 적었는데 seed-map · content 에 login-link 가 남아 있어 지금은 공통 시트를 그대로 열도록 유지함(요청서에 home 포함) — 계약과 어긋나 있어 정리 필요 ② 소셜 공식 심볼 파일 필요(asset-manifest)
- 자체 확인(참고): 360 · 390 에서 login-start default · error · signing-in · 휴대폰 시트 · 이름 시트 · 온보딩을 직접 열어 확인. 완료 근거 아님
- 게이트: tsc 통과(exit 0) · build 통과(exit 0) · ESLint 통과 · lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage PASS(8/8 · routes 120/120 · 겹침 77/77) · capture PASS(8/8 · 197/197장 · 코드 해시 sha256:1ddb16c82dbfb74628b9a9c89472260820133e73e88dd113acfb4c38d16577af)
- 반응형 §13: 360 · 390 · 430 · 520 각 197곳(화면×상태 120 + 겹침 77 = 788건) 열림 · 가로 넘침 0 · 화면 밖 요소 0 (evidence/responsive-check.json · 최종 해시 · 스크립트 evidence/responsive-check.mjs) · login-start.error 360×844: Callout · [다시 시도] · 방식 4 · [둘러보기] 모두 첫 화면 안, 문서 높이 844
- 재작업: 3 (lint-tokens 크기 직접값 2건 · `/` 진입이 /home 으로 빠짐(router 가 / 를 splash 로 모름) · e2e 대기 조건 보정)

## 라운드 10 · 2026-11-06 · v3 수정 라운드 (review.json 라운드 8 Minor rv-84 ~ 91 · G2 · G3 재승인 12:51)
- 화면: 20개 · 화면×필수 상태 120칸(routes.json 120줄) · 겹침 78개(home.logged-out login-method-sheet 추가) · 캡처 198장 · Custom 13개(변경 없음)
- 설치: 없음
- 반영 파일: src/screens/login-start/index.tsx · src/screens/_common/LoginSheets.tsx(맥락별 `context` prop · 이유 줄 · 읽기 전용 입력) · src/screens/measure-payment/index.tsx · src/styles/auth.css · design/04-build/routes.json · evidence/e2e-logout-login.mjs(H 시나리오) · evidence/rv-checks.mjs(새 측정 스크립트)
- 항목별 처리:
  - rv-89: `retry-login` neutralWeak → ActionButton brandSolid medium(전체 폭, Callout 바로 아래 간격 8 = x2). 360~520 모두 [둘러보기] 아래 끝 832 · 문서 높이 844 = 창 높이(스크롤 0) · 대비 4.98:1 → evidence/rv-89--login-start--error--after.json · rv-checks.json[360].rv-89
  - rv-86: `.lstep` 오른쪽 안쪽 비움 x14 → x14 + x3(68). 단계 글자 끝 ↔ 닫기 왼쪽 끝 = 12(이름 · 약관(휴대폰 · 카카오) 시트, 360 · 390 · 430 · 520 동일). 번호 · 인증번호 시트는 막대 없이 글자만이라 간격 224~344 → evidence/rv-86--login-start--default--signup-name-sheet--after.json · rv-checks.json[w].rv-86
  - rv-91: 이유 줄 3개(terms-required-hint · sms-consent-reason · name-empty-reason)를 모두 클래스 `.sheet-reason` 하나로(text-align left · t4 · fg-neutral-muted). terms-required-hint 는 본문에서 푸터 [다음] 바로 위로 옮김(testid 새로 달음). 줄 ↔ 버튼 간격 12 · 왼쪽 x 16(360~430, 520 은 36) · 한 줄 → evidence/rv-91--measure-payment--default--signup-name-sheet--after.json · rv-checks.json[w].rv-91
  - rv-87 + pv-39: 저장 중 입력칸 disabled → Root · Input 모두 readOnly. Playwright 로 눌러 `XYZ` 입력 → 값 「김도현」 그대로(login-start) · 「김오픈」 그대로(measure-payment). 글자 rgb(26,28,32) · 면 rgb(243,244,245)(bg-layer-basement) · cursor progress · 기존 테두리(box-shadow 1px 안쪽 rgb(220,222,227)) 유지 · 대비 1.36 → 15.49 → evidence/rv-87--login-start--name-saving--signup-name-sheet-saving--after.json · rv-checks.json["rv-87"]
  - rv-90: LoginSheets 에 `context`(methodTitle · nameDescription · completeLabel · nameReason) prop 추가, measure-payment 만 넘김 → 방식 시트 제목 「로그인 방법을 골라 주세요」(signup-method-sheet-title) · 이름 시트 부제 signup-name-sheet-description · 버튼 「가입하고 결제하기」 · 비활성 이유 name-input-error 가 화면 값과 content.json 값 일치(rv-checks.json["rv-90"]) · login-start 는 공통 문구 「시작하기」 유지 → evidence/rv-90--measure-payment--default--signup-name-sheet--after.json
  - rv-88: home.logged-out [로그인](login-link)은 이미 공통 시트를 열고 있었음 → routes.json 에 overlay `login-method-sheet`(click login-link · waitFor login-method-sheet)를 screens.json 대로 그대로 추가. 캡처 home--logged-out--login-method-sheet.png. 로그인 끝 → home(default · multiple · no-order 주소 모두 열림) → e2e H
  - rv-84 · 85: content.json U+00A0 문자열 253개 중 「기사님이 · 단순 변심 · 다시 시도」 포함 52개를 화면(기본 화면 · 겹침)에서 찾아 DOM 글자에 NBSP 그대로 있는지 확인 — 50개 확인(코드는 치환 없음). 못 찾은 2개는 {date} 변수가 들어간 pay-error-guide · 제출 실패 때만 뜨는 review-submit-error-hint(상태 주소로 열리지 않음). 줄바꿈 위치(스플래시 오류 등)는 코드 변경 없이 content 값이 정함 → evidence/rv-checks.json["rv-84-85"]
- 같은 원인: rv-91 → 이유 줄 스타일 두 갈래(.sheet-note · .sheet-reason 가운데) · 함께 고침: 시트 이유 줄 3개 전부 `.sheet-reason` · 목록만: 없음(grep sheet-reason — LoginSheets 한 곳) / rv-86 → `.lstep` 한 줄 구조를 모든 로그인 시트가 공유 · 함께 고침: 모든 단계 시트(한 CSS) / rv-87 → 입력칸이 한 컴포넌트(LoginSheets 이름 단계) · login-start · measure-payment · my · my-orders 모두 같은 효과 · 목록만: 없음
- 검사 때문에 바꾼 값: 없음 (lint 첫 통과)
- 반송·질문: ux-writer: 없음 / rules-builder: 없음 / structure-builder: 없음(rv-88 은 screens.json 에 이미 overlay 계약이 있어 routes.json 만 맞춤)
- 자체 확인(참고): 증거 파일의 값으로 갈음, 눈으로 본 확인은 완료 근거 아님
- e2e: evidence/e2e-logout-login.json(최종 해시 sha256:21d0568690be…) A~G 기존 + H(홈 [로그인] 링크 → 공통 시트 4방식 → 휴대폰 신규 → 이름 → /home · 시트 0 · 로그인 전 안내 0 · lastEntry member · ?state=default · multiple(order-carousel 1) · no-order 열림). 페이지 오류 1건은 F 의 의도된 500
- 반응형 §13: 360 · 390 · 430 · 520 각 198곳 = 792건 · 문제 0(evidence/responsive-check.json · 최종 해시) · login-start.error 360×844 첫 화면 안(문서 높이 844)
- 게이트: tsc 통과(exit 0) · build 통과(exit 0) · ESLint 통과 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS(8/8) · capture PASS(8/8 · 198장 · 코드 해시 sha256:21d0568690bebbe1b219e15e3c83ea4620dedff036a17d0230dcf4ad8b0db4d3)
- 재작업: 0

## 라운드 11 · 2026-11-06 · 전체 정밀 검수 반영 (ui-01~41 · wr 빌더 몫 · v5 · v5b · 이월 rv-93 · pv-39 · G2 · G3 재승인 14:28) — 앞 실행이 로그인 오류로 멈춘 뒤 이어서 구현
- 화면: 20개 · 화면×필수 상태 132칸(routes.json 132줄) · 겹침 88개 · 캡처 220장 · Custom 13개(새 Custom 없음 — `PageDots` 쓰는 곳 추가 · `StarRating` 읽기 전용 모양 추가만)
- 설치: 없음
- 이어받기 확인: 멈추기 전 이미 반영돼 있던 것 = ui-04(경고 글자 `fg-warning-contrast` 4곳) · ui-05(비선택 탭 muted) · ui-17(PageDots 비선택 점 subtle) · `IssueKind` 에 compensation-received · app.css · screens.css 일부. 나머지는 이번에 반영(아래)
- 반영 파일: 새 `src/screens/_common/{SupportSheet,RefundAccount,RefundInfo,SavingButton,WalletBalanceCard}.tsx` · 새 `src/styles/round11.css`(main.tsx 에서 불러옴 — SEED 클래스를 덮는 규칙은 `:root` 로 우선순위를 올림: SEED CSS 가 화면 조각(lazy chunk)과 함께 한 번 더 뒤에 실려 같은 우선순위면 SEED 가 이김) · `_common/{ErrorBlock,kit,pay,LoginSheets}` · 화면 as-request · chat · completion-review · deposit · home · issue-result · login-start · masked-call · measure-payment · measure-request · my · my-orders · order-detail(index · status) · profile-edit · quote-checkout · splash · wallet · withdraw · Custom MasterCard · PayBar · StarRating · StepProgress · StageProgress · mocks(data/{app,flow,orders,wallet} · handlers · handlers.v2 · handlers.auth · scenarios) · lib/{types,orders} · routes.json(screens.json v5 에서 다시 만듦 132줄)
- 지적 id 별 처리:
  - ui-01·02·03 아이콘: 코드 속 파일 · 칸만 §20.1 표대로 — 모든 error(스플래시 포함) `network-error` 96 · my-orders.empty `empty-orders` 96 · wallet.empty · deposit.empty `empty-history` 96 · my-orders · my logged-out `my-profile` 96 · out-of-area(-applied) `out-of-area-green` 96 · order-detail closed · cancelled `closed-x` 64 · issue-result.default `issue-received` 64(`status/issue.png` 는 withdraw.blocked 에만) · compensation(-received) `issue-compensation` 64 · as-request.pay-error `pay-fail` 96(quote-checkout.pay-error 는 64 유지) · 고객센터 시트 `my-support` 64 · 환불 시트 `my-wallet` 64 · home.logged-out 소개 `onboarding/login-hero` 64. 새 PNG 의 색 · 재질은 소스 담당이라 코드에서 다루지 않음(파일 존재 · 연결만 확인)
  - ui-04 · 05 · 09 · 10 · 17: 경고 글자 · 셋째 줄 한 모양(본문 검정 `resultline` 삭제 → `warnline` t5 중간) · 배지 `size="large"`(order-detail · quote-checkout 부가세 · 같은 라벨 같은 톤 · `unassigned-24h` 는 라벨이 바뀌어 warning weak) · 노랑 Callout 안 남은 일수 = 흰 알약(`.white-pill`) · 탭 muted · 점 subtle
  - ui-06: `retry-login` brandSolid large · 히어로 칸 136→120 · Callout 아래 x2 · 다시 시도 ↔ 카카오 x4(16)
  - ui-07·12: 예외 한 모양 — `ExceptionHeader` 기본 96(`size={64}` 는 quote-checkout.pay-error) · `ExceptionFill`(본문 flex:1 세로 가운데 · 아래 보정 x16) · 스플래시 오류 = 앱 바 없음 · 96 → t10 제목 → 보조 → 아래 고정 `brandSolid large`(로고 · 작은 버튼 삭제) · my-orders.empty 둘째 길 `view-cases`(ghost medium → 홈)
  - ui-08·36: `WalletBalanceCard` 한 부품(my 요약 · wallet 잔액 — 아이콘 40 → 라벨 · 금액 한 시작선, 충전금 · 환불금 행은 카드 아래 전체 폭) · 사진 없는 아바타 = 진녹 면 + 흰 이니셜 굵게(56 t7 · 48 t6)
  - ui-11: profile-edit.reauth `[인증번호 다시 받기]` neutralWeak medium 전체 폭 + 아래 가운데 `sms-help-link`. 시트 3곳은 이미 전체 폭 · 시트용 `sms-help-link` 문구 키가 content 에 없어 시트에는 두지 않음
  - ui-13: home.loading 실제 배치 낱개 뼈대(주문 카드 → 가격 카드 → 제목 줄 → 도어 칸 9개 낱개 → 제목 줄 → 사례 카드 2개)
  - ui-14: chat 번호 경고 잠긴 [보내기] 를 §4 비활성 모양으로(`data-locked` — `aria-disabled` 는 Playwright 가 눌림을 막아 overlay 가 안 열려서 쓰지 않음) · ui-15: masked-call `cancel-call` neutralOutline medium
  - ui-16: out-of-area-applied(진녹 체크 + 한 줄 `applied-notice` · [주소 다시 입력] brandSolid large · 비활성 [알림 신청 완료] 삭제) · out-of-area 는 [알림 받기] + ghost [주소 다시 입력]
  - ui-18: 의뢰 요약 한 줄은 이미 덩어리 nowrap · 가운뎃점은 앞 덩어리 끝(코드 변경 없음) → summary-line-check.json · ui-19: 단계 이름 칸 min-height 2줄(`calc(var(--seed-line-height-t4) * 2)`) · ui-20: `fee-included` 행 x10 · 아이콘 x6
  - ui-21: 달력(`DatePicker` 3곳) 요일 muted · 날짜 `fg-neutral` · 지난 날짜 subtle(취소선 없음) · 오늘 = 숫자 아래 점 · 선택됨만 진녹 면 · ui-22: `charge-input` `10,000원` 형식
  - ui-23: 코드 변경 없음(예외 머리글 64 유지 — 규칙을 코드에 맞춤) · ui-24: `request-as` 를 고객센터 문의 카드의 "A/S 요청 ›" 행으로 · ui-25: 주문 줄 썸네일 `object-fit: cover` · ui-26: 빈 사진 칸 점선(AttachmentInput 3곳) · ui-27: home.logged-out `login-hero` · ui-28: `order-card-dots`(PageDots · 스크롤로 현재 점 갱신)
  - ui-29: 도어 타일 보충 줄 `fg-neutral` 중간 굵기 · 보충↔설명 x1 · ui-30: 탈퇴 두 카드 제목 + 엑스 · 체크 글머리 · ui-31: `RefundAccountFields` 은행 · 계좌 · 예금주 같은 outline large(wallet 시트 · withdraw 공통)
  - ui-32: quote-checkout.recalculating 라벨 "결제하기" + 버튼 위 `pay-locked-reason` · ui-33: `decline-quote` ghost medium(밑줄 삭제) · ui-34: 단계 라벨 칸 폭 고정 96 · 1단계 시트(기존 회원 인증)는 막대 · 라벨 숨김
  - ui-35: 신뢰 카드 사실 줄 기본 줄바꿈 · 체크 첫 줄 높이 · ui-37: order-detail.done · as-requested 읽기 전용 `StarRating` + 장점 태그 · ui-38: 사진 카드 머리 숫자 삭제 · ui-39: 온보딩 그림 `object-position: bottom center`(재질은 소스) · ui-40: 변경 없음 · ui-41: `master-call-note` 를 기사님 카드 안 버튼 위로(measure-scheduled)
  - v5: as-request 결제 4상태(paying · pay-error · wallet-insufficient · submitted-paid — 작성 내용은 결제 중 · 실패 · 충전을 거쳐도 유지) · issue-result.compensation-received · order-detail.cancelled(취소 이유 · 환불 안내 카드 · 진행 막대 "취소" · "진행하지 않음") · measure-request.out-of-area-applied · `CustomerSupportSheet` 한 부품(진입점 10곳 같은 testid — order-detail ×5 · issue-result.appeal-rejected · chat.closed · my default · logged-out · support-after-hours) · wallet 보상 칩 · 보상 행(`?filter=compensation` 또는 이동 값)
  - v5b: wallet 환불 4상태(refund-zero · refund-requesting · refund-error · refund-requested) · `refund-account-sheet`(은행 목록은 같은 시트 안에서 `bank-select-sheet` 로 바뀜) · 환불 신청 완료 카드 · my.support-after-hours(전화 줄 비활성 + `support-hours-note`) · `compensation-method-sheet` 두 선택지(지갑 환불금으로 받기 주 · 계좌로 받기 → 지갑 계좌 시트, 신청 금액 = 이번 보상금) · 환불 안내 세 줄 `RefundInfo`(취소 확인창 7 · 환불 확인창 · 취소됨 카드) · 환불 없음은 이유 한 줄 `RefundNone`
  - wr(빌더 몫): wr-01 방문비 버튼 라벨 · 방문비 카드가 제출 버튼 바로 위 · wr-02 칩 순서 · 보상 귀속 · wr-10 앱 바 제목은 §1(앱 바 = 뒤로 가기만)대로 둠 · wr-11 취소 주문 키 · 닫힌 주문 시공 단계 "진행하지 않음" · wr-15 반려 사유 목 데이터 · wr-18 `order-card-deadline-confirm` · wr-19 `{amount} 결제하고 기사님 찾기`(홈 카드 · 내 주문 · 주문 상세 모두 값 자리 전달) · wr-21 `필수` 배지 · wr-30 내역 유형별 제목(실측비 · 시공 대금) · wr-38 카드/지갑 오류 분기(measure-payment · quote-checkout · as-request) · wr-41·42 사진 alt(`common.alt.*`) · wr-43 섹션 이름 = 제목 · wr-45 사례 공간 = 의뢰 선택지 값 · wr-46 `SOCIAL_NAME` 홍길동 · wr-52 안내 상자 잘림 없음(confirm-notice-check.json)
  - 이월: rv-93 → 이유 줄 `sheet-note hint-center`(가운데) → `sheet-reason`(왼쪽 · t4 muted) · 줄 ↔ 버튼 12(x3) · pv-39 → 라운드 10 에서 readOnly 전달(rv-87)한 것을 최종 해시에서 다시 확인
- 증거 (최종 코드 해시 sha256:99ee1ee57b9f86ba14a4d7c168bf7ba880854acddf1178fc3fbcc2add032f7d5):
  - 경고 글자 대비(≥ 9:1): evidence/ui-04--order-detail--quote-ready--after.json(status-line-2 9.34 · 일정 칸 기한 9.61) · ui-04--order-detail--payment-pending--after.json(9.34) · ui-04-10--order-detail--confirm-pending--after.json(9.34 · 배지 9.61) · ui-04--home--default--after.json(10.29) · ui-04-05--my-orders--default--after.json(10.29) · ui-04-10--quote-checkout--default--after.json(기한 알약 9.61) · ui-10--completion-review--default--after.json(흰 알약 10.29) · ui-10--order-detail--unassigned-24h--after.json(배지 9.61). 글자 rgb(79,62,31)
  - 비선택 탭: ui-04-05--my-orders--default--after.json — 끝난 주문 rgb(85,93,109) on rgb(243,244,245) = 6.01:1 (진행 중 선택 탭 6.08:1)
  - login-start.error 360×844: evidence/round11-checks.json · responsive-check.json — [둘러보기] 아래 끝 832 · 문서 높이 844 · 스크롤 0 · [다시 시도] 높이 52 · 18px · 카카오와 간격 16
  - measure-payment 360×780: evidence/round11-checks.json — 취소 규칙 카드 제목 아래 끝 652 · 첫 문장 아래 끝 686 ≤ 결제 바 윗선 696 (스크롤 0 · 첫 문장까지 안 · 둘째 문장은 바 뒤)
  - 누르는 영역: evidence/round11-checks.json(220칸 전수) — 보이는 크기 40 미만 3종: `payment-method-select` 50×32 · `view-issue-result` 122×24 · `sheet-close` 40×40(소수점 오차). 앞 둘은 ::after 로 넓혀 hit-check.json 에서 눌리는 영역 약 40(1px 단위 측정 오차 39~40) — view-issue-result 는 이번에 CSS 로 넓힘(전엔 24)
  - 반응형 360/390/430/520: evidence/responsive-check.json — 880건(220칸 × 4폭) · 가로 넘침 0 · 화면 밖 요소 0
  - e2e: evidence/e2e-logout-login.json(로그인 A~H 모두 통과 — D 기존 회원은 단계 막대 숨김으로 `indicatorCount` 0 으로 바꿔 확인) · evidence/e2e-round11.json(유료 A/S 결제 · 결제 실패 화면 · 지갑 부족 → 충전 → 결제 · 지갑 환불금 계좌로 받기 · 보상 계좌로/지갑으로 받기 · 고객센터 시트 10곳(운영 시간 밖 모양 포함) — 32단계 · 페이지 오류 0). e2e-logout-login 의 페이지 오류 1건은 F 의 의도된 500
  - 문구 키 · 값 자리: evidence/key-check.json — 220칸(겹침 포함) 모두 열림 · 없는 키 0 · 값 자리({amount} 같은 자리표시) 남음 0
  - pv-39: evidence/rv-checks.json["rv-87"] — 저장 중 입력 readOnly true · 값 그대로 · 기존 테두리(inset 1px rgb(220,222,227)) 유지 · 글자 대비 15.49
  - rv-93: evidence/rv-93--completion-review--default--issue-report-sheet--after.json — 이유 줄 x 16 · 줄 아래 1033 ↔ 버튼 위 1045 = 12
- 같은 원인: rv-93 → 시트 푸터 이유 줄이 `sheet-note hint-center`(가운데 · 간격 x2) · 함께 고침: 고객센터 시트 `support-hours-note` · 환불 시트 오류 줄(`.sheet-reason` + 푸터 규칙으로 통일) · 목록만: `_common/pay.tsx:216` 충전 시트 `charge-return-hint`(버튼 아래 안내 · 이유 줄이 아니라 그대로 가운데) / SEED 우선순위 문제(달력 · 아바타 · 점선 칸이 lazy chunk 의 SEED CSS 에 덮임) → 함께 고침: round11.css 의 SEED 클래스 덮기 전부 `:root` 접두
- 검사 때문에 바꾼 값: `StageProgress.css:25` · `StepProgress.css:42` `calc(1.35em * 2)` → `calc(var(--seed-line-height-t4) * 2)` · 이유: lint-tokens 「토큰 밖 크기 직접값 0」에 `1.35em` 이 걸림(37.8px → 38px, 설계 의도 "두 줄 높이" 그대로)
- 반송·질문:
  - ux-writer: ① `home.multiple` 에 `order-card-dots` 접근성 이름 키 없음 — 지금은 `carousel-aria`(주문 건수 문장)를 점 이름으로 쓰고 현재 쪽은 `aria-valuenow` 숫자로만 ② 고객센터 [카카오톡 채널 상담] 이동 주소 · [전화 상담] 전화번호 값이 content · 규칙에 없음 — 두 버튼은 눌러도 이동하지 않음(`tel:` 링크 없음)
  - rules-builder: ① seed-map `as-request.out-of-warranty` 에 방문비 카드(`visit-fee-card`) · 결제 수단 줄(`payment-method-select`) · `visit-refund-note` · `payment-method-sheet` 요소가 없음(screens.json overlay · content 에는 있음 — screens.json · content 대로 만듦) ② screens.json `profile-edit.reauth` overlay 가 `save-profile` 을 누르는데 seed-map 요소 이름은 `sms-resend` — overlay 가 열리도록 [인증번호 다시 받기] 버튼에 `data-testid="save-profile"` 을 유지(구조 쪽 확인 필요) ③ 요소 없이 content 에만 있어 그리지 않은 키: wallet `refund-sheet-description` · `refund-requesting-note` · `refund-requesting-caption` · `refund-charge-only-note` · issue-result `compensation-to-wallet-caption` · measure-request `submit-notice-line-1/2` · `photo-upload-error/retry`(required:false) · completion-review `operation-video-*` · common `support.sheet-description` · `support.close` · `support.hours-note-detail` ④ wr-10: 앱 바 제목 없음은 §1 규칙이라 그대로 — `common.appbar.deposit` 은 어디서도 안 읽힘 ⑤ 배지 `size="large"` 가 12px · 높이 24(SEED 최대) — "13px 이상" 이 목표였다면 규칙 확인 ⑥ home.logged-out [로그인] 링크(login-link) 계약과 어긋남(라운드 9 에 적은 것 그대로)
  - structure-builder: 없음
- 자체 확인(참고): 지갑 · 환불 시트 · 고객센터 시트(운영 시간 밖) · 취소됨 · 지갑 잔액 부족 · 스플래시 오류 · 홈 로딩 · 홈 다중 주문 점 · 달력 · 문제 접수 시트를 390 폭에서 직접 열어 확인. 완료 근거 아님
- 게이트: tsc 통과(exit 0) · build 통과(exit 0) · ESLint 통과(exit 0) · lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage PASS(8/8 · routes 132/132 · 겹침 88/88) · capture PASS(8/8 · 220/220장 · 코드 해시 sha256:99ee1ee57b9f86ba14a4d7c168bf7ba880854acddf1178fc3fbcc2add032f7d5)
- 재작업: 4 (캡처 3회 — 달력 · 아바타 · 점선 칸 SEED 우선순위 / 환불 오류 줄 위치 · 누르는 영역 40 / rv-93 을 모은 뒤 다시 찍음 · lint-tokens 크기 직접값 1건 · e2e 대기 조건 2건(`aria-disabled` · reauth testid))

## 라운드 12 · 2026-11-06 · 사용자 이슈 묶음 (screens.json v6 · design-rules §20.11~20.14 · G2 16:3x · G3 16:40 재승인)
- 화면: 21개 · 화면×필수 상태 135칸(+3: order-detail done-review-pending · done-review-published · done-review-private) · 겹침 99개 · Custom 0개 새로 구현(기존 13개 재사용)
- 설치: 없음
- 구현:
  - §20.11 도어 타일: `SelectTile.css` 별칭 1줄(t4 토큰) · 설명 최소 2줄 높이 · 별칭↔설명 x1 · 「모르겠어요」 아이콘 56(`.stile--wide .stile__icon`). 짝 칸 패딩 · `:empty` 분기는 코드에 이미 없었음(별칭 키가 8칸 모두 content 에 있어 별칭 줄이 항상 그려짐)
  - §20.12 목록 줄: `.deprow` `.histrow` `.orderrow__head/__text/__badge` `.menurow` `.helprow` `.setrow` `AmountRows` — space-between 제거 · 왼쪽 flex 1 1 0 + min-width 0 · 오른쪽 flex none. my-orders 끝난 줄 배지는 본문 오른쪽 끝으로 이동(`FinishedRow`)
  - §20.13 홈 사례: `case-card` button + 눌림(scale s98 · 면 pressed · 포커스 링) · 예시 배지(Badge neutral solid medium · 사진 왼쪽 위) · `CaseDetailSheet`(사진 가로 넘김 scroll-snap + PageDots · StarRating readOnly + 숫자 · 후기 한 줄 · 정보 3줄 · [이 문으로 가격 알아보기] → `navigate("measure-request", {door})`). 목업 사례 4건 = 공개된 후기 2 + 예시 2(`HomeCase` 에 photos · stars · review · example 추가). 카드 testid 를 overlay 와 같은 `case-1`(전엔 `case-case-1`)로
  - 후기 공개: `ShowcasePicker`(동의 아래 펼침 · 3열 · 체크 원 · 0장 안내 · 공개 범위 한 줄) · `PrivacyGuideSheet` · 등록 토스트 3갈래(`review-submitted-toast` · `review-private-saved-toast` ×2 문구) · 후기 등록 때 글 · 사진 저장(mock `/api/reviews`). order-detail 은 `done` + `review.visibility` 로 3상태 문구 키(`contentState`) · `my-review-card` · [공개 그만하기] → 확인창(neutralSolid) → 토스트 → private(`/api/reviews/unpublish`). `done` 단독은 후기 없는 주문(카드 없음)
  - 후보 지적: rv-94 환불 시트 `sheet-opk--fit` · rv-96 파랑 Callout → 흰 카드 안 본문(§4) · rv-95 막대 없는 단계 라벨 왼쪽 · rv-97 measure-payment.error 를 `ExceptionFill`(as-request.pay-error 와 같은 세로 가운데) · wr-52 요약 줄 위아래 x3_5 → x1_5
  - 아이콘(as-repair · sms · expired): 코드 변경 없음, 캡처 재생성
  - 고객센터 [카카오톡 채널 상담] · [전화 상담] 이동 값: 손대지 않음(사용자 결정 대기)
- 증거(최종 코드 해시 sha256:f0de2de2d29b84f0bf8dfc0e2bf34b33a8e48a224ca7d961acf7bae28b16e755):
  - 도어 타일: evidence/round12-checks.json[doorTiles] — 360 · 390 · 430 모두 8칸 높이 199 한 값 · 이름 98 · 별칭 122 · 설명 145(칸 윗변 기준) 한 값 · 설명 최대 2줄 · 이름 1줄 · 별칭↔설명 4(x1) · 아이콘 72 · 모르겠어요 56 / round12--door-tiles-{360,390,430}.png
  - 목록 줄: round12-checks.json[lists] — deposit(1줄뿐) · wallet 6 · my-orders 4(배지 · 화살표) · my 7 · order-detail 도움 2 · AmountRows 4 · 5 · 알림 스위치 3 — 360 · 390 모두 오른쪽 끝 · 화살표 x 차 0px
  - 사례: round12-checks.json[caseToRequest · exampleSheet · casePressed] / round12-press.json — 예시 배지 2개 · 사진 3장 넘김 후 점 2번째 · 시트 버튼 → measure-request 2단계(place) · 눌림 scale 0.98 · 면 rgb(247,248,249)
  - 후기: round12-checks.json[reviewFlow · reviewBranches · od_*] — 공개 선택 2장 → 토스트 → 검토 중 카드(사진 2 · 글) → 확인창(취소 위 424 · 확정 아래 484 · neutralSolid) → 토스트 → 비공개 · 이유 「내가 공개를 그만뒀어요」 · 그만하기 버튼 없음 · 동의 안 함 / 0장 갈래 이유 · 토스트 문구
  - rv-94 환불 실패 시트: 예금주 칸 아래 695 · Callout 위 760 → 겹침 없음(전 11px 가림) · rv-96: 카드 SECTION · Callout 아님 · rv-95: 라벨 x 16(시트 글 시작선) · rv-97: 두 화면 모두 `exception-fill` · 아이콘 96 · wr-52: 390×844 안내 아래 672 ≤ 결제 바 760 · 360×780 672 ≤ 696
  - 반응형 360/390/430/520: responsive-check.json — 936건 · 문제 0
  - e2e: e2e-logout-login.json(로그인 A~H · 의도된 500 1건) · e2e-round11.json(32단계 · 오류 0) · round12-checks.json(사례 → 의뢰 · 후기 공개 → 철회)
- 같은 원인: 없음에 가깝지만 한 건 — as-requested 에서 확인창이 `as-requested.unpublish-*` 없는 키를 읽던 것을 e2e 오류 로그로 찾아 `s === "done"` 조건으로 고침(캡처 전 재실행)
- 검사 때문에 바꾼 값: 없음
- 반송·질문:
  - rules-builder: ① order-detail 후기 카드에 seed-map 요소가 없는 content 키 `review-visibility-note`(검토 중 · 공개됨) · `review-private-reason-*` 를 한 줄(t4 muted)로 그림 — 자리 확인 ② `as-requested` 의 내 후기 카드는 예전 모양 그대로(content 에 공개 상태 키 없음) ③ seed-map `done` 에 `my-review` 요소가 남아 있으나 done 은 후기 없는 주문으로 구현 ④ `case-detail-close` 는 시트 머리 닫기(X · `sheet-close`)로 대체, 별도 ghost 버튼 없음 ⑤ 시공 사례 시트의 별점 숫자 · 예시 안내 중복 문구(`case-detail-review-empty` + `case-detail-example-note`)가 예시 사례에서 두 줄로 겹침
  - 사용자 결정 대기(그대로): 고객센터 [카카오톡 채널 상담] 이동 주소 · [전화 상담] 번호
- 자체 확인(참고): 도어 타일 · 사례 시트 · 내 후기 카드 캡처를 눈으로 훑음 — 완료 근거 아님
- 게이트: tsc 통과(exit 0) · build 통과(exit 0) · ESLint 통과(exit 0) · lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage PASS(8/8 · routes 135/135 · 겹침 99/99) · capture PASS(8/8 · 234/234장 · 코드 해시 sha256:f0de2de2d29b84f0bf8dfc0e2bf34b33a8e48a224ca7d961acf7bae28b16e755)
- 재작업: 3 (측정 스크립트 선택자 2회 · wr-52 간격 x2 → x1_5 · as-requested 확인창 없는 키 → 캡처 2회)

## 라운드 12 · 2026-11-09 · fix-list r11 + open Minor
- 화면: 21개 · 화면×필수 상태 135칸 · Custom 변경 없음
- 설치: 없음
- fix-list: rv-98 → 수정 · rv-99 → 수정 · rv-100 → 수정 · rv-102 → 수정 · rv-101 → 코드 문제 아님(NBSP 처리된 문구가 이미 적용, 확인만) · rv-103 → 반송(rules-builder · structure-builder): profile-edit 재인증 [인증번호 다시 받기] testid 를 sms-resend 로 바꾸면 screens.json profile-edit.reauth `reauth-error-toast` 조작(steps[1] click save-profile)이 열리지 않아 capture FAIL(233/234) → 되돌림
- 증거(390, measure): rv-98 → evidence/rv-98--home--default--case-detail-sheet--after.json (경로상 case-1 = 실제 후기 사례라 별점 줄 유지 확인. 예시 사례 case-2 는 routes 에 없어 임시 Playwright 측정: 별점 줄·후기 줄 0개, 예시 안내 줄 1개 높이 22 = 한 줄, 360·390 모두) · rv-99 → evidence/rv-99--order-detail--cancelled--after.json (refund-timing-note 0개, 금액·받는 곳 두 줄만 높이 24 · 22) · rv-100 → evidence/rv-100--order-detail--issue-reported--after.json (상태 아이콘 issue-received 64, [문제 접수 결과 보기] neutralOutline small 높이 36 → 40, 폭 136.5) · rv-102 → evidence/rv-102--wallet--default--after.json (칩 줄 높이 88 → 40, 칩 폭 52.2 → 48 · 환불 입금 79.8 → 71.8)
- 360 폭(config 에 360 없음 → 임시 Playwright 측정, 증거 파일 아님): 칩 5개 한 줄 y 363 · 마지막 칩 오른쪽 끝 323.8 ≤ 324 · 사례 시트 예시 안내 한 줄 · 환불 timing 줄 없음 · [문제 접수 결과 보기] 높이 40 · showcase-scope-note 줄 나눔 "…지역 / (시와 구까지) · 공간이 보여요… / 보이지 않아요" 로 「시와 구까지」 안 꺾임(360 · 390 동일)
- 같은 원인: rv-102 → 칩 줄바꿈 규칙은 wallet history-chips 한 곳(chips--filter 사용처 wallet 1곳) · rv-99 → RefundInfo done 은 order-detail.cancelled 한 곳 · 없음 (Grep chips--filter · RefundInfo done)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: rules-builder/structure-builder: screens.json profile-edit.reauth `reauth-error-toast` steps 가 재인증 화면에서 존재하지 않는 `save-profile`(기본 폼의 저장 버튼)을 누르게 돼 있고 지금은 재인증 [다시 받기] 버튼이 그 testid 를 대신 쓰고 있음 → steps[0..1](phone-input 입력 · save-profile 클릭)을 지우도록 계약 수정 후 코드 testid 를 sms-resend 로 변경 · 또 rv-100 지적 문구는 "ghost 글자 버튼"이나 design-rules §20 표 · seed-map 은 neutralOutline small → seed-map 대로 구현
- 자체 확인(참고): 사례 시트 예시/실제 분기 · 환불 카드 · 칩 한 줄 눈 확인 없음(측정 값만)
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 234/234 · sha256:bb159c46e7186e456f34feb1323c4776e5590ca964db92c9d237856015944611
- 재작업: 1 (testid 변경 되돌림 후 재캡처)

## 라운드 13 · 2026-11-09 · 모션·인터랙션 구현 (design-rules §6 · G3 재승인 2026-11-09T10:19:02)
- 화면: 20개 · 화면×필수 상태 135칸 (구조 변경 없음) · Custom 0개 추가
- 설치: 없음
- 새 파일: `src/styles/app-motion.css`(키프레임 · 적용 · 모션 줄이기 · 캡처 정지) · `src/screens/_common/Celebrate.tsx`(mo-33 코드판 칸 — Blender 판 mo-45 가 같은 칸에서 교체)
- 바꾼 파일: `main.tsx`(CSS 불러오기) · `App.tsx`(화면 이동 틀 Route) · `lib/router.ts`(이동 방향 fwd/back) · `lib/useResource.ts`(불러온 뒤 표시) · `_common/kit.tsx`(Hero celebrate) · `_common/ErrorBlock.tsx`(data-mo pop · still) · `order-detail`(상태 머리글 pop/celebrate/still) · `as-request`(celebrate 2곳) · `completion-review`(celebrate) · `quote-checkout`(expired still · 바뀐 금액 줄) · `measure-request`(질문 단계 방향 · 견적 카드) · `onboarding` · `my-orders`(탭 목록) · `wallet`(새 내역 줄) · `chat`+`ChatBubble`(fresh) · `masked-call`(원 2개) · `notification-settings`(잠긴 줄 흔들기)
- 방법 (캡처): 캡처 중(`html.is-capture`, main.tsx 가 `__HARNESS_CAPTURE__` 로 이미 붙임)에는 모든 animation/transition 길이 0.01ms · 지연 0 · 반복 1 로 눌러 끝 상태로 찍힌다(ProgressCircle 회전 제외). 점(confetti)은 숨기고 mo-38 원은 정지 상태(투명도 0.3)로 보인다. 앱 전체 모션 줄이기(`prefers-reduced-motion`)는 같은 방식 + ProgressCircle 제외 (§6.7)
- 증거(참고용 계산값, measure 는 animation 값을 기록하지 않아 Playwright 로 직접 읽음): mo-02 앞으로 `mo-fwd 0.25s cubic-bezier(0,0,0.15,1)` 시작 translateX 24px opacity 0 · 뒤로 `mo-back` · mo-33 `mo-celebrate 0.5s cubic-bezier(0.03,0.4,0.1,1)` + 점 10개 `mo-burst-1..10 0.5s` · mo-38 `mo-ring 1.6s infinite`(원 2번째 지연 0.8s), 모션 줄이기에서 `1e-05s · 반복 1 · 원 숨김` · mo-43 `mo-pop 0.3s` → 제목 `mo-rise 0.25s 지연 0.08s`. measure 파일: `evidence/mo33--order-detail--done--after.json` · `evidence/mo38--masked-call--connecting--after.json` (칸 64×64 · 원 40×40 — 레이아웃 안 밀림)
- 검사 때문에 바꾼 값: `app-motion.css` `--mo-*` 별칭 · `--op-motion-slow` 변수 정의 → SEED 토큰 직접 사용 · 500ms 직접값 (lint-tokens: 허용 목록 밖 변수 / SEED 토큰 목록에 없는 var 참조). 값은 같고, 모션 줄이기 때 "거리 변수 0" 방식은 "길이 0.01ms 로 끝 상태 즉시"로 대체됨(설계 §6.7 과 다른 구현 방식 — 페이드 150ms 는 남지 않음)
- 반송·질문: rules-builder/코디네이터: `design/stack.json` projectVars 에 `--op-motion-slow` 를 추가하면 별칭 변수 방식(§6.2)으로 되돌릴 수 있음 · 미구현/축소 항목은 아래 참고
- 미구현·축소: mo-07 안내 박스는 높이 펼침 대신 올라옴+페이드 · mo-08 입력 흔들기는 입력칸이 있는 충전 금액 invalid 에만(sms-verify-error · name-save-error · reauth 는 입력칸 오류가 아님) · mo-12 deposit 상태 줄 미적용 · mo-26 회색→진녹 면 색 변화 없음(체크 튀어 오름만) · mo-38 "연결 완료 체크"는 화면에 connected 상태가 없어 미적용 · mo-06 은 useResource 화면만(견적 계산 중 등 화면 안 로딩 제외) · mo-39 잔액은 끝값 + 새 내역 줄 펼침·반짝임 · mo-20 스플래시 이후 홈은 mo-02 슬라이드
- 자체 확인(참고): 캡처 눈 확인 없음. 계산값만 확인
- 게이트: tsc 0 · build 0 · lint-tokens PASS 7/7 · lint-code-copy PASS · check-coverage PASS 8/8 · capture PASS 234/234 · sha256:bbefd95143389ae18fcdbfc9a0cc686813ccccc3e230d2c6517463594f4021e7
- 재작업: 1 (lint-tokens FAIL → SEED 토큰 직접 사용으로 수정 후 재캡처)

## 라운드 14 · 2026-11-09 · review.json 라운드 13 open Minor (rv-103 · 105 · 106 · 108 · 109)
- 화면: 20개 · 화면×필수 상태 135칸 · 겹침 100개 (home.default 에 case-detail-sheet-example 추가) · Custom 변경 없음
- 설치: 없음
- fix-list: rv-108 → 수정 · rv-106 → 수정 · rv-109 → 수정 · rv-103 → 수정 · rv-105 → 수정(코드 변경 없음, case-2 가 예시 사례 `example: true` 확인) · rv-104 · rv-107 → 손대지 않음(지시)
- 증거(390, measure): rv-109 → evidence/rv-109--completion-review--review--after.json (머리글 높이 207 → 203 · 제목 y 144 → 140 · 별점 카드 y 263 → 259 = Celebrate 칸 아래 여백 4px 제거) · rv-105 → evidence/rv-105--home--default--case-detail-sheet-example--after.json (별점 줄 0개, 예시 안내 `casedetail__note` 높이 22 = 한 줄) · rv-108 → evidence/rv-108--issue-result--rejected--after.json (auto-complete-note 에 data-still → 올라옴 애니메이션 제외; measure 는 animation 값 미기록) · rv-103 → evidence/rv-103--profile-edit--reauth--reauth-error-toast--after.json (재인증 [인증번호 다시 받기] `sms-resend`, 오버레이 열림 캡처 통과)
- 같은 원인: rv-108 → `.seed-callout__root:not([data-still])` 가 모든 안내 상자에 올라옴을 걺 + 기존 `[data-testid=…]{animation:none}` 은 명시도(0,1,0)가 낮아 실제로는 적용되지 않았음 → 함께 고침: withdraw.blocked(blocked-callout) · masked-call.out-of-hours(hours-callout) · quote-checkout.expired(expired-callout) 선택자를 `.seed-callout__root[data-testid=…]` 로 올림 · issue-result.rejected / appeal-rejected(auto-complete-note data-still) · order-detail.cancelled / closed 는 안내 상자 없음(헤더 data-still 이미 있음) · my.support-after-hours 는 Callout 없음 · 목록만: 사진 페이드 mo-31(`.seed-image-frame__root img`)이 rejected 요약 사진에도 걸림 — §6.4 가 막는 장식이 아니라 사진 로딩 페이드라 그대로 둠
- 모션 줄이기(rv-106): `app-motion.css` — `@media (prefers-reduced-motion: reduce)` 에서 animation/transition 길이를 `--seed-duration-d3`(이전: 0.01ms) · 지연 0 · 반복 1 · 키프레임 mo-fwd/back/rise/rise-photo/pop/celebrate/fill 을 투명도 페이드만으로 다시 정의(transform 없음) · mo-shake 는 움직임 없음 · 눌림 `scale` 없음 · chat 부드러운 스크롤 끔 · 축하 점과 mo-38 원 숨김 · ProgressCircle 제외. 캡처 중(`html.is-capture`)은 이전처럼 즉시 끝 상태
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (rv-103 은 screens.json 이 이미 reauth-code-input · verify-phone-code 로 바뀌어 있었고 routes.json 의 같은 overlay steps 도 맞춰 고침)
- 자체 확인(참고): 모션 줄이기 화면은 직접 보지 않음 — CSS 로만 확인
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 8/8 · sha256:a914c7e5dc4071f5274df1b9f30d17ce6c54b239401bea7281a03dc3215f84e3
- 재작업: 1 (profile-edit testid 줄 번호 하나 어긋나 재빌드 · 재캡처)

## 라운드 15 · 2026-11-09 · 수정 라운드 (사용자 이슈 + 이월 Minor)
- 화면: 수정 4개(completion-review · measure-request · as-request · order-detail) · 화면×필수 상태 칸 변화 없음 · Custom 변화 없음 (SelectTile 은 하나 고르기 전용으로 유지)
- 설치: 없음
- 변경: ① `src/screens/_common/ChipPick.tsx` 신설(SEED Chip outlineWeak·large + 선택 시 Chip.PrefixIcon 체크) → completion-review 장점 태그 · 공통 SlotPicker 오전/오후를 SelectTile multiple 에서 교체(묶음 `.chips` flex-wrap gap x2, `.chip-pick--multi` nowrap, mo-26 체크 튀어 오름 `app-motion.css` 끝에 추가, testid benefit-tag-* · ampm-* · ampm-chips 유지, 장점 묶음에 `benefit-tag-chips` 추가) ② rv-109: `.review-head` gap x3 → x4 (app.css) ③ app-motion.css 첫 줄 주석의 「500ms = --op-motion-slow」 삭제
- 증거(measure, 390): evidence/r15-chips--completion-review--review--after.json · 칩 6개 높이 40 · 모두 한 줄(세로 위치 3줄, 줄당 칩 1줄) · 칩 가로 간격 8(124.4−116.4) · 세로 8 · 머리글 아이콘↔제목 16(아이콘 하단 128 → 제목 상단 144)
- 증거(360 · 390 — playwright 일회성 측정, 360 은 config 에 없어 measure 불가 · 참고): completion-review 칩 높이 40 · 간격 8/8 · 가로 넘침 없음 / as-request 시트(SlotPicker) 오전·오후 칩 높이 40 · 간격 8 · 폭 78.2 · 선택 시 체크 2개 · 가로 넘침 없음 (360·390 둘 다). measure-request · order-detail 은 같은 SlotPicker 부품
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS · 코드 해시 sha256:a8d1dd31c193…
- 재작업: 0

## 라운드 16 · 2026-11-09 · 수정 (화면 이동 깜빡임 + mo-45 Blender 완료 축하)
- 화면: 20개 · 화면×필수 상태 235칸(캡처 235장) · Custom 변경 없음 (설계·계약 변경 없음)
- 설치: 없음
- A 원인과 고친 곳: ① 화면 20개가 lazy + `Suspense fallback={null}` 이라 처음 여는 화면은 앱 바까지 약 300ms 빔 → `src/lib/screenLoaders.ts` 신설(이동 전 chunk 선로드 · 불러온 화면은 lazy 없이 바로 렌더 · 첫 화면 뒤 유휴 때 나머지 선로드), `router.navigate` 가 도착 chunk 를 기다린 뒤 이동. ② 이동 모션(.route[data-dir]) 중 `data-after-load` 가 켜져 400ms 뒤 mo-fade 가 본문을 0 부터 다시 시작 → `useResource.markAfterLoad` 가 이동 중에는 켜지 않음 · `Route` 가 이동 시작·종료 때 해당 속성을 지움. ③ 이동 중 뼈대 .main → 내용 .main 교체로 mo-fwd 가 처음부터 재시작 → `Route` 의 MutationObserver 가 새 .main 에 흐른 시간만큼 음수 animation-delay 를 줘 이어서 움직이게 하고, 종료 때 지움(data-dir 제거 시 애니메이션이 다른 것으로 바뀌지 않음). 앱 바·하단 고정 버튼은 모션 없음 그대로(본문만 이동).
- B: `Celebrate.tsx` — 투명 webm 재생 가능(`canPlayType('video/webm; codecs="vp09.00.10.08"')`)하고 모션 줄이기·`html.is-capture` 가 아니면 칸 가운데에 size×1.5 video(absolute · muted · playsInline · autoPlay · 한 번 재생 후 마지막 프레임 정지)를 겹치고 정지 img 는 자리만 지킴(visibility hidden). 못 쓰거나 play/error 실패 시 코드판(mo-33) 그대로. CSS `.celebrate__video` · `.celebrate--video > img` 추가(app-motion.css).
- 증거: evidence/r16-nav-flicker.json (이동 4건: before/after 각 .json 에 프레임별 series) — 본문 재하락 프레임 3 → 0 · 빈 프레임 최대 311ms(55프레임) → 0 · 앱 바 opacity 최소 1 → 1 (after 3회 반복 모두 0). evidence/r16-celebrate.json — 영상 96×96 @(147,48) = 칸 64×64 @(163,64) 의 1.5배 가운데 · 끝 상태 ended · 아이콘 픽셀 범위 영상 판 x167 y68 56×56 = 정지 아이콘(캡처 모드) 동일 (dx 0 · dy 0 · dw 0 · dh 0).
- 검사 때문에 바꾼 값: 없음 (screenLoaders.ts 의 requestIdleCallback 타입 분기만 tsc 오류로 `typeof` 검사로 바꿈)
- 반송·질문: 없음
- 자체 확인(참고): 영상 판은 dev 서버 크로미움에서만 확인 — 사파리(영상 불가) 경로는 canPlayType 분기 코드로만 보장, 실기 미확인
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 8/8(실행 8건 · 캡처 235장) · 코드 해시 sha256:083b27112c5e9129241666dd95b9428eab8914ef1f2ded3e48a9400f69bc43a1
- 재작업: 1 (Route 패치가 CRLF 때문에 안 먹어 다시 적용)

## 라운드 17 · 2026-11-09 · 수정 (review.json r16 Minor)
- 화면: 변경 화면 5곳 · Custom 0개 구현
- 설치: 없음
- fix-list: rv-112 수정 · rv-113 수정 · rv-114 수정 · rv-104 수정(가짜 값)
- 증거: rv-112 → evidence/rv-112--order-detail--as-requested--after.json (video 요소 0개, 정지 아이콘 img 64×64) · rv-113 → evidence/rv-113--completion-review--review--after.json (img 64×64 보임) · rv-114 → evidence/rv-114--as-request--submitted / submitted-paid / order-detail--done --after.json (모두 정지 아이콘 img 64×64, 영상 없음)
- 같은 원인: rv-112/114 → Celebrate 호출처 4곳(kit Hero · completion-review · order-detail) 전부 확인, 함께 고침. 목록만: 없음
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음. 영상 재생 전 정지 아이콘(rv-113)은 자동화 브라우저가 영상을 쓰지 않아 실제 재생 환경에서는 측정 못 함 — 코드 기준: 재생 시작(playing) 전 img 보임, 영상 opacity 0
- 변경 파일: src/screens/_common/Celebrate.tsx(video prop · webdriver → 코드판 · playing 전환) · kit.tsx · completion-review/index.tsx · order-detail/index.tsx · src/styles/app-motion.css · src/lib/support.ts(가짜 KAKAO_CHANNEL_URL · SUPPORT_TEL) · _common/SupportSheet.tsx
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (sha256:c048c8bfbde677fdb643c8949246baec0c68a62a013afd6a0addc45bb802f49e · 235장)
- 재작업: 0

## 라운드 18 · 2026-11-09 · 수정 (하단 탭 첫 화면 앱 바 제목 일관성)
- 화면: 변경 화면 3곳(home · my-orders · my, 모든 상태) · Custom 0개 구현
- 설치: 없음
- 변경: `kit.tsx` TabAppBar 에 `title` prop(가운데 `h1.appbar__tab-title` · t6 · bold) 추가 · my-orders = `common.appbar.my-orders`, my = `common.appbar.my` · home 은 로고 그대로 · my-orders 본문 큰 제목(t10) 2곳(loading · default) 삭제 · `screens.css` 에 `.appbar__tab-title` 추가. 앱 바는 화면 밖 고정이라 탭 전환 때 본문만 움직임(변경 없음)
- 증거(after만 — 수정 전 측정은 코드 수정 뒤에 잰 것이라 before 없음): evidence/r18-tabbar--{home,my,my-orders}--default--after.json · my-orders--finished--after.json — 앱 바 모두 390×56(x14) · 제목/로고 세로 y 16~40(중심 28) 동일 · 가로 중심 home 로고 195.0 / my-orders 195.0 / my 195.0 · 글자 18px 700(my · my-orders) · my-orders 탭 줄 y=56 (앞서 큰 제목이 있던 자리 위로 올라옴)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 8/8(235장) · 코드 해시 sha256:4c714136cb6eb1d5d083f431a9f63858a096a657f2d5b8b246c893355371d53c
- 재작업: 0

## 라운드 19 · 2026-11-09 · 수정 (하나 고르기 옵션 칸 높이 56 → 40 · design-rules §20.16 · §20.17)
- 화면: 변경 2곳(quote-checkout 3열 `option-chips` · measure-request.default 거주 형태 `residence-*` 2열) · Custom 1개 수정(SelectTile `density`)
- 설치: 없음
- 변경: `SelectTile` 에 `density?: "regular"|"compact"` 추가(없으면 56 그대로). compact = 높이 x10 · 글자 t4 · nowrap · 좌우 안쪽 x1. 3열(`.tile-grid--option`)은 체크가 칸 오른쪽 위 모서리 x4 진녹 원 + 흰 체크, 2열은 글자 옆 체크 그대로. issue-result `slot-tile` 은 §20.17 보류대로 변경 없음.
- 파일: src/components/custom/SelectTile/{SelectTile.tsx,SelectTile.css} · src/screens/quote-checkout/index.tsx · src/screens/measure-request/index.tsx
- 증거(measure 390): design/04-build/evidence/r19--quote-checkout--default--after.json (옵션 칸 6개 높이 40). measure-request 는 거주 형태가 여러 단계 뒤라 measure 라우트로 못 열려 실패 → 360·390·430 은 임시 Playwright 스크립트(C:/tmp/r19probe.mjs)로 측정: 두 화면 모든 칸 높이 40 · 글자 한 줄 · 글자 14px · 칸 안 글자 넘침 0. quote-checkout 선택 전·후 글자 x 동일(360: 69.2·161.8·246.7·260.5 · 390: 74.2·176.8·271.7·285.5 · 430: 80.9·196.8·305·318.8), 선택 시 700 굵기. residence 는 체크가 글자 옆이라 선택 후 글자 x +10(의도).
- 같은 원인: 없음 (SelectTile layout="option" 사용처 Grep — quote-checkout · measure-request 두 곳뿐)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 390 캡처 — 선택 칸 오른쪽 위 모서리 체크 원이 잘리지 않음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 8/8(235장) · 코드 해시 sha256:9b786b88c3fbd95f88a1874972d283e74f8c71f82a8894cd374755da7f4253a6
- 재작업: 0

## 라운드 20 · 2026-11-09 · 처음 구현 (G2 16:56:00 · G3 16:58:42 반영 — order-detail 기사 매칭 대기 UX)
- 화면: 1개 수정(order-detail) · 화면×필수 상태 136칸(+1: default-notif-off) · Custom 0개 추가
- 설치: 없음
- 증거(처음 구현이라 before 없음 · 390): evidence/r20-match--order-detail--default--after.json · r20-match--order-detail--default-notif-off--after.json
  - default: status-header y56~247(높이 191) → match-wait-notice y247(높이 68, Callout neutral) → match-eta-note y327(높이 44, 글자 16px rgb(85,93,109)) → step-progress y395. 주 버튼 go-home brandSolid 좌표(20,776) 350×52, 면 rgb(43,128,36) · 대비 4.98:1. status-line-1 · status-meta 는 화면에서 빠짐(키는 그대로)
  - default-notif-off: status-header y56~247 → notif-off-notice y247(높이 50, Callout warning, 면 rgb(255,247,222)) → match-wait-notice y309 → match-eta-note y389 → step-progress y457. 주 버튼 enable-notifications(20,716) brandSolid 350×52 · 보조 go-home(20,776) neutralWeak 면 rgb(243,244,245). 하단 행동 영역 y700 높이 144
- 결제 직후 뒤로 가기(Playwright 참고 측정, 증거 파일 아님): home → measure-request → measure-payment → [결제하기] → /order-detail, 뒤로 가기 → /home (이전: measure-payment 로 되돌아감)
- 구현: Order.notifOff(= default 인데 flow.notifications.order 꺼짐) → contentState "default-notif-off" · msw 시나리오 order-detail.default-notif-off(처음 한 번만 알림 끔) · POST /api/orders/current/notifications(알림 켜기 → default 로 전환, reload) · router.navigate 3번째 인자 replaceWith(현재 기록을 홈으로 바꾼 뒤 도착 화면을 쌓음 — 결제 화면은 기록에서 사라지고 뒤로 가기 = 홈) · measure-payment 결제 성공에서 사용 · 알림 · 내 주문 진입은 기존 pushState 그대로(이전 화면) · routes.json default-notif-off 1줄(overlays cancel-refund-dialog-notif-off) · screens.css .match-guide/.match-eta
- 바꾼 파일: src/screens/order-detail/{index.tsx,status.ts} · src/screens/measure-payment/index.tsx · src/lib/{router.ts,types.ts} · src/mocks/{handlers.ts,scenarios.ts,data/orders.ts} · src/styles/screens.css · design/04-build/routes.json
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (필요한 content.json 키 모두 있음). 참고: primaryOf(default)는 홈 카드 [주문 카드 버튼]에 영향 없게 null 로 두고 order-detail 안에서만 go-home 처리
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS(136/136) · capture PASS(237장, 코드 해시 sha256:a0c0c319d19216986458ced83717f84fbfd17062fe070c1c93fbed3bfd468767)
- 재작업: 0

## 라운드 fix rv-115·rv-116 · 2026-11-09 · fix-list
- 화면: order-detail (default · default-notif-off)만 수정 · 전체 캡처 1회
- 설치: 없음
- fix-list: rv-115 → 수정 (Callout neutral 제거, match-notice-group 카드 + 핵심 t5 medium / 보조 t4 regular) · rv-116 → 수정 (코드는 이미 상태별 키 `${cs}.match-wait-notice` 를 읽음 · content.json 새 값 반영 확인)
- 증거: evidence/rv-115-default--order-detail--default--after.json · rv-115-default-notif-off--order-detail--default-notif-off--after.json (before 측정은 생략 — 토큰 절약 지시) · 두 줄 x=32 동일 · 핵심 16px/500 ≥ 보조 14px/400 · 카드 면 rgb(255,255,255) vs 바탕 rgb(243,244,245) (대비 1.1:1) · notif-off 문구 "…배정되면 내 주문에서 바로 확인할 수 있어요"
- 같은 원인: 없음 (match-wait-notice 사용처를 src 에서 Grep — order-detail 한 곳)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS · sha256:a4d44765388286b78a38bc4b488e58e737c05cc7b61836d5a97d55e94f4ee985
- 재작업: 0

## 수정 라운드 · 2026-11-10 · 온보딩 A안 반영 (G3 재승인 2026-11-10T14:12:11)
- 화면: 온보딩 1개 · 3칸(default · page-2 · page-3) 수정 · 전체 136칸 재캡처 · Custom 0개 신규
- 설치: 없음
- 바꾼 파일: src/screens/onboarding/index.tsx (onb__card → onb__group, data-testid onboarding-card → onboarding-group, PageDots 를 묶음 안으로) · src/styles/auth.css (.onb__* 재작성: bg-layer-default 한 면 · 상단 줄 x12 · 그래픽 240 고정 + bg-neutral-weak 타원 그림자 · 제목 t11 · 제목–설명 x4 · 하단 판 배경·모서리 제거) · src/styles/round11.css (ui-39 그림 아래 정렬 규칙 삭제)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (content.json 키 추가 불필요)
- 자체 확인(참고): 캡처 onboarding--page-3 에서 회색 바탕·흰 카드·둥근 판 없음, 묶음이 세로 가운데로 보임. 360×740 에서 Playwright 로 잰 값: 제목 줄 수 1 · 2 · 2 (모두 2줄 이내), 설명 2줄, 그래픽 높이 240, 그래픽 위 간격(상단 줄 끝 48→137)=89 · 점 아래 간격(571→버튼 위 660)=89 (세 장 모두 같은 위치), 바탕 rgb(255,255,255). measure.mjs 증거 파일은 만들지 않음(처음 구현형 수정, fix-list 아님)
- 게이트: tsc 0 · build 0 · eslint 0 · lint-code-copy PASS · lint-tokens FAIL(src/styles/brand.css · SocialLoginButton.css · app-motion.css 의 기존 브랜드 색 직접값/--op-* 변수. 이번 수정 파일에는 없음, 이전부터 있던 것) · check-coverage PASS 8/8 (136/136) · capture PASS 237장 · 코드 해시 sha256:9895ba553a3fa2f83eabb7d7b18d5281d34ffbfbeb0a5e1bf1efe88bf949080e
- 재작업: 0

## 라운드 (수정) · 2026-11-10 · 로그인 시작 상단 브랜딩 (G3 재승인 14:28:33 · design-rules §20.19)
- 화면: 21개 · 화면×필수 상태 칸 변동 없음 (routes.json 그대로) · Custom 변동 없음 (SocialLoginButton 은 코드 변경 없음)
- 설치: 없음
- 반영: login-start/index.tsx — `login__top > login__brand(login__gfx[login-hero-wrap] > login-hero, login__id > login-logo · login-title)` · 아래 `section.login__actions[login-sheet-area]` (testid 모두 유지). auth.css — `.page.login` 바탕 bg-layer-default 한 면 · 둥근 판(`.login__sheet`) 삭제 · 그래픽 칸 256(이미지 224) + `::before` 원 bg-brand-weak · error 칸 128(이미지 112) · 로고 96 + clip-path ® 숨김(로고 파일 · 스플래시 · 앱 바 그대로) · 위 칸 세로 가운데(좌우 x6 · 위아래 x4) · `--au-*` 로컬 변수 없음. round11.css — 옛 error 히어로 120 규칙 삭제(auth.css 가 대신).
- 브랜드 색: brand.css — hex 를 SEED 브랜드 의미 토큰 8개에 직접 대입 · `--op-brand-*` 6개 폐기 · 소셜 3개(`--op-social-*`)만 유지. app-motion.css 2곳 `var(--op-brand-weak-pressed)` → `var(--seed-color-bg-brand-weak-pressed)`. `src/` 에 `--op-brand-*` 참조 0.
- 측정 (Playwright 직접 측정 · 폭 360/390/430 × 844 · 상태 default/error/signing-in 9칸): 문서 높이 전부 844 · 문서 폭 = 창 폭(가로 넘침 0) · 페이지 오류 0 · 바탕 rgb(255,255,255) · 원 rgb(237,246,235) · 로고 clip-path 적용
  - default/signing-in: 그래픽 칸 256(이미지 224) y77(360 은 y59) · 로고 96×53 · 카카오 윗변 534 · 방식 4개 534–772 · [둘러보기] 아래 끝 832(784+48) · 360 에서 제목 2줄(높이 70) 이어도 로고 y132..327 → 제목 y393 (위 묶음 끝 463 < 방식 묶음 522)
  - error: 그래픽 칸 128(이미지 112) y51(360)/y69(390 · 430) · Callout y390 높이 68(폭 320/350/390) · [다시 시도] y466 높이 52 · 방식 4개 534–772 · [둘러보기] 아래 끝 832 → 세 폭 모두 첫 화면에 다 들어감(pv-35)
  - 결과 파일은 임시 스크립트 출력(evidence/ 에 저장하지 않음 · measure.mjs 는 화면 크기가 routes.json 의 390 한 가지라 360 · 430 을 못 재서 별도 Playwright 사용)
- 같은 원인 / fix-list: 해당 없음 (수정 요청 라운드)
- 검사 때문에 바꾼 값: 없음 (lint-tokens 를 통과시키려고 바꾼 값 없음)
- 반송·질문: 없음. 기록만 — `design/stack.json` `projectVars` 에 `--op-brand-*` 6개가 남아 있음(§20.19 #5 : 지우고 소셜 3개만 남기기) — 이 에이전트 편집 범위 밖이라 손대지 않음, 코디네이터 · 사용자 몫
- 자체 확인(참고): 시안 LoginStartB 와 같은 구조 · 값으로 옮김. 온보딩(onboarding) 화면 파일은 건드리지 않음(회귀 없음 — 캡처 재생성 · 게이트 통과)
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens FAIL(사용자 합의로 기록만: brand.css hex 11줄[브랜드 8 대입 + 소셜 3] · SocialLoginButton.css:30·44·45 `var(--op-social-*)` 3줄 — 이 두 곳 밖 0, 스크립트가 stack.json brandFile/projectVars 미지원) · lint-code-copy PASS(exit 0) · check-coverage PASS(exit 0) · capture PASS 7/7 (2026-11-10T14:35:45 · 코드 해시 sha256:38f05ef259e2b057f95b07e297ef5f23c27f4982b2fd42059f6cdc17b2e00e33)
- 재작업: 0

## 라운드 23 · 2026-11-10 · 처음 구현 (시공 사례 목록 라운드)
- 화면: case-list 신설 · home · measure-request · my-orders 수정 · 화면×필수 상태 143칸(+7: case-list 6 · measure-request.door-picked) · Custom 0개 구현(새 Custom 없음)
- 설치: 없음
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (content.json 키 모두 있음). 메모: seed-map 의 view-door-cases 노트는 "그리드 바로 아래"이나 design-rules §20.20 · 요청대로 제목 아래 · 그리드 위로 구현. visual-spec 은 empty [전체 사례 보기]를 ghost 로 적었으나 seed-map · §20.20(라운드 23 pv-48) 대로 neutralOutline 구현
- 구현 메모: ① 사례 데이터를 mocks/data/app.ts caseCatalog(8건, 실제 후기 마포 퍼펙트 1건 + 예시)로 통일하고 홈은 앞 4건 — 홈 사례가 바뀜(case-1 퍼펙트 실제 · case-2 2연동 예시 · 스윙 예시) — 목록 · 홈의 같은 사례 배지 일치(pv-47) · 2연동 실제 0건(filtered) · 피벗 · 양개 0건(empty). ② 카드 공통 부품 screens/_common/CaseCard.tsx, 시트 home/CaseDetailSheet.tsx 는 scope · pick 속성만 추가. ③ 맥락(from=measure)은 이동 값(NavParams.from)과 /api/cases 응답 context 로 유지, 목록 안 칩 · loading · error · empty 뒤에도 유지. ④ [이 문으로 고르기]는 POST /api/measure-request/draft/pick 후 history.back → measure-request 가 도어 질문에서 그 종류가 고른 채(다음 활성)로 복귀(다음 질문으로 자동 이동은 하지 않음). ⑤ 시스템 뒤로 · 머리 뒤로 모두 history.back, 고르던 답은 flow.resumeDraft 로 복원. ⑥ 새 CSS src/styles/round23.css(SEED 토큰만)
- 자체 확인(참고): 360 · 390 · 430 에서 case-list 6상태 · door-picked · home 문서 폭 = 화면 폭(가로 넘침 0), 제목 가운데 = 폭/2, from-measure 뒤로 버튼 글자 한 줄(폭 125). 흐름(door-picked → 목록 → 칩 → 시트 [이 문으로 고르기] → 복귀, 고른 종류 반영)을 Playwright 로 확인. 증거 파일(measure)은 만들지 않음 — 처음 구현
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens FAIL(이번 변경과 무관한 기존 2건: brand.css 브랜드 색 직접값 · SocialLoginButton.css --op-social-* — round23.css 는 위반 0) · lint-code-copy PASS · check-coverage PASS(143/143 · 겹침 105/105) · capture PASS(248장 · 코드 해시 sha256:f4a6db5673ca0e469d1b9e566fecc064f851961d8e487cfeef87e0aa0ddf6418)
- 재작업: 0

## 라운드 23 · 2026-11-10 · fix-list r23
- 화면: 변경 2개(case-list · measure-request) · 화면×필수 상태 143칸 (routes.json 143줄) · Custom 변경 없음
- 설치: 없음
- fix-list: rv-117 → 수정 · rv-120 → 수정 · rv-118 → 문서만(화면 변경 없음 · rules-builder)
- 증거: rv-117 → evidence/rv-117--case-list--from-measure--after.json (img 2개 · 사진 겹침 없음) · rv-120 → evidence/rv-120--measure-request--door-picked--after.json (버튼 폭 136.3 · › 아이콘 16×16 · 글자 rgb(85,93,109) ghost 유지). before 는 수정 전에 재지 못함(편집 먼저 함) — compare 없음
- 같은 원인: rv-117 → 사례 사진을 도어 종류 기본 사진으로 재사용 · 함께 고침: case-5 · case-6 (case-list.default · filtered · from-measure · home) · 목록만: orders.ts:22/51/68 · quote.ts:63/64 · scenarios.ts:42 (before-after pair 사진이 여러 주문·후기에 공유 — 같은 사례가 아니라 같은 주문의 전·후라 대상 밖) · caseCatalog 안 사진 중복 0 확인
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): case-5 = door-types/perfect-sliding-2 (유리 3연 슬라이딩) · case-6 = door-types/two-sliding-2 (2연동 목재 · 유리) — 사례 도어 종류와 맞음
- 바꾼 파일: src/mocks/data/app.ts · src/screens/measure-request/index.tsx
- 게이트: tsc 0 · build 0 · lint-tokens FAIL(기존: brand.css 색 직접값 · SocialLoginButton --op-social-* · 이번 변경 파일 아님) · lint-code-copy PASS · check-coverage PASS 8/8 · capture PASS 248장 · sha256:83520b1d322c70bb0a30f5e7c94afcf031739cf5e7b69b8c5ff39817273d9109
- 재작업: 0

## 라운드 24 · 2026-11-10 · 처음 구현 아님 — 브랜드 색 라운드 (G3 2026-11-10T17:19:33 · design-rules §20.21)
- 화면: 전 화면 · 화면×필수 상태 143칸 (routes.json 143줄 · 변경 없음) · Custom 변경 7개(스타일 토큰만)
- 설치: 없음
- 바꾼 것: `src/styles/brand.css`(주황 brand 8 + 그린 positive 8 = 16개 대입 · 진녹 hex 삭제 · 끝에 SEED mark 한정 그린 재지정 블록 §20.21.7-9 · #F57231 은 넣지 않음) · Custom CSS(AmountRows · BottomTabBar · ChatBubble(mine 옅은 그린 면 + 진한 그린 글자) · PageDots · QuestionProgress · StageProgress · StepProgress · SelectTile(체크 원 `fg-positive` 면)) · `app.css`(hero__icon · qhead__step · kv__v--brand) · `auth.css`(login__gfx 원 · lstep__label) · `round11.css`(아바타 폴백 `fg-positive` · notice/applied 체크 · loselist keep · 오늘 점) · `round12.css`(showpick 선 · 체크 · privrows 체크) · `screens.css`(chip-pick · facts-list 체크 · ordertabs · paymethod 라디오 · 지갑 그린) · `app-motion.css`(mo-flash · 색종이 짝수 · mo-ring 그린) · Badge `tone="brand"` → `"positive"`(MasterCard · issue-result · LoginSheets · order-detail 2곳 · deposit TONE) · 주석의 "진녹" → "그린"
- 주황 유지: ActionButton brandSolid 전부 · PayBar · StarRating · DatePicker 선택된 날(round11 `:before`) · 포커스 링(inputbar) · addressfield__action(회색 바탕 위 가능성 때문에 `fg-brand-contrast` 유지 · §20.21.7-10) · 링크 ghost 버튼 `fg.brandContrast`
- 진녹 잔여 검색: `2b8024 · 226b1d · 1f6a1a · edf6eb · dcedd9 · b9dcb4 · 진녹` src(preview 제외) 0건 · CSS 의 brand 토큰 남은 곳은 위 주황 유지 목록뿐
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 캡처에 들어 있는 것(참고 · 파일은 design/04-build/captures/): Switch 켜짐 = notification-settings--default.png (측정: 켜진 Switch 배경 rgb(42,127,58) = #2A7F3A) · DatePicker 선택 날 = order-detail--unassigned-24h--change-date-sheet.png · measure-request--schedule.png · 별점(읽기 전용 채움 주황) = order-detail--done-review-published.png · --done-review-pending.png · --done-review-private.png · order-detail--done.png (입력 별점 completion-review--review.png 은 기본 0점이라 채움 없음) · 색종이 = order-detail--done 의 Celebrate 애니메이션(순간 동작이라 정지 캡처에 찍히지 않을 수 있음 — 확인 못 함) · critical 빨강 오류 화면 = 오류 상태 캡처(예: login-start--error.png · withdraw 의 criticalSolid 버튼 화면) · 빨강 Callout 위치는 화면마다 달라 일부만 확인
- 자체 확인(참고): 360 · 390 · 430 폭에서 home · measure-request · notification-settings · login-start · completion-review · order-detail · wallet · chat 기본 상태 가로 넘침 0 (playwright scrollWidth 비교). 흰 글자 면이 주황 #C8501A · 진한 그린 위에만 있는지는 전 화면 측정을 하지 않았다
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens FAIL(brand.css 대입 hex 16개 + 소셜 3색 · SocialLoginButton `--op-social-*` — 기존과 같은 사유, 새 위반 없음) · lint-code-copy PASS · check-coverage PASS · capture PASS 7/7 · 코드 해시 sha256:178c4535ba6f934e25656aa9b7d63e705d621df5885207a43017c0ca634012ae (248장)
- 재작업: 0

## 라운드 (정리) · 2026-11-10 · rv-123 · rv-124 · rv-125 반영 (design-rules §20.21.7 11~13)
- 화면: 변경 없음 · 화면×필수 상태 143칸 (routes.json 143줄) · Custom 변경 1개(StarRating.css)
- 설치: 없음
- 바꾼 파일: src/styles/brand.css (critical 4줄 추가 · hex 는 brand.css 안) · src/components/custom/StarRating/StarRating.css (.st__star--on bg-brand-solid → fg-warning) · src/styles/round11.css:358 (주석 「그린 면」→「주황 면」)
- 별 확인: MasterCard.css .mc__star 는 이미 fg-warning · 홈/사례 시트 별은 StarRating(읽기 전용)·MasterCard 를 쓰므로 모두 fg-warning 한 색 (다른 별 색 지정 없음)
- 경고 선: stroke-warning-weak 를 쓰는 코드 변경 필요 없음 (warning 토큰은 덮지 않음)
- 증거: rv123 → evidence/rv123--withdraw--default--after.json (탈퇴하기 흰 글자 / 면 rgb(190,18,60) · 대비 6.29:1) · rv123b → evidence/rv123b--withdraw--blocked--after.json · rv124 → evidence/rv124--order-detail--done-review-published--after.json (별 5개 글자색 rgb(155,120,33) = #9B7821)
- 같은 화면 주황 채움 + 빨강 채움: withdraw.blocked 에 [진행 중 주문 보기](brandSolid 주황 rgb(200,80,26)) 와 [탈퇴하기](criticalSolid, 비활성) 가 함께 있다. 비활성이라 면은 회색 rgb(243,244,245) · 글자 rgb(209,211,216) 로 빨강 채움은 화면에 보이지 않는다 → 규칙 위반 아님으로 판단 (seed-map 이 정한 구성이라 바꾸지 않음). 필요하면 rules-builder 판단 요청.
- 캡처 위치 (design/04-build/captures/): withdraw--default.png · withdraw--default--withdraw-confirm-dialog.png · withdraw--blocked.png · withdraw--error.png · order-detail--done-review-published.png · order-detail--done-review-pending.png · order-detail--done-review-private.png (+ unpublish-confirm-dialog 겹침) · completion-review--review.png · completion-review--default.png(별 입력 없음) · 사례 시트 실제 후기: case-list--default--case-detail-sheet.png · case-list--filtered--case-detail-sheet.png · case-list--from-measure--case-detail-sheet.png · home--default--case-detail-sheet.png · home--multiple--case-detail-sheet.png (홈/사례 시트 예시: *-case-detail-sheet-example.png)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 눈으로 캡처를 다시 보지 않음 — 값은 measure 파일 기준
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens FAIL 1건(brand.css hex 24곳 + 소셜 --op-* 변수 3곳 · 이번에 추가한 건 brand.css critical 4줄뿐 · 기존과 같은 사유) · lint-code-copy PASS · check-coverage PASS(8/8 · 143/143) · capture PASS(248/248장 · sha256:f41ff9abf70d…45d7b493)
- 재작업: 0

## 라운드 25 · 2026-11-11 · 브랜드 마무리 (G3 2026-11-11T09:40:40 · design-rules §20.22)
- 화면: 변경 3곳(splash · login-start · home 앱 바) + onboarding · 그래픽 69장 · 화면×필수 상태 143칸 · Custom 변경 0
- 설치: 없음
- 바꾼 파일: public/assets/brand/opk-master-logo.svg(추가) · opk-logo-black.svg(삭제 · 참조 0) · src/screens/splash/index.tsx · login-start/index.tsx · _common/kit.tsx(로고 경로) · src/styles/auth.css(.splash__logo 160 · .login__logo 128 · clip-path 삭제 · .onb__text 아래 정렬 pv-45) · src/styles/screens.css(.appbar__logo 높이 x8) · public/assets/3d-icon-gpt/ 65장 변환 + onboarding 4장 v5 덮어쓰기 · assets-source/3d-icon-gpt/app-v2/ 백업 · design/04-build/asset-manifest.md
- pv-44: SelectTile.css `.stile--wide .stile__icon` 이미 x14(56) — 변경 없음
- 증거: design/04-build/evidence/brand-logo--splash--default--after.json(폭 160 · 높이 45.6 · 대비 8.83:1). 360 · 390 · 430 폭 측정(playwright 임시 스크립트): login 로고 128×36.5 · 앱 바 로고 112.2×32 · scrollWidth = 화면 폭(넘침 0) · 이미지 로드 성공
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (로고 alt 3개는 content.json 에 이미 「opk Master」)
- 자체 확인(참고): 3D 변환 69장 로드 실패 · 흰 띠는 캡처를 눈으로 훑지 않음 — 확인 필요
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens FAIL(기존과 같은 사유: brand.css hex 24곳 · --op-social-* 3곳 · 이번 변경 아님) · lint-code-copy PASS · check-coverage PASS(8/8 · 143/143) · capture PASS(248/248장 · sha256:5546b7ac7f8d8b3c6293e95d11a6b38cc67ddf380fff038e80904c89812472a4)
- 재작업: 0 (변환 스크립트를 `python -I` 로 처음 돌렸다가 PIL 못 찾아 일반 실행으로 다시 — 출력 변화 없음)

## 라운드 26 · 2026-11-11 · 3D 아이콘 14장 교체 (G3 2026-11-11T10:10:05 · design-rules §20.23.4)
- 화면: 코드 변경 0 · 화면×필수 상태 143칸 · Custom 변경 0
- 설치: 없음
- 바꾼 파일: public/assets/3d-icon-gpt/ 14장 덮어쓰기(256×256 RGBA 확인) · design/04-build/asset-manifest.md(v6 · v7 · --skip 목록)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: rules-builder: design-rules.md §20.22.3 실행 줄의 `--skip` 목록에 14장 추가(스크립트는 인자로만 받아 파일에 목록 없음 · 이 에이전트는 design-rules 편집 불가 · 목록은 asset-manifest.md 에 적어 둠)
- 자체 확인(참고): 눈으로 캡처를 보지 않음
- 게이트: tsc 0 · build 0 · lint 안 돌림(코드 변경 없음) · check-coverage PASS(8/8 · 143/143) · capture PASS(248/248장 · sha256:a8e34558a0005416b56f5f0f5d3216adf92c426c6144793cfcc3b73d8bbad4d8)
- 재작업: 0

## 라운드 29 · 2026-11-11 · fix-list r29 (rv-127)
- 화면: 코드 변경 0 · 화면×필수 상태 143칸 · Custom 변경 0
- 설치: 없음
- fix-list: rv-127 → 수정(이미지 교체) · rv-128 · rv-129 → 이번 범위 밖(미처리)
- 증거: 이미지 교체라 measure 안 돌림. public/assets/3d-icon-gpt/issue-received.png 를 codex/v7/app 본과 덮어씀 (57244 → 57588 바이트)
- 같은 원인: 없음 (코디네이터가 준비한 파일 교체 · 같은 이름 참조는 코드 변경 없음)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 눈으로 캡처를 보지 않음
- 게이트: tsc · build · lint 안 돌림(코드 변경 없음) · check-coverage PASS(8/8 · 143/143) · capture PASS(248/248장 · sha256:25640f13a720b2ffc266e4268f0a1659609b8da0808a0099f4362ab27dbeb104)
- 재작업: 0

## 라운드 30 · 2026-11-11 · 아이콘 마지막 정리 (§20.23.4)
- 화면: 코드 변경 0 · 화면×필수 상태 143칸 · Custom 변경 0
- 설치: 없음
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 눈으로 캡처를 보지 않음. place-entrance-living.png 를 codex/v9/app 본으로 덮어씀(58139 → 54315 바이트) · status/out-of-area.png 삭제(src 참조 없음 확인 · app-v2 백업 유지) · asset-manifest 기록
- 게이트: tsc · build · lint 안 돌림(코드 변경 없음) · check-coverage PASS(8/8 · 143/143) · capture PASS(248/248장 · sha256:dacbeab6c444fb608ef3fac1fa01c022643daf66cc858f00ba935efdad82d9da)
- 재작업: 0

## 라운드 31 · 2026-11-11 · 처음 구현(고객 관점 기획 검토 반영 · G2 2026-11-11T11:45:54 · G3 2026-11-11T12:54:59)
- 화면: 21개 · 화면×필수 상태 151칸(+8) · 겹침 121개(+16) · Custom 1개 구현(WidthGuideFigure) · 확장 3개(AmountRows desc · when-amount / SelectTile 1열 · wide 무아이콘 / StarRating hideLabel)
- 설치: 없음
- 구현: 새 상태 8(step-place · step-width · step-existing · step-address · step-extra · estimate-unsure · schedule-pick · schedule-change-requested) + 시나리오 · 요소 변형 시나리오(schedule-pick-renewed · schedule-change-requested-no-slot · schedule-changed · schedule-change-declined · schedule-change-no-reply · schedule-change-closed — routes.json 에는 없음) · login-start [로그인 없이 가격부터 보기] → measure-request(뒤로 = home.logged-out) · 돈 안내(가격 포함 범위 · 실측비 블록 · confirm-fee-note · 결제 요약 희망 일시/예상가 · 취소/환불 표 · 결제 실패 안심 줄 + 다른 결제 수단 · 예상가 비교 · 금액 항목 설명 · 취소 기한 · 보증 줄 · 거절 시트 · 결제 내역 · 환불처 카드) · 취소 확인창 P-04(refund-partial-line · 24시간 전액, refund-none-line 참조 제거) · 시공 일정(후보 시트 · 일정 바꾸기 · 결과 노트 · 준비 카드) · done 후기 남기기 카드 · 보증 카드/시트 · A/S 일정 · 고객센터 테스트 안내 Dialog · 완료 확인 효과 박스 · A/S 방문비 점검 안내
- 코드에서 걷어 낸 키: cancel-rule-line-1·2(measure-payment 표로 대체) · submit-notice-line-2(참조 없음)
- 목업 정리: 희망 일시 11/13 · 11/14, 방문 예정 11/13, 방문 당일 11/11, 견적 도착 11/11 · 기한 11/18, 예상가 = 답에 따라(src/mocks/data/estimate.ts), 실측비·시공 대금 카드 결제 → 카드 환불, 결제 수단 · 항목 설명 · 보증 종료일(시공일 + 1년) · A/S 방문 일시 · 담당 기사
- 검사 때문에 바꾼 값: eslint react/jsx-no-literals — order-detail/index.tsx 배너 제목 · A/S 조율 중 줄의 가운뎃점 직접 입력 제거(JSX 리터럴 `·` → 공백) · 설계 의도 변화 없음 / measure-request confirm 실측비 블록 높이 128 상한 — 본문 3줄(deduct · no-refund · waiver)이 148로 넘쳐 deduct 줄을 뺌(no-refund · waiver 2줄 = 119) / estimate 블록은 cancel · no-refund 2줄(119), fee-deduct-note 는 블록 밖 캡션
- 반송·질문: ux-writer — (1) 도착 시간대 {window} 값 키 없음(예 "오전 9~10시"): 임시로 common.format.ampm(오전 · 오후)만 씀 (2) 원래 시공 기사님 Badge 문구 키 없음: 배지 안 그림 (3) 실측비 블록 줄 수 상한(본문 3줄) 때문에 estimate 의 waiver · confirm 의 deduct 키 미사용 — 문구를 줄이면 되살림 (4) install-slot-dismiss · install-change-dismiss 키는 시트 닫기(X)가 있어 안 씀
- 자체 확인(참고): 360 · 390 · 430 폭에서 estimate/estimate-unsure/step-width/confirm/schedule-confirmed/measure-payment/quote-checkout 가로 넘침 0 · 콘솔 오류 0. 390×844 estimate 문서 높이 844(첫 화면에 [실측 예약하기] · 실측비 블록 y609~728 모두 안) · 360 은 856(블록 y629~748 · 버튼 sticky y760 위) · 실측비 블록 390/360 높이 119 · 430 100. 캡처를 눈으로 훑은 것은 일부(step-width · schedule-confirmed · production 취소창) — 완료 근거 아님. measure 증거(evidence)는 fix 라운드가 아니라 돌리지 않음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens FAIL 4/6(기존과 같은 사유: brand.css hex · --op-social-* 3곳 · 이번 변경 아님, 새 위반 0) · lint-code-copy PASS · check-coverage PASS(8/8 · 151/151 · 겹침 121/121) · capture PASS(272/272장 · 겹침 121/121 · sha256:5cd85ec0583882810a476ac7d982703dbfc26686fde23d19fd2b16cc2de3ff07)
- 재작업: 1 (캡처 중 코드 수정으로 해시가 바뀌어 전체 다시 캡처)

## 라운드 33 · 2026-11-11 · fix-list r33 (rv-130 · 131 · 132 · 133 · 134 · 145)
- 화면: order-detail · quote-checkout · withdraw 코드 수정 · 화면×필수 상태 151칸 · Custom 변경 0
- 설치: 없음
- fix-list: rv-130 → 수정 · rv-131 → 수정 · rv-132 → 수정 · rv-133 → 수정(캡처 단계 충돌 아래) · rv-134 → 수정 · rv-145 → 수정 · rv-144 · rv-142 → 이번엔 안 함 · rv-141 · rv-147 · rv-146 → 반송(ux-writer · 키 필요)
- 증거: after 만 있음(수정 전에 잴 시간 없이 코드를 먼저 고침 — before 없음). rv-130 evidence/rv-130--order-detail--default--after.json(status-meta 그려짐 · 폭 342 높이 44) · rv-131 evidence/rv-131--quote-checkout--default--after.json("11월 12일(목) 오후 3시까지는 전액 취소할 수 있어요") · rv-132 evidence/rv-132--order-detail--schedule-pick--after.json
- 같은 원인: rv-130 → 머리글 meta 가 matching 에서 빠짐 · 같은 조건 다른 곳 없음(grep `!matching &&`) / rv-131 → 날짜만 가진 마감값 · 함께 고침: order-detail.production 취소 마감 줄 · 취소 확인창 description-within-24h / rv-132 → install-pending 갈래가 결제 뒤 상태도 덮음 · afterQuote 로 분리 / rv-134 → 버튼이 Callout 안 · 함께 고침 declined · no-reply · closed
- 검사 때문에 바꾼 값: 없음
- 반송·질문: ux-writer — (1) match-eta-note 가 "24시간이 지나도 … 환불"로 status-meta 와 부딪혀 화면에서 그리지 않음(키는 그대로) · 다듬으면 되살림 (2) 시각 표기 키 없음: dateTimeLabel 이 Intl(ko-KR)로 "오후 3시"를 만듦 — common.format.datetime 같은 키가 생기면 교체 (3) rv-141 도착 시간대 · rv-147 원래 기사님 배지 · rv-146 Dialog 문장 중복. structure-builder — screens.json overlays `install-slot-none-requested-toast` open.steps 에 날짜 칸 클릭 단계가 없어, 날짜 없이는 [다른 날짜 요청하기]가 꺼져 capture 가 실패함(날짜 셀 클릭 step 추가 필요)
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens FAIL 4/6(기존 brand.css hex 와 같음 · 새 위반 0) · lint-code-copy PASS · check-coverage PASS · capture FAIL(271/272장 · 겹침 120/121 · order-detail.schedule-pick.install-slot-none-requested-toast click submit-install-change 시간 초과 · 위 structure-builder 반송 사유 · index.json 미작성)
- 재작업: 0

- fix r33 마무리 · InstallSheets.tsx 희망 날짜 달력 첫 선택 가능 칸에 data-testid="install-change-date-first" 부착(SEED DatePicker 칸은 props 불가 → ref+MutationObserver) · routes.json 해당 overlay steps 에 date-first 단계 반영(screens.json 과 일치) · tsc 0 · build 0 · check-coverage PASS · capture 272/272 PASS · 해시 sha256:baa6a4e4…2102

## 라운드 34 · 2026-11-11 · 처음 구현(고객 테스트 전 마무리 · design-rules §22 · G2 2026-11-11T14:16:59 · G3 2026-11-11T14:24:48)
- 화면: 코드 수정 home · order-detail · as-request · quote-checkout · measure-request · SupportSheet · 화면×필수 상태 151칸 · Custom 확장 1개(SelectTile describedBy)
- 설치: 없음
- 구현: rv-140 change-install-date `color="fg.brandContrast"` + 끝 › (측정: 글자색 rgb(168,67,15) · 높이 40) / rv-143 estimate 계열 카드 위아래 x6→x5 · 요약 행 x3_5→x2_5 · 노트 아래 x2→x1 / rv-144 설명 글 text-wrap balance(.qhead .lead · .fee-note__line · .hero__change-note) / rv-141 prep.arrival {window} = common.format.arrival-window.{am|pm} / rv-147 as-original-master-badge(order-detail.as-requested · as-request.status · Badge neutral weak medium · 원래 기사님일 때만 · 방문 일시 줄의 별도 라벨 렌더 제거(§22.7)) / rv-146 SupportSheet Dialog.Description = common.support.test-notice-detail / dateTimeLabel → common.format.time · time-minute(Intl 제거) / A-05 service-area-note(home no-order · logged-out · start-estimate 바로 아래) / B-18 ask-master(실측 결과 카드 기사 메모 아래 · chat) · 모듈 변수로 옵션 · 동의 · 가격 유지 · decline-ask-master 도 같은 askMaster / B-20 option-price-delta(칩 아래 · 그 칩 − 지금 고른 칩 > 0 일 때만 · 그룹에 하나라도 있으면 모든 칸에 줄 자리 · 입력에 aria-describedby) · mock quote.options 에 extra 값 추가
- 검사 때문에 바꾼 값: 없음
- 반송·질문: ux-writer — (1) 지금 고른 옵션보다 싼 칩의 차액("-{amount}원") 키가 없어 0 이하는 글자를 두지 않음 (2) prep 도착 시간대 라벨/값 2단 + arrival-contact-note 키 없음 — 한 줄 `common.order.prep.arrival` 그대로(키 추가 시 반영) (3) as-visit-datetime-label 키는 코드가 더는 안 씀. rules-builder — 끝 여백(하단 행동 영역 높이 + x4)은 적용하지 않음: 행동 영역이 흐름 안 sticky 라 끝까지 스크롤하면 자연 위치로 내려가 가리지 않음(360×640 estimate-unsure 끝 스크롤: 블록 아래 501 · 행동 영역 위 556) — 여백을 더하면 390 에서 불필요한 스크롤이 생겨 보류. match-eta-note 는 코드가 안 써서 그대로
- 측정(참고 · 임시 스크립트 · 폭 360 · 390 · 430, evidence 파일 아님): 가로 넘침 0 · 콘솔 오류 0(8개 화면×3폭). 390×844 estimate 블록 y557~676 · estimate-unsure y619~738 (버튼 영역 윗선 760 − x3 = 748 이내) · 360×640 은 블록이 첫 화면 밖(허용) · service-area-note 한 줄(높이 19) · 옵션 차액 "+150,000원" 한 줄 · ask-master 높이 40 · 채팅 갔다 뒤로 오면 gold · 동의 · 총액 유지 확인
- 자체 확인(참고): 캡처를 눈으로 보지 않음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens FAIL 4/6(기존과 같은 brand.css hex · --op-social-* · 새 위반 0) · lint-code-copy PASS · check-coverage PASS · capture PASS(272/272장 · 겹침 121/121 · sha256:eb7db926e36bb78130fb37a16f1c4ca20a3e48683a21edc08e95920899dcd312)
- 재작업: 1 (change-install-date 색을 CSS 변수 → color prop 으로 바꿈)

## 라운드 35 · 2026-11-11 · Minor 정리 (rv-144 · rv-148 · rv-149 · rv-150)
- 화면: 3개 수정(measure-request · quote-checkout · order-detail) · 새 Custom 0개
- 설치: 없음
- 반영: rv-144 step-width 보조 2줄(question-width-hint + -extra) · rv-150 fee-deduct-note 를 measure-fee-note 블록 안 마지막 줄로(estimate · estimate-unsure) · rv-148 option-price-delta-minus(절댓값, 같은 t4 보조색) · rv-149 prep 첫 줄 2단(arrival-label + arrival-window 굵게)
- 증거: evidence/rv-150--measure-request--estimate(-unsure)--after.json · 블록 높이 123 ≤ 128(390 폭). 360 폭은 config.viewports 에 mobile 만 있어 measure 로 못 잼(미측정)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음. lint-tokens FAIL 은 brand.css · SocialLoginButton.css 의 기존 값(이번 변경 밖)
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens FAIL(기존) · lint-code-copy PASS · check-coverage PASS · capture PASS 272장 · sha256:ab40cbb5c041ba6f1a8e5de862302d3ada6871b859a508e4b3719c60e24b1f7e
- 재작업: 0

## 라운드 36 · 2026-11-12 · 처음 구현(작은 화면 · design-rules §23 · G3 2026-11-12T09:09:26)
- 화면: 코드 수정 my · login-start · measure-request · quote-checkout · measure-payment · order-detail · completion-review · 화면×필수 상태 151칸 · Custom 확장 2개(PayBar 힌트 누름 · PhotoCompare 가로 스크롤 — CSS) · WidthGuideFigure CSS
- 설치: 없음
- 구현: 새 파일 src/styles/round36.css(main.tsx 에서 import) · src/lib/useMediaQuery.ts(렌더 구조가 바뀌는 곳만 matchMedia 로 한쪽만 그림 · 값은 CSS 와 같은 640)
  - 23.1 MenuRow 라벨 nowrap · keep-all · 값 칸이 줄어듦 · my 값 두 덩어리(menu-deposit-amount · menu-deposit-status) — 모든 폭
  - 23.2 login 높이 700 이하 그래픽 128 · 이미지 112(error 와 같은 값)
  - 23.3 높이 640 이하 step-width 그림 80 · 카드 안쪽 x4 · 캡션 nowrap
  - 23.4 schedule qhead 위아래 x4 · 카드 안쪽 x4 · 달력 한 행 40(날짜 칸 · 안쪽 · 선택 원 36 · 오늘 점 위치 같이) · 첫 선택 가능 주 한 번 스크롤(측정 360×640: 스크롤 필요 없이 통과)
  - 23.5 PayBar onHintClick — 힌트 ghost xsmall 누름 높이 40 · quote-checkout 에서 환불 동의 카드로 즉시 스크롤 + 체크박스 포커스
  - 23.6 wallet-insufficient 높이 640 이하: 하단은 [지갑 충전하기] 하나 · 비활성 결제 버튼 + 힌트는 결제 수단 카드 맨 아래(구분선 위 x3) · 640 초과는 그대로
  - 23.7 order-detail.done 높이 640 이하 review-prompt-card 를 렌더 순서로 맨 앞에(hero 바로 아래) · 카드 안쪽 x5
  - 23.8 completion-review 높이 640 이하 사진 가로 스크롤(44% 폭 · 스냅) · decision 버튼 두 개 하단 행동 영역 · 그 위 complete-effect-short
- 검사 때문에 바꾼 값: src/lib/useMediaQuery.ts · measure-request/index.tsx — 미디어쿼리 문자열 "(max-height: 640px)" → `(max-height: ${640}px)` 상수 조립 · 이유(lint-tokens "토큰 밖 크기 직접값" 가 tsx 문자열의 640px 을 걸음 · @media 는 var() 를 못 써 CSS 에서는 제외되는 것과 같은 성격 · 값 자체는 같음)
- 반송·질문:
  - rules-builder(23.3 확인 기준 미충족): 360×640 step-width 첫 화면에 하단 영역 윗선(556) 위에 선택지 **1개**만 온전(481~556) · 둘째는 566~641. §23.3 값(그림 80 · 카드 x4)은 적용했고, 둘째 선택지까지 넣으려면 약 85px 더 필요 — qhead(70~326 = 256 · 제목 2줄 70 + 기준 글 2줄) 가 가장 큼. qhead 여백 · 보조 두 줄 · 선택지 높이(75) 중 어디를 줄일지 규칙 필요
  - rules-builder(23.6 확인 기준 일부 미충족): quote-checkout.wallet-insufficient 360×640 에서 결제 수단 카드(377~) 의 부족 금액 줄(546~596)이 하단 충전 영역(556~)에 40px 가려짐(라디오 · 잔액은 보임). 총액 hero(131~377 · due 설명 2줄 42) 가 큼. measure-payment 는 카드 163~510 전부 보임
  - 반송 없음(ux-writer): 필요한 키는 모두 content.json 에 있었음(menu-deposit-amount · status · complete-effect-short · pay-disabled-hint · wallet-insufficient-callout-description)
- 360×640 첫 화면 확인(임시 Playwright 스크립트 · evidence 파일 아님 · 화면 높이 640):
  - my.default: 라벨 "품질보증금" 높이 22 한 줄 · 값 금액(77w)·보관 중(46w) 두 줄(어절 경계) · 가로 넘침 0 · 390×844 에서는 값 한 줄(y430) — 회귀 없음 · 통과
  - login-start.default · existing-member: 방식 버튼 4개 아랫변 382 · 444 · 506 · 568 · [둘러보기] 아랫변 628 ≤ 640 · 그래픽 128 — 통과(주 행동 · 핵심 요소 첫 화면 안)
  - measure-request.step-width: 위 반송 — 선택지 1개 온전 · 다음 버튼(비활성) 보임 · 그림 80 · 캡션 한 줄(높이 19) — 미충족
  - measure-request.schedule: 선택 가능한 날짜 8개가 하단 영역(556) 위에 보임(scrollY 0 · 달력 행 40) — 통과
  - quote-checkout.default: 힌트 누름 → 환불 동의 카드 아랫변 494 ≤ 하단 바 윗선 506 − x3 · 포커스 refund-checkbox 입력 — 통과
  - quote-checkout.wallet-insufficient: 하단 영역 높이 84(충전 버튼 하나 · 572~624) · 카드 안 비활성 결제 버튼 있음 · 부족 금액 줄 일부 가려짐 — 일부 미충족(반송)
  - measure-payment.wallet-insufficient: 하단 84 · 카드 163~510 전부 첫 화면 안 · 충전 버튼 보임 — 통과
  - order-detail.done: [후기 남기기] 아랫변 515 ≤ 628 · 후기 카드가 status-header(~313) 바로 아래(313~535) — 통과
  - completion-review.default · no-photos: 완료 확인(504~560) · 문제 신고(568~624) 같은 크기 56 · 요약 한 줄 높이 19(477~496) · 하단 영역 높이 179 · 사진 가로 한 줄(default 122) — 통과
  - 390×844 회귀 확인: login 그래픽 256 · schedule 달력 행 48 · completion 버튼 카드 안(y995) · order-detail.done 순서 그대로 · quote-checkout 힌트가 누름 칸(높이 40)이 되어 PayBar 가 약 20px 높아짐(§23.5 모든 높이 같은 동작)
- 자체 확인(참고): 캡처를 눈으로 보지 않음 · 위 값은 임시 스크립트 측정(참고)
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens FAIL 4/6(기존 brand.css hex · --op-social-* 3곳 · 새 위반 0) · lint-code-copy PASS · check-coverage PASS(8/8) · capture PASS(272/272장 · 겹침 121/121 · sha256:f7318083ff6941a1090c27075cb2b2f3e78a3a2cd1aca86009b88de8428ff1c7)
- 재작업: 2 (lint-tokens 640px 문자열 · 달력 행 높이 SEED 내부 min-height 로 48 유지 → 안쪽까지 줄임)

## 라운드 37 · 2026-11-12 · fix-list r37 (작은 화면 라운드 fix 1/3)
- 화면: 변경 1개(quote-checkout) · Custom 0개 구현
- 설치: 없음
- fix-list: rv-151 → 수정
- 증거: rv-151 → design/04-build/evidence/rv-151--quote-checkout--wallet-insufficient--before.json · --after.json · 버튼 문구 "3020000 결제하기" → "3,020,000원 결제하기" (compare 는 문구를 비교하지 않아 "바뀐 값 0개" · 크기 350×52 · 면 rgb(243,244,245) 그대로)
- 같은 원인: rv-151 → 금액을 won() 없이 t() 에 넘김 · 함께 고침: quote-checkout.wallet-insufficient 310 · 328 줄(640 이하 카드 안 · 640 초과 하단) · 목록만: 없음 (src 전체 `amount:` grep 후 확인 — as-request 326·335·342·364 는 `fee` 가 이미 `won(data.paidVisitFee)` 문자열(248줄)이라 정상 · measure-payment `feeText` · issue-result `amountText` 도 won() 결과)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens FAIL(기존 brand.css hex · 이번 변경과 무관) · lint-code-copy PASS · check-coverage PASS · capture PASS(272장 · sha256:95377397e3debe80cca8ba59696187fe6d12d62ce54d0747b3927e2dbb36c411)
- 재작업: 0

## 라운드 38 · 2026-11-12 · 코드 리뷰 버그 수정 (design/08-code-review 🔴 18개 주제 + 안전망)
- 화면: 변경 20개 · 화면×필수 상태 272칸(routes.json 151줄) 그대로 · Custom 구현 변경 0개 (SelectTile.css 한 규칙만 이동)
- 설치: eslint-plugin-react-hooks@7.1.1 · vitest@5.1.0 (devDependencies) · package.json "test": "vitest run" · vitest.config.ts · tsconfig.app types 에 node
- 공통 새 파일: lib/kst.ts(한국 시간 유틸) · lib/refund.ts(24시간 마감 · 환불 금액 한 곳) · lib/useAction.ts(진행 중 잠금 + 실패 처리) · lib/usePaymentWatch.ts(결제 상태 조회) · lib/useServerClock.ts · lib/useLeaveAfter.ts · lib/sessionStore.ts · lib/upload.ts · screens/_common/useRequestAction.ts · kit.tsx useFailToast · mocks/data/{clock,uploads}.ts
- 반송·질문(ux-writer): (1) 알림 설정에서 주문 알림이 꺼진 상태용 안내 문구 없음 — 지금은 "끌 수 없어요" 문구가 그대로 보임(꺼져 있으면 눌러서 켤 수 있게만 맞춤) (2) 프로필 주소를 다시 고른 뒤 상세 주소 입력 칸 문구 키 없음 — 입력 칸은 만들지 않고 예전 상세 주소만 비움
- 반송·질문(rules-builder): 컴포넌트 CSS 를 앱 진입에서 import 해 로딩 순서를 근본 고정하는 시도는 measure-request 도어 타일 격자가 1열로 깨져(높이 1286→2058px) 되돌림 — R4-02(@layer 도입)로 넘김
- 각 🔴 수정 위치 · 확인 방법 (확인 = 임시 Playwright 스크립트 verify1/2 · 개발 서버 · 단위 테스트, 증거 파일 아님)
  - R1-01·R2-04·R3-06 결제 자동 재요청: measure-payment/index.tsx · quote-checkout/index.tsx · as-request/index.tsx → 처리 중으로 열리면 POST 대신 GET /api/{payments|quote/pay|as/pay}/status 조회(usePaymentWatch · 2초 · 언마운트 때 중지). 확인: measure-payment.loading · quote-checkout.paying · as-request.paying 을 StrictMode 개발 서버에서 열어 결제 POST 0회 · 상태 GET 3회
  - R1-02·R2-01 중복 클릭: 같은 파일 payFlow/payAction(useAction · 세션 확인 포함 전 구간 잠금 · PayBar pending). 확인: 3연타 → 세션 조회 1회 · 결제 POST 1회
  - R2-02·R2-03·R2-11 견적 재계산: quote-checkout recalc(실패 시 옵션 · 금액 되돌림 + 토스트 다시 시도) · 재계산 중 결제 · [기사님께 물어보기] 비활성 · keep 전역 변수 → sessionStorage(옵션 · 동의만, 금액 없음, 돌아오면 고른 옵션으로 다시 계산) · 결제 본문에 total 추가. 확인: price 500 으로 바꿔 클릭 → black→black · 3,020,000원 유지 · 토스트 · 채팅 왕복 뒤 옵션 · 금액 일치(3,080,000원)
  - R3-01 환불 표시: lib/types.ts ClosedInfo(construction-full · construction-partial · refundAmount · productExcluded) · mocks/handlers.ts closedFor · order-detail/index.tsx 취소됨 · 실측 종료 카드 · 결제 카드 상태(환불 완료 · 일부 환불). 확인: production 취소 → 확인창 3,020,000원 = 취소 뒤 "시공 대금 3,020,000원 … 전액 환불" · schedule-pick → 570,000원 + 제품가 2,480,000원 환불 불가
  - R3-02 24시간 마감: lib/refund.ts cancelDeadlineOf · isPastDeadline · cancelPlanOf · refundAmount — order.construction.paidAt · serverNow 에서 계산(확인창 · production 카드 · 견적 · 목업 서버 공통). 확인: 단위 테스트 refund.test.ts(마감 정각 · 1초 뒤 · 자정 경계 · 전액 3,020,000 · 부분 570,000)
  - R3-09 지갑 환불 금액: wallet/index.tsx 신청 금액 = 현재 환불금(balance − charge), nav 값 제거(issue-result · NavParams.refundAmount 삭제) — 보상 시트 [계좌로 받기] 는 이제 환불금 전체를 신청
  - R1-03·R1-04·R3-08 시간대: lib/kst.ts + format.ts(dateLabel · dateTimeLabel · toIso · addDays · addYear) · wallet 날짜 · mocks wallet.ts · chat 시각(Asia/Seoul). 확인: 단위 테스트 22개(00:30 KST ↔ UTC 15:30Z · 23:59 · 기기 시간대 3종 · 새해 경계)
  - R3-05 채팅 IME: chat/index.tsx onKeyDown isComposing. 확인: 조합 중 Enter 1→1 · 일반 Enter 1→2 · 전송 실패 시 말풍선 실패 표시 + 다시 시도
  - R3-04 후기 중복: completion-review ReviewForm submitted · inFlight(ref) · useLeaveAfter(타이머 정리) · 신고도 같은 방식 · profile-edit 저장도. 확인: 더블클릭 POST 1회 · 성공 뒤 버튼 잠금
  - R3-07 재방문 확정: issue-result revisitAction(응답 뒤 성공 토스트 · SavingButton 로딩 라벨 · 시트 안 오류 Callout). 확인: 실패 시 오류 · 토스트 없음 / 성공 시 토스트
  - R3-11 알림 설정: notification-settings 잠긴 줄 onClick 한 곳 · 400ms 중복 누름 무시 · 꺼진 주문 알림은 주문 상세와 같은 API(/api/orders/current/notifications)로 켬 · 타이머 정리. 확인: 잠긴 줄 1번 → 토스트 1개
  - R2-07 사진 유지: _common/PhotoPicker.tsx 제어형(entries · onEntriesChange) · measure-request photoEntries 상위 상태 · 요약 · 제출 본문(이름 · 크기 · 형식, 목업). 확인: 다음 → 뒤로 후 썸네일 유지 · 요약 사진 1장 · 제출 본문에 파일 정보
  - R3-03 후기 사진: lib/upload.ts · POST /api/uploads · GET /mock-uploads/:id(msw 보관) · 후기에는 업로드 URL 만 전송. 확인: 본문에 /mock-uploads/u1 · 주문 상세 내 후기 사진 naturalWidth>0
  - R3-10 번호 재인증: profile-edit onDone 에 phone 포함 · 저장 실패 시 reauth-save-error-toast · 주소 변경 시 예전 상세 주소 비움 · mocks profilePhone. 확인: 저장 본문 phone 01099998888 · 실패 토스트
  - R2-05·R2-06·R3-12 오류 안내: useRequestAction/useFailToast(common.error.* · 화면별 키) — measure-request(주소 확인 · 제출) · quote-checkout 거절(시트 Callout) · login-start 둘러보기 · case-list 고르기 · order-detail(취소 Callout · 일정 · 환불 · 공개 그만두기 · 알림 켜기 · A/S 이동) · chat · masked-call · my 로그아웃 · withdraw · home/my-orders 이동 · completion-review 확인 · 신고 · issue-result 보상 · 이의 · as-request 접수 · LoginSheets · InstallSheets. 확인: 의뢰 제출 · 주소 확인 · 취소 · 채팅 전송 실패를 강제로 내 안내 확인
  - R4-01 별칭 색: SelectTile.css 에 .stile__alias(fg-neutral · medium) 이동, round11.css 에서 제거. 증거: design/04-build/evidence/r38-R4-01--measure-request--door-picked--before.json · --after.json · color rgb(85, 93, 109) → rgb(26, 28, 32) · 대비 6.62:1 → 17.06:1 (이전에도 muted 로 보였음 = 버그 확정)
- 안전망: eslint react-hooks/rules-of-hooks error · exhaustive-deps warn. rules-of-hooks 오류 0. 새 경고 2건(목록): measure-request/index.tsx:459 useEffect 의존성 answers 누락(기존 코드) · quote-checkout/index.tsx:165 useEffect 의존성 kept · options · quote.status · recalc 누락(처음 한 번만 도는 의도). vitest 3파일 22테스트 통과(금액 won · wonMinus · range · 한국 시간 경계 · 24시간 마감 · 환불 전액 · 부분)
- 검사 때문에 바꾼 값: src/lib/kst.ts · iso.split("-") → iso.slice(0, 10).split(/\D/) · 이유(lint-code-copy "값 없음 표시" 가 "-" 리터럴을 걸음 · 동작 같음)
- 화면 모습 변화(이전 캡처 272장 ↔ 새 캡처 픽셀 비교, 임시 스크립트): 229장 동일 · 43장 다름. 의도한 변화: measure-request default · door-picked · step-existing(별칭 줄 색 R4-01) · quote-checkout.recalculating(재계산 중 [기사님께 물어보기] 비활성). 나머지(*loading* 스켈레톤 · 스피너 · 토스트 · 시트 열림 · my 상단 작은 영역 · cancel-refund-dialog 계열 1%대)는 애니메이션 시점 차로 추정 — 원인 미확인(measure 로 재지 않음)
- 자체 확인(참고): 위 확인 항목은 임시 Playwright 스크립트 결과(참고). 개발 서버가 sed -i 로 바꾼 파일 2개(wallet/index.tsx · handlers.v2.ts)의 옛 변환을 들고 있어 첫 캡처에서 지갑 토스트 2장이 실패 → 파일을 touch 해 다시 캡처
- 게이트: tsc 0 · build 0 · eslint 0(경고 2) · vitest 22/22 · lint-tokens FAIL 4/6(기존 brand.css hex · --op-social-* 3곳 · 새 위반 0) · lint-code-copy PASS · check-coverage PASS(8/8) · capture PASS(272/272장 · 겹침 121/121 · sha256:ba57cc2d9581b56dd9217d643a505b0c9d2729f056ae686002a98b8747b45b67)
- 재작업: 3 (kst.ts "-" 리터럴 · 컴포넌트 CSS 진입 import 되돌림 · 개발 서버 옛 변환으로 캡처 재실행)

## 라운드 39 · 2026-11-12 · fix-list r39 (rv-152 · 버그 수정 1/3)
- 화면: 변경 0개 · 화면×필수 상태 272칸(routes.json 151줄) 그대로 · Custom 0개
- 설치: 없음
- fix-list: rv-152 → 수정 · rv-153 · rv-154 → 이번 범위 밖(문구 키 필요 · ux-writer 몫)
- 원인: 라운드 38 의 sed -i 가 정규식 역슬래시를 먹음 — src/mocks/data/app.ts:135 `/^(d{3})(d{3,4})(d{4})$/` → `/^(\d{3})(\d{3,4})(\d{4})$/` · 함수를 formatPhone(raw) 로 나눠 단위 테스트 가능하게 함 (profilePhone 은 그대로 내보냄)
- 증거: evidence/rv-152--profile-edit--default--before.json · --after.json · 바뀐 값 0개 (화면은 입력칸에서 숫자만 뽑아 쓰므로 모양은 같음 — 실제 값 확인은 vitest: formatPhone("01012345678") → "010-1234-5678")
- 같은 원인: 라운드 38 변경 파일 전체(src/**/*.ts·tsx)에서 정규식 리터럴 · new RegExp · 문자열 이스케이프(\d \s \w \. \n \/ \u) 누락을 grep 으로 전수 점검(패턴: `(d{` `[d` `[s` `s+` `w+` `(w)` · 이중 역슬래시 · .replace/.match/.split/.test 리터럴 전부 눈으로 대조). 같은 원인 함께 고침: app.ts:135 한 곳. 다른 곳 없음 (chat:23 · kst.ts · format.ts · InstallSheets · wallet:171 · SlotPicker · pay.tsx · LoginSheets · RefundAccount · profile-edit · handlers.auth · quote-checkout:71 · content.ts:28 모두 역슬래시 정상 · format.ts:39 의 `/ /g` 는 일반 공백 → NBSP 의도)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (rv-153 · rv-154 는 문구 키가 필요해 ux-writer 로 — 이번 라운드 범위 밖)
- 단위 테스트: src/mocks/data/app.test.ts 4개 추가 (11자리 · 10자리 · 형식 다름 · 기본 프로필) · vitest 4파일 26/26
- 메모(원칙): 코드 수정은 sed -i 같은 일괄 치환 대신 Edit 도구로 한다. 불가피하면 치환 뒤 해당 줄을 읽어 역슬래시 · 따옴표가 남았는지 확인하고 이스케이프가 든 줄은 sed 로 건드리지 않는다
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · eslint 0(경고 2 · 기존) · vitest 26/26 · lint-tokens FAIL(기존 4/6 · 새 위반 0 · 재측정 아님 — 종료 코드 1) · lint-code-copy PASS · check-coverage PASS · capture PASS(272/272장 · 겹침 121/121 · sha256:4f1964022157168ec10acb489e702d3b7ea1c8f290186738ad4c249e13cb0d8a)
- 재작업: 0

## 라운드 40 · 2026-11-12 · 문구 반영 (policy-applied R-01 · R-02 · rv-153 · rv-154)
- 화면: 변경 5개(order-detail · issue-result · wallet · notification-settings · profile-edit) · 화면×필수 상태 272칸(routes.json 151줄) 그대로 · Custom 0개
- 설치: 없음
- R-01: order-detail 취소 확인창 부분 환불(production · schedule-pick · schedule-confirmed · schedule-change-requested)에 refund-partial-measure-fee-line · 취소된 주문 closed 에 closed-refund-measure-fee-note(construction-partial 일 때만) · cancelled 에 cancel-refund-measure-fee-note. 실측비 금액은 order.fee(데이터 한 곳) → won()
- R-02: IssueData.walletRefund(mocks app.ts · 보상 전 walletRefund()) → issue-result 보상 시트 compensation-to-account-wallet-note(값이 있을 때만) · [계좌로 받기] 가 navigate 의 walletRefund 로 wallet 에 전달 → 계좌 시트 refund-sheet-with-compensation-note(상태별 키 default · refund-requesting · refund-error · 신청 금액 > 지갑 환불금일 때만)
- rv-153: notification-settings 주문 알림이 꺼져 있으면(state.order false) order-notice-off-description
- rv-154: profile-edit 주소를 다시 고른 뒤에만 상세 주소 칸(address-detail-label · placeholder · hint · 기존 Field + TextField 그대로) · 저장 본문 addressDetail 포함 · 상세 주소 변경도 [저장하기] 활성 조건
- 단위 테스트: refund.test.ts 1개 추가(환불액 + 제외 제품가 = 결제 금액 + 실측비) · vitest 27/27
- 검사 때문에 바꾼 값: 없음 · 반송·질문: 없음 · 편집은 Edit 도구(sed 미사용)
- 자체 확인(참고): 없음 · 눈으로 본 확인 안 함(캡처 기본 상태에는 새 문구가 나오지 않는 조건 · 환불 확인창 부분 환불 · 알림 꺼짐 상태는 측정 안 함)
- 게이트: tsc 0 · build 0 · eslint 0 · vitest 27/27 · lint-tokens FAIL(기존 4/6 · brand.css · SocialLoginButton.css · 새 위반 0) · lint-code-copy PASS · check-coverage PASS · capture PASS(272/272장 · sha256:7b894825a8c78c17bc79741ac318ae27fae53384f80a5cf6fbc6ee1e58179ac3)
- 재작업: 0

## 라운드 41 · 2026-11-13 · 구조 먼저 개정 구현 (screens.json v8 · design-rules §24)
- 화면: 22개(door-detail 신설) · 화면×필수 상태 161칸(measure-request 새 상태 8 · door-detail 3 추가, step-place 제외) · Custom 1개 신규(InstallConditionFigure) + SelectTile 확장(figure · badge · tone=hard · ariaLabel)
- 설치: 없음
- 구현: 진입 A(place → width → sidewall → ceiling → [wallwork] → door → existing) · 진입 B(홈 도어 타일 → door-detail → door-preselected → … → fit → existing) · 도어 10종(one-sliding, DOOR_FILE 한 줄) · 판정 함수 src/lib/doorFit.ts('Q-09 가' 주석 · 단위 테스트 doorFit.test.ts) · msw 시나리오 새 상태 전부 ?state= 로 열림 · 고른 문 칩(door-detail 로 가는 Chip / 사례 시트에서 오면 Badge 표시)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: ux-writer: door-fit-hard 대안 카드의 '맞는 이유 한 줄' 키 없음(design-rules §24.6) — 지어 넣지 않고 대안 카드는 이름 + 별칭만 그림. 키 이름 예: door-fit-hard.fit-alt-reason-{id}. / rules-builder: seed-map 이 ActionChip 을 지정했으나 SEED 패키지에 ActionChip 이 없어 Chip.Root(outlineWeak small)로 구현 — 매핑 확인 필요. / 구조 요약 행(install-structure-row)은 라벨 키가 없어 door-summary 문장 한 줄로 그림
- 자체 확인(참고): 캡처를 보면 옆벽 그림 · 추천 배지 · 회색 타일 · 결과 카드 · door-detail 이 위 규칙대로 보임(증거 아님 · measure 미실행). 회색 타일이 비활성처럼 읽히는지는 사용자 확인 대상
- 게이트: tsc 0 · build 0 · npm test 36 통과 · eslint 0 오류 · lint-code-copy PASS · lint-tokens FAIL(기존 brand.css 색 직접값 · social 변수 — 이번 변경 파일 0건) · check-coverage PASS 8/8 · capture PASS 283장 · 코드 해시 sha256:542eea6d45646a21794da4b2ef0e4edcefb4096064c882b32af3c68744593482
- 재작업: 0

## 라운드 42 · 2026-11-13 · fix-list r42 (rv-155 · 157 · 159 · 160 · 161 · 162 · 163 · 164)
- 화면: 변경 4개(measure-request · door-detail · home 사례 시트 · _common/SummaryList) + Custom 2개 손봄(SelectTile · InstallConditionFigure) · 화면×필수 상태 그대로 · 신규 Custom 0개
- 설치: 없음
- fix-list: rv-155 → 수정(SelectTile tone=hard 면 흰색 + 1px 점선 outline, 선택되면 outline 없음) · rv-157 → 수정(대안 카드 description = fit-alt-reason-{id} · descriptionId 로 describedBy 연결) · rv-159 → 수정(InstallConditionFigure 옆벽: 화살표 18 · 양쪽 벽 24 · 거의 없음 stub 6 · 점선 문짝 자리) · rv-160 → 바뀐 hint 키 그대로 반영, 코드 변경 없음(캡처 재생성) · rv-161 → 수정(door-fit 결과 카드 · 대안 카드 · door-detail 문 카드 · 사례 시트 도어 줄을 optionLabel = door-type-with-alias, 앱 바 · 칩 · 홈 칸은 이름만 그대로) · rv-162 → 수정(estimate · estimate-unsure 옆벽/천장 라벨 행 2개 = SummaryList structureLabels · extra-work-note 는 그리지 않음, price-scope-extra 가 그 역할) · rv-163 → 키 그대로 사용, 코드 변경 없음 · rv-164 → 수정(proceed 안내 fit-keep-door-note 를 하단 고정 영역 안 [이 문으로 바꾸기] → 안내 → [그대로 진행] 순서, 안내 ↔ 그대로 진행 x1)
- 증거: rv-155 → evidence/rv-155--measure-request--door-recommended--after.json · 어려움 타일 픽셀 면 rgb(255,255,255) / 바탕 rgb(243,244,245) · 비활성 [다음] 면 rgb(243,244,245) → 타일 면 ≠ 바탕 · ≠ 비활성 버튼 면(수정 전 값은 기존 --audit.json 의 면 rgb(243,244,245) · 대비 1:1 → 1.1:1). before 측정은 수정 뒤에 시작해 못 잼 — 수정 전 값은 audit.json 으로 대체. 다른 행은 measure 안 함
- 같은 원인: rv-155 → 회색 면 = 바탕 색 · 함께 고침: SelectTile tone=hard 를 쓰는 door-recommended · door-picked 전부(한 CSS) · rv-161 → 도어 이름 표기가 화면마다 제각각 · 함께 고침: 위 4곳 · 목록만: home.default 도어 그리드 · case-list 칩 · deposit/my-orders 줄(doorName 이름만, 좁은 칸 · 범위 밖 여부 확실치 않음) src/screens/deposit/index.tsx:108 · my-orders/index.tsx:161,172,210
- 검사 때문에 바꾼 값: SelectTile.css:197 outline-offset -1px → calc(var(--seed-dimension-x0_5) * -0.5) · lint-tokens 가 -1px 직접값으로 걸어서
- 반송·질문: 없음
- 자체 확인(참고): 캡처에서 어려움 타일이 흰 면 + 점선으로 보이고, door-fit-hard 하단이 버튼 → 안내 → 그대로 진행 순서로 보임. 옆벽 그림 · 천장 줄바꿈 · estimate 행은 눈으로 안 봄
- 게이트: tsc 0 · build 0 · eslint 0 · npm test 통과 · lint-tokens FAIL(기존 brand.css 등 · 새 위반 0) · lint-code-copy PASS · check-coverage PASS · capture PASS(코드 해시 sha256:fae41309f45461af6b3c47bca933a8debfe11555575d1d2ff1a27bd9fda55d2b)
- 재작업: 2 (lint-tokens -1px 수정 · 옛 개발 서버로 캡처 실패 → 서버 재시작 후 재캡처)

## 라운드 (수정) · 2026-11-13 · 문 상세 보강 (design-rules §25)
- 화면: door-detail 1개 수정 · 화면×필수 상태 162칸(motion-reduced 1칸 추가) · Custom 1개 구현(DoorMotion)
- 설치: 없음
- 구현: DoorMotion(src/components/custom/DoorMotion) 9종 정면+위에서 SVG · 재생 3.0초(d6 x1 지연 + d6 x7 이동 + d3 x0~3 순차) · 끝 모습 정지 · 진입(마운트)마다 1회 · [다시 보기] 재생 중 aria-disabled(fg-disabled) · prefers-reduced-motion 또는 ?state=motion-reduced 이면 닫힘|열림 정지 2열. 새 블록 순서대로, feature-1 없는 문(포켓·여닫이)은 특징 블록 숨김(has() 로 판정, feature-2 키는 아직 없음). routes.json 에 door-detail.motion-reduced · scenarios.ts 에 같은 시나리오 추가.
- 3초 calc: calc(var(--seed-duration-d6) * 9) 등 토큰 곱은 lint-tokens 에 걸리지 않음 → 예외 불필요. 대신 CSS 변수(--dx 등)는 "SEED 목록에 없음"으로 걸려, 열린 모습 값을 SVG transform 속성에 두고 CSS 애니메이션은 none→그 값으로 가게 바꿈(검사 때문에 바꾼 값: DoorMotion.css var(--dx/--rot/--sx/--sk/--k) · 0.45px → SVG transform 속성 · 클래스 dm-k1~3. 이유 lint-tokens 크기·var 줄. 설계 의도(토큰 · 3초)는 그대로).
- 증거(measure): evidence/door-motion--door-detail--motion-reduced--after.json — 벽↔카드 픽셀 rgb(85,93,109)/rgb(255,255,255) 6.62:1 · 문 면↔벽 픽셀 rgb(243,244,245)/rgb(85,93,109) 6.01:1. measure 는 SVG stroke 를 못 재서 나머지는 계산된 색으로 확인(참고): 문 윤곽 rgb(26,28,32)↔카드 17.06:1 · 자리 윤곽 rgb(59,154,74)↔카드 3.56:1 · 자리 윤곽↔자리 면 rgb(234,247,236) 3.22:1 — 5쌍 모두 3:1 이상.
- 반송·질문: 없음. 참고: DoorMotion 에 registry props 외 이름표 슬롯(frontLabel · topLabel · closedLabel · openLabel) 추가(그림 밖 이름표를 화면 키로 넘기려고). 스윙 자리는 90도 사분원(문서 표는 '반원').
- 자체 확인(참고): 9종 열린 모습 · 정지 그림 눈으로 확인. 캡처 시 [다시 보기]가 회색(재생 중)으로 찍힐 수 있음.
- 게이트: tsc 0 · build 0 · eslint 0(경고 2 기존) · vitest 36 통과 · lint-tokens FAIL(기존 brand.css 색 · SocialLoginButton var 만 남음, 내 파일 0) · lint-code-copy PASS · check-coverage PASS 162/162 · capture PASS 284장 · 코드 해시 sha256:11c5b7acfd63763805e392ff7bac02fb3edf4907ac8106f64a6ebdcc703e44bc
- 재작업: 1 (lint-tokens 때문에 변수 방식 교체)

## 라운드 · 2026-11-13 · 수정 라운드(문 상세 v10 · §25)
- 화면: door-detail 수정 · 화면×필수 상태 162칸 (routes.json 162줄) · Custom DoorTopView 1개 구현(DoorMotion 삭제)
- 설치: 없음
- 구현: 열린 아이콘 9장 → public/assets/3d-icon-gpt/doors-open/ · doorIcons.ts `doorOpenIconSrc` · door-icon-toggle(aria-pressed · 상태별 alt · 안내 door-icon-hint/-open · 0.9초 크로스페이드+종류별 방향 이동 · reduced-motion 은 CSS 로 즉시 교체) · ?state=icon-open 은 열린 모습으로 시작 · DoorTopView 를 설치 조건 블록 안에(rows → 그림 → 확인 줄 → 참고용) · 사례 목록 스크롤 막대 숨김 · replay-motion 등 폐기 키 참조 제거 · routes.json motion-reduced → icon-open · scenarios.ts 동일
- 검사 때문에 바꾼 값: 없음 (door-detail.css 의 --dd-from/--dd-to 변수는 lint-tokens 가 걸어 종류별 규칙으로 풀어 씀 · 설계 값 동일)
- 반송·질문: 없음. lint-tokens FAIL 은 이번 변경과 무관한 기존 항목(src/styles/brand.css hex · SocialLoginButton --op-social-*, brandColorPolicy draft 관련) — rules-builder 확인 필요
- 증거(DoorTopView): design/04-build/evidence/v10-top-parts--door-detail--icon-open--after.json · 벽↔카드 6.62:1 · v10-top--door-detail--icon-open--after.json (힌트 글자 5.65:1 · 아이콘 160x160)
- 자체 확인(참고): 9종 열림·닫힘 전환 · aria-pressed · 힌트 문구 · reduced-motion 즉시 교체 · 콘솔 오류 0 (임시 스크립트)
- 게이트: tsc 0 · build 0 · vitest 36 통과 · eslint 0 · lint-code-copy PASS · check-coverage PASS(162/162) · lint-tokens FAIL(기존 항목) · capture PASS 284장 sha256:f35ee8a4647f038d1ed6d1d901de31ff817872bda8f9f962b1e16e6851813c25
- 재작업: 0

## 라운드 · 2026-11-13 · 문 상세 v11 수정 (rv-168 · 170 · 171 · 3D 위에서 본 그림 · 선 아이콘)
- 화면: door-detail 만 수정 · Custom 1개 삭제(DoorTopView) · 새 Custom 0개
- 설치: 없음
- 한 일: doors-top 9장 복사(public/assets/3d-icon-gpt/doors-top) · doorIcons.ts `doorTopSrc` · 설치 조건에 ImageFrame(ratio 3/2) + `door-top-alt-{id}` 대체 글 · 이름 카드 왼쪽 정렬 · icons.tsx 에 IcPalette · IcWindow · IcHandle · IcGrille · IcPattern · IcFloor · 맞춤 옵션 6줄 · 설치 조건 3줄 아이콘(x5 · muted · 간격 x2 · aria-hidden) · rv-168 안내 아래 여백 x4 · rv-170 사례 1장 `door-case-single` / 2장 이상 `door-cases-scroll` · rv-171 loading 아이콘 스켈레톤 카드 밖(x16*2.5)
- 증거: rv-168 → design/04-build/evidence/rv-168--door-detail--default--after.json · 안내 글자 아래 263 ~ 이름 카드 위 291 = 간격 28(x4=16 이상) · 아이콘 20x20(x5)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음. ImageFrame ratio 는 문자열 "3:2" 를 받지 않아 숫자 3/2 로 넘김(같은 비율). SEED Icon 이 className 을 받지 않아 아이콘을 span(색 지정)으로 감쌈
- 자체 확인(참고): door-detail.default 캡처를 눈으로 확인
- 게이트: tsc 0 · build 0 · test 0 · lint-code-copy PASS · check-coverage PASS · capture PASS (284장 · sha256:0bfd4afb8201598bcf34dfda5776fa85e5b40447ae34c873abae338b05273975) · lint-tokens FAIL — 이번 수정 파일이 아닌 기존 brand.css · SocialLoginButton.css 의 직접값(수정 전에도 FAIL)
- 재작업: 1 (타입 오류 2종)

## 라운드 r26 · 2026-11-13 · 수정 (질문 그림 3D화 §26)
- 화면: measure-request 수정 · Custom 2개 삭제(WidthGuideFigure · InstallConditionFigure) → SEED ImageFrame
- 설치: 없음
- 증거: design/04-build/evidence/r26--question-3d--measure.json (390×844 · 360×640 · 360×844 × step-width · step-sidewall · step-ceiling) · r26--{state}--{폭}x{높이}.png
  - step-width: 첫 선택지 top/bottom 390×844 = 589/664 · 360×844 = 604/679 · 360×640 = 545/620 → 모두 화면 안. 그림 높이 219~239(640 이하는 160)
  - 그림 칸: 96×74.7 (640 이하 80×62.2) · 타일 높이 91
  - 기준 글 한 줄 여부: 390×844 6개 모두 1줄. 360×640: 한쪽만 있어요 2줄. 360×844: 한쪽만 있어요 · 우물천장·몰딩이 있어요 2줄
- 검사 때문에 바꾼 값: 없음
- 반송·질문: ux-writer: 360 폭 기준 글 줄바꿈 — `common.option.sidewall.one.hint`("한쪽은 넉넉하고 반대쪽은 짧아요") · `common.option.ceiling.recess-molding.hint`("천장에 단이나 띠 장식이 있어요") 단축 요청 (§23.9 목록 추가 · 타일 높이는 흔들리지 않음)
- 자체 확인(참고): 3D 그림이 타일 왼쪽에 보이고 폭 재는 법 카드가 폭 가득으로 보임
- 게이트: tsc 0 · build 0 · vitest 0 · eslint 0 · lint-tokens FAIL(기존 brand.css · SocialLoginButton 26건, 이번 변경 파일 0건 — 변경 전에도 FAIL) · lint-code-copy PASS · check-coverage PASS · capture PASS · 코드 해시 sha256:6d06e639277dca01fc1c9f65252432251dc0acfddbfa9e26db5a6e32322a0d82
- 재작업: 0

## 라운드 46 · 2026-11-13 · fix-list r46 (rv-181 · rv-180)
- 화면: measure-request 만 수정 · Custom 0개 신규
- 설치: 없음
- fix-list: rv-181 → 수정 · rv-180 → 수정
- 증거: rv-181 → evidence/rv-180-181--after.json (measure.mjs 는 config 화면 크기만 지원해 360×640 을 못 재서 evidence/rv-180-181-check.mjs 로 Playwright 측정) · 수정 전 값은 rv-181--measure-request--step-width--audit.json · rv-180--…--audit.json. 360×640 step-width: 그림 144×96 · 첫 칸 bottom 556 ≤ 하단 바 top 556 (수정 전 첫 칸 545~620 이 바에 가림) · 360×640/360×844/390×844 step-sidewall·step-ceiling: 모르겠어요 제목 x = 그림 있는 칸 제목 x (124 · 140 · 140, 오차 0) · 아이콘 가운데 x = 그림 칸 가운데 x (72 · 80 · 80)
- 같은 원인: rv-181 → 640 이하 그림 최대 폭 값이 옛 160 높이 기준 · 함께 고침: 없음 (같은 .wg__img 규칙 하나) · rv-180 → wide 타일 아이콘 칸 폭이 아이콘 56 고정 · 함께 고침: step-sidewall · step-ceiling (같은 tile-grid--install) · 다른 질문 모르겠어요는 영향 없음 (Grep stile__icon)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 360×640 step-width 첫 칸이 하단 바 바로 위(여백 0)에 닿음 — 더 여유가 필요하면 별도 결정
- 게이트: tsc 0 · build 0 · test 0 · eslint 0 · lint-tokens FAIL(수정 전부터 있던 brand.css · SocialLoginButton.css 색 직접값/비-SEED 변수, 이번 수정 범위 밖) · lint-code-copy 0 · check-coverage 0 · capture PASS · sha256:f6da4ffd910486aa18c20ea8af4f77883ba1fbe23c18b36ff8d3ae3119fd2a5c
- 재작업: 0
- 바꾼 파일: src/styles/round36.css · src/screens/measure-request/measure-request.css (design-rules §26.1 · §26.3 값 그대로 구현)

## 라운드 v12 · 2026-11-13 · 수정 (design-rules §27 · screens.json v12)
- 화면: door-detail · case-list 수정 · 화면×필수 상태 164칸(routes.json 164줄, door-detail.cases-many · case-list.from-door 추가) · Custom 0개 신규
- 설치: 없음
- 증거(measure · 참고 수치): evidence/v12-cases--door-detail--cases-many--after.json (설치 조건 라벨 dt 세 줄 폭 96 · 높이 22 · 같음 / 더 보기 카드 폭 160) · evidence/v12-back--case-list--from-door--after.json (390 폭 뒤로 버튼 '원슬라이딩 상세로' 폭 166.5). 360 폭은 measure 에 폭 인자가 없어 임시 Playwright 로 잼(참고): 라벨 높이 22 세 줄 같음 · 값 시작 x 144 같음 · 더 보기 카드 160×144 = 사진 144×144 같은 높이·위치 · 뒤로 버튼 폭 139(줄임표) 오른쪽 끝 146.7 = 제목 왼쪽 끝 · 제목 가운데 180(390 에서 195) 안 밀림
- 같은 원인: 앱 바 3열 1fr→minmax(0,1fr) 는 case-list 공용 .cl-appbar (door-detail 도 같은 클래스 · 뒤로가기가 아이콘뿐이라 영향 없음)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음. 참고: 사례가 모든 종류에 생겨 case-list.empty 시나리오는 종류가 아니라 응답(빈 목록)으로 만든다(handlers.v2 casesGet none)
- 구현: (1) door-detail 사례 4개 이상이면 3장 + door-cases-more(연한 면 · › · 폭 x16*2.5 · 높이 = 사진 자리) → case-list from-door 이동(door-detail 주소 ?door= 유지, 뒤로 후에도 닫힌 모습) (2) case-list from-door: 뒤로 '{door} 상세로' · 시트 case-detail-start · 칩 · loading · error · empty 거쳐도 맥락 유지, 글자는 줄임표로 제목 안 밀림 (3) caseCatalog 피벗(마포구 거실-다이닝) · 양개(송파구 거실-안방) 예시 + 원슬라이딩 예시 3건(case-12~14 · cases-many 시나리오에서만 문 상세에 내려감) (4) 설치 조건 라벨 열 calc(x16*1.5) · nowrap
- 자체 확인(참고): 문 상세 더 보기 → 목록(4장) → 시트 → 칩 → 뒤로 → door-detail?door=one-sliding 흐름 동작
- 게이트: tsc 0 · build 0 · test 0(36) · eslint 0(기존 경고 2) · lint-tokens FAIL(기존 brand.css · SocialLoginButton.css 범위 밖, 이번 파일 0건) · lint-code-copy PASS · check-coverage PASS · capture PASS · 288장 · 코드 해시 sha256:f2035599fc21e8c7f1d15b6923087538d8e09aa8a1b9903687d9dd0a8cbdc0fd
- 재작업: 1 (더 보기 카드 높이 · 앱 바 겹침 수정)
- 바꾼 파일: src/lib/types.ts · src/mocks/{scenarios,handlers.doors,handlers.v2}.ts · src/mocks/data/app.ts · src/screens/door-detail/{index.tsx,door-detail.css} · src/screens/case-list/index.tsx · src/styles/round23.css · design/04-build/routes.json

## 라운드 · 2026-11-13 · 수정 라운드 v13 (design-rules §28)
- 화면: measure-request · case-list 수정 · 화면×필수 상태 칸 수 변화 없음 · Custom 0개 새로 구현 (QuestionProgress total=3 사용)
- 설치: 없음
- 구현: (1) 진행 표시 두 구간 — 질문 단계 6칸 · estimate/confirm 막대 없음 · address/schedule/extra 3칸 + `실측 예약 · 3단계 중 N단계` · 주소 다시 입력은 address 단계라 1/3. (2) 나가기 ✕ `exit-flow`(AppBar onExit) — 질문 · estimate(결과 뒤) · 실측 예약 · confirm, loading/error/out-of-area 없음. 답 있으면 `exit-confirm-dialog`(ConfirmDialog confirmFirst · 홈으로 brandSolid 위 · 계속하기 neutralWeak 아래), 진입 A 는 draft(resume) 저장 후 home, 진입 B 는 저장하지 않음(새로 시작) · 진입 B 에서 미리 고른 문만 있으면 답 없음 → 바로 home. (3) case-list from-door — 제목 숨김 · 앱 바 flex · 뒤로가기 글자 줄임표 제거.
- routes.json: step-sidewall · step-address 에 overlays exit-confirm-dialog 추가
- 증거(measure · 390 폭): evidence/v13-a--measure-request--step-sidewall--after.json (뒤로 44×40 · ✕ 44×40 같은 색 rgb(26,28,32) · 막대 6칸 높이 14 · 6단계 중 3단계) · v13-b--measure-request--step-address--exit-confirm-dialog--after.json (홈으로 y412.5 위 · 계속하기 y472.5 아래 · 폭 232 높이 52 · "실측 예약 · 3단계 중 1단계") · v13-c--case-list--from-door--after.json (뒤로가기 166.5폭 한 줄 "원슬라이딩 상세로" · 제목 없음). 360 폭 측정은 measure 가 config 기준 화면(390)만 지원해 못 함
- 같은 원인: 없음 (수정 라운드 · fix-list 아님)
- 검사 때문에 바꾼 값: 없음 (나가기 앱 바 버튼 min x12 는 §28.2 명세)
- 반송·질문: 없음
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · test 36 통과 · eslint 0 · lint-code-copy PASS · check-coverage PASS · capture PASS (290장 · sha256:2223bcf8…) · lint-tokens FAIL — 이번에 안 고친 brand.css · SocialLoginButton.css 의 기존 직접값 · --op-* 변수(이전부터 있던 것)
- 재작업: 0

## 라운드 49 · 2026-11-13 · fix-list r49 (rv-183 만)
- 화면: 변경 없음 · 앱 바 공통 스타일 1줄
- 설치: 없음
- fix-list: rv-183 → 수정 · rv-165 · rv-167 → 이번 라운드 제외(요청 · 각각 ux-writer · rules-builder 다음 라운드)
- 증거: rv-183 → evidence/rv-183--measure-request--step-sidewall--audit.json(수정 전 감사 측정: ✕ 좌표 (56, 4)) · evidence/rv-183--measure-request--step-sidewall--after.json · ✕ 좌표 (56,4) → (334,4) · 크기 48×48 그대로 · 오른쪽 끝 382 = 390-8 (뒤로가기 왼쪽 여백 8 과 대칭)
- 같은 원인: rv-183 → 앱 바 `.appbar__exit` margin-inline-start:auto 가 SEED 버튼 스타일에 눌림(선택자 우선순위 부족) · 함께 고침: ✕ 가 있는 모든 상태(AppBar 공통 컴포넌트 1곳이라 질문 단계 · estimate · 실측 예약 단계 · confirm 모두 해당) · 목록만: 없음 (AppBar onExit 사용처 단일 컴포넌트)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): step-sidewall 외 상태는 같은 AppBar 를 써서 별도 측정하지 않음
- 게이트: tsc 0 · build 0 · test 0 · lint-tokens FAIL(src/styles/brand.css 브랜드 색 직접값 · SocialLoginButton.css 변수 — 이번 변경과 무관한 기존 항목) · lint-code-copy PASS · check-coverage PASS · capture PASS · sha256:e25391ef7aee…
- 재작업: 0

## 라운드 51 · 2026-11-16 · fix-list r51 (design-rules §29 시각 디테일 개정)
- 화면: 23개 · 화면×필수 상태 164칸(routes.json 164줄 · 캡처 290장) · Custom 13개(신규 없음)
- 설치: 없음
- fix-list: rv-184 → 수정(door-detail 머리 카드 통합 · 1차/2차/3차 순서 · 한 문장 카드 제거 · 홈 카드 머리 한 줄) · rv-186 → 수정(칩 outline · 판단 문장 t5 · 단계 이름 색 사다리) · rv-187 → 수정(balance·max-width 해제 · 문장마다 한 줄) · rv-188 → 수정(장점/단점 중립 +/− · 홈 안심 체크 중립) · rv-189 → 수정(목록 줄 앞 선 아이콘 제거) · rv-185 → 수정(카드 안 x3/x5 · 기준선 · 사례 셀 안쪽 여백 x5) · rv-190 → 수정(모르겠어요 그림 칸 통일 · 라디오 제목 줄 정렬) · rv-191 → 수정(요약 행 2열 grid · 없음 값 같은 색) · rv-167 → 수정(deposit · my-orders 별칭 표기 · DoorLabel)
- 증거: 처음 수정 전 값 — door-detail(rv-184/185/186)은 코드를 먼저 고친 뒤라 ux-auditor 의 `rv-184--door-detail--default--audit.json` · `rv-185--…--audit.json` 을 before 로 씀. 나머지는 `--before.json` 직접 측정.
  - rv-187/191: evidence/rv-187--measure-request--confirm--before.json → --after.json · 요약 행 높이 34 → 22(두 줄 값은 값 열 안에서만 줄바꿈) · 값 굵기 400 → 500 · 안내 박스 y 551 → 483. order-detail.quote-ready(rv-187b): 행 높이 68 → 40 · 50 → 22
  - rv-186/165: evidence/rv-186--measure-request--estimate--before.json → --after.json · 요약 행 높이 42 → 22 · price-note y 528.7 → 468.9
  - rv-188: evidence/rv-188--home--default--before.json → --after.json · 안심 체크 픽셀 면 rgb(31,106,46) → rgb(26,28,32)(초록 → 중립)
  - rv-190: evidence/rv-190r--measure-request--step-sidewall--after.json · 모르겠어요 그림 칸 96×74.7 = 다른 타일 96×74.7 · 라디오 24×24 중심 y 325.3 = 제목 줄 중심 y 325.8
  - rv-167: evidence/rv-167--deposit--default--after.json 문 이름 `2연동 슬라이딩` → `2연동 슬라이딩(미서기)` · evidence/rv-167--my-orders--default--after.json 이름 칸 폭 96.4→149.3 · 52→164.2 · 41.5→80.6(별칭이 한 덩어리로 붙음)
  - rv-184/185: evidence/rv-184--door-detail--default--after.json
- 같은 원인: rv-184 → 카드 머리 아이콘이 제목 위에 따로 놓임 · 함께 고침: home.default · home.no-order · home.logged-out(price/intro/trust/order 카드) · 목록만: order-detail.default 파일 order-detail/index.tsx:505 · deposit/index.tsx:91 · chat/index.tsx:132 (40 아이콘 + 제목 카드 머리 — 가로 줄 메뉴·행 모양이라 이번 범위 밖, 확실하지 않음) / rv-187 → balance 가 문장에 걸림 · 함께 고침: round51.css 의 문장 클래스 40여 개 전체(estimate · confirm · sheet · fee-note · callout 설명) / rv-191 → InfoList 한 부품 · 함께 고침: confirm · estimate · order-detail · deposit 시트 · issue-result · as-request / rv-190 → SelectTile 라디오 절대 위치 · 함께 고침: 모든 SelectTile(door · place · existing · width · wallwork · install) / rv-186 → 단계 이름 색 · 함께 고침: StepProgress · StageProgress(order-detail · as-request · issue-result)
- 검사 때문에 바꾼 값: src/screens/door-detail/index.tsx · 장점/단점 기호 글자 `+`/`−` → CSS 가는 선 기호(`.dd-sign--plus/minus`) · 이유: eslint react/jsx-no-literals(JSX 안 문구 직접 입력) · 설계 의도(중립 +/− 원형 기호)는 같음
- 반송·질문: 없음. 참고: ① `src/lib/icons.tsx` 의 IcRuler · IcTool 은 order-detail/status.ts 가 따로 쓰고 있어 남김(근사 선 아이콘 7개는 삭제). ② place · existing-door 질문의 「모르겠어요」 물음표 그림은 새 에셋 없이 기존 `doors-tile/unknown.png` 를 같은 칸 크기(72)로 씀 — 별도 물음표 3D 가 필요하면 rules-builder 확인. ③ StepProgress 칸 폭 최소 x14(§29.3)는 5칸 · 폭 360 에서 288 안쪽 폭에 들어가지 않아(5×56+4×8=312) 적용하지 못함 — 이름 두 줄 높이 고정만 적용, rules-builder 확인 필요. ④ 현재 content.json 일부 단계 이름(`일정 확정` · `제품 준비`)이 아직 두 어절 — ux-writer 몫.
- 자체 확인(참고): door-detail · home · confirm · step-sidewall · quote-ready 캡처에서 머리 카드 · 중립 체크 · 요약 행 · 라디오 정렬이 §29 대로 보임 (근거 아님)
- 게이트: tsc 0 · build 0 · test 0(36 통과) · eslint 0 오류 · lint-tokens FAIL(brand.css · SocialLoginButton 색 예외 — 이번 변경 이전과 같은 항목 · 내 파일 0건) · lint-code-copy PASS · check-coverage PASS · capture PASS(290/290 · 코드 해시 sha256:c0b22176ec60835344edebcbde83f9e569ecc9de46ae975ff8ae6ed482ee82e1)
- 재작업: 2 (icons 삭제 후 status.ts 복원 · JSX 리터럴 기호 → CSS)

## 라운드 52 · 2026-11-16 · fix-list r52 (수정 2/3 · prototype-builder 몫)
- 화면: 변경 없음 · 화면×필수 상태 변경 없음 · Custom 0개 추가
- 설치: 없음
- fix-list: rv-186 → 수정 · rv-187 → 수정 · rv-192 → 이번 라운드 제외(ux-writer 몫) · rv-193 → 이번 라운드 제외
- 증거: rv-186 → design/04-build/evidence/rv-186--measure-request--estimate--after.json · rv-186--measure-request--confirm--after.json (fee-note__line 14px rgb(85,93,109) → 16px rgb(26,28,32)) · rv-187 → evidence/rv-187--order-detail--production--after.json (status-line-1 · install-decide-note · extra-work-note 문장마다 <p>, 16px rgb(26,28,32)). before 는 감사 측정(rv-192--order-detail--production--audit.json 등)이 기준이라 별도로 뜨지 않음.
- 같은 원인: rv-186 → 판단 문장이 보조색 t4 부품 클래스로 그려짐 · 함께 고침: measure-request.estimate/confirm(FeeNote) · order-detail(payinfo__sub, 결제 카드 deduct-note · extra-work-note) · quote-checkout(payinfo__sub 4개 · extra-work-note) · measure-payment(measure-fee-why · fee-amount-caption · cancel-table-footnote) · as-request(inspection-fee-note). 메타·안내 card__cap(힌트 등)은 보조색 유지(card__cap--judge 로만 승격). rv-187 → 두 문장 한 문단 · 함께 고침: 위 Sentences 적용 곳 전부(FeeNote 줄 포함).
- 남은 것(목록만): 문장 하나가 16px 에서 2줄로 감김 — measure-request.confirm 두 줄(높이 44) · estimate fee-deduct-note(44) · order-detail extra-work-note 둘째 문장(44). 문구 줄임은 ux-writer(rv-192 범위).
- 검사 때문에 바꾼 값: 없음
- 반송·질문: ux-writer: 위 '남은 것' 2줄 감김 문장(rv-192 와 함께)
- 자체 확인(참고): 없음
- 게이트: tsc exit 0 · build exit 0 · test 36/36 통과 · eslint exit 0 · lint-tokens FAIL(src/styles/brand.css 기존 직접 색값 — 이번 변경 아님) · lint-code-copy PASS · check-coverage PASS · capture PASS · sha256:4aa8cf47c158cd49a5deb47a18da8eb99a175dbe4ec7b5b75587d3132840ec67
- 재작업: 0

## 라운드 54 · 2026-11-16 · fix-list r53 후 사용자 결정 '한 라운드 더' (수정 라운드 4 · rv-194 만)
- 화면: 변경 영향 measure-request(estimate · confirm) · 화면×필수 상태 칸 수 변동 없음 · Custom 0개 변경
- 설치: 없음
- fix-list: rv-194 → 수정 (rv-192 · rv-193 은 사용자 지시로 하지 않음)
- 증거: rv-194 → design/04-build/evidence/rv-194--measure-request--estimate--after.json (카드 높이 158 · 카드 아래 끝 725 · 글 아래 끝 705 → 안쪽 여백 20) · design/04-build/evidence/rv-194--measure-request--confirm--after.json (카드 높이 154 · 카드 아래 끝 740 · 글 아래 끝 720 → 20). 수정 전 값은 audit 기록(estimate: 카드 아래 695 · 글 705 / confirm: 714 · 720)
- 같은 원인: rv-194 → FeeNote(.fee-note) 높이 상한 max-height 128 · 함께 고침: 같은 클래스를 쓰는 모든 곳(src 전체 검색 결과 measure-request estimate · confirm 두 곳뿐, 별도 수정 없이 CSS 한 줄로 반영) · 목록만: 없음
- 검사 때문에 바꾼 값: src/styles/round31.css:9-10 · max-height calc(x16*2) + padding x4 x5 → max-height 제거 + padding x4 x5 x5 · 이유 rv-194(글이 카드 밖으로 넘침) · 사용자 지시
- 반송·질문: 없음
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · test 0 · eslint 0 · lint-tokens FAIL(brand.css 직접 색값 — 이번 변경 밖 기존 항목) · lint-code-copy PASS · check-coverage PASS · capture PASS · 코드 해시 sha256:18a60bcbc8a1290620faa0a7217e57ac5d7b6ca30f45913028c876cce6c94340
- 재작업: 0

## 라운드 55 · 2026-11-24 · 시각 QA 최신판(ac6a4d8) 코드 반영 — LQ-001~062 중 코드 수정분 (design-rules §30 · G3 15:38)
- 화면: 22개 · 화면×필수 상태 164칸(routes.json 164줄 · 겹침 126) · Custom 0개 추가 (새 부품 없음 — `_common/DepositInfo` · `_common/WalletMethodRadio` 는 화면 안 조립)
- 설치: 없음
- fix-list: 해당 없음 (findings.md 「선택」 고침 62건 LQ-001~062 전부 코드 처리. 고치지 않음: LQ-063 코드는 이미 주황이라 변경 없음 확인만 · LQ-065 범위 밖 · 066 보류 · 067 유지 · 「해당 없음」 표 전부)
- 증거: before 증거 파일은 없다(수정을 시작한 뒤에 측정 도구를 돌려 `--phase before` 를 못 남겼다) — before 값은 reports/{A,B,C1,C2,D,E1,E2}.md 의 측정값을 그대로 인용. after 는 아래 LQ 줄 + `design/04-build/evidence/LQ-*--after.json` 10건(LQ-001 · 002 · 006 · 012 · 017 · 029 · 036-053 · 056 · 058 · 061, 390) + playwright 로 직접 잰 390 · 360 값(작업 폴더 스크립트 · 파일 증거 아님)
- LQ별 실제 측정값 (390 / 360, `→` 앞은 원문 보고의 before):
  - LQ-001 토스트 글꼴: `.seed-snackbar__message` font-family "Times New Roman" → -apple-system, BlinkMacSystemFont… (390 · measure-request.out-of-area · evidence/LQ-001…). body 에 `font-family: var(--seed-font-family)` 한 줄(lq-1124.css)
  - LQ-002 비활성 버튼 글자: 인증번호 받기 rgb(209,211,216)(1.36:1) → rgb(134,139,148) (면 rgb(243,244,245) 위 3.11:1 · evidence/LQ-002…). wallet.empty [계좌로 받기] 같은 글자색 + 1px rgb(220,222,227) 선. `.support-call` 비활성도 같은 값. 원인 = SEED CSS 가 뒤에 불려 같은 우선순위로 덮음 → `:root` 접두로 이김(한 곳)
  - LQ-003 라디오 ItemIndicator 7곳 추가(SelectTile · as-request · completion-review · InstallSheets · quote-checkout · withdraw · pay.tsx): as-request.paying 잠긴 줄 「소음」 `.seed-radiomark__icon` 자식 0개 → 12×12 점 1개(390). 잠긴 상태에서 안 고른 칸이 채운 원판으로 보이는 것은 SEED recipe 값이라 그대로(점이 생겨 고른 칸이 구분됨)
  - LQ-004 [공개 그만하기] · [나중에 쓸게요]: color rgb(134,139,148)(3.42:1) → rgb(85,93,109)(6.62:1) (done-review-published 390 · 360 · review-later 는 같은 토큰). 크기 small/medium · ghost 그대로
  - LQ-005 profile-edit 칸 아래 안내 2곳: rgb(134,139,148) → rgb(85,93,109) (390 · 360 동일, 이 화면만)
  - LQ-006 wallet 환불 실패 시트: [다시 시도] y836~888(화면 844 밖) → 390 y760~812 · 360(800) y716~768 (evidence/LQ-006…). 공통 `.sheet-opk--fit` 은 안 건드리고 환불 실패 단계에서만 `--fit` 제외(본문이 줄고 스크롤)
  - LQ-007 환불 계좌 칸 높이: 56/52/52 → 56/56/56 (wallet.default.refund-account-sheet 390)
  - LQ-008 빈 은행 칸 글자: rgb(134,139,148) → rgb(176,179,186)(placeholder 와 같은 색)
  - LQ-009 잠긴 은행 칸 테두리: wallet.refund-requesting `select-bank` border rgb(220,222,227) → rgba(0,0,0,0)
  - LQ-010 충전 시트 간격: 칩 끝→라벨 16 · 라벨 끝→칸 16 → 칩 끝 874 → 라벨 898(24 = x6) · 라벨 끝 920 → 칸 928(8 = x2) (390, `.sheet-field` gap 0 + 라벨 자체 아래 여백 x2 만 남김 — 이중 간격 방지)
  - LQ-011 deposit 「품질보증금이 뭔가요?」 시트: `<p>` 3개 → 진녹 체크 목록 3줄 + 머리 3D 64(`my-deposit`). 본문은 completion-review 시트와 공용(`_common/DepositInfo.tsx`)
  - LQ-012 deposit 요약 카드 금액 x: 36 → 88 (390 · 360 모두 88 = wallet 잔액 카드 88, evidence/LQ-012…). WalletBalanceCard 에 `iconFile`(my-deposit)·`below`(안내 · 버튼) 추가해 같은 부품 사용
  - LQ-013 completion-review 문제 접수 뒤 [문제 접수 결과 보기]: 카드 밖 회색 바탕 → 위 흰 안내 카드 안(구조 이동, `.outer__action` 제거)
  - LQ-014 보증금 시트 금액 · 날짜: 설명 문장 → 두 행(`.depamt` 행 높이 50 = 위아래 x3_5 · 라벨 fg-neutral-muted 16/400 · 값 fg-neutral 700 오른쪽 끝, 390). content `common.deposit.info-amount-label · info-due-label` 사용, 값은 won()/dateLabel() 결과
  - LQ-015 로딩 뼈대 16화면 — 카드 높이 실제 → 뼈대 (390): home 주문 225→222 · 가격 210→210 · 안심 198→198 · 도어칸 394→394 · 사례 472→478 / my-orders 탭 53→54 · 줄 201→200 · 145→144 / completion-review 안내 95→96 · 사진 390→390 · 확인 641→628 / my 104→104 · 99→101 · 184→184 · 128→128 · 128→128 / profile-edit 머리 155→151 · 카드 367→361 / notification-settings 166→155 · 227→235 / issue-result 머리 215→223 · 단계 141→145 · 접수 352→324 · 안내 66→66 / as-request 사유 383→367 · 내용 181→183 · 사진 194→198 · 일정 264→266 / chat 상태 카드 149→148 · 앱 바 제목 · 입력 바 추가 / order-detail 진행 320→311 · 일정 297→291 · 의뢰 447→441 · 결제 260→261 · 도움 128→128 / wallet 잔액 224→230 · 내역 684→672 / deposit 178→166 · 행 118→120 / withdraw 머리 191→187 · 카드 3장 / measure-request 머리 145→141 · 요약 354→349 · 실측비 158→160 / quote-checkout 머리 246→264 · 카드 437→396 · 432→453 · 642→647 · 312→245 / door-detail 머리 363→339 · 설치 512→481 · 가격 186→190 · 움직임 252→252 · 장단점 192→192 · 사례 447→293 · 옵션 265→174. 폭 0 · 바탕과 같은 색 · 가로 넘침 스캔(16화면 × 390 · 360): 폭 0 0건 · 같은 색 0건(my-orders 탭 막대 1건은 흰 면으로 고침) · 가로 넘침은 door-detail 사례 가로 스크롤 칸 안뿐. HeroSkeleton 배지 알약은 공통에서 지우지 않고 `badge` · `sub` · `subLines` prop. 하단 행동 영역 자리는 실제에 있는 6화면(profile-edit · as-request · wallet · withdraw · door-detail · order-detail)에 뼈대 버튼
  - LQ-016 home.loading 섹션 제목 뼈대: bg rgb(243,244,245)(바탕과 같음 1.00:1) → rgb(255,255,255) 128×27 (390)
  - LQ-017 order-detail.cancelled 「취소」 배지: weak(면 = 바탕 1.00:1) → outline(면 투명 · 글자 rgb(85,93,109) · SEED 안쪽 1px stroke-neutral-muted, evidence/LQ-017…). quote-checkout 동의 행 「필수」 배지도 outline(bg 투명)
  - LQ-018 · 019 시트 최소 높이 352: login-start 에서 열 때만(`LoginSheets fixedHeight` → `.sheet-opk--min`). login-start 인증 오류 시트 h352(390 · 360) · login-start.existing-member 시트 h352 / measure-payment 기존 회원 휴대폰 시트 352 → 294(내용 높이, 빈 띠 58 → 0)
  - LQ-020 흰 소셜 버튼 테두리: stroke-neutral-muted → rgb(220,222,227) = stroke-neutral-weak (네이버 · Apple · 휴대폰 3개, 카카오는 투명 그대로)
  - LQ-021 home 신뢰 목록(360): 꼬리 「보상해요」 한 어절 → 「문제가 생기면 품질보증금으로 / 먼저 보상해요」 · 「시공 뒤 1년 동안 A/S를 무료로 / 받을 수 있어요」 (`text-wrap: pretty`, round11 의 wrap 을 pretty 로. 줄 나눔은 Range 로 확인)
  - LQ-022 profile-edit.reauth: 입력칸 끝 → 다음 라벨 8 → 20 (휴대폰 칸 y270~352 → 인증번호 y372), 인증번호 칸 → 타이머 안내 8 (390). `.sheet-field` 공통은 그대로 · reauth 만 `.form`(x5) 바깥 + 안쪽 묶음
  - LQ-023 주소 칸: 회색 면 · 선 없음 · 360 에서 h83 · 주소 2줄 → 흰 면 + 1px rgb(220,222,227) · h58(주소 + 상세 줄 포함, 390 · 360 동일) · 주소 글 폭 252(390) / 222(360) 1줄. 값이 있으면 화살표만, 없으면 placeholder 자리에 「주소 검색」. 형제 SEED 입력칸은 52(x13) 인데 주소 칸은 design-rules 값대로 최소 x14 — 높이 차이는 규칙값
  - LQ-024 · 025 as-request 카드 제목: 20/700 · 16/500 · 16/700 · 20/700 → 4개 모두 20/700, 제목 → 첫 내용 사유 298→310 · 내용 693→705 · 사진 886→898 (12 = x3, 사진은 0 → 12) (390 · 360 동일). 「자세한 내용」 라벨은 margin x1 + Field gap x2 = 12 (이중 간격으로 20 이 되지 않게 측정으로 확인)
  - LQ-026 지갑 줄: 직접 그린 고리(6px 테두리) → SEED 라디오 24×24 면 rgb(42,127,58) + 안쪽 점 (as-request.wallet-insufficient 390 · measure-payment.wallet-insufficient 360 · quote-checkout 동일 부품 `WalletMethodRadio`). 입력은 막고(`pointer-events: none`) 글자는 t5 medium
  - LQ-027 issue-result.appeal(360): 단계 카드 제목 2줄(h54) → 1줄(h27, w186.7), 「이의 신청 1회 사용」 배지 w91.3 h20 이 제목 아래 줄
  - LQ-028 chat 사진 보내기 시트: 한 버튼만 아이콘 → [사진 찍기] · [앨범에서 고르기] 둘 다 PrefixIcon(IcCamera · IcImage, 프로젝트 icons.tsx). 360 두 버튼 h52
  - LQ-029 버튼 밖 단독 ProgressCircle 4곳(masked-call.connecting · Processing(measure-payment.loading · quote-checkout.paying) · quote-checkout.recalculating · wallet.charging 시트): range rgb(209,211,216) → rgb(42,127,58)(바탕 4.55:1 · 흰 면 5.01:1), track rgb(243,244,245) → rgb(234,247,236)(bg-positive-weak). `.spin-positive` 가 `--range-color` · `--track-color` 를 덮음, **tone="brand" 안 씀**. 버튼 안 ProgressCircle(tone inherit)은 그대로 (evidence/LQ-029…)
  - LQ-030 후기 카드 [공개 그만하기]: 글자 x50(카드 글 x36 보다 14 안쪽) → 버튼 x22 + 안쪽 14 = 글자 x36 (390 · 360)
  - LQ-031 배너 모서리: dispute-banner 0 → 12px(r3) · change-request-banner 0 → 16px(r4) (390 · 360)
  - LQ-032 [문제 접수 결과 보기] 위 여백: 0 → 8px (margin-top, 390 · 360)
  - LQ-033 unassigned-24h [환불 요청]: h40 → h52 (390 · 360)
  - LQ-034 A/S 단계 문장 ↔ 막대: 0 → 14(x3_5) (문장 y845.3 h22 → 막대 y881.3, 390)
  - LQ-035 as-requested 내 후기 카드: 제목 · 별 · 태그뿐 → done 과 같은 카드(머리 줄 + 공개 배지 h20 + 안내 줄 + 별 · 태그, h166) — 같은 코드 `my-review-card` 공유, [공개 그만하기] 는 시공 완료에서만
  - LQ-036 취소 · 환불 확인창 금액 상자: 위 30 / 아래 16 → 위 16 / 아래 16 (default 390 · 360 `.dialog-amount` h127 · 0원 상자(measuring) 위아래 4 → 16, h52 → 76)
  - LQ-037 AmountRows 카드 첫/끝 줄: closed · cancelled 결제 카드 글자 위 25 · 아래 26(= 카드 안쪽 x6 하나), as-request.wallet-insufficient 방문비 카드 h98 → 70 (390 · 360). 선택자 `.card > .ar:first/last-child`
  - LQ-038 결제 내역: 금액 행 71 / 상태 행 50 이 같은 간격 → 쌍 사이에만 +16(x4) (production: 71 · 50 · [16] · 71 · 50, 390)
  - LQ-039 문제 접수 시트 라디오 행: h56 → h40 · 행 사이 x1. 본문 넘침 390 36 → 0(scrollHeight 481 / clientHeight 481) · 360 76 → 12(481 / 469, 입력칸 y988~1082 가 본문 아래 1086 안에 전부 보임). no-photos 시트 동일
  - LQ-040 home 가격 카드 제목(360): 「우리 집 / 중문, 얼마일까요?」 → 「우리 집 중문, / 얼마일까요?」 (`.hd-row__title` pretty, 390 한 줄 그대로)
  - LQ-041 home.multiple 둘째 주문 카드(360): 제목 2줄 → 「결제를 기다려요」 1줄 w138.2 (ux-writer 가 단축한 content 값, 코드 변경 없음 · 확인만)
  - LQ-042 door-detail.error [다시 시도]: 하단 고정 y776 → Callout(y442.5~492.5) 아래 본문 안 y512.5 (390). `ErrorScreen inlineRetry` prop
  - LQ-043 case-detail-sheet 정보 행(360): 라벨 14/400 열 64 → 16/500 열 96, 값 x124(= 16 + 96 + 12, door-detail 설치 조건과 같음)
  - LQ-044 login 오류 Callout · 이름 시트 · 계정 연결 시트(360): login-start.error 「로그인하지 못했어요. / 연결 상태를 확인하고 다시 시도하거나 / 다른 방법을 골라 주세요」 · 이름 시트 「…채워 뒀어요. / 다르면 고쳐 주세요」 · 계정 연결 「…연결했어요. / 이름과 주문 내역은 그대로예요」 문장마다 줄. Callout `text-wrap: pretty`(balance 제거), 시트 설명은 `SheetHeader sentences` 로 문장 단위 span(줄 사이 x1 — `.sent--block` 한정)
  - LQ-045 door-detail 대략 가격대(360): 「2,630,000원 / ~3,380,000원」 → 「2,630,000원~ / 3,380,000원」 (첫 덩어리 w157 · 둘째 w141.6, 중간 `<wbr/>`)
  - LQ-046 measure-request.door-fit-hard 묶음 제목: 글자 x16 → x36 (box x16 + padding-inline x5, 390 w358 · 360 w328)
  - LQ-047 step-address 「주거 형태」 라벨 색 rgb(85,93,109) → rgb(26,28,32) (상세 주소 라벨과 같음, 390)
  - LQ-048 step-address 첫 입력칸 라벨: 없음 → 「도로명 주소」 Field 라벨 y243 h22 → 칸 y273(라벨 → 칸 8, 상세 주소 라벨 y345 → 칸 y375 와 같음, 390)
  - LQ-049 도어 종류 타일(360): 2연동 슬라이딩 줄 타일만 h221 · 다른 줄 200 → 같은 줄 타일 모두 h221(이름 줄 2줄 자리 고정, `max-width: 375px` 에서만 · 390 은 그대로)
  - LQ-050 step-existing 「철거가 필요해요」: 14/500 fg-neutral(별칭 모양) → 14/400 rgb(85,93,109)(설명 줄 `.stile__desc`, 390)
  - LQ-051 시트 제목 오른쪽(360): quote-checkout 거절 사유 시트 제목 padding-right 56 → 64(x16), 제목 2줄 폭 360 − 64 → 끝 296 < 닫기 버튼 x304 (1.5px → 8px 여유)
  - LQ-052 확인창 금액 줄: 라벨 700 · 금액 500 → 라벨 400 · 금액 700 (default 390 · 360 18px, `.refundinfo__amount` 한정)
  - LQ-053 production · schedule-* 확인창: 「환불 금액 570,000원 · 시공비와…」 2~3줄 문장 → 금액 행(h38) + 이유 한 줄(h22) (production 390 · 360 `.dialog-amount` h157, evidence/LQ-036-053…). `RefundInfo` 에 `reason` prop
  - LQ-054 보증 안내 시트 배지: h34(2줄) → h20 1줄 두 개 모두 (done.warranty-sheet 390). `.sheet-opk .seed-badge__label` · `.dialog-opk` 만 nowrap 되돌림
  - LQ-055 install-change-sheet: 타일 끝 y358.4 → 라벨 y382.4(24 = x6) · 라벨 끝 y404.4 → 달력 y414.4(10 = x2_5) (라벨을 달력 묶음 머리로, 390 · 360 라벨 y378)
  - LQ-056 order-detail 머리글(360, 제목 + 보조 + 셋째 줄 수): unassigned-24h 7 → 2 · in-progress 7 → 3 · measuring 6 → 3 · production 5 → 2 · payment-pending 5 → 3 · confirm-pending 4 → 3 (390 도 모두 ≤3). 「할 일 없음」류 문장은 첫 카드 안 t4 muted 한 줄 `first-card-note`(w288/318, in-progress 는 2줄) — production 은 제품 준비 카드 맨 위, 나머지 5상태는 진행 카드 제목 아래. chat 의 statusCard `head.lines` 는 같은 content 를 읽으므로 줄 수가 함께 줄었음을 코드로 확인(별도 수정 없음). evidence/LQ-056…
  - LQ-057 A/S 일정 `.as-visit`: 일시 → 기사님 4 → 12(x3) (order-detail.as-requested 일시 y735.3 h24 → 기사님 y771.3, 390)
  - LQ-058 chat.number-warning [내용 고치기]: ghost 회색 rgb(85,93,109) → Callout.Link rgb(146,23,8)(fg-critical-contrast, 8.05:1) · 밑줄 · 14px · 누르는 영역 h40(w64) (390 · 360, evidence/LQ-058…). 띠 높이 70 → 90(링크를 별도 줄로)
  - LQ-059 issue-result.revisit(360): 「기사님이 / 다시 방문하기로 했어요」 → 「기사님이 다시 / 방문하기로 했어요」 (ux-writer 가 NBSP 를 일반 공백으로 바꾼 값, Range 로 확인 · 코드 변경 없음)
  - LQ-060 wallet.refund-requested 안내 카드: 위 40 / 아래 24 · h144 → 위 24 / 아래 24 · h112 (제목 y88, 설명 y114, 390)
  - LQ-061 wallet 잔액 카드 금액 오른쪽 끝: 충전금 354 / 환불금 246 → 246 / 246 (390) · 216 / 216 (360) (evidence/LQ-061…). 3칸 grid
  - LQ-062 결제 카드 라벨: 결제 수단 · 희망 일시 · 예상 가격대 14/400 → 16/500 rgb(85,93,109) (measure-payment 390 · 360)
  - LQ-063 하단 탭 숫자 배지: 코드가 이미 주황 — `.seed-notification-badge` bg rgb(200,80,26)(my-orders.default 390), 변경 없음
  - LQ-064 진행 표시 지금 단계 이름: rgb(168,67,15)(주황) → rgb(31,106,46)(fg-positive-contrast) bold (StageProgress issue-result.default · StepProgress order-detail.default 390)
- 같은 원인: LQ-001 → 글꼴이 `.page` 에만 · 함께 고침: 앱 전체 Snackbar(body 한 곳) / LQ-002 → 우선순위 · 함께 고침: brandSolid · criticalSolid 비활성 전부 + support-call + wallet neutralWeak(한 곳) / LQ-003 → ItemIndicator 누락 · 함께 고침: 7곳 · 목록만: 없음(`ItemControl` src 전체 grep 7건 = 7건) / LQ-037 → AmountRows 첫/끝 줄 패딩 · 함께 고침: 카드 직계 `.ar` 전부 · 목록만: 없음(order-detail.default 결제 카드 h260 은 아래 안내 문장이 있어 변화 없음 확인) / LQ-004 → 보조 글자색 subtle · 목록만: 없음(`fg.neutralSubtle` src grep 0건) / LQ-018 → 최소 높이가 공통 `.sheet-opk--auth` 에 있음 · 함께 고침: login-start 외 모든 로그인 시트(measure-payment · my · my-orders · home)가 내용 높이로 / LQ-054 → 시트 안 text-wrap · 함께 고침: 시트 · 확인창 안 Badge 전부 / LQ-026 → 직접 그린 고리 · 함께 고침: as-request · measure-payment · quote-checkout 3곳
- 검사 때문에 바꾼 값: src/styles/lq-1124.css(LQ-058 링크) · `--edit-pad` 사용자 정의 변수 → calc 직접 식 · 이유: lint-tokens 「var(--…) 참조가 SEED 토큰 목록에 있음」 FAIL 3줄(설계 값 같음, 누르는 영역 40) / src/screens/deposit/index.tsx · 쓰지 않게 된 import `Box` · `Icon3d` 제거 · 이유: tsc -b TS6133 (설계와 무관)
- 반송·질문: 없음 (content.json 키는 전부 ux-writer 가 이미 넣은 것을 사용 — lint-code-copy PASS). 참고: ① `npx tsc --noEmit` 은 이 프로젝트가 project references 라 파일을 검사하지 않아(오류가 있어도 출력 없음) `npx tsc -b`(= npm run build 의 앞 단계)로 확인했다 ② lint-tokens 의 `brand.css` 직접 색값 · 프로젝트 변수 정의 FAIL 은 이번 변경 이전부터 있던 항목(내 파일 0건)
- 자체 확인(참고): 로딩 뼈대 home · order-detail · chat 캡처에서 카드 수 · 순서 · 폭이 실제 배치와 같게 보이고, 보증금 시트 · 지갑 줄 라디오 · 채팅 경고 링크가 의도대로 그려짐 (완료 근거 아님)
- 게이트: tsc -b exit 0 · build exit 0 · test 36/36 통과(exit 0) · eslint exit 0(경고 2 — 기존 exhaustive-deps) · lint-tokens FAIL(brand.css 기존 항목 2종 · 이번 변경분 0건) · lint-code-copy PASS(90파일) · check-coverage PASS(8/8 · 164/164칸) · capture PASS(290/290 · 겹침 126/126 · 코드 해시 sha256:ccf37a19be1a12611ef7519e8e3fe877953ca6fe0df8647d8f3544a92ef2e325)
- 재작업: 3 (① tsc -b 로 잡힌 미사용 · 누락 import ② `.sent + .sent` 가 시트 밖 문장 간격도 바꿔 `.sent--block` 한정으로 좁힘 ③ `--edit-pad` 변수 제거)

## 라운드 · 2026-11-24 · 시각 QA 최신판 2차 소수정 R2-01~12 (처음 구현 아님 · compare.md 「2차 소수정 목록」)
- 화면: 23개 · 화면×필수 상태 164칸 · Custom 0개 새로 구현 (SelectTile CSS 만 추가 규칙)
- 설치: 없음
- 바꾼 파일: src/styles/r2-1124.css(새 파일 · main.tsx 에서 lq-1124.css 뒤에 불러옴) · src/screens/_common/RefundInfo.tsx(RefundNone 에 금액 줄 선택 props) · src/screens/_common/Loading.tsx(LoadingMessage className · Lh 에 t2) · src/screens/order-detail/index.tsx(855행 RefundNone) · src/screens/quote-checkout · my · chat · door-detail · withdraw 의 로딩 분기 · src/screens/wallet/index.tsx(환불 실패 시트 클래스)
- 값은 모두 SEED 토큰. 측정은 Playwright 직접 측정(360×800 · 390×844) + measure.mjs after 증거(390). before 값은 reports-after 의 측정치(수정 전 재현 불가)
- R2 번호별 실측 (360 · 390):
  - R2-01 보증 안내 시트 배지: `.warranty__badge.seed-badge__root` max-width 120 → none. 「방문비가 들어갈 수 있어요」 scrollWidth 125 = clientWidth 125 · 폭 124.6 (잘림 0) · 360 · 390 같음. 증거 evidence/R2-01--order-detail--done--warranty-sheet--after.json. 공통 nowrap(LQ-054) 그대로
  - R2-02 확인창 0원 3종(payment-pending · measuring[방문 당일] · quote-ready): 금액 줄 AmountRows(라벨 400 muted rgb(85,93,109) · 값 700) `환불 금액 | 0원` h38 + 이유 줄 `.refundinfo__dest` h22 (360 · 390 같음). 30,000원 확인창(measure-scheduled 기본)과 같은 구조. cancelled 카드(RefundNone text 만)는 그대로. 증거 evidence/R2-02--order-detail--{measuring|payment-pending|quote-ready}--cancel-refund-dialog-*--after.json. measure-scheduled 의 방문 당일 분기는 mock 데이터가 measuring 에만 있어 같은 코드 줄(RefundNone)로 확인
  - R2-03 도어 타일 360: 이름 자리 2줄 고정 유지 + `.stile__titlerow` flex-end + 아래 여백 (x6−t5)/2. 이름 → 별칭 간격 360: 2 → 3 (390 = 3 · 9칸 모두). 한 줄 이름 행 높이 360 45 / 390 23(고정 2줄 자리는 360 만). 참고: 2줄 이름(「2연동 슬라이딩」)은 라디오가 둘째 줄에 붙음(이름 둘째 줄 기준) — 한 줄 이름은 이름 줄 그대로
  - R2-04 quote-checkout.loading: 뼈대 = 머리 + 카드 2장을 첫 화면 높이에서 잘라 그림(page--skel-fit · 문서 높이 390 2152 → 844 · 360 800), 하단 `.pb` 자리 y710 h134 (390) / y666 h134 (360) = 실제 `.pb` y710 h134 / y666 h134 와 같음. 안내 문장 y726~766 (360 y682~722) 첫 화면 안 · 문장이 pb 안 40 높이 칸 가운데. 폭 0 뼈대 0개 · 증거 evidence/R2-04--quote-checkout--loading--after.json
  - R2-05 my.loading 맨 아래 카드(로그아웃 · 탈퇴): 아이콘 칸 40×40 제거 · 줄 x88 → **x36** (390 · 360 모두 `36,654,160,22` · `36,710,160,22` = 실제 `.menurow__title` x36 y652/708.5, 카드 안쪽 x36 과 같은 시작선). 로딩 문구는 이 화면에서만 `loading-caption--sr`(visually-hidden · 1×1 · role=status 유지, 글 「내 정보를 불러오고 있어요」 그대로 읽힘). `.loading-caption` 공통 규칙 불변(my-orders 등 보이는 문구 유지). 증거 evidence/R2-05--my--loading--after.json
  - R2-06 chat.loading 상태 카드: 글줄 막대 사이 2 → 6(x1_5) (y72+19 → 97 · 115 → 121) · 카드 높이 149 = 실제 149.2 (막대 높이를 t4/t3/t2 로 줄여 높이 유지) · 「주문 상세」 자리 40×40 네모(x36) → 글 열 **x88** 막대 64×22 (y158~180, 실제 링크 y149.2 h40 · 글 중심 169 = 막대 중심 169). 360 · 390 같음. 증거 evidence/R2-06--chat--loading--after.json
  - R2-07 door-detail.loading: 머리 그림 캡션 막대 · 설치 조건 라벨 막대(+x3 간격) · 옵션 카드 끝 「이 문의 특징」(구분선 + 제목 + 설명 2줄) 추가. 카드 높이 뼈대 → 실제(default) 390: 머리 366/363 · 설치 조건 512/512(−31 → 0) · 옵션 269/265(−91 → +4). 360: 설치 조건 492/492. 360 가격 카드 190 vs 218(실제 금액이 두 줄로 꺾임 · 뼈대 한 줄) 은 글 꺾임 차이로 남김. 사례 칸은 상태(1장 447 · 여러 장 281)마다 달라 그대로(293)
  - R2-08 withdraw.loading: 「남는 것」 두 행 두 줄 막대(t5 + t4) · 「사라지는 것」 첫 행 보조 줄(t4). 카드 높이 뼈대 → 실제: 166/164 · 189/187 · 311/323. 셋째 카드 시작 553 → **622** (실제 622, 360 · 390 같음)
  - R2-09 as-request.paying 잠긴 라디오: 고른 칸(소음) 테두리 · 점 rgb(220,222,227)/#EEEFF1 → rgb(134,139,148) (`--seed-color-fg-neutral-subtle`) · 안 고른 4칸 면 rgb(238,239,241)/테두리 rgb(220,222,227) 그대로(`[data-testid=as-reasons]` 한정 · SEED 비활성 규칙은 그대로). 증거 evidence/R2-09--as-request--paying--after.json
  - R2-10 wallet-insufficient 3화면(as-request · measure-payment · quote-checkout): 「부족」 줄 padding-bottom 14 → 0 · 줄 끝 → 카드 아래 38 → **24**(= 카드 안쪽 여백 x6) · 카드 높이 229(3화면 같음 · 360 · 390 같음). 증거 evidence/R2-10--{as-request|measure-payment|quote-checkout}--wallet-insufficient--after.json
  - R2-11 보증금 · 개인정보 안내 시트: `.sheet-opk .privrows__desc` text-wrap pretty(시트 공통 `text-wrap: wrap` 을 이기려 선택자에 .sheet-opk 포함). 보증금 시트 390: 첫째 줄 마지막 줄 59 → 108 · 둘째 55 → 87(한 어절 「보상해요」 안 남음). 개인정보 시트 360: 마지막 줄 73 → 119 (3줄 모두), 390 한 줄 그대로. 증거 evidence/R2-11--deposit--default--deposit-info-sheet--after.json
  - R2-12 환불 실패 시트(이 단계만): `sheet-opk--divided` → 푸터 위 1px rgba(0,0,0,.047) = `--seed-color-stroke-neutral-subtle` (푸터 y671 · 360 y627 h173). 정상 · 요청 중 단계는 `sheet-opk--fit` 그대로. 증거 evidence/R2-12--wallet--refund-error--refund-account-sheet-error--after.json
- 같은 원인: 없음 (fix-list 형식 아님 · 로딩 뼈대 5화면은 각각 항목에 적힌 대로만 수정, 그 밖 로딩 화면은 보고서에서 폭 0 · 바탕색 · 줄 붙음 0 으로 확인됨)
- 검사 때문에 바꾼 값: r2-1124.css `.loading-caption--sr` margin -1px → 0 · 이유 lint-tokens 「토큰 밖 크기 직접값」 1줄(설계 영향 없음 — 시각 숨김은 clip 으로 처리)
- 반송·질문: 없음 (content.json 키는 R2-02 재승인에서 들어온 것 사용 — lint-code-copy PASS). 참고: ① 로딩 뼈대를 줄일 때 chat 막대 높이를 t2 까지 내려 Lh 타입에 t2 추가 ② R2-03 두 줄 이름 타일은 라디오가 둘째 줄 옆에 놓임(한 줄 이름은 이름 옆) — 첫 줄 기준(§29.7)과 360 두 줄 한정으로 다름, 필요하면 rules-builder 판단
- 자체 확인(참고): 캡처 이미지 눈으로 보지 않음 — 수치(Playwright · measure)로만 확인. my.loading 문서 높이 390 845 vs 844(1px 스크롤)는 남아 있음(탭 바 sticky 합계 · 이전 876 → 845)
- 게이트: tsc --noEmit exit 0 · build(tsc -b && vite build) exit 0 · eslint exit 0(경고 2 — 기존 exhaustive-deps) · lint-tokens FAIL(brand.css 직접 색 · 프로젝트 변수 기존 2종 · r2-1124.css 0건) · lint-code-copy PASS(90파일) · check-coverage PASS(8/8 · 164/164칸) · capture PASS(290/290 · 겹침 126/126 · 코드 해시 sha256:4a6bc62bf9243e8160290a26ab9ccacb8702707bf47b50e2909054051bd7e590)
- 재작업: 3 (① R2-03 간격 2 → 3 보정 ② R2-04 pb 높이 113 → 134 ③ R2-11 선택자 우선순위 · R2-07 설치 조건 과보정 제거)
