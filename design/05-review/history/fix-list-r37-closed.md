해결됨 — 라운드 38 PASS

# fix-list · 라운드 37 (작은 화면 라운드 1/3 · 최대 3라운드)

> 최종 검수 라운드 37 FAIL (위계 5 · 가독성 5 · 밀도 5 · 일관성 5 · 사용성 5 · 라이팅 3). §23 변경의 390 회귀 없음. 미해결 Critical 0 · Major 1 · Minor 0. 앞 목록은 history/fix-list-r33-closed.md. 360×640 미충족 2건은 게이트 밖 — viewport-360.md 추적 메모.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-151 | quote-checkout.wallet-insufficient | Major | 회색(비활성) 결제 버튼 문구 "3020000 결제하기" → "3,020,000원 결제하기". src/screens/quote-checkout/index.tsx 310 · 328 줄 `{ amount: price.total }` 를 `{ amount: won(price.total) }` 로 (640 이하 카드 안 버튼 · 640 초과 하단 버튼 둘 다). 문구 키는 그대로 | prototype-builder | writing:원칙8 · writing:원칙6 · ui-detail:I |
