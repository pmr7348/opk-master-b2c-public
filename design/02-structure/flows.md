# 핵심 시나리오

## F1 · 로그인 없이 예상 가격대 확인 — 구조 먼저 (prd: 핵심 과업 1 · 실측 의뢰 · 구조 먼저 개정 2026-11-13 · 진입 A)
> 홈 [우리 집 중문 가격 알아보기] · login-start 의 로그인 없이 가격부터 보기로 들어온다. 도어 타일 진입은 F20(진입 B). 진행 표시는 두 구간이다(v13). 가격 알아보기 구간은 '6단계 중 N단계'(설치할 곳 · 폭 · 옆벽 · 천장 · 도어 종류 · 기존 문, 벽 공사 질문은 꼬리 질문이라 칸에 넣지 않음), 예상 가격 결과는 막대 없음(구간 끝), 실측 예약 구간은 '실측 예약 · 3단계 중 N단계'(주소 · 희망 일정 · 현장 사진·요청사항, 3칸 막대 · 진입 A/B 같음). 도중에 나가려면 앱 바 오른쪽 닫기(✕)를 쓴다(F21).

| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | measure-request | default | 설치할 곳을 고른다 (모르겠어요 가능. 1/6) | measure-request |
| 1a | measure-request | step-width | 폭 재는 법 그림(양쪽 벽, 문틀이 있으면 안쪽 사이 가로 길이)과 구간별 기준 글(예: 1.2~2m · 아파트 현관에 많아요)을 보고 대략 폭을 고른다 (모르겠어요 가능. 2/6) | measure-request |
| 1b | measure-request | step-sidewall | 옆벽을 그림 선택지(양쪽 다 있어요 / 한쪽만 있어요 / 거의 없어요 / 모르겠어요)로 고른다. 길이를 mm 로 묻지 않는다 (3/6) — 판정 규칙 Q-09 확인 필요(가) | measure-request |
| 1c | measure-request | step-ceiling | 천장을 고른다(평평한 석고 / 콘크리트·목재 / 우물천장·몰딩 / 모르겠어요). 이 답은 문 추천이 아니라 예상 가격의 '추가 작업' 안내를 정한다 (4/6) — Q-09 확인 필요(가) | measure-request |
| 1d | measure-request | step-wallwork | [조건부 — 옆벽 '거의 없어요'일 때만] 벽 공사가 가능한지 고른다(가능해요 / 어려워요 / 모르겠어요). 포켓 판정용이며 진행 표시는 4/6 그대로 — Q-09 확인 필요(가). 다른 옆벽 답이면 이 단계 없이 1e | measure-request |
| 1e | measure-request | door-recommended | 앞 답에 맞춰 설치 가능한 문에 '추천' 배지, 어려운 문은 회색 + 이유 한 줄로 보인다. 어려운 문도 고를 수 있고(고르면 '실측 때 확인해요' 안내) 모르겠어요를 유지한다. 옆벽을 모르겠어요로 답했으면 배지 없이 모든 문이 열려 있고 '실측 때 확인해요'. 카드 순서는 추천 → 실측 확인(배지 없음) → 회색(어려움) → 모르겠어요, 같은 무리 안은 기존 순서. 하나를 고르면 1f (5/6) — Q-09 확인 필요(가) | measure-request |
| 1f | measure-request | door-picked | 고른 문 카드가 채워지고 [다음]이 눌린다. 보조 [이 문 사례 보기 ›]는 F19. [다음]을 누른다 | measure-request |
| 1g | measure-request | step-existing | 기존 문 유무를 고른다 (모르겠어요 가능. 6/6) | measure-request |
| 2 | measure-request | loading | 예상 가격대가 계산되는 것을 기다린다 (실패하면 error 에서 다시 시도) | measure-request |
| 3 | measure-request | estimate | (진행 막대 없음 · 가격 구간의 끝) 예상 가격대 결과와 포함 범위(제품 + 시공비 + 부가세, 철거 · 전기 등은 실측 뒤 별도)를 확인한다. 천장이 석고 · 우물천장 · 몰딩이면 '추가 작업이 생길 수 있어요' 한 줄(extra-work-note)이 가격 아래에 붙는다. [실측 예약하기] 바로 위 실측비 안내(3만 원 · 예약 때 결제 · 취소 규칙 · 시공하면 차감 · 견적 받고 진행하지 않으면 환불 없음)를 읽는다. 종류 · 폭 · 기존 문에 '모르겠어요'가 있었으면 3a. 어려운 문을 그대로 골랐으면(회색 문 · 사례에서 가져온 문) 진입 B 와 같이 '실측 때 설치 가능 여부를 먼저 확인해요' 한 줄(door-check-note)도 붙는다 | - |
| 3a | measure-request | estimate-unsure | 종류 · 폭 · 기존 문 중 '모르겠어요'가 있어 가격대가 전체 범위로 넓어졌을 때만 "○○을 모르셔서 가격대가 넓어요. 실측하면 정확해져요"를 읽는다. 옆벽 · 천장 · 벽 공사만 모르겠어요면 이 상태가 아니라 3(estimate)에서 가격대는 그대로이고 "○○은 실측 때 설치 방법을 확인해요" 한 줄(install-check-note)만 더 읽는다. 같은 [실측 예약하기]가 있다 | - |

## F2 · 의뢰 제출 · 간편 가입 · 실측비 결제 (prd: 핵심 과업 2 · 실측 의뢰, 실측비 결제)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | measure-request | estimate | [실측 예약하기]를 누른다 | measure-request |
| 2 | measure-request | step-address | [실측 예약 · 3단계 중 1단계] 주소(도로명 검색 · 상세 · 주거 형태)를 입력하고 [다음]을 누른다 (서비스 지역 밖이면 2a) | measure-request |
| 2a | measure-request | out-of-area | 지역 밖 안내를 본다. [지역 오픈 알림 받기]를 누르면 알림 신청 토스트(open-alert-toast)가 뜨고 2b 로 바뀐다. [주소 다시 입력]을 누르면 주소 단계(2)로 돌아가 입력값이 유지된다 | measure-request |
| 2b | measure-request | out-of-area-applied | 알림 신청을 마친 표시(진녹 체크 + 한 줄 안내)를 보고, 주 행동 [주소 다시 입력]으로 주소 단계(2)로 돌아간다 (막힌 회색 버튼으로 끝나지 않는다) | measure-request |
| 3 | measure-request | schedule | [실측 예약 · 3단계 중 2단계] 희망 일시(날짜 + 오전/오후, 최대 3개)를 고르고 [다음]을 누른다 (당일 · 다음 날은 회색, 3개를 넘겨 고르면 안내) | measure-request |
| 4 | measure-request | step-extra | [실측 예약 · 3단계 중 3단계] 현장 사진 · 요청사항(선택)을 입력하고 [다음]을 누른다 | measure-request |
| 5 | measure-request | confirm | (진행 막대 없음) 입력 내용을 확인하고 [의뢰 제출]을 누른다 | measure-payment |
| 6 | measure-payment | default | 의뢰 요약(희망 일시 · 예상 가격대 포함) · 실측비를 왜 먼저 내는지 한 줄 · 취소 · 환불 '언제 · 얼마' 표(기사 배정 전 전액 환불 · 방문 전날까지 전액 환불 · 방문 당일과 견적 거절 뒤는 환불 없음) · 실측비 · 취소 규칙 · 미결제 30분 자동 취소 안내를 확인하고 [3만 원 결제하고 기사님 찾기]를 누른다 (로그인 전이면 가입 시트가 열린다) | measure-payment |
| 7 | measure-payment | default | 방식 시트(login-method-sheet)에서 방식을 고른다. **휴대폰(login-phone)**: 번호 · 문자 인증을 약관보다 먼저 한다 (PRD §4 와 다른 해석 — 사용자 결정 2026-11-06) — 문자 인증(sms-verify-sheet: 번호 입력 sms-phone-input → [인증번호 받기] 바로 위 최소 동의 한 줄 "인증을 위한 번호 이용 동의"(sms-phone-consent, 체크 전에는 [인증번호 받기]가 회색) → [인증번호 받기] sms-send-code → sms-code-sheet(타이머 · 재요청) → 인증번호 sms-code-input → [확인] sms-verify-submit). 틀리거나 시간이 지나면 sms-verify-error 에서 다시 입력하거나 재요청한다. 인증 직후 가입한 번호인지 판정한다. 신규면 약관(signup-terms-sheet, 처음엔 모두 비어 있음) → 이름 확인(signup-name-sheet, 이름 직접 입력) 으로 간다. **소셜(login-kakao · login-naver · login-apple)**: 소셜 인증 직후 연결된 계정인지 판정한다. 신규면 약관 → 문자 인증 → 이름 확인(이름은 미리 채워짐) 순서다. 단계 표시(signup-step-indicator)는 소셜 신규 3단계(약관 · 문자 인증 · 이름 확인), 휴대폰은 문자 인증 단계에서 단계 수 없이 "휴대폰 인증"만 보이고(판정 전이라 신규 · 기존 같은 모습) 신규로 판정된 뒤 약관 2/3 · 이름 확인 3/3. 이름 확인이 끝나면 시트가 닫히고 결제가 자동으로 이어진다 | measure-payment |
| 7a | measure-payment | existing-member | 이미 가입한 사람이면(소셜 = 소셜 인증 직후, 휴대폰 = 문자 인증 직후 판정) 약관 · 이름을 건너뛴다. 소셜은 문자 인증 1단계만, 휴대폰은 인증이 곧 끝이다. 단계 표시는 소셜 기존 가입자만 "인증 1/1", 휴대폰은 판정 전 "휴대폰 인증"만 보이고 인증 직후 끝난다. 인증이 끝나면 시트가 닫히고 이름 확인 없이 결제가 바로 자동으로 이어진다 | measure-payment |
| 7d | measure-payment | default | 소셜 신규가 문자 인증을 끝냈는데 그 번호가 이미 다른 계정이면, 이름 확인 없이(약관은 이미 받음) account-linked-sheet("이미 가입한 번호예요 · 카카오를 연결했어요" — 고른 방식 이름이 들어가며 단계 표시는 없다)를 보고 [계속하기](account-linked-continue)를 누른다. 시트가 닫히고 결제가 자동으로 이어진다 | measure-payment |
| 7b | measure-payment | name-saving | 이름 확인 [시작하기](name-confirm-start)를 누르면 버튼이 진행 표시(name-save-progress)로 바뀌고 잠긴다 (눌렀는데 반응이 없는 상태 없음) | measure-payment |
| 7c | measure-payment | name-save-error | 저장이 실패하면 시트 안 오류 한 줄(name-save-error)을 보고 [다시 시도](name-save-retry)를 누른다. 시트는 닫히지 않고 이름이 유지된다. 저장에 성공하면 결제가 자동으로 이어진다 | measure-payment |
| 8 | measure-payment | loading | 결제 처리를 기다린다 | order-detail |
| 8a | measure-payment | error | 결제 실패 이유와 "청구된 금액은 없어요", 미결제 30분 자동 취소까지 남은 시간을 보고 [다시 결제하기]를 누른다. 카드가 안 되면 보조 [다른 결제 수단으로 결제](pay-other-method)로 결제 수단 시트(payment-method-sheet)를 열어 지갑 등 다른 수단을 고른다 | measure-payment |
| 9 | order-detail | default | 결제 후 바로 주문 상세로 이동해(결제 화면은 기록에서 교체 — 뒤로 가기는 결제 화면이 아니라 홈) "기사님을 찾고 있어요"와 안내(앱을 닫아도 됨 · 배정되면 알림 · 보통 하루 안에 배정, 가 값)를 읽는다. 알림이 꺼져 있으면 9a | home |
| 9a | order-detail | default-notif-off | "배정 알림을 받으려면 알림을 켜 주세요" 줄에서 [알림 켜기]를 누르면 알림이 켜져 default 로 돌아온다. 나가려면 [홈으로] | home |

## F3 · 주문 상태와 할 일 확인 (prd: 핵심 과업 3 · 주문 상세)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | order-detail | loading | 알림을 눌러 주문 상세를 연다 | order-detail |
| 2 | order-detail | payment-pending | 실측비 결제 대기 카드에서 [결제하기]를 누른다 (30분 지나면 자동 취소되어 cancelled) | measure-payment |
| 3 | order-detail | default | 기사 찾는 중 카드와 안내를 읽는다. 기다리며 머물 필요 없이 [홈으로]로 나가면 된다 — 기사 배정 알림이 온다 | home |
| 4 | order-detail | measure-scheduled | 실측 일정 확정 카드에서 일정을 확인하고 필요하면 [기사님께 전화]를 누른다 | order-detail |
| 4a | order-detail | measuring | 실측 중 카드로 진행을 확인하고 필요하면 [기사님께 전화]를 누른다 | order-detail |
| 5 | order-detail | quote-ready | 견적 확인 대기 카드에서 [견적 확인하기]를 누른다 | quote-checkout |
| 6 | order-detail | production | 제품 준비 중 카드로 제작 상태와 예상 시공 시기를 확인한다. 시공일은 "제작이 끝나기 1주 전 기사님이 날짜 후보 3개를 보내면 고객이 고른다"는 안내를 읽는다 | order-detail |
| 6-1 | order-detail | schedule-pick | 날짜 후보 3개가 도착한 카드에서 [시공 일정 고르기](pick-install-slot)를 누르고 install-slot-sheet 에서 후보 하나를 골라 [이 일정으로 확정](confirm-install-slot)을 누른다. install-slot-confirmed-toast 가 뜨고 확정 상태로 바뀐다 (issue-result 재방문 일정 고르기와 같은 패턴) | order-detail |
| 6-1a | order-detail | schedule-pick | 후보 3개가 모두 안 맞으면 시트의 [맞는 날짜가 없어요](install-slot-none)를 누른다. install-change-sheet 의 희망 날짜 · 오전/오후 직접 고르기 부분이 열리고 [다른 날짜 요청하기](submit-install-change)로 보내면 install-change-requested-toast 가 뜬다. 도착은 schedule-change-requested 의 변형(기존 일정 줄 없이 "다른 날짜를 요청했어요 · 기사님이 새 후보를 보내면 알려 드려요") 이다. 기사님이 새 후보를 보내면 schedule-pick 으로 돌아오고 후보를 줄 수 없으면 이유 한 줄 + [기사님께 연락](open-chat)이 보인다 (pc-72) | order-detail |
| 6a | order-detail | schedule-confirmed | 확정된 시공 일시와 '시공 날 준비할 것' 카드(도착 시간대 · 소요 약 3~4시간 · 성인 1명 재실 · 주변 1m 비우기 · 소음 · 먼지 · 관리사무소 공사 신고)를 확인한다. 일정이 안 맞으면 보조 [일정 바꾸기](change-install-date, 시공 2일 전까지) | order-detail |
| 6a-1 | order-detail | schedule-confirmed | install-change-sheet 에서 다른 후보 또는 희망 날짜를 고르고 [변경 요청하기](submit-install-change)를 누른다. install-change-requested-toast 가 뜬다. 시공 2일 전이 지났으면 [일정 바꾸기] 대신 "변경 기간이 지났어요 · 기사님께 연락해 주세요" 안내가 보인다 | order-detail |
| 6a-2 | order-detail | schedule-change-requested | '일정 변경 요청' 배너로 요청 중임을 확인한다. 기사님이 확정하기 전까지 기존 일정이 유효하다 (누를 행동 없음). 기사님 답에 따라 6a-3 · 6a-4 · 6a-5 로 이어지고, 확정 전 요청(6-1a)이면 새 후보가 와서 schedule-pick 으로 돌아온다 | order-detail |
| 6a-3 | order-detail | schedule-confirmed | 수락: 새 시공 일시가 카드에 보이고 "일정이 바뀌었어요 · ○월 ○일 → ○월 ○일"(schedule-changed-note)와 알림 한 건이 남는다 (요소 변형, 새 상태 없음 · pc-73) | order-detail |
| 6a-4 | order-detail | schedule-confirmed | 불가: 기존 일시가 그대로 보이고 "변경이 어려워요 · 이유" 한 줄(change-declined-note)과 [기사님께 연락](open-chat)이 보인다. 연락하면 chat 으로 간다 (pc-73) | chat |
| 6a-5 | order-detail | schedule-confirmed | 변경 마감(시공 2일 전)까지 답이 없으면 "기존 일정으로 진행돼요"(change-no-reply-note) 안내가 보이고 일정은 그대로다. 기사님께 연락할 길은 change-closed-note 와 같다 (pc-73) | order-detail |
| 6b | order-detail | in-progress | 시공 중 카드로 진행을 확인한다 (누를 행동 없음, 끝나면 완료 확인 대기로) | order-detail |
| 7 | order-detail | confirm-pending | 완료 확인 대기 카드에서 [완료 확인하기]를 누른다 | completion-review |
| 8 | order-detail | done | 시공 완료된 주문에서 "무료 A/S 보증 ○○까지"를 확인하고 필요하면 [보증 내용 보기](view-warranty)로 warranty-sheet 를 연다. 후기를 아직 안 썼으면 '후기 남기기' 카드의 [후기 남기기](write-review)를 누른다. 보조 [A/S 요청]은 F8 7 | completion-review |
| 9 | order-detail | cancelled | 취소됨 카드(진행 막대는 실측 '취소' · 시공 '진행하지 않음')로 취소 이유와 환불 안내(환불 금액 · 받는 곳(결제한 수단 그대로, 지갑으로 냈으면 지갑 환불금 — 가 값) · 입금 시기(영업일 3~5일, 가 값), 환불이 없으면 0원과 이유)를 확인한다. 하단 [고객센터 문의]는 고객센터 연결 시트(customer-support-sheet)를 연다 | - |

### F3 예외 분기
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| E1 | order-detail | unassigned-24h | 미배정 24시간 알림을 눌러 연다. 주 버튼 [날짜 변경]을 누르면 change-date-sheet 에서 새 희망 일시를 고르고, 보조 버튼 [환불 요청]을 누르면 refund-confirm-dialog 에서 환불 금액을 확인하고 확정한다 | order-detail |
| E2 | order-detail | default | 날짜를 바꾸면 기사 찾는 중 카드로 돌아간다 | - |
| E3 | order-detail | cancelled | 환불을 확정하면 취소됨 카드로 바뀌고 카드에 환불 금액 · 받는 곳(결제한 수단 그대로, 지갑으로 냈으면 지갑 환불금 — 가 값) · 입금 시기(영업일 3~5일, 가 값)가 보인다 (refund-confirm-dialog 도 같은 세 줄을 먼저 보였다) | - |
| E4 | order-detail | default | 하단 [주문 취소]를 누르면 지금 상태 기준 환불 금액 · 받는 곳(결제한 수단 그대로, 지갑으로 냈으면 지갑 환불금 — 가 값) · 입금 시기(영업일 3~5일, 가 값)를 cancel-refund-dialog 에서 먼저 보여 주고(환불 없는 상태는 "환불 금액 0원 + 이유" 한 줄), 확정하면 cancelled 로 간다. 환불 기준은 상태마다 다르다 — 결제 전(payment-pending) 환불 없이 취소 · 기사 찾는 중(default, 실측비 결제 뒤 방문 전) 실측비 전액 환불 · 실측 일정 확정(measure-scheduled) 방문 전날까지 전액 환불, 당일 환불 없음 · 실측 중(measuring) 당일 취소 환불 없음 · 견적 확인 대기(quote-ready) 실측비 환불 없음 · 제작 중(production) · 시공 일정 고르기(schedule-pick) · 시공 일정 확정(schedule-confirmed) · 일정 변경 요청(schedule-change-requested)은 모두 P-04 기준(견적 결제 뒤 24시간 안 전액 · 이후 제품가 제외 환불, 시공 전이면 시공비 · 추가 작업비 환불). 같은 확인창이 9개 상태 default · payment-pending · measure-scheduled · measuring · quote-ready · production · schedule-pick · schedule-confirmed · schedule-change-requested 에서 열린다. 취소 버튼이 없는 목록: in-progress(시공이 이미 진행 중이라 [고객센터 문의]만 둔다) · done · confirm-pending · issue-reported · unassigned-24h · closed · cancelled | order-detail |
| E5 | order-detail | issue-reported | 문제를 접수한 주문이 열리면 분쟁 중 배너와 자동 확인 기한 멈춤 표시를 본다 | - |

## F4 · 견적 확인 · 환불 제한 동의 · 시공 결제 (prd: 핵심 과업 4 · 견적 확인·시공 결제)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | order-detail | quote-ready | [견적 확인하기]를 누른다 | quote-checkout |
| 2 | quote-checkout | loading | 견적을 불러오는 것을 기다린다 (실패하면 error 에서 다시 시도) | quote-checkout |
| 3 | quote-checkout | default | 기한 · 실측 결과 · 처음 본 예상가와 비교(범위 안인지) · 항목별 설명이 붙은 금액 내역 · 현장 추가 비용 규칙 · "○월 ○일 ○시까지 전액 취소 가능" · 예상 시공 시기를 확인하고 환불 안내에 동의한 뒤 [○○○원 결제하기]를 누른다. 옵션 칩마다 차액(option-price-delta, 예 "+50,000원", 차이 없으면 표시 없음)을 보고 고르면 3a | quote-checkout |
| 3a | quote-checkout | recalculating | 금액이 다시 계산되는 동안 결제 버튼이 잠긴다. 끝나면 default 로 돌아온다 | quote-checkout |
| 4 | quote-checkout | paying | 결제 처리를 기다린다 | order-detail |
| 4a | quote-checkout | pay-error | 결제 실패 이유와 "청구된 금액은 없어요"를 보고 [다시 결제하기]를 누른다 (되풀이되면 4 로). 다른 수단을 쓰려면 보조 [다른 결제 수단으로 결제](pay-other-method)로 payment-method-sheet 를 연다 | quote-checkout |
| 5 | order-detail | production | 시공 단계로 넘어간 주문 상태(제품 준비 중)를 확인한다 | - |
| 6 | quote-checkout | default | 진행하지 않으려면 [이번엔 진행하지 않을게요]를 눌러 decline-reason-sheet 를 연다. 맨 위 "실측비는 돌려드리지 않아요"를 읽고, 대안 [옵션 바꿔 보기](decline-change-option) · [기사님께 문의](decline-ask-master)가 있다. 그래도 진행하지 않으면 사유(가격 / 디자인 / 일정 / 기타)를 고른다 | order-detail |
| 6a | quote-checkout | default | 궁금한 점이 있으면 기사 메모 근처(또는 [이번엔 진행하지 않을게요] 위)의 보조 [기사님께 물어보기](ask-master)를 누른다. 기사님과의 채팅(F9 7)으로 가고, 뒤로 오면 견적 화면이 옵션 선택 · 동의 체크를 그대로 유지한 채 돌아온다 (B-18) | chat |
| 7 | order-detail | closed | 실측 종료 카드로 종료 이유와 실측비 처리를 확인한다 | - |
| 8 | quote-checkout | expired | 만료된 견적 알림을 늦게 눌러 열면 기한이 지났다는 안내만 보고 [주문 상세로 돌아가기]를 누른다 | order-detail |
| 9 | order-detail | closed | 실측 종료 카드를 확인한다 | - |

## F5 · 완료 확인 · 문제 접수 · 후기 (prd: 핵심 과업 5 · 완료 확인·후기)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | order-detail | confirm-pending | "완료 확인 대기" 상태 카드에서 [완료 확인하기]를 누른다 | completion-review |
| 2 | completion-review | loading | 시공 전·후 사진을 불러오는 것을 기다린다 (실패하면 error 에서 다시 시도) | completion-review |
| 3 | completion-review | default | 시공 전·후 사진과 체크리스트, 버튼 위 "완료 확인하면 바뀌는 것(품질보증금 7일 뒤 지급 · 이후 문제는 무료 A/S ○○까지)"를 읽고 같은 크기의 [문제없어요, 완료 확인]을 누른다 | completion-review |
| 3a | completion-review | no-photos | 촬영 거부로 사진이 없으면 이유와 체크리스트를 보고 같은 두 버튼 중 하나를 누른다 (확인 → 4, 문제 → 3b) | completion-review |
| 3b | completion-review | default | [문제가 있어요]를 누르면 issue-report-sheet 에서 사유 · 사진 · 글을 남기고 제출한다. 접수 토스트(issue-reported-toast)가 뜨고 자동 확인 기한이 멈춘다 | order-detail |
| 3c | order-detail | issue-reported | 분쟁 중 배너와 기한 멈춤 표시를 본다 | - |
| 4 | completion-review | review | 별점 · 장점 태그 · 글을 쓴다 ([나중에 쓸게요]로 넘길 수 있다. 등록에 실패하면 입력값을 유지한 채 다시 시도를 안내) | completion-review |
| 4a | completion-review | review | 공개 동의 칸(showcase-consent, 처음엔 비어 있음)을 체크하면 공개할 사진 고르기(showcase-photo-picker: 내가 올린 사진 · 기사님 시공 후 사진, 고른 것만 공개)가 펼쳐진다. 주소 · 사람 · 문패는 가려 달라는 안내와 [자세히 보기](privacy-guide-link)의 privacy-guide-sheet 를 읽을 수 있다. 동의 칸 아래에 공개 범위 한 줄(showcase-disclosure-note: 사진 · 별점 · 장점 태그 · 후기 글 · 도어 종류 · 지역(시·구까지) · 공간만 공개, 이름 · 동 · 단지는 비공개)과 "사진을 1장 이상 고르면 시공 사례에 올라가요" 안내가 있고, 동의하지 않았거나 사진을 1장도 고르지 않으면 공개 대상이 아니라 비공개로 저장된다 | completion-review |
| 4b | completion-review | review | [후기 등록](submit-review)을 누르면 등록 토스트가 세 갈래로 뜨고 주문 상세로 돌아간다 — (1) 공개 동의 + 사진 1장 이상: review-submitted-toast "OPK 검토 뒤 시공 사례에 올라가요" (2) 동의 + 사진 0장: review-private-saved-toast 비공개 저장 (3) 동의 안 함: 후기만 등록(공개 안내 없음) | order-detail |
| 5 | order-detail | done-review-pending | 공개에 동의했다면 내 후기 카드에 글 · 사진과 공개 상태 "검토 중"이 보인다 (동의 안 했거나 사진을 안 골랐으면 done-review-private, 후기를 안 썼으면 done 의 '후기 남기기' 카드 — [나중에 쓸게요]로 돌아와도 카드가 남아 5a 로 쓸 수 있다) | - |
| 5a | order-detail | done | 후기를 안 쓴 주문의 '후기 남기기' 카드에서 [후기 남기기](write-review)를 누른다 (별점을 바로 누를 수도 있다) | completion-review |

### F5 후기 → 시공 사례 흐름 (동의 → 검토 → 게시 → 노출 → 철회) (사용자 결정 2026-11-06 · prd-check 가정 로그)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| S1 | completion-review | review | 공개 동의를 체크하고 공개할 사진을 골라 [후기 등록]을 누른다 (동의 칸 한 줄 안내로 공개 범위를 읽는다 — 사진 · 별점 · 장점 태그 · 후기 글 · 도어 종류 · 지역(시·구까지) · 공간, 이름 · 동 · 단지는 비공개. 사진을 1장 이상 골라야 공개 대상 — 동의했는데 사진 0장이면 review-private-saved-toast("비공개로 저장했어요")와 함께 done-review-private 로 비공개 저장, 동의하지 않으면 후기만 등록되어 done-review-private, 동의 · 사진 선택은 F5 4a · 4b) | order-detail |
| S2 | order-detail | done-review-pending | 후기 카드의 공개 상태 "검토 중"을 본다. OPK 가 확인하는 동안 시공 사례에는 나오지 않는다. 보조 [공개 그만하기]로 지금 철회할 수도 있다 (S5, 검토 중 확인창은 "아직 사례에 올라가지 않았어요"). OPK 검토 기한은 영업일 2일(가 값) · 게시하지 않기로 하면 S6 로 간다 | - |
| S3 | order-detail | done-review-published | OPK 검토가 끝나 게시되면 상태가 "공개됨"으로 바뀐다 (고른 사진만 공개) | - |
| S4 | home | default | 같은 후기가 홈 시공 사례 구간에 카드로 노출된다 (카드 · 시트에는 지역이 시·구까지만 나온다 · 예시 사례는 '예시' 표시로 구분, 검토 중 · 비공개 후기는 나오지 않는다) | - |
| S5 | order-detail | done-review-published | [공개 그만하기](unpublish-case)를 누르면 unpublish-confirm-dialog 에서 지금 바로 내려간다는 점을 읽고 [공개 그만하기](unpublish-confirm)로 확정한다. unpublished-toast 가 뜬다 (공개됨은 "지금 바로 내려간다", 검토 중은 "아직 사례에 올라가지 않았다" 문장 — 두 갈래) | order-detail |
| S6 | order-detail | done-review-private | 공개 상태가 "비공개"로 바뀌고 홈 시공 사례에서 내려간다. 후기 글 · 사진은 내 후기로 남는다. OPK 가 게시하지 않기로 한 경우 이유 한 줄(예: "사진에 개인 정보가 보여요")을 함께 본다 (pc-64) | - |

# v2 시나리오 (PRD v2 · 2026-11-06)

## F6 · 앱 재방문 · 홈에서 진행 중 주문 확인 (prd: 핵심 과업 6 · 홈)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | loading | 앱을 열고 진행 중 주문 · 시공 사례가 불러와지길 기다린다 (실패하면 error 에서 다시 시도) | home |
| 2 | home | default | 맨 위 진행 중 주문 카드에서 지금 상태와 할 일을 읽고 카드의 주 버튼을 누른다 (예: [견적 확인하기]) | order-detail |
| 2a | home | multiple | 진행 중 주문이 여러 개면 카드를 옆으로 넘겨 할 일이 있는 카드의 주 버튼을 누른다 | order-detail |
| 3 | home | no-order | 진행 중 주문이 없으면 [우리 집 중문 가격 알아보기] 근처의 서비스 지역 한 줄(service-area-note: 서울 · 경기 일부 지역, A-05 · P-12)을 보고 버튼을 누른다 (도어 종류 그리드 · 시공 사례로도 시작할 수 있다) | measure-request |
| 3a | home | logged-out | 로그인 전이면 서비스 소개 한 줄을 보고 로그인 없이 [우리 집 중문 가격 알아보기] 근처의 서비스 지역 한 줄(service-area-note: 서울 · 경기 일부 지역, A-05 · P-12)을 보고 버튼을 누른다 | measure-request |
| 4 | order-detail | default | 주문 상세에서 같은 상태 카드와 이어지는 일(F3)을 본다. 하단 탭 [내 주문] · [마이]로 다른 탭 화면으로 간다 | - |

## F7 · 내 주문에서 주문 찾기 (prd: 핵심 과업 7 · 내 주문)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | my-orders | loading | 하단 탭 [내 주문]을 누르고 목록이 불러와지길 기다린다 (실패하면 error 에서 다시 시도) | my-orders |
| 2 | my-orders | default | 진행 중 탭에서 줄(상태 · 다음 일정 · 할 일)을 눌러 주문 상세를 연다 | order-detail |
| 3 | my-orders | finished | 끝난 탭으로 바꿔 끝난 주문(취소 · 실측 종료 포함)을 보고, 줄을 눌러 주문 상세를 연다 | order-detail |
| 3-1 | my-orders | finished | 후기가 남은 줄의 [후기 쓰기]를 누른다 | completion-review |
| 3-2 | my-orders | finished | 시공 완료 줄의 [A/S 요청]을 누른다 (그 주문이 미리 골라지고, 보증 기간 밖이면 out-of-warranty 로 열린다) | as-request |
| 3-3 | my-orders | default | 진행 중 주문이 없고 끝난 주문만 있으면 진행 중 탭에 안내 한 줄과 [우리 집 중문 가격 알아보기]가 보인다 | measure-request |
| 3a | my-orders | empty | 주문이 하나도 없으면 [우리 집 중문 가격 알아보기]를 누른다. 둘째 길로 보조 [시공 사례 보기](view-cases)도 한 줄 있다 | measure-request |
| 3a-1 | my-orders | empty | 가격을 보기 전에 사례부터 보고 싶으면 보조 [시공 사례 보기](view-cases)를 누른다 (case-list 전체 목록으로 이동 — 2026-11-10 변경: 홈 4장보다 더 보고 고를 수 있는 목록이 맞는 도착지. 뒤로가면 내 주문 empty, 이어서 F18) | case-list |
| 3b | my-orders | logged-out | 로그인 전에 탭을 열면 login-method-sheet 로 로그인 방법을 고른다. 시트는 F14 와 같은 시트 · 같은 순서(방식마다 다름: 소셜 = 약관 → 문자 인증 → 이름 확인, 휴대폰 = 번호 · 동의 한 줄 · 문자 인증 → 약관 → 이름 확인)로 진행한다. 기존 가입자는 인증 1단계 뒤 바로 내 주문 default 로, 신규는 이름 확인까지 끝내면 들어왔던 탭(내 주문)의 default 로 돌아온다 | my-orders |

## F8 · 문제 접수 결과 확인 · 이의 신청 · A/S 요청 (prd: 핵심 과업 8 · 문제 접수 결과, A/S 요청)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | order-detail | issue-reported | 문제를 접수한 주문의 분쟁 중 배너에서 [문제 접수 결과 보기]를 누른다 (F5 3c 에서 이어짐) | issue-result |
| 2 | issue-result | loading | 처리 단계를 불러오는 것을 기다린다 (실패하면 error 에서 다시 시도) | issue-result |
| 3 | issue-result | default | 접수 단계를 확인한다. 자동 완료 기한이 멈춰 있고 OPK 확인 시작 알림이 온다는 안내를 읽는다 (누를 행동 없음) | issue-result |
| 4 | issue-result | reviewing | OPK 확인 중 단계를 확인한다 (누를 행동 없음) | issue-result |
| 5a | issue-result | revisit | 기사 재방문 결과를 보고 [재방문 일정 고르기]를 눌러 revisit-slot-sheet 에서 일정을 고르면 revisit-confirmed-toast 가 뜨고, 이 화면에 머물며 "재방문 ○월 ○일"이 맨 위에 남는다 (주문 상세 issue-reported 배너에도 같은 일정이 보인다) | issue-result |
| 5b | issue-result | compensation | 보상 금액을 보고 [보상 받기]를 눌러 compensation-method-sheet 에서 보상 금액을 보고 두 선택지 [지갑 환불금으로 받기](compensation-to-wallet) · [계좌로 받기](compensation-to-account)를 고른다. 지갑을 고르면 compensation-received-toast 가 뜨고 5b-1 로 바뀐다 (보상금은 어느 쪽이든 먼저 지갑 환불금으로 들어온다). 계좌를 고르면 5b-3 으로 이어진다 | issue-result |
| 5b-1 | issue-result | compensation-received | 받은 금액과 "지갑 환불금으로 들어왔어요"를 보고 [지갑에서 확인하기]를 누른다 (받기 버튼은 사라진다) | wallet |
| 5b-3 | issue-result | compensation-received | [계좌로 받기]를 고르면 compensation-received 로 바뀌고 지갑이 보상 칩 선택 상태로 열리며 계좌 입력 시트가 이어서 열린다 (F10 7c). 이 시트의 신청 금액은 이번 보상금(기본, 고칠 수 없음)이고 환불금 전액이 아니다. 지갑 [계좌로 받기]에서 열면 환불금 전액이다 | wallet |
| 5b-2 | wallet | default | 내역 칩 '보상'이 미리 선택된 채 열려 방금 들어온 보상 입금 줄을 확인한다. 잔액은 환불금 칸에 합쳐져 있다 (칩 전체 · 충전 · 결제 · 환불 입금 · 보상) | - |
| 5c | issue-result | rejected | 반려 사유와 다시 흐르는 자동 완료 날짜를 보고 [이의 신청]을 눌러 appeal-sheet 에서 사유를 쓰고 제출한다 (1회). appeal-submitted-toast 가 뜬다 | issue-result |
| 5d | issue-result | rejected | 이의 신청 없이 받아들이면 보조 [완료 확인하러 가기]를 누른다 | completion-review |
| 6 | issue-result | appeal | 이의 신청 뒤 재검토 중임을 확인한다 (이의 기회 소진, 자동 완료 기한은 다시 멈춤, 누를 행동 없음) | - |
| 6a | issue-result | appeal-rejected | 이의 신청 뒤 다시 반려되면 [이의 신청] 없이 다시 흐르는 자동 완료 날짜를 보고 [고객센터 문의]를 누른다 → 고객센터 연결 시트(customer-support-sheet)에서 카카오톡 채널 상담이나 전화(평일 9~18시)로 이어진다 (F16). 받아들이면 보조 [완료 확인하러 가기]로 간다 | completion-review |
| 7 | order-detail | done | 시공 완료 주문(done)에서 보증 기간 안 · 밖과 상관없이 [A/S 요청]을 누른다 (같은 주문에 진행 중 A/S 가 있으면 이 버튼 대신 7a). 하단 [고객센터 문의]는 고객센터 연결 시트(customer-support-sheet)를 연다 | as-request |
| 7a | order-detail | as-requested | 진행 중 A/S 가 있는 주문은 A/S 진행 표시(접수 / 배정 / 방문 예정 / 완료)와 맨 위 'A/S 일정'(확정 방문 일시 · 담당 기사)을 보고 [접수된 A/S 보기]를 누른다 | as-request |
| 8 | as-request | loading | 보증 기간 · 주문 정보를 불러오는 것을 기다린다 | as-request |
| 9 | as-request | default | 사유 → 사진(1~5장) → 글 → 희망 일시(as-slot-sheet, 최대 3개)를 채우고 무상 안내를 확인한 뒤 [A/S 요청하기]를 누른다. 작성 중 뒤로 가면 as-leave-dialog 로 이탈을 확인한다 | as-request |
| 9a | as-request | out-of-warranty | 보증 기간이 지난 주문은 이 상태로 열린다. 제출 버튼 바로 위에서 "방문비는 점검 비용 · 수리 · 부품비는 금액을 먼저 알리고 동의하면 진행"과 방문비 금액 · 결제 수단(payment-method-sheet 에서 변경) · "기사님이 방문하지 못하면 전액 환불해요"를 읽고(방문비 전액 환불 · 받는 곳 · 영업일 3~5일 입금 시기 포함) [방문비 {amount} 내고 A/S 요청하기]를 누른다 (누름 = 금액 동의 · 결제) | as-request |
| 9b | as-request | paying | 방문비 결제가 처리되는 동안 버튼이 잠긴다 (결제가 되면 접수되어 10a 로) | as-request |
| 9c | as-request | pay-error | 결제가 실패하면 이유와 "A/S 요청은 아직 접수되지 않았어요"를 보고 [다시 결제하기]를 누른다 (되풀이되면 9b 로) | as-request |
| 9d | as-request | wallet-insufficient | 지갑으로 결제하려는데 잔액이 모자라면 부족 금액과 [지갑 충전하기]를 누른다. 충전이 끝나면 이 화면으로 자동 복귀한다 — 사유 · 사진 · 글 · 희망 일시 · 지갑 선택은 그대로이고, 잔액 ≥ 방문비면 9a(결제 버튼이 눌리는 상태로 바로 진행 · 자동 결제 없음), 아직 모자라면 9d 로 돌아온다 (L4). 충전하지 않고 뒤로 오면 9d 로 돌아오고 입력은 그대로 남는다 — 입력을 버리는 것은 as-request 에서 나갈 때 as-leave-dialog 로 확인받은 경우뿐이다 | wallet |
| 10 | as-request | submitted | 보증 기간 안(무료) 접수 완료와 다음 일(기사 배정 알림)을 보고 [주문 상세로 돌아가기]를 누른다 | order-detail |
| 10a | as-request | submitted-paid | 보증 기간 밖(유료) 접수 완료 — 결제한 방문비와 "기사님이 방문하지 못하면 전액 환불해요"(받는 곳 · 입금 시기 포함)를 다시 보고 [주문 상세로 돌아가기]를 누른다 | order-detail |
| 11 | as-request | status | 맨 위 'A/S 일정'(확정 방문 일시 · 담당 기사)과 접수된 A/S 의 내용(유료였다면 결제한 방문비 · 환불 안내 포함) · 진행 단계를 읽는다 (누를 행동 없음, 뒤로 가면 주문 상세) | - |

## F9 · 기사님과 채팅 · 안심번호 전화 (prd: 핵심 과업 9 · 채팅, 안심번호 전화)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | order-detail | measure-scheduled | 기사 카드(배정 뒤)에서 [채팅]을 누른다 (이 상태는 상태 카드 주 버튼이 [기사님께 전화]라 기사 카드에는 [채팅]만 있다. 주 버튼은 안심번호 전화로 간다 — 5) | chat |
| 2 | chat | loading | 대화를 불러오는 것을 기다린다 (실패하면 error 에서 다시 시도) | chat |
| 3 | chat | empty | 첫 대화 전이면 시스템 카드와 답장 예정 시간 안내를 읽고 글을 쓴다 | chat |
| 4 | chat | default | 글 · 사진(photo-attach-sheet)을 보내고 [보내기]를 누른다. 헤더의 안심번호 전화(call-masked)로 갈 수도 있다 | chat |
| 4a | chat | number-warning | 전화번호 · 계좌번호를 보내려 하면 보내지지 않고 경고 띠가 뜬다. 고쳐서 다시 보낸다 | chat |
| 4b | chat | closed | 시공 완료 30일 뒤에는 입력창 대신 닫힘 안내와 [고객센터 문의]를 본다. 누르면 고객센터 연결 시트(customer-support-sheet)가 열린다 (F16) | - |
| 5 | masked-call | default | 주문 상세 [기사님께 전화] 또는 채팅 헤더에서 열어(앞 화면 위 시트처럼 보임) "서로의 번호는 보이지 않아요" 안내를 읽고 [안심번호로 전화하기]를 누른다 | masked-call |
| 5a | masked-call | connecting | 전화가 연결되길 기다린다. 연결 중 표시는 이 상태 하나뿐이다. 그만두려면 보조 [취소]로 안내(default)로 돌아간다 (실패하면 error 에서 다시 시도) | masked-call |
| 5b | masked-call | out-of-hours | 연결 가능 시간(오전 8시~오후 9시) 밖이면 연결 시간 안내를 보고 [채팅으로 남기기]를 누른다 | chat |
| 7 | chat | default | 견적 화면 [기사님께 물어보기](ask-master)로 들어왔다. 같은 주문의 기사님 대화에서 질문을 보내고 뒤로 가면 견적 화면이 옵션 선택 · 동의 체크를 그대로 유지한 채 돌아온다 (F4 6a · B-18) | quote-checkout |

## F10 · 마이 · 내 정보 · 알림 · 지갑 · 품질보증금 · 탈퇴 (prd: 핵심 과업 10 · 마이 외)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | my | loading | 하단 탭 [마이]를 누르고 내 정보 · 잔액을 기다린다 (실패하면 error 에서 다시 시도) | my |
| 1a | my | logged-out | 로그인 전이면 login-method-sheet 로 로그인 방법을 고른다. 시트는 measure-payment 가입 시트와 같은 컴포넌트 · 같은 순서(F14)이고, 이미 가입한 사람은 약관 · 이름 없이 인증 1단계만 하고 들어왔던 탭(마이)의 default 로 바로 돌아온다. 신규는 이름 확인까지 끝나면 같은 곳으로 돌아온다 | my |
| 2 | my | default | 이름 · 휴대폰, 지갑 잔액 · 품질보증금 요약을 보고 항목 줄을 눌러 각 화면으로 간다. 로그아웃은 logout-dialog 에서 확인한다. 고객센터 줄(contact-support)은 고객센터 연결 시트(customer-support-sheet)를 연다 (F16). 약관·정책 줄은 외부 연결 목업 | profile-edit |
| 2a | my | default | logout-dialog 에서 [로그아웃](logout-confirm)을 확정한다 ([취소] logout-cancel 이면 마이에 남는다). 로그인 정보를 지우고 로그인 시작으로 간다 (F13) (lastEntry=logout 로 저장 — 다시 열어도 로그인 시작, F12 1a · 사용자 결정 2026-11-06) | login-start |
| 3 | profile-edit | default | 이름 · 기본 주소를 바꾸고(주소는 address-search-sheet 에서 도로명 검색) [저장하기]를 누르면 profile-saved-toast 가 뜬다. 뒤로 가면 profile-leave-dialog 로 이탈을 확인한다 | my |
| 3a | profile-edit | reauth | 휴대폰 번호를 바꾸면 새 번호로 받은 인증번호를 입력하고 [확인]을 누른다. 틀리면 reauth-error-toast. 뒤로 가면 번호 변경을 취소하고 원래 번호를 유지한 채 default 로 돌아간다 | my |
| 4 | my | default | [알림 설정] 줄을 누른다 | notification-settings |
| 5 | notification-settings | default | 혜택 알림 · 야간 알림 토글을 바꾸면 바로 저장된다. 주문 진행 알림은 끌 수 없고 이유 토스트(order-notify-locked-toast)가 뜬다 | my |
| 5a | notification-settings | save-error | 저장 실패 상태 — 혜택 알림 토글을 누르면 토글이 되돌아가며 toggle-save-error-toast 로 이유를 알린다. 다시 눌러 재시도한다 | my |
| 6 | my | default | 지갑 잔액 줄을 누른다 | wallet |
| 7 | wallet | default | 충전금 · 환불금 잔액과 월 묶음 · 칩 필터(전체 · 충전 · 결제 · 환불 입금 · 보상) 내역을 한 화면에서 보고 [충전하기]를 눌러 charge-sheet 에서 1만 원 단위 금액을 고르고 충전한다. 결제 화면에서 들어왔으면 충전이 끝난 뒤 원래 결제 화면으로 자동 복귀한다 (L1 · L2). 그 밖에는 charge-done-toast 가 뜬다. 문제 접수 보상금은 '보상 입금' 줄로 보이고 환불금 칸에 합쳐진다 (5b-2) | wallet |
| 7-1 | wallet | charging | 충전이 처리되는 동안 충전 버튼이 잠긴다 | wallet |
| 7-2 | wallet | charge-error | 충전이 실패하면 시트 안에서 실패 이유와 "잔액은 그대로예요"를 보고 [다시 시도]를 누른다 | wallet |
| 7a | wallet | empty | 내역이 없으면 안내를 보고 [충전하기]를 누른다 ([계좌로 받기]는 회색 + 이유) | wallet |
| 7b | wallet | refund-zero | 충전금만 있고 환불금이 0원이면 [계좌로 받기]가 회색이고 아래에 "돌려받을 환불금이 없어요"가 보인다. [충전하기]를 누른다 | wallet |
| 7c | wallet | default | 환불금 줄의 [계좌로 받기](withdraw-refund)를 누르면 refund-account-sheet 가 열려 은행(bank-select-sheet) · 계좌번호 · 예금주를 넣고 신청 금액(지갑 [계좌로 받기]에서 열면 환불금 전액, issue-result 보상 시트 [계좌로 받기]에서 열면 이번 보상금이며 고칠 수 없음)과 입금 시기(영업일 3~5일)를 읽은 뒤 [신청하기]를 누른다. 이 시트는 11b 의 환불 계좌와 같은 입력 부품이다 | wallet |
| 7d | wallet | refund-requesting | 신청이 처리되는 동안 [신청하기]가 잠긴다 | wallet |
| 7e | wallet | refund-requested | refund-requested-toast 뒤에도 신청 완료 안내(금액 · 계좌 끝 4자리 · 영업일 3~5일 입금)가 화면 위에 남고 내역에 '환불 신청' 줄이 쌓인다 | wallet |
| 7f | wallet | refund-error | 신청이 실패하면 시트 안에서 이유와 "신청되지 않았고 잔액은 그대로예요"를 보고(입력은 유지) [다시 시도]를 누른다 | wallet |
| 8 | my | default | 품질보증금 줄을 누른다 (완료 확인 화면 deposit-info-link 의 시트에서 이어 보아도 된다) | deposit |
| 9 | deposit | default | "문제가 생기면 이 금액으로 먼저 보상해요" 설명과 주문별 보관 금액 · 지급 예정일을 보고 줄을 눌러 내역 시트를 연다 | deposit |
| 9a | deposit | released | 지급됨 줄의 내역을 본다 | - |
| 9b | deposit | compensated | 보상에 사용된 줄의 내역 시트에서 보상 금액이 지갑 환불금으로 들어갔다는 문장을 읽고 [보상 내역 보기](deposit-sheet-go-wallet)를 누른다 | wallet |
| 9c | deposit | empty | 맡아 둔 금액이 없으면 안내를 보고 [내 주문 보기]를 누른다 | my-orders |
| 10 | my | default | 맨 끝 [탈퇴] 줄을 누른다 | withdraw |
| 11 | withdraw | default | 탈퇴 뒤 일어날 일(잃는 것: 끝난 주문의 A/S 보증 · 보관 중 품질보증금 · 주문 기록, 보증 기간 안 주문 수 포함)을 읽고 [탈퇴하기]를 누른다. withdraw-confirm-dialog 에서 확정하면 로그인 전 홈으로 간다 (탈퇴가 끝나면 lastEntry=browse 로 저장 — 다시 열면 home.logged-out, F12 1b) | home |
| 11a | withdraw | blocked | 진행 중 주문이 있으면 탈퇴가 막힌 이유를 보고 [진행 중 주문 보기]를 누른다 | my-orders |
| 11b | withdraw | refund-account | 지갑 잔액이 남아 있으면 bank-select-sheet 로 은행을 고르고 계좌번호 · 예금주를 넣는다 (wallet 의 [계좌로 받기] 시트와 같은 입력 부품). 환불 금액 아래에서 입금 시기(영업일 3~5일, 가 값 — refund-timing-note)를 읽고 [환불 받고 탈퇴하기]를 누르면 확정 다이얼로그가 같은 입금 시기를 한 번 더 알린다. 확정하면 로그인 전 홈으로 간다 (lastEntry=browse 로 저장 — 다시 열면 home.logged-out, F12 1b) | home |

## v1 연결 보강 시나리오 (v2 화면 ↔ v1 화면)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| L1 | measure-payment | default | [변경]을 눌러 payment-method-sheet 에서 지갑(충전금 · 환불금)을 결제 수단으로 고른다 | measure-payment |
| L1a | measure-payment | wallet-insufficient | 잔액이 모자라면 부족 금액과 [지갑 충전하기]가 보이고 결제 버튼은 회색이다. 미결제 30분 자동 취소 남은 시간은 계속 보인다. [지갑 충전하기]를 누른다 | wallet |
| L1b | wallet | default | 결제 화면에서 온 충전이라 charge-sheet 는 부족 금액 이상인 가장 작은 1만 원 단위 금액을 미리 골라 둔다. 그대로(또는 바꿔) 충전한다. 복귀 시 잔액 ≥ 결제 금액이면 default(as-request 는 out-of-warranty), 아직 모자라면 wallet-insufficient 로 돌아온다 (처리 중 · 실패는 F10 7-1 · 7-2). 복귀 대상은 measure-payment · quote-checkout · as-request 셋이다 | measure-payment |
| L2 | quote-checkout | default | 결제 수단 [변경]에서 지갑을 고르고, 금액 요약의 품질보증금 한 줄을 읽는다 | quote-checkout |
| L2a | quote-checkout | wallet-insufficient | 잔액이 모자라면 부족 금액과 [지갑 충전하기]를 보고(견적 기한 표시 유지) 누른다. 충전이 끝나면 L1b 와 같이 이 화면(지갑 선택 유지)으로 자동 복귀한다 — 잔액 ≥ 결제 금액이면 default, 아직 모자라면 wallet-insufficient | wallet |
| L3 | completion-review | default | 완료 확인 아래 품질보증금 안내의 [자세히 보기]로 deposit-info-sheet 를 열어 보관 금액 · 지급 예정일을 확인한다 | deposit |

## F11 · 첫 실행 — 스플래시 → 온보딩 → 로그인 시작 (prd: 핵심 과업 0 · 스플래시, 온보딩, 로그인 시작)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | splash | default | 앱을 연다. 로고만 보이고 최대 1.5초 안에 처음 연 기기로 판단되어 자동으로 넘어간다 (누를 행동 없음) | onboarding |
| 1a | splash | error | 네트워크가 안 되면 "연결이 안 돼요"와 [다시 시도](retry-splash)를 본다. 누르면 1 로 돌아간다 | splash |
| 2 | onboarding | default | 1장(가격을 로그인 없이 바로 확인)을 읽고 [다음](next-onboarding)을 누른다. [건너뛰기](skip-onboarding)는 첫 장부터 우상단에 늘 보인다 | onboarding |
| 3 | onboarding | page-2 | 2장(OPK 교육 이수 기사가 실측 · 시공)을 읽고 [다음]을 누른다. [건너뛰기]는 여기서도 보인다 | onboarding |
| 4 | onboarding | page-3 | 3장(진행 상황과 A/S)을 읽고 [시작하기](start-onboarding)를 누른다. 온보딩은 이후 다시 보이지 않는다 | login-start |
| 4a | onboarding | default | 어느 장에서든 [건너뛰기]를 누르면 장 수와 상관없이 바로 로그인 시작으로 간다 (page-2 · page-3 도 같다) | login-start |
| 5 | login-start | default | 카카오(진한 주 버튼) · 네이버 · Apple · 휴대폰 중 하나를 고르면 가입 시트(F14)가 이어진다. 로그인하지 않고 [로그인 없이 가격부터 보기](browse-around)를 누르면 가격 질문(measure-request)이 바로 열린다 (뒤로 가기는 home.logged-out · lastEntry=browse 저장 · pc-75) | measure-request |
| 5a | login-start | error | 소셜 로그인이 취소 · 실패하면 "로그인이 끝나지 않았어요"와 [다시 시도](retry-login)를 본다. [다시 시도]는 방금 고른 방식을 다시 연다. 방식 버튼(카카오 · 네이버 · Apple · 휴대폰)은 오류 화면에서도 그대로 보여 다른 방식으로 바꿀 수 있고 [둘러보기]도 계속 보인다 | login-start |
| 6 | measure-request | default | [로그인 없이 가격부터 보기]로 도착했다. 첫 질문(도어 종류)부터 로그인 없이 답한다 (F1 로 이어진다). 뒤로 가면 home.logged-out(서비스 소개 한 줄 + [우리 집 중문 가격 알아보기])이 보인다 | measure-request |
| 6a | home | default | 가입 · 로그인을 끝내고 도착했다 (주문이 없으면 no-order). 진행 중 주문 카드를 본다 (F6) | - |

## F12 · 앱 다시 열기 — 스플래시 분기 (prd: 핵심 과업 0 · 스플래시)
분기는 기기에 저장된 값 두 개로 정한다 — 온보딩 봄 여부(onboardingSeen)와 마지막 나간 곳(lastEntry: member · logout · browse · none). 위에서부터 첫 일치. lastEntry 는 로그인을 끝내면 member, 로그아웃 확정이면 logout, [둘러보기] · 탈퇴 완료면 browse 로 바뀐다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | splash | default | 앱을 연다. 온보딩을 본 적 있고 lastEntry=member(로그인함)면 최대 1.5초 안에 홈으로 자동 이동한다 (온보딩 · 로그인 시작을 거치지 않는다) | home |
| 1a | splash | default | 온보딩을 봤고 lastEntry=logout(로그아웃함)이면 로그인 시작으로 자동 이동한다. 이유: PRD §4 "로그아웃하면 로그인 시작으로 간다"를 로그아웃 직후 한 번으로 끝내지 않고 다음 실행까지 이어, 스스로 나온 사람이 본인 계정으로 바로 다시 들어오게 한다 (PRD 와 다른 해석 — 사용자 결정 2026-11-06 으로 확정: 로그아웃한 사람은 다시 열면 login-start) | login-start |
| 1b | splash | default | lastEntry=browse(로그인 없이 홈을 본 적 있음 · 탈퇴를 끝낸 사람 포함)면 로그인을 묻지 않고 로그인 전 홈으로 자동 이동한다 | home |
| 1c | splash | default | 온보딩은 봤지만 로그인 시작에서 아무것도 고르지 않고 앱을 닫은 사람(lastEntry=none)이면 온보딩은 다시 보이지 않고 로그인 시작으로 자동 이동한다 | login-start |
| 1d | splash | error | 네트워크가 안 되면 [다시 시도](retry-splash)를 누른다. 다시 준비되면 위 분기로 간다 | splash |
| 2 | home | default | 로그인했으면 진행 중 주문의 지금 상태와 할 일이 보이는 홈이다 (주문이 없으면 no-order, 둘러보기 · 탈퇴 뒤면 logged-out) (F6) | - |

## F13 · 로그아웃 뒤 (prd: 핵심 과업 0 · 로그인 시작, 마이)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | my | default | 맨 끝 근처 [로그아웃](logout)을 누른다 | my |
| 2 | my | default | logout-dialog 에서 [로그아웃](logout-confirm)을 확정한다. 로그인 정보가 지워진다. [취소](logout-cancel)면 마이에 남는다 (lastEntry=logout 로 저장 — 다시 열어도 로그인 시작, F12 1a · 사용자 결정 2026-11-06) | login-start |
| 3 | login-start | default | 온보딩은 다시 보이지 않고 로그인 시작이 바로 열린다. 다시 로그인하거나 [로그인 없이 가격부터 보기](browse-around)를 누르면 가격 질문(measure-request)이 바로 열린다 (뒤로 가기는 home.logged-out · lastEntry=browse 저장 · pc-75) | measure-request |
| 3a | login-start | existing-member | 같은 계정으로 다시 로그인하면 약관 · 이름을 건너뛴다. 소셜은 소셜 인증 직후 판정해 문자 인증 1단계만, 휴대폰은 문자 인증 직후 판정해 바로 끝난다(단계 표시는 소셜만 "인증 1/1", 휴대폰은 "휴대폰 인증"만). 인증이 끝나면 이름 확인 없이 홈으로 간다 | home |
| 3b | login-start | default | 신규면 방식을 고르고(소셜 = 약관 → 문자 인증 → 이름 확인, 휴대폰 = 번호 · 동의 한 줄 · 문자 인증 → 약관 → 이름 확인, F14) 이름 확인의 [시작하기](name-confirm-start)를 누르면 시트가 닫히고 홈으로 간다 (사용자 제보 버그: 눌려도 다음으로 가지 않던 것 — 눌리고 반드시 이동해야 한다). 로그아웃으로 왔으므로 이 시점 lastEntry=logout 이고, 로그인을 끝내면 member 로 바뀐다 | home |

## F14 · 가입 · 로그인 시트와 이름 확인 뒤 이동 (prd: 로그인 시작 · 실측비 결제의 간편 가입은 같은 절차)
로그인 · 가입 시트는 login-start · measure-payment · my · my-orders · home 에서 같은 컴포넌트 · 같은 testid 를 쓴다 (방식 시트 login-method-sheet, 방식 버튼 login-kakao · login-naver · login-apple · login-phone). 기존 가입자 판정 시점은 방식마다 다르다.
| 방식 | 판정 시점 | 신규 순서 (단계 표시) | 기존 가입자 (단계 표시) |
|---|---|---|---|
| 소셜(카카오 · 네이버 · Apple) | 소셜 인증 직후 연결된 계정인지 | 약관 → 문자 인증 → 이름 확인 (3단계) | 약관 건너뜀 → 문자 인증 1단계 → returnTo ("인증 1/1") |
| 휴대폰 (PRD §4 와 다른 해석 — 사용자 결정 2026-11-06) | 문자 인증 직후 가입한 번호인지 | 번호 입력 → [인증번호 받기] 위 동의 한 줄 → 문자 인증 → 약관 → 이름 확인. 문자 인증 단계는 단계 수 없이 "휴대폰 인증"만, 신규로 판정된 뒤 약관 2/3 · 이름 3/3 | 문자 인증 직후 바로 returnTo (판정 전 모습이 신규와 같아 단계 수를 보이지 않음) |
| 소셜 신규 · 번호가 이미 다른 계정 | 소셜 신규의 문자 인증 직후 번호로 한 번 더 | 그 계정에 이 소셜 방식을 연결 → account-linked-sheet 안내 + [계속하기](account-linked-continue) → returnTo (이름 확인 없이 · 약관은 이미 받음, 연결 시트에는 단계 표시 없음, 계정이 둘로 갈리지 않음) | (해당 없음) |

| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | login-start | default | 방식을 고른다(login-kakao · login-naver · login-apple · login-phone). 소셜이면 약관 시트(signup-terms-sheet, 처음엔 모두 비어 있음)에서 필수를 체크하거나 [모두 동의](terms-agree-all) 후 [다음](terms-next)을 누른다. 휴대폰이면 약관이 아니라 문자 인증(2)이 먼저 열린다 (사용자 결정 2026-11-06) | login-start |
| 2 | login-start | default | 문자 인증: sms-verify-sheet 에서 번호(sms-phone-input) 입력 → (휴대폰만) 바로 위 동의 한 줄 "인증을 위한 번호 이용 동의"(sms-phone-consent)를 체크 → [인증번호 받기](sms-send-code) → sms-code-sheet 에서 인증번호(sms-code-input) 입력 → [확인](sms-verify-submit). 틀리면 sms-verify-error 에서 다시 입력하거나 재요청한다. 휴대폰 신규는 여기서 약관(1의 약관 시트)으로 이어진다 | login-start |
| 2a | login-start | default | 소셜 신규가 문자 인증을 끝냈는데 그 번호(01099990000)가 이미 다른 계정이면, 이름 확인 없이(약관은 이미 받음) account-linked-sheet("이미 가입한 번호예요 · 카카오를 연결했어요" — 고른 방식 이름이 들어가며 단계 표시는 없다)를 보고 [계속하기](account-linked-continue)를 누른다. 그 계정에 이 소셜 방식이 연결되어 returnTo 로 간다 (pc-46) | home |
| 3 | login-start | existing-member | 이미 가입한 사람이면 약관(1)을 건너뛰고 인증(2)만 하거나(소셜), 인증 직후 바로 끝나며(휴대폰), 3a 로 간다 (이름 확인 없음, 단계 표시는 소셜만 "인증 1/1", 휴대폰은 "휴대폰 인증"만) | home |
| 4 | login-start | default | 신규 가입이면 이름 확인(signup-name-sheet)에서 이름(signup-name-input, 소셜은 미리 채워짐 · 휴대폰은 직접 입력)을 확인하고 [시작하기](name-confirm-start)를 누른다. 이름이 비어 있으면 회색 + 이유 한 줄 | home |
| 5 | login-start | name-saving | [시작하기]를 누르면 버튼이 진행 표시(name-save-progress)로 바뀌고 잠긴다 (measure-payment 7b 와 같은 시트) | home |
| 5a | login-start | name-save-error | 저장이 실패하면 시트 안 오류 한 줄(name-save-error) + [다시 시도](name-save-retry). 시트는 닫히지 않고 이름이 유지된다 (measure-payment 7c 와 같은 시트) | login-start |
| 6 | login-start | signing-in | 소셜 인증이 진행되는 동안 방식 버튼이 잠기고 진행 표시가 보인다 (이름 저장 중은 5) | login-start |

이름 확인 완료 · 기존 가입자 인증 완료 뒤 이동표 (같은 시트, 어디서 왔는지에 따라 목적지가 다르다. 신규 · 기존 가입자 모두 같은 도착이다):
| 시트를 연 곳 | 완료 뒤 도착 | 비고 |
|---|---|---|
| login-start (첫 실행 · 로그아웃 뒤) | home (default · 주문 없으면 no-order) | 온보딩은 다시 보이지 않음. 기존 가입자도 약관 · 이름 없이 같은 곳 |
| measure-payment ([3만 원 결제하고 기사님 찾기]) | measure-payment 에서 결제가 자동으로 이어짐 → 성공하면 order-detail | F2 7 · 7a. 기존 가입자는 인증 1단계 뒤 바로 결제 |
| my · logged-out | my default | F10 1a. 기존 가입자는 인증 1단계 뒤 바로 |
| my-orders · logged-out | my-orders default | F7. 기존 가입자는 인증 1단계 뒤 바로 |
| home · logged-out | home(default · multiple · no-order) | 기존 가입자도 홈 (약관 · 이름 없이 인증 1단계 뒤 바로) |
| 닫기(시트 X) · 뒤로 | 시트를 연 곳으로 돌아간다 (입력 · 선택 유지) | 둘러보기 중 로그인 요청 |


## F15 · 둘러보기 중 로그인 (prd: 핵심 과업 0 · 로그인 시작 [로그인 없이 가격부터 보기]) — 성공 기준 "로그인 없이 1분 안에 예상 가격"
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | onboarding | default | 처음 연 사람이 [건너뛰기]를 누른다 (탭 1) | login-start |
| 2 | login-start | default | 로그인하지 않고 [로그인 없이 가격부터 보기]를 누른다 (탭 2). 가격 질문이 바로 열리고 둘러보기 이력(lastEntry=browse)이 남아 다음에 앱을 열면 로그인을 묻지 않는다 | measure-request |
| 3 | measure-request | default | 도어 종류부터 답해 F1 에서 예상 가격대까지 로그인 없이 본다 (탭 3 이내 — 홈을 거치지 않는다). 뒤로 가 홈을 보는 사람은 3a 로 이어진다 | measure-request |
| 3a | home | logged-out | 탭을 거치지 않고 바로 로그인하려면 홈의 [로그인](login-link)을 누른다. 공통 로그인 시트(login-method-sheet)가 열리고, 신규는 이름 확인(F14)까지, 이미 가입한 사람은 인증 1단계만 하면 홈 default · multiple · no-order 로 돌아온다(returnTo = home.default). 시트를 닫으면 로그인 전 홈에 남는다 | home |
| 4 | home | logged-out | 둘러보다 [내 주문] 탭을 누르면 | my-orders |
| 5 | my-orders | logged-out | 로그인 시트(login-method-sheet)가 열린다. 신규는 방식에 따라 약관 · 문자 인증 · 이름 확인(F14)을 끝내면, 이미 가입한 사람은 약관 · 이름 없이 인증 1단계만 하면 내 주문 default 로 돌아온다. 시트를 닫으면 로그인 전 내 주문 안내에 남는다 | my-orders |
| 6 | home | logged-out | 하단 탭 [마이]를 누르면 | my |
| 7 | my | logged-out | [로그인](start-login)을 눌러 login-method-sheet 로 로그인한다. 신규는 이름 확인까지, 기존 가입자는 인증 1단계만 하면 마이 default 로 돌아온다 | my |
| 8 | measure-payment | default | 둘러보다 의뢰를 제출한 뒤 [3만 원 결제하고 기사님 찾기]를 누르면 가입 시트(login-method-sheet)가 열리고, 끝나면 결제가 자동으로 이어진다. 이미 가입한 사람이면 약관 · 이름 없이 인증 1단계 뒤 바로 결제가 이어진다 (F2 7 · 7a) | order-detail |

| L4 | wallet | default | 유료 A/S(as-request.wallet-insufficient)에서 온 충전이라 charge-sheet 는 부족한 방문비 이상인 가장 작은 1만 원 단위를 미리 골라 둔다. 충전하면 as-request 로 자동 복귀한다 — 사유 · 사진 · 글 · 희망 일시 · 지갑 선택 유지, 잔액 ≥ 방문비면 out-of-warranty(결제 버튼이 눌림 · 자동 결제 없음), 아직 모자라면 wallet-insufficient. 충전하지 않고 뒤로 오면 as-request.wallet-insufficient 로 돌아오고 입력은 그대로 남는다 — 입력을 버리는 것은 as-request 에서 나갈 때 as-leave-dialog 로 확인받은 경우뿐이다 | as-request |

## F16 · 고객센터 연결 (prd: 마이 *(v2)* · 문제 접수 결과 *(v2)* · 채팅 *(v2)* — 막다른 곳 없이 연락 수단 제공, 사용자 결정 wr-13)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | my | default | 마이의 [고객센터] 줄(contact-support)을 누른다 | my |
| 2 | my | default | customer-support-sheet 에서 [카카오톡 채널로 상담하기](support-kakao) 또는 [전화로 상담하기](support-call · 평일 오전 9시~오후 6시, 가 값)를 고른다. 프로토타입은 연결하지 않고 시트 안에 "테스트 버전이라 상담 연결은 되지 않아요"(support-test-notice)를 보인다. 시트의 "시공 당일 급한 일은 기사님 안심번호(오전 8시~오후 9시)로" 한 줄(support-masked-hint)은 주문 상세 기사 카드로 이어진다. 닫기(support-close)면 마이로 돌아온다 | my |
| 2a | my | support-after-hours | 운영 시간(평일 9~18시) 밖에 같은 시트를 열면 전화 줄(support-call)이 회색이고 시간 안내(support-hours-note "지금은 전화 상담 시간이 아니에요 · 다음 상담 시작 ○요일 오전 9시")가 보인다. 카카오톡 채널 상담은 그대로 눌린다. 다른 진입점(3 · 4 · 5)도 같다 | my |
| 3 | order-detail | in-progress | 주문 상세 하단 [고객센터 문의](contact-support)를 눌러 같은 시트를 연다 (취소 · 종료 · 문제 접수 상태도 같다) | order-detail |
| 4 | issue-result | appeal-rejected | 이의 신청까지 반려된 뒤 주 버튼 [고객센터 문의](contact-support)를 눌러 같은 시트를 연다 | issue-result |
| 5 | chat | closed | 닫힌 채팅에서 [고객센터 문의](contact-support)를 눌러 같은 시트를 연다 | chat |

## F17 · 홈 시공 사례 → 사례 상세 → 가격 알아보기 (prd: 홈 *(v2)* — 시공 사례 · 사용자 이슈 2026-11-06)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 시공 사례 구간의 4장 중 사례 카드(case-1)를 누른다. 더 보려면 [전체 보기](case-view-all) → F18. 예시 사례는 카드에 '예시'가 보인다 (로그인 전 logged-out · no-order · multiple 도 같다) | home |
| 2 | home | default | case-detail-sheet 에서 사진 여러 장을 넘겨 보고 별점 · 후기 한 줄 · 도어 종류 · 지역 · 공간을 읽는다. 닫기(case-detail-close)면 홈에 남는다 | home |
| 3 | home | default | [이 문으로 가격 알아보기](case-detail-start)를 누른다 (로그인 요구 없음) | measure-request |
| 4 | measure-request | door-preselected | 그 사례의 도어 종류가 미리 골라진 채(진입 B) 설치할 곳부터 묻는다 — 폭 → 옆벽 → 천장 → 설치 가능 결과 → 기존 문 → 예상 가격 (F20 4 부터와 같음 · 도어 종류 단계는 없음). case-list 의 사례 시트에서 와도 같다(F18) | measure-request |


## F18 · 시공 사례 목록에서 우리 집과 비슷한 사례 찾기 (prd: 홈 *(v2)* — 시공 사례 · 사용자 결정 2026-11-10)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 시공 사례 구간 제목 줄의 [전체 보기](case-view-all)를 누른다 (로그인 요구 없음 · logged-out · no-order · multiple 도 같다) | case-list |
| 1a | my-orders | empty | 주문이 없는 사람은 보조 [시공 사례 보기](view-cases)로 같은 목록(전체)에 들어온다 (F7 3a-1) | case-list |
| 2 | case-list | loading | 칩 한 줄은 보이고 카드 자리가 같은 크기 스켈레톤으로 잡힌 채 사례가 불러와지길 기다린다 | case-list |
| 2a | case-list | error | 불러오기에 실패하면 [다시 시도](retry)를 누른다 → loading 을 거쳐 default | case-list |
| 3 | case-list | default | 전체 사례를 2열 카드로 훑는다 (실제 후기가 먼저, 예시는 '예시' 배지와 함께 뒤) | case-list |
| 4 | case-list | filtered | 위쪽 도어 종류 칩(case-filter-{종류})으로 종류 하나를 고르면 그 종류만 남는다. 실제 후기가 0건이어도 그 종류 예시가 있으면 '예시' 배지로 보인다. [전체](case-filter-all)로 되돌린다 | case-list |
| 4a | case-list | empty | 고른 종류의 사례 · 예시가 모두 없으면 "아직 이 종류의 사례가 없어요 / 다른 종류를 고르거나 전체 사례를 둘러보세요"가 보인다. 비슷한 종류 사례는 끼우지 않는다. 칩으로 다른 종류를 고르거나 글자 행동 [전체 사례 보기](show-all-cases)를 누르면 전체로 돌아간다 | case-list |
| 5 | case-list | default | 사례 카드(case-1)를 눌러 case-detail-sheet 에서 사진 · 별점 · 후기 · 도어 종류 · 지역 · 공간을 읽는다. 닫기(case-detail-close)면 목록의 같은 자리에 남는다 | case-list |
| 6 | case-list | default | [이 문으로 가격 알아보기](case-detail-start)를 누른다 (로그인 요구 없음) | measure-request |
| 7 | measure-request | door-preselected | 그 사례의 도어 종류가 미리 골라진 채(진입 B) 설치할 곳부터 묻는다 (F20 4 부터와 같음, F17 4단계와 같음). 이 시트는 맥락 없는 목록(default · filtered)의 시트라 [이 문으로 가격 알아보기]다 — from-measure 맥락(F19)에서는 이 버튼이 없다 | measure-request |

## F19 · 도어 종류를 고르다가 그 종류 사례 보기 (prd: 실측 의뢰 · 홈 *(v2)* — 시공 사례 · 사용자 결정 2026-11-10)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | measure-request | door-picked | 진입 A(F1)의 도어 종류 단계에서 종류 하나를 고르면(아무것도 안 고른 모습은 door-recommended) 질문 제목 아래 · 도어 종류 그리드 위 가운데에 보조 [이 문 사례 보기 ›](view-door-cases)가 나타난다. 누른다 (고르기 전 · 모르겠어요에는 없음. 진입 B 는 도어 종류 단계가 없어 이 흐름이 없다) | case-list |
| 2 | case-list | from-measure | 그 종류로 이미 걸러진 목록이 열린다(실측 의뢰에서 들어왔다는 진입 맥락 from=measure 이 시작된다). 사례 카드(case-1)를 눌러 case-detail-sheet 를 연다. 칩으로 다른 종류를 보아도 실측 의뢰에서 고른 종류는 바뀌지 않는다 | case-list |
| 2a | case-list | from-measure | 칩 [전체](case-filter-all) 또는 다른 종류 칩을 누르면 목록 모습만 바뀌고(전체 · 다른 종류) from-measure 맥락은 유지된다 — 시트 행동은 계속 [이 문으로 고르기], 뒤로는 계속 measure-request | case-list |
| 2b | case-list | loading | 맥락이 있는 채 칩은 보이고 카드 자리는 스켈레톤이다. 모습은 F18 2 와 같고 끝나면 맥락 유지 채로 from-measure(걸러진 목록)로 간다 | case-list |
| 2c | case-list | error | 불러오기에 실패하면 [다시 시도](retry)를 누른다 — 모습은 F18 2a 와 같지만 도착은 default 가 아니라 loading 을 거쳐 from-measure 이다(맥락 유지) | case-list |
| 2d | case-list | empty | 고른 종류의 사례 · 예시가 모두 없어 empty 로 열리면 [전체 사례 보기](show-all-cases)를 누른다 — 모습은 F18 4a 와 같지만 도착은 전체 default 가 아니라 맥락이 유지된 전체 목록이다(시트 행동 [이 문으로 고르기], 뒤로 = measure-request) | case-list |
| 3 | case-list | from-measure | 시트의 [이 문으로 고르기](case-detail-pick)를 누른다 — [이 문으로 가격 알아보기]는 이 상태에 없다(새 의뢰를 하나 더 열지 않기 위해) | measure-request |
| 3a | case-list | from-measure | 마음에 드는 사례가 없으면 뒤로가기(case-list-back)를 누른다 | measure-request |
| 4 | measure-request | door-picked | 도어 종류 단계가 그대로 남아 있고 앞서 답한 설치 질문(설치할 곳 · 폭 · 옆벽 · 천장 · 벽 공사)도 유지된다. [이 문으로 고르기]로 왔다면 그 사례의 종류가 골라진 채이며, 어려운 문이면 '실측 때 확인해요' 안내가 보인다. [다음]으로 기존 문(F1 1g)을 이어 간다 | - |

## F20 · 도어 종류 상세에서 우리 집에 달 수 있는지 확인 — 도어 먼저 (prd: 홈 *(v2)* · 실측 의뢰 · 구조 먼저 개정 2026-11-13 · 진입 B)
> 홈 도어 종류 타일은 질문으로 바로 가지 않고 상세로 간다. 시공 사례 시트의 [이 문으로 가격 알아보기](F17 · F18)는 상세를 건너뛰고 4 단계로 바로 들어온다(사례를 이미 본 사람이라 상세를 반복하지 않음 — 가정). 판정 규칙은 모두 Q-09 확인 필요(가).

| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | '도어 종류' 구간의 타일(door-type-{id}, 9종)을 누른다 (로그인 요구 없음 · logged-out · no-order · multiple 도 같다) | door-detail |
| 2 | door-detail | loading | 문 설명이 불러와지길 기다린다(맨 위 모양은 default 와 같게 — 아이콘 자리 스켈레톤은 카드 밖 · v11) | door-detail |
| 2a | door-detail | error | 불러오기에 실패하면 [다시 시도](retry)를 누른다 | door-detail |
| 3 | door-detail | default | 맨 위 3D 문 아이콘(목록과 같은 그림)과 아래 '눌러서 열어 보기' 안내를 본다. 아이콘을 누르면 같은 그림체의 열린 모습 아이콘으로 바뀌고(최대 1초 안팎 전환 · 자동 재생 없음), 다시 누르면 닫힌 모습으로 돌아온다(3a). 이어서 어울리는 공간 · 움직임 3가지 · 설치 조건(한 블록 · 줄마다 작은 선 아이콘 · 안에 움직이지 않는 3D '위에서 본 그림' 이미지 — v11) · 장단점 · 대략 가격대를 읽고, 이 문 사례는 2장 이상이면 좌우로 밀어 넘기며(스크롤 막대 없음), 1장이면 한 장 카드로 본다(v11) · 이어서 맞춤 옵션 6가지(줄마다 선 아이콘) · 특징(모두 읽기만 · 맞춤 옵션은 누를 수 없음). 사례 카드(door-case-1)를 누르면 사례 시트가 열리고 닫기만 있다(닫아도 아이콘의 열림 · 닫힘은 유지). 뒤로는 홈(단, 4~9 질문 중 고른 문 칩으로 온 경우는 뒤로 = 질문의 직전 단계, 답 유지 · 다시 들어오면 닫힌 모습으로 시작하고, [우리 집에 달 수 있는지 확인]을 누르면 앞 답(설치할 곳 · 폭 · 옆벽 · 천장 · 벽 공사)이 유지된 채 문만 바뀐 문으로 설치 가능 결과 8 · 8a · 8b 로 간다). 사례가 4개 이상인 문은 사례 3개까지만 보이고 목록 끝 '사례 더 보기 ›'(door-cases-more)가 붙는다(3b · v12). 9종 모두 사례 칸이 보인다 — 사례가 없던 피벗 · 양개 슬라이딩은 '예시' 배지 사례 1장(한 장 카드). 설치 조건 그림 이름표는 그림 시점에 맞는 말(ux-writer · v12). 하단 [우리 집에 달 수 있는지 확인](check-fit)을 누른다 | measure-request |
| 3a | door-detail | icon-open | 아이콘을 눌러 열린 모습이 보이는 상태(?state=icon-open). 나머지 블록과 [우리 집에 달 수 있는지 확인](check-fit)은 3 과 같다. 모션 줄이기 설정이면 누를 때 움직임 없이 바로 바뀐다(별도 상태 없음 · 모습이 같아 제외) | measure-request |
| 3b | door-detail | cases-many | (v12 · ?state=cases-many) 3 과 같고 사례가 4개 이상이라 사례 3개 + '사례 더 보기 ›'(door-cases-more) 카드가 가로 목록 끝에 보인다. 카드를 누르면 사례 시트가 아니라 그 문으로 걸러진 시공 사례 목록으로 간다 — 목록에서 뒤로 = 이 화면(닫힌 모습으로 다시 시작). 하단 [우리 집에 달 수 있는지 확인](check-fit)은 3 과 같다 | case-list |
| 3c | case-list | from-door | (v13 · 앱 바 제목 없이 뒤로가기 '{door} 상세로' 글자만 끝까지 보임) 그 문 종류로 걸러진 목록(카드마다 '예시' 배지는 실제 후기가 없는 종류만)을 훑고, 칩으로 다른 종류도 볼 수 있다(맥락 유지). 카드를 누르면 사례 시트가 열리고 [이 문으로 가격 알아보기](case-detail-start)로 4 단계(진입 B)에 간다. 뒤로(글자 '{door} 상세로') = door-detail 의 그 문 | measure-request |
| 4 | measure-request | door-preselected | 고른 문이 채워진 채 설치할 곳을 고른다 (1/6). 뒤로는 온 곳(door-detail · 사례 시트에서 왔으면 홈 / case-list). 위쪽 고른 문 칩을 누르면 door-detail 로 가서 다른 문을 볼 수 있다(가능 판정 뒤에도 · 뒤로 가면 그 질문 단계로 돌아오고 답은 유지 — 3 참고). 사례 시트에서 왔으면 칩은 눌리지 않는 표시이고 문을 바꾸려면 뒤로 | measure-request |
| 5 | measure-request | step-width | 폭을 고른다 (2/6) | measure-request |
| 6 | measure-request | step-sidewall | 옆벽을 그림으로 고른다 (3/6) | measure-request |
| 7 | measure-request | step-ceiling | 천장을 고른다 (4/6) | measure-request |
| 7a | measure-request | step-wallwork | [조건부 — 고른 문이 포켓이고 옆벽이 '거의 없어요'일 때만] 벽 공사 가능 여부를 고른다 | measure-request |
| 8 | measure-request | door-fit-ok | 옆벽 판정이 가능이면 "우리 집에 달 수 있어 보여요(참고용 · 실측 때 확정)"를 읽고 [다음]을 누른다 (5/6) | measure-request |
| 8a | measure-request | door-fit-hard | 어려우면 이유 한 줄과 비슷한 대안 문 카드를 본다. 대안을 고르고(첫 대안이 미리 골라짐) [이 문으로 바꾸기]를 누르면 판정 화면을 반복하지 않고 바로 9(step-existing)로 가며 위쪽 고른 문 칩이 바뀐 문으로 갱신된다. 글자 [그대로 진행]은 원래 문을 유지한다(예상 가격에 '실측 때 설치 가능 여부를 먼저 확인해요' 한 줄) | measure-request |
| 8b | measure-request | door-fit-unsure | 옆벽 · 벽 공사를 모르겠어요로 답했으면 "지금은 알 수 없어요 · 실측 때 확인해요"를 읽고 [다음]을 누른다 | measure-request |
| 9 | measure-request | step-existing | 기존 문 유무를 고른다 (6/6) | measure-request |
| 10 | measure-request | loading | 예상 가격대 계산을 기다린다 | measure-request |
| 11 | measure-request | estimate | 예상 가격대를 확인한다(천장에 따라 추가 작업 한 줄 extra-work-note · 어려운 문을 그대로 진행했으면 door-check-note). 종류 · 폭 · 기존 문 중 '모르겠어요'가 있으면 estimate-unsure(가격대가 넓어요 · 진입 B 는 종류가 정해져 있어 폭 · 기존 문만 해당), 옆벽 · 천장 · 벽 공사만 모르겠어요면 estimate + install-check-note(가격대는 그대로). estimate-unsure 에도 조건에 따라 extra-work-note · door-check-note · install-check-note 가 함께 붙는다. 이후 F2 로 이어진다 | - |


## F21 · 가격 알아보기 · 실측 예약 도중 나가기 (prd: 실측 의뢰 · 홈 *(v2)* — 나가기 개정 2026-11-13 · F1 · F20 · F2 의 어느 단계에서든)
> 질문 단계 · 예상 가격 결과 · 실측 예약 3단계 · 확인의 앱 바 오른쪽 닫기(✕ · exit-flow)로 나간다. 결제(measure-payment)는 이 흐름 밖이라 닫기 버튼이 없다. 저장 보관 기간은 Q-04 임시값(가). 재진입 규칙: 진입 A(홈의 가격 알아보기 등)로 다시 들어오면 저장된 draft(step · answers)에서 이어서 시작하고(draft/resume, 추가 화면 없음), 진입 B(문 상세에서 새 문으로)는 그 문으로 새로 시작한다. 진입 B 의 미리 고른 문은 '답 있음'이 아니다. 다이얼로그 제목은 구간별(가격 알아보기 구간 / 실측 예약 구간 각각)로 ux-writer 가 정한다.

| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | measure-request | step-sidewall | 질문 도중(답이 하나라도 있는 상태) 앱 바 오른쪽 닫기(exit-flow)를 누른다. 왼쪽 뒤로가기는 이전 질문으로 가는 그대로다 | measure-request |
| 1a | measure-request | step-address | 실측 예약 도중에도 같다 — 닫기(exit-flow)를 누르면 지금까지 답(가격 알아보기 답 포함)이 있어 확인 다이얼로그가 뜬다. schedule · step-extra · confirm · estimate · estimate-unsure · 나머지 질문 단계도 같다 | measure-request |
| 2 | measure-request | step-sidewall | 확인 다이얼로그(exit-confirm-dialog)에서 '가격 알아보기를 그만할까요? · 지금까지 답한 내용은 저장돼서 다음에 이어서 할 수 있어요'를 읽고 [계속하기](exit-cancel)를 누르면 다이얼로그만 닫히고 그 질문에 그대로 남는다 | measure-request |
| 3 | measure-request | step-sidewall | 같은 다이얼로그에서 [홈으로](exit-home)를 누르면 지금까지 답이 draft 로 저장되고 홈으로 간다 | home |
| 3a | measure-request | default | 아무것도 고르지 않은 첫 질문에서 닫기(exit-flow)를 누르면 다이얼로그 없이 바로 홈으로 간다(진입 B 에서 문만 미리 골라 둔 경우도 같다 — 설치할 곳부터 아무것도 안 골랐으면 답 없음) | home |
| 4 | home | default | 홈으로 돌아와 있다 | home |
| 5 | home | default | 홈의 [가격 알아보기](진입 A)로 다시 들어온다 | measure-request |
| 6 | measure-request | step-sidewall | 저장된 draft 의 단계 · 답으로 이어서 시작한다(예: 옆벽 질문에서 나갔으면 그 질문부터, 앞 답은 채워진 채). 추가 화면 없음 | - |
| 7 | door-detail | default | (진입 B) 문 상세에서 새 문으로 가격 알아보기를 시작한다 | measure-request |
| 8 | measure-request | default | 저장된 draft 와 상관없이 그 문으로 새로 시작한다 | - |

## 고객 관점 기획 검토 반영 메모 (2026-11-11 · design/06-planning-review · 빌더 · ux-writer · rules-builder 인계)

> 구조(상태 · 주 행동 · 겹침 화면)는 screens.json 이 정한다. 아래는 계약에 담기지 않는 문구 · 목업 데이터 · 판단 기록이다. 정책값은 모두 design/06-planning-review/policy-applied.md 의 가 값.

### 구조 판단 기록
| 지적 | 판단 | 반영 |
|---|---|---|
| B-06 | 결제 실패에 보조 행동 추가 | measure-payment.error · quote-checkout.pay-error 에 [다른 결제 수단으로 결제](pay-other-method) → payment-method-sheet 겹침 화면. 주 행동은 [다시 결제하기] 그대로 |
| C-01 · C-04 · P-05 | 시공일 결정을 별도 상태로 둠 (후보가 도착해야 고를 수 있어 production 의 변형이 아니라 다른 할 일) | order-detail 에 schedule-pick 추가(주 행동 pick-install-slot, install-slot-sheet = issue-result revisit-slot-sheet 패턴). schedule-confirmed 에 보조 [일정 바꾸기] + install-change-sheet. 제외였던 schedule-change-requested 를 필수 상태로 전환(PRD flags 배너). 마감 지난 모습은 요소 변형 |
| C-03 | 요소 | schedule-confirmed · schedule-change-requested 의 prep-card (상태 · 주 행동 변화 없음) |
| C-09 | 주 행동 변경 | order-detail.done 주 행동 none → single(write-review). screens.json 의 "done(카드 없음)" 정의를 '후기 남기기' 카드로 고침 |
| C-10 · P-07 | 겹침 화면 추가 | done · done-review-* · as-requested 에 warranty-sheet (view-warranty) |
| C-13 · P-09 | 요소 | as-request.status · order-detail.as-requested 'A/S 일정' 칸 (상태 추가 없음. 배정 전 "조율 중" 변형은 테스트 후 판단) |
| A-11 · P-02 | 상태 추가 | measure-request.estimate-unsure (요소 변형으로는 캡처되지 않아 상태로 둠) |
| 질문 단계 캡처 | 필수 상태로 정의 | measure-request 에 step-place · step-width · step-existing · step-address · step-extra 추가 (주 행동 next-step). 빌더는 draft 목업(scenarios)으로 각 단계에 도착하게 하고 캡처 대상에 넣는다 |
| C-16 · P-15 | 겹침 화면 추가 | my.default 에 customer-support-sheet-test-notice (support-kakao 클릭 → support-test-notice). 시트는 모든 진입점 공통 |
| A-13 · B-03 · B-14 · B-15 · B-16 · B-19 · C-06 · C-08 · C-12 | 요소만 | 계약에는 화면 purpose 의 요소 목록으로만 반영. 상태 · 주 행동 변화 없음 |
| A-02 · A-09 · A-12 · B-02 · B-04 · B-09 · B-10 | 문구 · 요소 수준 | A-09 폭 그림 · 구간 기준은 step-width, B-04 요약 추가는 measure-payment, 나머지는 ux-writer 문구 |

### ux-writer 인계 (문구)
- A-02 로그인 시작 보조 행동 "로그인 없이 가격부터 보기"(D-01, 도착지 measure-request — screens.json login-start purpose 에 반영) · B-02 확인 단계 "시공을 진행하지 않으면 실측비는 돌려드리지 않아요"(P-03, confirm-fee-note — screens.json measure-request purpose 에 반영).
- B-09 기사 찾는 중 안내 순서 정정(배정 전 언제든 전액 환불, P-11). B-10 환불 받는 곳을 결제 수단에 맞춰 "결제한 카드로 취소돼요" / 지갑일 때만 지갑 설명(P-10).
- C-05 schedule-confirmed 셋째 줄을 환불 경고에서 준비 안내 요약으로. 환불 제한은 [주문 취소] 확인창에만.
- 고객센터 시트 "테스트 버전이라 상담 연결은 되지 않아요" · "시공 당일 급한 일은 기사님께 안심번호로(오전 8시~오후 9시)".
- 프로토타입에 현장 추가 작업 동의 화면은 없다 — C-06 · P-06 문구는 "앱에서 금액을 보여 드리고 동의를 받은 뒤 진행해요"로만 약속한다.

### 목업 데이터 인계 (빌더)
- 지난 날짜 제거: 확인(confirm) 희망 일시 11/9 · 11/10 → 오늘(2026-11-11) 이후 날짜, 확정 일정도 모두 미래.
- 예상 가격대가 답(종류 · 폭 · 모르겠어요)에 따라 달라지게. 모르겠어요 포함이면 estimate-unsure 로 넓은 범위.
- 카드로 결제한 목업은 환불 안내 · 취소됨 카드 · 결제 내역이 카드 기준("결제한 카드로 취소"). 지갑 결제 목업만 지갑 환불금.
- 견적 금액 항목마다 설명 한 줄(예: 추가 작업 — 바닥 레벨 조정). 처음 본 예상가와 견적이 범위 안인 값으로.
- 보증 종료일은 시공 완료일 + 1년. A/S 상태 목업에는 확정 방문 일시 · 담당 기사 이름을 채운다.
- 새 상태 도착 방법: order-detail schedule-pick · schedule-change-requested · measure-request step-* · estimate-unsure 는 기존 ?state= 방식(scenarios)으로 열리게 한다.

## 구조 먼저 개정 메모 (2026-11-13 · design/06-planning-review/door-install-conditions.md · 내부 피드백 + Q-09 · 빌더 · ux-writer 인계)

> 판정 규칙의 '가' 값은 프로토타입 임시값이다. 모든 규칙에 **Q-09 확인 필요(가)** 가 걸려 있고, 화면에는 '참고용 · 실측 때 확정' 성격 안내만 보인다(가 · Q-09 표시를 고객에게 노출하지 않는다).

### 판정 규칙 요약 (Q-09 확인 필요(가))
| 질문 | 답 | 도어 판정 (가) |
|---|---|---|
| 옆벽 | 양쪽 다 있어요 | 원슬라이딩 · 히든(행거) · 양개 연동 · 2연동 · 3·4연동 · 폴딩 · 여닫이(스윙) · 피벗 추천 · 포켓 회색(벽 속 자리 필요) |
| 옆벽 | 한쪽만 있어요 | 원슬라이딩 · 히든 · 2연동 · 3·4연동 · 폴딩 · 여닫이 · 피벗 추천 · 양개 연동 회색(양쪽 옆벽 모두 필요) · 포켓 회색 |
| 옆벽 | 거의 없어요 | 폴딩 · 여닫이 · 피벗 추천 · 원슬라이딩 · 히든 · 양개 · 연동 계열 회색(옆벽이 짧음) · 포켓은 벽 공사 질문 답에 따름(가능해요 추천 · 어려워요 회색 · 모르겠어요 실측 확인) |
| 옆벽 | 모르겠어요 | 배지 없이 전 종류 선택 가능 + '실측 때 확인해요' |
| 천장 | 평평한 석고 | 문 추천 불변. 예상 가격에 '추가 작업이 생길 수 있어요'(보강 — 기사님 확인 1순위) |
| 천장 | 콘크리트 · 목재 | 추가 안내 없음 |
| 천장 | 우물천장 · 몰딩 | 추가 안내 한 줄(몰딩 정리 · 레일 위치 확인) |
| 천장 | 모르겠어요 | 추가 안내 한 줄 + '실측 때 확인' (가격 범위는 넓히지 않음) |

기준 근거: 도어 종류별 옆벽 길이는 '문 여는 폭 + 50mm 여유'(가)를 앱이 mm 로 묻지 않고 그림 선택지로 대신한다. 옆벽 4지선다를 위 표로 옮기는 구체 매핑(특히 '한쪽만' = 문 폭 이상 한쪽 · 연동 계열의 1/3 구간)은 구조 판단이며 Q-09 에서 기사님 확인이 필요하다.

### 도어 종류 10종 (모르겠어요 포함)
one-sliding(추가 · Perfect 1 Door) · perfect-sliding · two-sliding · double-sliding · pocket · hanger · folding · pivot(한국 판매 확인 필요 — Q-09) · swing · unknown. 홈 타일 · 상세는 unknown 제외 9종, 질문 도어 단계는 10종 전부.
- ux-writer(표시명 정리 후보): 행거 → 히든(행거) · 퍼펙트 슬라이딩 3~6연동 → 3·4연동 · 스윙 → 여닫이(스윙) · 원슬라이딩 신규 문구 · 옆벽 4지선다 · 천장 4지선다 · 벽 공사 질문 · 도어 추천 배지 · 어려운 문 이유 한 줄(문마다) · 실측 때 확인 안내 · door-fit 결과 3종 · 대안 문 안내 · '추가 작업이 생길 수 있어요' 한 줄 · door-detail 문구(작동 방식 · 장단점 · 필요한 구조 조건 · 가격대 10종 중 9종).
- 빌더: 옆벽 그림 선택지 · 천장 선택지 아이콘/그림 · 모든 단계가 ?state= 로 열림(door-detail 은 door 파라미터 · measure-request 진입 B 는 door 미리 선택) · 질문 진행 표시 6단계 · 케이스 목업(원슬라이딩 사례 · 예시 1건 이상 · 필터 칩 case-filter-one-sliding) · estimate 목업은 석고 천장 답 · estimate-unsure 목업은 모르겠어요 포함.

### 영향 정리
| 대상 | 변경 |
|---|---|
| measure-request | 상태 추가 8개(door-preselected · step-sidewall · step-ceiling · step-wallwork · door-recommended · door-fit-ok · door-fit-hard · door-fit-unsure) · step-place 제외(default 에 합침) · door-picked 는 도어 종류 단계의 '고른 모습'으로 재정의 · 진행 표시 6단계 |
| door-detail | 신설(default · loading · error, 겹침 화면 사례 시트 1개) · 2026-11-13 보강: 열림 모션 · 어울리는 공간 · 움직임 3 · 자리/바닥/공사 · 맞춤 옵션 · 특징 블록 + 상태 motion-reduced 1개 추가(F20 3 · 3a) · screens.json v9 · v10(2026-11-13): 2D 정면 도면 모션 폐기 → 3D 아이콘 눌러 열린 모습 전환 · 상태 motion-reduced 제외(사유 기록) · icon-open 추가 · 사례 가로 스와이프(막대 숨김) · screens.json v10 · v11(2026-11-13): 위에서 본 그림 2D 도면 → 3D 이미지 9종 · 설치 조건 3줄 · 맞춤 옵션 6줄 선 아이콘 · 이름 카드 왼쪽 정렬 · 사례 1장이면 한 장 카드 · loading 맨 위 default 와 같게 · v12(2026-11-13): 사례 4개 이상이면 3개 + 사례 더 보기 카드(door-cases-more) · 상태 cases-many 추가 · 사례 0개 문 2종(피벗 · 양개 슬라이딩)에 예시 1장 · 설치 조건 그림 이름표 시점에 맞는 말 · screens.json v12 |
| home | 도어 종류 타일 → door-detail · start-estimate 는 진입 A |
| case-list | v12: 상태 from-door 추가(문 상세 사례 더 보기로 진입 · 뒤로 = door-detail · 시트 행동 = 가격 알아보기, F20 3c) · [이 문으로 가격 알아보기] → 진입 B · from-measure 는 진입 A 의 도어 종류 단계 맥락 · 원슬라이딩 칩 |
| login-start | 로그인 없이 가격부터 보기 → 진입 A (default) — 계약 문구 변경 없음 |
| F1 · F17 · F18 · F19 · F20(신설) | 위 표의 행 변경 |

### v13 진행 표시 개정 메모 (2026-11-13 · 사용자 피드백: 예상 가격 뒤 예약 단계가 '6단계 중 6단계'로 보여 혼동)
- measure-request: 가격 구간 '6단계 중 N단계' 유지 · estimate 계열 · loading 막대 없음 · step-address / schedule / step-extra = '실측 예약 · 3단계 중 N단계' + 3칸 막대(새 구간 이름) · confirm · out-of-area 계열 · error 막대 없음 · 결제는 measure-payment 별도 화면이라 막대 밖. 진입 A/B 같음.
- case-list from-door(rv-182 Minor): 앱 바 제목을 숨기고 뒤로가기 글자를 다 보이게 하는 구조로 정함. 글자 · 크기는 rules-builder 몫.
- 빌더 · ux-writer 인계: 구간 이름 '실측 예약' · '3단계 중 N단계' 문구는 content.json 키(ux-writer), 막대 3칸 구현은 prototype-builder.

### 확인 가정
- 사례 시트 [이 문으로 가격 알아보기]는 door-detail 을 거치지 않고 진입 B 의 설치할 곳으로 바로 간다(요청의 '같은 규칙'을 질문 순서가 같다는 뜻으로 읽음). 사용자가 상세 경유를 원하면 case-detail-start 도착지만 door-detail 로 바꾼다.
- 진입 B 에서 포켓이 아닌 문에 옆벽 '거의 없어요'를 답해도 벽 공사 질문은 하지 않는다(그 문의 판정은 옆벽 규칙만).
- 진입 B 에서 천장 답은 설치 가능 결과를 바꾸지 않고 예상 가격 안내만 바꾼다.
