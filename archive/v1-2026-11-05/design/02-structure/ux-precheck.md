# UX 사전 점검 (precheck)
- 대상: screens.json v2 · flows.md · 점검일 2026-11-05 · 회차 6
- 기준: PRD.md · design/01-research/analysis.md · guides/ux-principles.md (design/rules/ 에 UX 원칙 프로젝트 규칙 없음)
- 회차 2 메모: pc-08 은 사용자 결정(방법 1 — completion-review 주 행동을 collection [confirm-complete, report-issue], 이유 PRD 성공 기준 "두 버튼 같은 크기")대로 반영된 것을 확인했다.
- 회차 3 메모: pc-16 · pc-17 · pc-18 반영을 screens.json 에서 확인했다. 새 지적 없음.
- 회차 4 메모 (G2 승인 뒤 수정 재점검): 앞 회차 지적 pc-01 ~ pc-18 은 모두 resolved 를 유지한다 (수정으로 되돌아간 것 없음). 바뀐 세 곳을 확인했다.
  1) measure-payment 간편 가입 — `sms-verify-error` · `signup-name-sheet` 의 열기 단계에 `sms-phone-input` 입력 → `sms-send-code` 가 `sms-code-input` 앞에 들어갔고 flows F2-7 도 같은 순서다. PRD §4 "휴대폰 문자 인증" 순서와 맞다. 다만 인증번호 입력 단계(타이머 · 재요청)를 정상 상태로 여는 겹침 화면이 없어졌다 → pc-20.
  2) order-detail 취소 확인창 — payment-pending · measure-scheduled · quote-ready 에 dialog 가 더해졌고, 상태별 환불 기준이 purpose 와 flows E4 에 적혔다. PRD §4 "지금 상태 기준 환불 금액을 먼저 보여 준다" · 실측비 결제 화면 취소 규칙(방문 전날까지 전액 · 당일 환불 없음) · §8 `productionStarted` 와 어긋나지 않는다. 다만 새로 필수가 된 상태 중 취소 처리가 비어 있는 곳이 있다 → pc-19.
  3) measuring(single call-master · 사유 있음) · schedule-confirmed · in-progress(none · 사유 있음)가 required: true 로 바뀌었고 flows F3 4a · 6a · 6b 와 맞다. schedule-confirmed 사유의 "하단 공통 버튼" 표현은 PRD 하단 버튼 구성과 다르다 → pc-21.
- 회차 5 메모 (pc-19 · pc-20 · pc-21 반영 재점검): pc-01 ~ pc-18 은 resolved 유지 (되돌아간 것 없음). 바뀐 곳을 screens.json · flows.md 에서 확인했다.
  1) pc-19 — schedule-confirmed 에 `cancel-refund-dialog-schedule-confirmed`(click `cancel-order` · waitFor `cancel-refund-dialog`)가 더해지고 사유에 "주문 제작 환불 제한" 기준이 적혔다. measuring 에 `cancel-refund-dialog-measuring` 이 더해지고 "당일 취소 환불 없음" 기준이 적혔다 (PRD 실측비 취소 규칙 "당일 취소는 환불 없음"과 맞음). in-progress 는 [주문 취소] 없음 · [고객센터 문의]만 둔다는 사유가 적혔고, flows E4 의 확인창 목록 · "취소 버튼이 없는 목록"이 screens.json 과 같다 → resolved.
  2) pc-20 — measure-payment.default 에 `sms-code-sheet`(… `fill sms-phone-input` → `click sms-send-code` · waitFor `sms-code-sheet`)가 더해져 인증번호 입력 정상 화면(타이머 · 재요청)이 따로 캡처된다. flows F2-7 순서도 같다 → resolved.
  3) pc-21 — schedule-confirmed 사유가 "기사님께 전화는 기사 카드 안 보조 버튼"으로 PRD §4 구성 안 자리로 고쳐졌다 → resolved. (issue-reported 의 "고객센터 문의는 하단 공통 버튼"은 PRD 하단 [고객센터 문의]와 맞아 그대로 둔다)
  4) 새로 본 것 — 취소 확인창이 열리는 7개 상태 중 default(기사 찾는 중)만 환불 기준이 계약 어디에도 없다 → pc-22 (Minor).
- 회차 6 메모 (pc-22 반영 재점검): pc-01 ~ pc-21 은 resolved 유지 (되돌아간 것 없음). order-detail 의 상태 · 주 행동 · overlays 는 회차 5 와 같다 (취소 확인창 7개 · open.steps [click cancel-order] · waitFor cancel-refund-dialog 그대로).
  1) pc-22 — order-detail purpose 가 확인창이 열리는 7개 상태(default · payment-pending · measure-scheduled · measuring · quote-ready · production · schedule-confirmed)의 환불 기준을 한곳에 모았고, default(기사 찾는 중 · 실측비 결제 뒤 방문 전) = 실측비 전액 환불이 더해졌다. PRD 실측비 취소 규칙(방문 전날까지 전액)과 맞다. flows E4 도 같은 7개 기준 · 같은 상태 목록 · 취소 버튼 없는 목록(in-progress · done · confirm-pending · issue-reported · unassigned-24h · closed)을 적어 screens.json 과 어긋나지 않는다 → resolved.
  2) 새 지적 없음. (measuring · schedule-confirmed 사유의 기준도 purpose 목록과 같은 말이라 서로 부딪히지 않는다)
- 질문 답 (회차 4) — 취소 확인창 `waitFor` 가 모두 `cancel-refund-dialog` 로 같은 것: 계약 문제 아님. 겹침 화면 id(`cancel-refund-dialog` · `-payment-pending` · `-measure-scheduled` · `-quote-ready` · `-production`)는 화면 안에서 모두 다르고, 각자 다른 상태 주소(`?state=`)에서 열리므로 한 화면에 같은 testid 가 두 번 뜨지 않는다. 같은 컴포넌트 · 다른 내용(환불 금액)이라 testid 를 같게 두는 쪽이 맞다 (이미 쓰는 선례: `issue-report-sheet-no-photos` → `issue-report-sheet`). 캡처 파일 이름은 overlay id 로 갈리므로 겹치지 않는다. 상태마다 확인창 문구 · 금액이 달라야 하는 것은 P3 content · P5 검수에서 본다.

## 지적
| id | 화면.상태 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 상태 |
|---|---|---|---|---|---|---|
| pc-01 | order-detail.default | Critical | prd · pyramid-2 · usability:정확성 · usability:예측가능성 | 필수 상태가 default 하나뿐이다. PRD §8 진행 상태는 10개 + 끝난 상태 2개이고, §4 는 상태 카드 주 버튼이 상태마다 다르다고 적는다. flows 가 같은 default 를 여러 뜻으로 쓰고 single 주 행동 하나가 두 화면으로 갈 수 없었다 | 대표 진행 상태를 필수 상태로 나눈다 | resolved |
| pc-02 | order-detail.default | Major | prd · pyramid-2 · usability:오류회복성 · usability:변화제시성 | 예외 배너(일정 변경 요청 · 환불 진행 중 · 분쟁 중)와 "미배정 24시간 → 날짜 변경 또는 환불 선택"이 상태로 한 칸도 없었다 | `unassigned-24h` · `issue-reported` 를 필수로 더하고 나머지는 필수/제외 사유를 적는다 | resolved |
| pc-03 | measure-request.default | Major | prd · pyramid-3 · law:목표 구배 효과 · ref:chabot | 9단계가 default 한 상태에 들어 있고 예상 가격대 결과 · 희망 일시 · 확인 단계가 따로 검수되지 않았다 | `estimate` · `schedule` · `confirm` 을 필수 상태로 나눈다 | resolved |
| pc-04 | measure-request.out-of-area | Major | usability:오류회복성 · prd | 지역 밖에서 주소를 고칠 길과 알림 신청 뒤 결과가 없었다 | `edit-address` 보조 행동 · `open-alert-toast` · flows 분기 행 | resolved |
| pc-05 | measure-payment.default.signup-sheet | Major | prd · usability:오류감지성 · usability:오류회복성 · ref:imbank · ref:toss | 간편 가입 4단계가 overlay 하나에 묶이고 인증 오류 상태가 없었다 | 단계별 overlay 로 나눈다 | resolved |
| pc-06 | quote-checkout.default | Major | pyramid-2 · usability:오류회복성 · usability:일반화 가능성 · prd | 시공 대금 결제의 처리 중 · 실패 상태가 없었다 | `paying` · `pay-error` 와 flows F4 실패 분기 | resolved |
| pc-07 | quote-checkout.default | Major | prd · usability:정확성 · ref:coupang | 7일 만료 견적 상태와 거절 뒤 행선지가 없었다 | `expired` · purpose 에 기한 · flows 에 `order-detail.closed` | resolved |
| pc-08 | completion-review.default | Major | prd · usability:사전방지성 · ref:coupang · ref:karrot · ui-detail:F | single `confirm-complete` 가 PRD "두 버튼 같은 크기" 성공 기준과 부딪혔다 | collection [`confirm-complete`, `report-issue`] + PRD 성공 기준 사유 (사용자 결정 방법 1) | resolved |
| pc-09 | completion-review.default.issue-report-sheet | Major | prd · law:피크엔드 법칙 · usability:변화제시성 | 문제 접수 뒤 결과 · 행선지가 없었다 | `issue-reported-toast` + flows 3b → `order-detail.issue-reported` | resolved |
| pc-10 | completion-review.empty | Major | prd · usability:정확성 · ref:miso | empty 제외 사유가 PRD 예외 표시 `촬영 거부` 와 어긋났다 | `no-photos` 필수 상태 | resolved |
| pc-11 | measure-payment.default | Minor | usability:예측가능성 · law:작업 기억 | 가입 뒤 결제가 이어지는지 flows 에 없었다 | flows F2-7 "시트가 닫히고 결제가 자동으로 이어진다" | resolved |
| pc-12 | measure-payment.error | Minor | prd · ref:coupang | 실측비 결제 실패 화면에 30분 자동 취소 안내 자리가 없었다 | error reason · flows F2-8a 에 남은 시간 | resolved |
| pc-13 | measure-request.default | Minor | usability:사전방지성 · usability:반응성 · llm-inferred | 희망 일시 초과 선택 피드백 · 사진 업로드 실패가 없었다 | purpose 에 3개 초과 안내 · `photo-upload-error` 선택 상태 + 사유 | resolved |
| pc-14 | quote-checkout.default | Minor | prd · usability:반응성 · law:도허티 임계 | 옵션 변경 재계산 중 표시 · 버튼 잠금이 없었다 | `recalculating` 필수 상태 | resolved |
| pc-15 | completion-review.review | Minor | usability:반응성 · usability:변화제시성 · ref:baemin | 후기 등록 실패 · 반영 표시 자리가 없었다 | `review-error` 선택 상태 + 사유 · `order-detail.done` 에 후기 반영 · flows F5-5 | resolved |
| pc-16 | order-detail.default | Major | prd · usability:사전방지성 · usability:정확성 | flows F3 E4 와 `refund-in-progress` 제외 사유가 `cancel-refund-dialog` 를 쓰는데 screens.json 어느 상태의 `overlays` 에도 없었다 | `cancel-refund-dialog` 를 [주문 취소] 버튼이 있는 대표 상태의 `overlays` 에 적는다 | resolved |
| pc-17 | order-detail.production | Minor | prd · usability:정확성 · usability:예측가능성 | PRD §8 진행 상태 중 `실측 중` · `시공 일정 확정` · `시공 중` 이 필수 상태도 제외 사유도 없었다 | 따르는 상태를 사유에 적는다 (회차 4 에서 required: true 로 바뀜 — 사용자 승인 수정) | resolved |
| pc-18 | completion-review.default | Minor | prd · usability:변화제시성 | PRD §4 자동 완료 기한 표시와 §8 "완료 확인 7일 → 자동 확인"이 purpose 에 없었다 | completion-review purpose 에 자동 확인 기한 표시를 적는다 | resolved |
| pc-19 | order-detail.schedule-confirmed · order-detail.in-progress · order-detail.measuring | Major | prd · usability:사전방지성 · usability:정확성 · usability:예측가능성 | 새로 필수가 된 세 상태에 [주문 취소] 처리가 계약에 없다. PRD §4 주문 상세 구성은 상태와 상관없이 맨 아래에 [주문 취소] [고객센터 문의]를 두고 "지금 상태 기준 환불 금액을 먼저 보여 준다"고 하며, §8 시공 대금 `productionStarted` 는 "제작 시작 여부에 따라 환불 기준이 바뀐다" — 제작 시작 뒤 취소를 전제로 한다. 그런데 (1) schedule-confirmed 는 production 과 같은 카드 구성이라고 적었으면서 production 에 있는 취소 확인창이 없고, (2) in-progress · measuring 도 확인창이 없으며, (3) flows E4 의 "취소 버튼이 없다" 목록(done · confirm-pending · issue-reported · unassigned-24h)에도 세 상태가 빠져 있다. 그래서 이 세 화면에 [주문 취소]가 보이는지 · 누르면 어떤 환불 기준을 보여 주는지 계약에서 알 수 없다. 버튼이 보이면 돈이 오가는 되돌리기 어려운 행동의 확인 단계가 캡처 · 검수에서 빠진다 | 상태마다 하나를 정해 screens.json 과 flows E4 에 같게 적는다. 권장: schedule-confirmed 는 취소 허용 — `cancel-refund-dialog-schedule-confirmed`(kind dialog · steps [{ click: `cancel-order` }] · waitFor `cancel-refund-dialog`)를 더하고 환불 기준은 production 과 같은 "주문 제작 환불 제한"으로 purpose 에 적는다. measuring 은 방문 당일이라 "당일 취소 환불 없음" 기준으로 확인창을 더하거나, 취소 버튼을 두지 않는다면 그 이유를 적는다. in-progress 는 시공 중이라 취소 대신 [고객센터 문의]만 두는 쪽이 자연스럽다 — 그렇다면 E4 "취소 버튼이 없다" 목록에 넣고 상태 사유에 이유를 적는다 | resolved |
| pc-20 | measure-payment.default.sms-verify-sheet | Minor | ref:imbank · usability:반응성 · usability:변화제시성 | 휴대폰 번호 단계가 들어오면서 `sms-verify-sheet` 는 `terms-next` 직후(번호 입력 화면)에서 캡처되고, 인증번호 입력 화면(타이머 · [재요청] · "인증문자가 안 와요", analysis ux-11 · cmp-06 의 핵심 구성)을 정상 상태로 여는 겹침 화면이 없다. 이 화면은 `sms-verify-error` 캡처에서 오류가 겹친 모습으로만 보인다 | `sms-code-sheet`(kind sheet · steps … `fill sms-phone-input` → `click sms-send-code` · waitFor `sms-code-input`) 같은 겹침 화면을 더해 인증번호 입력 단계를 따로 캡처한다. 또는 `sms-verify-sheet` 의 열기 단계를 `sms-send-code` 까지 늘리고 번호 입력 단계는 flows 로만 둔다 | resolved |
| pc-21 | order-detail.schedule-confirmed | Minor | prd · usability:일관성 | 사유가 "기사님께 전화는 하단 공통 버튼"이라고 적는다. PRD §4 하단 버튼은 [주문 취소] [고객센터 문의] 두 개이고 기사 연락은 "기사 카드(배정 후)" 자리다. measure-scheduled · measuring 에서는 같은 `call-master` 가 상태 카드 주 버튼이라, schedule-confirmed 에서 같은 행동이 어디로 옮겨 가는지 구현자가 헷갈릴 수 있다 | "기사님께 전화는 기사 카드 안 보조 버튼"처럼 PRD 구성 안 자리로 고쳐 적는다 (in-progress 도 같은 기준이면 함께) | resolved |
| pc-22 | order-detail.default.cancel-refund-dialog | Minor | prd · usability:정확성 · usability:예측가능성 | [주문 취소] 확인창이 열리는 7개 상태 중 default(기사 찾는 중 — 실측비 결제 뒤 · 방문 전)만 환불 기준이 없다. order-detail purpose 는 payment-pending · measure-scheduled · quote-ready · production 네 상태 기준만 적고, measuring · schedule-confirmed 기준은 각 상태 사유에, flows E4 도 default 를 뺀 6개 상태 기준만 적는다. PRD §4 실측비 취소 규칙(방문 전날까지 전액 환불)으로 미루어 볼 수는 있지만, 확인창이 "지금 상태 기준 환불 금액을 먼저 보여 준다"는 것을 문구 · 목업 데이터로 만들 때 이 칸의 금액을 정할 근거가 계약에 없다 | purpose 와 flows E4 에 "기사 찾는 중(default) — 실측비 전액 환불"처럼 default 기준을 더하고, 흩어진 measuring · schedule-confirmed 기준도 purpose 목록에 모아 7개 상태 기준을 한곳에 둔다 | resolved |

## 레퍼런스 부족 7영역 — 구조 판단 근거 점검 (회차 6)
| # | 영역 | 계약에 쓴 근거 | 판단 | 관련 지적 |
|---|---|---|---|---|
| 1 | 단계형 요청서 | ux-07 · ux-15 · prd | estimate · schedule · confirm 이 상태로 나뉘어 검수 가능 | pc-03 (resolved) |
| 2 | 견적 금액 내역 | cmp-02 · vis-03 · prd | recalculating 으로 재계산 중 잠금이 계약됨 | pc-14 (resolved) |
| 3 | 사진 첨부 | vis-07 | 업로드 실패는 선택 상태 + 사유로 정리 | pc-13 (resolved) |
| 4 | 진행 표시 · 대기 상태 | prd · llm-inferred | 진행 상태 10칸 모두 필수 상태로 계약됨. 상태마다 취소 확인창 또는 취소 없음 사유가 정해짐. 확인창 7개 상태의 환불 기준이 purpose · flows E4 한곳에 모임 | pc-01 · pc-02 · pc-17 · pc-19 · pc-22 (resolved) |
| 5 | 완료 확인 · 문제 신고 | ux-03 · ux-04 · prd | 두 버튼 collection · 접수 토스트 · no-photos · 7일 자동 완료 기한 표시 계약됨 | pc-08 · pc-09 · pc-10 · pc-18 (resolved) |
| 6 | 인증 오류 | ux-11 · cmp-06 | sms-verify-sheet(번호 입력) · sms-code-sheet(인증번호 입력 · 타이머 · 재요청) · sms-verify-error 가 따로 계약됨 | pc-05 · pc-20 (resolved) |
| 7 | 희망 일시 복수 선택 | cmp-10 | schedule 상태로 분리 · 3개 초과 안내 purpose 에 적힘 | pc-03 · pc-13 (resolved) |

## 요약
- Critical 1 · Major 11 · Minor 10 (미해결 Critical 0 · 미해결 Major 0 · 미해결 Minor 0)
- 판정: PASS — 미해결 Critical 0
- 회차 6: pc-22 resolved, 앞 지적 21개 resolved 유지. 새 지적 없음 — 미해결 지적 0.
