해결됨 — 라운드 41 PASS
해결됨 — 라운드 40 PASS

# fix-list · 라운드 39 (코드 리뷰 버그 수정 라운드 1/3 · 최대 3라운드)

> 최종 검수 라운드 39 FAIL (위계 5 · 가독성 5 · 밀도 5 · 일관성 5 · 사용성 4 · 라이팅 3). 라운드 38 버그 수정의 환불 금액 · 오류 안내는 정책 · 확인창과 맞음. 미해결 Critical 0 · Major 1 · Minor 2. 앞 목록은 history/fix-list-r37-closed.md.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-152 | my.default | Major | 프로필 카드 번호 "01012345678" → "010-1234-5678". src/mocks/data/app.ts 135 줄 profilePhone 정규식 `/^(d{3})(d{3,4})(d{4})$/` 에 빠진 역슬래시를 넣어 `/^(\d{3})(\d{3,4})(\d{4})$/` 로 (또는 my 화면 표시를 lib/format.ts phoneLabel 로). 다시 캡처 → my 계열 캡처 확인 | prototype-builder | ui-detail:I · writing:원칙8 · usability:일반화 가능성 |
| 2 | rv-154 | profile-edit.default | Minor | 주소를 바꾸면 상세 주소가 비는데 다시 넣을 칸이 없다 — 상세 주소 입력 칸 라벨 · 안내 키를 먼저 만들고(ux-writer), 주소를 바꾸면 그 칸을 보인다(prototype-builder, measure-request 상세 주소 칸과 같은 부품) | ux-writer → prototype-builder | usability:정확성 · usability:오류회복성 |
| 3 | rv-153 | notification-settings.default | Minor | 주문 진행 알림이 꺼져 있을 때 설명 "끌 수 없어요" 대신 쓸 꺼짐 상태용 설명 키 추가(ux-writer) → 꺼짐일 때만 그 키를 쓰게(prototype-builder) | ux-writer → prototype-builder | usability:이해가능성 · writing:원칙6 |
