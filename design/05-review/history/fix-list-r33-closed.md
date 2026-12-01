해결됨 — 라운드 36 PASS
해결됨 — 라운드 35 PASS
해결됨 — 라운드 34 PASS

# fix-list · 라운드 33 (고객 관점 기획 반영 라운드 1/3 · 최대 3라운드)

> 최종 검수 라운드 33 FAIL (위계 4 · 가독성 3 · 밀도 4 · 일관성 4 · 사용성 2 · 라이팅 4). 앞 목록은 history/fix-list-r29-closed.md. rv-104 해소(P-15). 전체 지적은 review.json (미해결 Critical 0 · Major 5 · Minor 8). 아래 3개 밖 Major rv-133(시공 날짜 달력 미리 선택 · 제작 중 날짜 허용) · rv-134(변경 결과 노트 버튼 배치)는 다음 라운드로 넘긴다 — 같은 빌더 작업이라 함께 고쳐도 된다.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-130 | order-detail.default (+ default-notif-off) | Major | B-09 미해소 — 배정 대기 카드에 status-meta "기사님이 배정되기 전에는 언제든 취소하면 전액 환불돼요"를 그린다(index.tsx 의 `!matching && head.meta` 조건 때문에 안 보임). match-eta-note 의 24시간 환불 문장은 언제든 환불과 부딪히지 않게 ux-writer 가 다듬는다 | prototype-builder (문구 ux-writer) | prd · usability:정확성 · writing:원칙8 |
| 2 | rv-131 | quote-checkout.default · order-detail.production | Major | P-04 — 전액 취소 마감을 날짜 + 시각으로("11월 12일(목) 오전 10시까지"). 목업 cancelDeadline 을 결제 시각 + 24시간으로 두고 dateLabel 대신 날짜 · 시각 한 덩어리 | prototype-builder | prd · usability:정확성 · writing:원칙8 |
| 3 | rv-132 | order-detail.schedule-pick (+ 일정 없는 변경 요청 변형) | Major | 일정 카드 시공 칸 "결제 뒤 확정" → 상태에 맞는 보조 줄(날짜를 고르면 확정 · 새 후보 기다리는 중). status.ts install-pending 갈래 분리 + 새 키 | prototype-builder (키 ux-writer) | ui-detail:I · usability:정확성 · prd |
