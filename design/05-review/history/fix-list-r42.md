# fix-list · 라운드 42 (구조 먼저 개정 수정 라운드 1/3 · 최대 3라운드)

> 최종 검수 라운드 42 FAIL (위계 4 · 가독성 4 · 밀도 4 · 일관성 4 · 사용성 3 · 라이팅 3). 미해결 Critical 0 · Major 2 · Minor 6. 남은 Minor(rv-160 · rv-161 · rv-162 · rv-163 · rv-164)는 review.json 에 두고 다음 라운드로 넘긴다. 앞 목록은 history/fix-list-r41-closed.md.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-155 | measure-request.door-recommended | Major | 회색(어려움) 타일 면이 바탕 · 비활성 [다음] 과 같은 rgb(243, 244, 245) 라 누를 수 없는 것처럼 보인다(면↔바탕 대비 1:1). design-rules §24.3 회색 타일 면 토큰을 바탕과 구분되는 값으로 고치고(rules-builder) 반영(prototype-builder). door-picked 도 확인 | rules-builder → prototype-builder | ui-detail:L · ui-detail:H · usability:행동유도성 |
| 2 | rv-157 | measure-request.door-fit-hard | Major | 대안 문 카드에 '맞는 이유' 한 줄이 없다. fit-alt-reason-{id} 키 작성(ux-writer) → SelectTile description · 낭독 이름 연결(prototype-builder) | ux-writer → prototype-builder | writing:원칙8 · usability:이해가능성 · prd |
| 3 | rv-159 | measure-request.step-sidewall | Minor | 옆벽 선 그림이 안내('문이 들어갈 폭만큼 벽이 있으면 넉넉해요')와 반대로 짧게 그려졌다. 옆벽 길이를 문 폭과 비슷하게 · 열린 문짝이 머무는 자리를 흐린 면으로 더한다(그림 안 글자 없음 유지) | rules-builder → prototype-builder | usability:이해가능성 · llm-inferred |
