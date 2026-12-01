해결됨 — 라운드 50 PASS
# fix-list · 라운드 49 (수정 라운드 v13 · design-rules §28)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-183 | measure-request.step-sidewall (exit-flow 가 있는 모든 상태) | Major | 나가기 ✕ 가 뒤로가기 옆 (56, 4) 에 붙어 있음 → §28.2 대로 앱 바 오른쪽 끝(우측 정렬)으로. 크기 48×48 · 색은 그대로. 확인: measure 로 ✕ 오른쪽 끝이 뒤로가기 왼쪽 여백과 대칭 (측정: design/04-build/evidence/rv-183--measure-request--step-sidewall--audit.json) | prototype-builder | usability:친숙성 · usability:사전방지성 |
| 2 | rv-165 | measure-request.estimate | Minor | 범위 안내 둘째 줄 '추가 / 작업은' 이 두 줄로 갈림 — 1줄 길이로 줄이거나 word-break keep-all · text-wrap balance | ux-writer (→ prototype-builder) | ui-detail:G · writing:원칙5 |
| 3 | rv-167 | deposit.default | Minor | 보관금 · my-orders 줄 도어 이름 표기({title}({alias}) 여부) 규칙 결정 | rules-builder | writing:원칙6 · usability:예측가능성 |
