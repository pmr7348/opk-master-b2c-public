해결됨 — 라운드 9 PASS
해결됨 — 라운드 7 PASS

# fix-list · 라운드 6 (v2 2회차 · 최대 3라운드)

> v2 소비자 앱 최종 검수 2회차 FAIL. 앞 목록은 history/fix-list-r5.md. 전체 지적은 review.json (미해결 Critical 0 · Major 1 · Minor 11). 지난 회차 28건 중 21건 해소, Major 8건 중 7건 해소 · rv-64 는 Minor 로 낮춤.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-78 | wallet.default (wallet.default.charge-done-toast · wallet.charging · wallet.charge-error 함께) | Major | 지갑 내역 합(+50,000 +20,000 +3,000 −30,000 −30,000 = 13,000원)이 잔액 12,000원과 다르고, 충전금 9,000원도 내역상 10,000원과 다르다. 잔액 · 충전금 · 환불금을 내역에서 계산하거나 내역 금액을 잔액 12,000 · 충전금 9,000 에 맞게 고친다(src/mocks/data/app.ts · wallet.ts). 충전 뒤 값도 같은 계산에서 | prototype-builder | ui-detail:I · usability:정확성 · pyramid-2 |
| 2 | rv-79 | completion-review.default.issue-reported-toast | Minor | 문제 접수 뒤에도 「체크하지 않아도 완료 확인을 누를 수 있어요」 문장과 체크 상자 3개가 눌리는 모양으로 남는다. 접수 뒤에는 설명 문장을 빼고 체크 상자를 읽기 전용(또는 카드 접기)으로, 맨 위 안내 아래 [접수 결과 보기] 보조 버튼을 둔다(새 문구 키는 ux-writer). 같은 화면의 [자세히 보기] 누르는 영역 87×36 → 40 이상(rv-65 함께) | prototype-builder | usability:변화제시성 · usability:예측가능성 · prd |
| 3 | rv-56 | issue-result.revisit.revisit-slot-sheet | Minor | design-rules §14 「시트 안 선택 타일 면」대로 재방문 일정 타일 미선택 면을 `--seed-color-bg-neutral-weak` 로(지금 면 = 시트 흰색 1:1 — 측정: design/04-build/evidence/rv-56--issue-result--revisit--revisit-slot-sheet--audit.json). RadioGroupField 행 대신 SelectTile surface="on-sheet" | prototype-builder | ui-detail:H · ui-detail:L |

- 남은 open Minor 는 review.json 에 두고 다음 라운드로 넘긴다: rv-53(낱말 묶음 가운데 줄바꿈 4곳 · prototype-builder) · rv-64(링크 시작선 16 안쪽 · prototype-builder) · rv-65(접수 뒤 [자세히 보기] 36 — 2순위와 함께) · rv-67(재인증 번호 두 번 · prototype-builder) · rv-74(받을 곳 1개인 고르기 시트 · prototype-builder) · rv-80(보증 기간 연도 없음 · 탈퇴 불가 진행 중 건수 · prototype-builder) · rv-81(재방문 확정 배지가 아이콘 위 · prototype-builder) — 손이 남으면 rv-64 · rv-80 · rv-81 은 고치기 쉬워 이번 라운드에 같이 고쳐도 된다.
- ux-writer 몫 Minor(rv-69 quote-checkout.pay-error 「다른 결제 수단으로」 · rv-82 지갑 부족 「충전하면 결제할 수 있어요」 두 번)는 문구 변경이라 이번 fix-list 밖 — 수정 라운드의 설계 수정은 모아서 재승인 한 번(RUNBOOK).
- 다시 캡처한 뒤 빌더 after 증거(evidence/rv-*--after.json)는 **최종 캡처와 같은 코드 해시**로 남길 것 — 이번 라운드 after 증거는 sha256:bad44c6b… 로 최종 해시(9a0a6b86…)보다 앞서 참고로만 썼다. responsive-check.json 은 최종 해시로 남긴 것이 맞았다.
