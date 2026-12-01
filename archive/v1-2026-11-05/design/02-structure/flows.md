# 핵심 시나리오

## F1 · 로그인 없이 예상 가격대 확인 (prd: 핵심 과업 1 · 실측 의뢰)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | measure-request | default | 도어 종류 → 설치할 곳 → 대략 폭 → 기존 문 유무를 차례로 고른다 (모든 질문 "모르겠어요" 가능) | measure-request |
| 2 | measure-request | loading | 예상 가격대가 계산되는 것을 기다린다 (실패하면 error 에서 다시 시도) | measure-request |
| 3 | measure-request | estimate | 예상 가격대 결과를 확인한다 ([실측 예약하기]가 같은 화면에 있다) | - |

## F2 · 의뢰 제출 · 간편 가입 · 실측비 결제 (prd: 핵심 과업 2 · 실측 의뢰, 실측비 결제)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | measure-request | estimate | [실측 예약하기]를 누른다 | measure-request |
| 2 | measure-request | default | 주소(도로명 검색 · 상세 · 주거 형태)를 입력하고 [다음]을 누른다 (서비스 지역 밖이면 2a) | measure-request |
| 2a | measure-request | out-of-area | 지역 밖 안내를 본다. [지역 오픈 알림 받기]를 누르면 알림 신청 토스트(open-alert-toast)가 뜨고 흐름이 끝난다. [주소 다시 입력]을 누르면 주소 단계(2)로 돌아가 입력값이 유지된다 | - |
| 3 | measure-request | schedule | 희망 일시(날짜 + 오전/오후, 최대 3개)를 고르고 [다음]을 누른다 (당일 · 다음 날은 회색, 3개를 넘겨 고르면 안내) | measure-request |
| 4 | measure-request | default | 현장 사진 · 요청사항(선택)을 입력하고 [다음]을 누른다 | measure-request |
| 5 | measure-request | confirm | 입력 내용을 확인하고 [의뢰 제출]을 누른다 | measure-payment |
| 6 | measure-payment | default | 의뢰 요약 · 실측비 · 취소 규칙 · 미결제 30분 자동 취소 안내를 확인하고 [3만 원 결제하고 기사님 찾기]를 누른다 (로그인 전이면 가입 시트가 열린다) | measure-payment |
| 7 | measure-payment | default | 가입 시트에서 방식 선택(signup-method-sheet) → 약관(signup-terms-sheet, 처음엔 모두 비어 있음) → 문자 인증(sms-verify-sheet: 휴대폰 번호 입력 sms-phone-input → [인증번호 받기] sms-send-code → 인증번호 입력 정상 화면 sms-code-sheet(타이머 · 재요청이 보임) → 인증번호 입력 sms-code-input → [확인] sms-verify-submit) → 이름 확인(signup-name-sheet) 순서로 진행한다. 인증번호가 틀리거나 시간이 지나면 sms-verify-error 에서 다시 입력하거나 재요청한다. 이름 확인이 끝나면 시트가 닫히고 결제가 자동으로 이어진다 | measure-payment |
| 8 | measure-payment | loading | 결제 처리를 기다린다 | order-detail |
| 8a | measure-payment | error | 결제 실패 이유와 미결제 30분 자동 취소까지 남은 시간을 보고 [다시 결제하기]를 누른다 | measure-payment |
| 9 | order-detail | default | 결제 후 바로 주문 상세로 이동해 "기사님을 찾고 있어요"를 본다 | - |

## F3 · 주문 상태와 할 일 확인 (prd: 핵심 과업 3 · 주문 상세)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | order-detail | loading | 알림을 눌러 주문 상세를 연다 | order-detail |
| 2 | order-detail | payment-pending | 실측비 결제 대기 카드에서 [결제하기]를 누른다 (30분 지나면 자동 취소되어 closed) | measure-payment |
| 3 | order-detail | default | 기사 찾는 중 카드를 읽는다. 누를 행동 없음 — 기사 배정 알림을 기다린다 | order-detail |
| 4 | order-detail | measure-scheduled | 실측 일정 확정 카드에서 일정을 확인하고 필요하면 [기사님께 전화]를 누른다 | order-detail |
| 4a | order-detail | measuring | 실측 중 카드로 진행을 확인하고 필요하면 [기사님께 전화]를 누른다 | order-detail |
| 5 | order-detail | quote-ready | 견적 확인 대기 카드에서 [견적 확인하기]를 누른다 | quote-checkout |
| 6 | order-detail | production | 제품 준비 중 카드로 제작 상태를 확인한다 | order-detail |
| 6a | order-detail | schedule-confirmed | 확정된 시공 일시를 카드에서 확인한다 (누를 행동 없음) | order-detail |
| 6b | order-detail | in-progress | 시공 중 카드로 진행을 확인한다 (누를 행동 없음, 끝나면 완료 확인 대기로) | order-detail |
| 7 | order-detail | confirm-pending | 완료 확인 대기 카드에서 [완료 확인하기]를 누른다 | completion-review |
| 8 | order-detail | done | 시공 완료된 주문을 본다 | - |
| 9 | order-detail | closed | 취소됨 · 실측 종료 카드로 종료 이유와 환불 여부를 확인한다 | - |

### F3 예외 분기
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| E1 | order-detail | unassigned-24h | 미배정 24시간 알림을 눌러 연다. 주 버튼 [날짜 변경]을 누르면 change-date-sheet 에서 새 희망 일시를 고르고, 보조 버튼 [환불 요청]을 누르면 refund-confirm-dialog 에서 환불 금액을 확인하고 확정한다 | order-detail |
| E2 | order-detail | default | 날짜를 바꾸면 기사 찾는 중 카드로 돌아간다 | - |
| E3 | order-detail | closed | 환불을 확정하면 취소됨 카드(환불 안내)로 바뀐다 | - |
| E4 | order-detail | default | 하단 [주문 취소]를 누르면 지금 상태 기준 환불 금액을 cancel-refund-dialog 에서 먼저 보여 주고, 확정하면 closed 로 간다. 환불 기준은 상태마다 다르다 — 결제 전(payment-pending) 환불 없이 취소 · 기사 찾는 중(default, 실측비 결제 뒤 방문 전) 실측비 전액 환불 · 실측 일정 확정(measure-scheduled) 방문 전날까지 전액 환불, 당일 환불 없음 · 실측 중(measuring) 당일 취소 환불 없음 · 견적 확인 대기(quote-ready) 실측비 환불 없음 · 제작 중(production)과 시공 일정 확정(schedule-confirmed) 주문 제작 환불 제한. 같은 확인창이 default · payment-pending · measure-scheduled · measuring · quote-ready · production · schedule-confirmed 에서 열린다. 취소 버튼이 없는 목록: in-progress(시공이 이미 진행 중이라 [고객센터 문의]만 둔다) · done · confirm-pending · issue-reported · unassigned-24h · closed | order-detail |
| E5 | order-detail | issue-reported | 문제를 접수한 주문이 열리면 분쟁 중 배너와 자동 확인 기한 멈춤 표시를 본다 | - |

## F4 · 견적 확인 · 환불 제한 동의 · 시공 결제 (prd: 핵심 과업 4 · 견적 확인·시공 결제)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | order-detail | quote-ready | [견적 확인하기]를 누른다 | quote-checkout |
| 2 | quote-checkout | loading | 견적을 불러오는 것을 기다린다 (실패하면 error 에서 다시 시도) | quote-checkout |
| 3 | quote-checkout | default | 기한 · 실측 결과 · 금액 내역을 확인하고 환불 안내에 동의한 뒤 [○○○원 결제하기]를 누른다. 옵션을 바꾸면 3a | quote-checkout |
| 3a | quote-checkout | recalculating | 금액이 다시 계산되는 동안 결제 버튼이 잠긴다. 끝나면 default 로 돌아온다 | quote-checkout |
| 4 | quote-checkout | paying | 결제 처리를 기다린다 | order-detail |
| 4a | quote-checkout | pay-error | 결제 실패 이유를 보고 [다시 결제하기]를 누른다 (되풀이되면 4 로) | quote-checkout |
| 5 | order-detail | production | 시공 단계로 넘어간 주문 상태(제품 준비 중)를 확인한다 | - |
| 6 | quote-checkout | default | 진행하지 않으려면 [이번엔 진행하지 않을게요]를 눌러 decline-reason-sheet 에서 사유(가격 / 디자인 / 일정 / 기타)를 고른다 | order-detail |
| 7 | order-detail | closed | 실측 종료 카드로 종료 이유와 실측비 처리를 확인한다 | - |
| 8 | quote-checkout | expired | 만료된 견적 알림을 늦게 눌러 열면 기한이 지났다는 안내만 보고 [주문 상세로 돌아가기]를 누른다 | order-detail |
| 9 | order-detail | closed | 실측 종료 카드를 확인한다 | - |

## F5 · 완료 확인 · 문제 접수 · 후기 (prd: 핵심 과업 5 · 완료 확인·후기)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | order-detail | confirm-pending | "완료 확인 대기" 상태 카드에서 [완료 확인하기]를 누른다 | completion-review |
| 2 | completion-review | loading | 시공 전·후 사진을 불러오는 것을 기다린다 (실패하면 error 에서 다시 시도) | completion-review |
| 3 | completion-review | default | 시공 전·후 사진과 체크리스트를 보고 같은 크기의 [문제없어요, 완료 확인]을 누른다 | completion-review |
| 3a | completion-review | no-photos | 촬영 거부로 사진이 없으면 이유와 체크리스트를 보고 같은 두 버튼 중 하나를 누른다 (확인 → 4, 문제 → 3b) | completion-review |
| 3b | completion-review | default | [문제가 있어요]를 누르면 issue-report-sheet 에서 사유 · 사진 · 글을 남기고 제출한다. 접수 토스트(issue-reported-toast)가 뜨고 자동 확인 기한이 멈춘다 | order-detail |
| 3c | order-detail | issue-reported | 분쟁 중 배너와 기한 멈춤 표시를 본다 | - |
| 4 | completion-review | review | 별점 · 장점 태그를 고르고 [후기 등록]을 누른다 ([나중에 쓸게요]로 넘길 수 있다. 등록에 실패하면 입력값을 유지한 채 다시 시도를 안내) | order-detail |
| 5 | order-detail | done | 시공 완료된 주문으로 돌아와 후기를 썼다면 내 후기가 반영된 것을 본다 | - |
