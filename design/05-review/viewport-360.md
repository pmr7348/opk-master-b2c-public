# 참고 검수 — 작은 화면 360×640 (게이트 밖)
- 대상: 코디네이터 캡처 132장 (360×640 · deviceScaleFactor 2 · 첫 화면만) · 검수일 2026-11-12
- 입력: `<사용자 폴더>/AppData/Local/Temp/claude/25a7ab59529e354e/1c13380a-a9f1-49f4-880d-249c258dcae2/scratchpad/v360/` (index.json: overflowX 전부 false)
- 정식 판정(review.json 라운드 36 PASS)과 별개다. 이 파일은 판정을 바꾸지 않는다.
- 수치는 measure 를 돌리지 않았으므로 적지 않는다 (위치·상대 표현만).

## 요약
- 본 화면 14개 / 21개 (대표 상태 위주 33장 열람)
- 문제 없음 7개 · 조정 권장 7개 (Critical 0 · Major 1 · Minor 8)
- 가로 넘침 0. 하단 고정 주 행동 버튼은 sticky 를 쓰는 모든 화면에서 첫 화면에 보인다.
- 돈 안내: measure-request.confirm 의 실측비 블록은 첫 화면 밖 — §22.2 허용(결제 화면에서 다시 보임)이라 정상. measure-payment.default 실측비 30,000원 · quote-checkout 총액·견적 기한 · as-request.out-of-warranty 방문비(버튼 문구) · order-detail.payment-pending 실측비·25분 기한은 모두 첫 화면 안.

## 화면별
| 화면.상태 | 문제 | 심각도 | 근거 태그 | 근거 파일 | 제안 | 담당 |
|---|---|---|---|---|---|---|
| my.default | 메뉴 라벨 "품질보증금"이 "품질보증 / 금"으로 단어 중간에서 줄바꿈된다 (오른쪽 값 "302,000원 보관 중"이 자리를 차지) | Major | ui-detail:G | my--default.png | 라벨 줄바꿈 금지(keep-all · nowrap) · 값 쪽을 줄이거나 값을 라벨 아래 줄로 내림 | prototype-builder |
| login-start.default · existing-member | 큰 그림 때문에 네 번째 로그인 수단 "휴대폰 번호로 계속하기"가 첫 화면 아래 끝에 잘려 보인다 (소셜 계정 없는 사용자는 스크롤해야 찾음) | Minor | usability:효율성 · law:피츠 | login-start--default.png · login-start--existing-member.png | 낮은 높이에서는 error 상태처럼 그림을 작게(같은 컴포넌트 재사용) | prototype-builder |
| measure-request.step-width | 설명 그림 카드가 커서 선택지가 첫 줄("1.2m 이하")만 하단 고정 영역 뒤로 살짝 보인다 — 다음 버튼은 비활성 | Minor | ui-detail:M · law:밀러 | measure-request--step-width.png | 낮은 높이에서 그림 카드 높이를 줄이거나 보조 문구 두 줄을 한 줄로 | prototype-builder |
| measure-request.schedule | 달력이 셋째 주에서 잘려 고를 수 있는 날짜는 14일 하나만 첫 화면에 보인다 | Minor | ui-detail:M | measure-request--schedule.png | 낮은 높이에서 제목 위 여백·보조 문구를 줄여 달력을 올림 | prototype-builder |
| quote-checkout.default | 주 행동이 비활성("환불 제한 안내에 동의하면 결제할 수 있어요")인데 동의 체크는 첫 화면 한참 아래(scrollHeight 2663)에 있다. 안내 문구가 있어 막히지는 않음 | Minor | usability:효율성 · ui-detail:L | quote-checkout--default.png | 안내 문구를 누르면 동의 영역으로 스크롤되게 하거나 "아래에서 동의" 를 문구에 포함 (문구 변경 시 ux-writer) | prototype-builder |
| quote-checkout.wallet-insufficient · measure-payment.wallet-insufficient | 하단 고정 영역(안내 + 충전 버튼 + 비활성 결제 버튼)이 첫 화면 아래쪽 약 1/4을 덮어 본문이 짧다. quote-checkout 은 상단 경고와 견적 기한 띠가 기한을 두 번 말해 결제 수단 카드가 고정 영역에 가려진다 | Minor | ui-detail:M · law:밀러 | quote-checkout--wallet-insufficient.png · measure-payment--wallet-insufficient.png | 낮은 높이에서 비활성 결제 버튼을 숨기거나 안내 줄을 빼 고정 영역을 한 버튼으로 / 상단 경고와 기한 띠 중 하나로 합침 | prototype-builder |
| order-detail.done | 인라인 "후기 남기기" 버튼이 첫 화면 아래 끝에서 반쯤 잘린다 (sticky 아님) | Minor | ui-detail:F | order-detail--done.png | 별점 카드를 한 칸 위로(보증 카드와 순서 교체 검토) 또는 하단 고정 | prototype-builder |
| completion-review.default | 첫 화면에 주 행동(완료 확인 · 문제 신고, collection)이 보이지 않는다 — 기한 띠와 사진 4장이 첫 화면을 채움. 사진을 먼저 보게 하는 의도로 볼 수 있고 기한 안내는 첫 화면에 있음 | Minor | usability:효율성 | completion-review--default.png | 낮은 높이에서 사진을 가로 스크롤 한 줄로 줄이거나 두 버튼을 하단 고정(같은 크기 유지 — ux-03) | prototype-builder |

## 정상 확인한 화면 (첫 화면 기준)
- measure-request: default · door-picked · step-place · step-existing · step-address · step-extra · estimate · estimate-unsure · confirm(실측비 블록 밖 — §22.2 허용) · out-of-area
- measure-payment: default (25분 기한 · 실측비 30,000원 · 주 행동 모두 첫 화면 안)
- quote-checkout: expired
- order-detail: schedule-pick · schedule-confirmed(주 행동 "일정 바꾸기" 링크 첫 화면 안 · 2일 전 기한 보임) · production(전액 취소 기한 첫 화면 안) · quote-ready · confirm-pending · payment-pending · done-review-pending
- home: default · logged-out
- onboarding: default
- login-start: error (다시 시도 버튼 첫 화면 안)
- as-request: default · out-of-warranty (방문비 50,000원 버튼 문구에 보임)
- issue-result: default
- wallet: default
- withdraw: default
- chat: default
- my: (위 품질보증금 줄바꿈 외에는 정상)

## 보지 못한 것
- 열지 않은 화면: case-list · deposit · masked-call · my-orders · notification-settings · profile-edit · splash (전부 상태)
- 본 화면의 나머지 상태 약 99장 (예: order-detail 의 default · measuring · in-progress · cancelled · closed · as-requested · issue-reported · schedule-change-requested · unassigned-24h, home.multiple · no-order · error, onboarding.page-2 · page-3, quote-checkout.error · pay-error, measure-payment 의 name-* · existing-member, wallet 의 환불·충전 상태 등) — 대표 상태와 같은 레이아웃이라 같은 결과로 추정, 직접 확인 안 함
- 끝나지 않는 로딩 상태 20개 (index.json 실패 목록: *.loading · quote-checkout.paying · recalculating · as-request.paying) — 캡처 없음
- 겹침 화면(시트 · 다이얼로그 · 토스트) — 이번 캡처에 없음. 360×640 에서 시트 높이·버튼 가림은 미확인
- 첫 화면 아래(스크롤 뒤) 내용 · 키보드가 올라온 입력 상태(step-address · step-extra · chat)
- 수치(크기·대비) — measure 미실행

## 추적 메모 — 라운드 36 구현(§23) 뒤 (2026-11-12 · 게이트 밖 · review.json 지적 아님)
- 근거: build-log 라운드 36 의 360×640 확인(빌더 임시 스크립트 측정 · evidence 파일 아님 · 코드 해시 sha256:f7318083…f1c7). 이 검수에서 360 화면을 다시 열거나 재지 않았다.
- 해소로 보고된 것(빌더 확인): my.default 품질보증금 줄바꿈 · login-start 네 번째 방식 버튼 · measure-request.schedule 달력 · quote-checkout.default 동의 카드 이동(힌트 누름) · measure-payment.wallet-insufficient · order-detail.done [후기 남기기] · completion-review 주 행동
- 남은 미충족 2건 (rules-builder 규칙 필요 — §23.3 · §23.6):
  1. measure-request.step-width — 첫 화면에 선택지 1개만 온전, 둘째 선택지는 하단 영역 아래로 걸침. 둘째까지 넣으려면 qhead(제목 2줄 + 기준 글 2줄) · 보조 두 줄 · 선택지 높이 중 하나를 줄여야 함
  2. quote-checkout.wallet-insufficient — 결제 수단 카드의 부족 금액 줄이 하단 충전 영역에 일부(빌더 보고 약 40) 가려짐. 총액 hero 와 기한 설명 2줄이 큼
- 정식 판정은 review.json 라운드 37(390×844) — 위 2건은 판정에 넣지 않았다.
