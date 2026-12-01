해결됨 — 라운드 22 PASS
해결됨 — 라운드 21 PASS
해결됨 — 라운드 20 PASS
해결됨 — 라운드 19 PASS
해결됨 — 라운드 18 PASS
해결됨 — 라운드 17 PASS
해결됨 — 라운드 16 PASS
해결됨 — 라운드 15 PASS
해결됨 — 라운드 14 PASS
해결됨 — 라운드 12 PASS

# fix-list · 라운드 11 (v6 최종 검수 · 최대 3라운드)

> 최종 검수 라운드 11 FAIL (위계 4 · 가독성 4 · 밀도 4 · 일관성 4 · 사용성 3 · 라이팅 3). 앞 목록은 history/fix-list-r6-closed.md. 전체 지적은 review.json (미해결 Critical 0 · Major 2 · Minor 5).

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-98 | home.default.case-detail-sheet (home 4상태 공통) | Major | 예시 사례 시트에서 별점 줄(별 5 + 숫자)을 빼고, 후기 자리의 두 줄(「남겨진 한 줄 후기가 없는 사례예요」 · 「실제 후기가 아닌 예시 사례예요」)을 한 줄로. §20.13 에 예시 분기 한 줄 → 문구 정리(ux-writer) → 코드 분기(prototype-builder) | rules-builder | usability:정확성 · pyramid-2 · prd · writing:원칙8 |
| 2 | rv-99 | order-detail.cancelled | Major | 끝난 환불(done)에는 입금 시기 줄 「영업일 기준 3~5일 안에 입금돼요」를 붙이지 않는다 — 지갑이면 줄 삭제, 카드면 과거·진행형 새 키(ux-writer). RefundInfo done 분기 | prototype-builder | usability:정확성 · writing:원칙8 · ui-detail:I · pyramid-2 |
| 3 | rv-100 | order-detail.issue-reported | Minor | 머리글 경고 삼각형 → issue-received(서류 + 진녹 체크) · 노란 상자 안 [문제 접수 결과 보기] 밑줄 없는 글자 버튼으로 | prototype-builder | ui-detail:M · usability:일관성 |

- 남은 open Minor 는 review.json 에 두고 다음 라운드로 넘긴다: rv-101(「시·구까지」 꺾임 · ux-writer) · rv-102(wallet 「보상」 칩만 둘째 줄 · prototype-builder) · rv-103(seed-map 요소 불일치 · rules-builder) · rv-104(고객센터 이동 값 — 사용자 결정 대기).
- 문구 · 규칙 수정은 모아서 라운드마다 재승인 한 번(RUNBOOK). 다시 캡처한 뒤 after 증거는 최종 캡처와 같은 코드 해시로 남길 것.
