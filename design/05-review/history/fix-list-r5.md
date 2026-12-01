# fix-list · 라운드 5 (v2 1회차 · 최대 3라운드)

> v2 소비자 앱 첫 최종 검수 FAIL. 앞 v1 목록은 history/fix-list-r4.md. 전체 지적은 review.json (미해결 Major 8 · Minor 20).

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-58 | issue-result.compensation.compensation-received-toast (completion-review.default.issue-reported-toast · profile-edit.default.profile-saved-toast · measure-request.out-of-area.open-alert-toast 함께, rv-55 revisit-confirmed-toast 도 같은 원인이면 함께) | Major | 행동이 끝났다는 토스트 뒤에도 화면이 행동 전 그대로다 — 보상 받은 뒤 [보상 받기] 활성 · 문제 접수 뒤 「7일 남음 · 자동으로 완료돼요」와 두 버튼 · 저장 뒤 [저장하기] 활성 · 오픈 알림 신청 뒤 같은 버튼. 행동이 끝나면 다음 상태 화면으로 바꾼 뒤 토스트를 띄운다(보상 완료 머리글 · issue-result 이동 또는 멈춤 안내 · 저장값을 처음 값으로 · 신청 완료 비활성). 재방문 확정 뒤에는 확정 일정이 잘리지 않게(배지 「재방문 12월 14...」 — 측정: design/04-build/evidence/rv-55--issue-result--revisit--revisit-confirmed-toast--audit.json) | prototype-builder | usability:변화제시성 · usability:사전방지성 · pyramid-2 · prd |
| 2 | rv-63 | measure-payment.default.payment-method-sheet (quote-checkout.default.payment-method-sheet · quote-checkout.wallet-insufficient · measure-payment.wallet-insufficient · my.default · wallet.default 함께) | Major | 같은 사람 지갑 잔액이 12,000 · 80,000 · 3,500,000 · 2,700,000원으로 화면마다 다르다. 목 데이터 잔액을 한 값에서 나오게 하고 결제 수단 시트 잔액 · 부족 금액 · 충전 뒤 잔액을 그 값에서 계산한다 | prototype-builder | ui-detail:I · usability:정확성 · pyramid-2 |
| 3 | rv-59 | wallet.charge-error (지갑 부족 화면의 충전 실패 시트도 같은 컴포넌트면 함께) | Major | 충전 실패 시트에 「잔액은 그대로예요. 카드 한도를 확인하고…」 Callout 이 DOM 에는 있으나 그려지지 않는다(픽셀 면 흰색 — 측정: design/04-build/evidence/rv-59--wallet--charge-error--audit.json). AppSheet icon="pay-fail" 분기에서 본문이 보이게 고친다 | prototype-builder | usability:오류회복성 · pyramid-2 · prd |

- 남은 open Major 5건(rv-51 home.multiple 카드 넘김 · rv-55 재방문 확정 배지(1순위와 함께 처리 권장) · rv-57 문제 접수 · A/S 사진 · rv-60 보증금 지급됨 · 보상 시트 · rv-64 접수 결과 보기 링크 18)은 review.json 에 두고 다음 라운드로 넘긴다. 손이 남으면 rv-51 · rv-64 는 고치기 쉬워 이번 라운드에 같이 고쳐도 된다.
- rules-builder 몫 Minor(rv-56 시트 안 타일 면 · rv-62 아이콘 PNG 정규화 · rv-65 누르는 영역 규칙 · rv-70 잠긴 스위치 · rv-71 기한 세 번 · rv-72 상태 아이콘 3개)와 ux-writer 몫 Minor(rv-49 · rv-54 · rv-69)는 설계 변경이라 이번 fix-list 밖 — 수정 라운드의 설계 수정은 모아서 재승인 한 번(RUNBOOK).
- 캡처 다시 찍은 뒤 360 폭 반응형 증거(evidence/responsive-check.json)도 최종 해시로 다시 남길 것 — 지금 파일은 최종 캡처보다 앞선 코드 기준.
