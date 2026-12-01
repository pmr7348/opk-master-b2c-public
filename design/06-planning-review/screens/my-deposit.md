# 마이 · 품질보증금 (`my-deposit`)

> 구간: C · 지적 1건 (고객 테스트 전 필수 0 · 테스트 후 판단 1 · 나중 0)
> 원문: [`_drafts/stage-*.md`](../_drafts/) · 요약: [README](../README.md) · 정책 결정: [policy-applied](../policy-applied.md) · [policy-to-decide](../policy-to-decide.md)

| id | 구분 | 내용 | 고객 영향 | 제안 | 우선순위 | 근거 |
|---|---|---|---|---|---|---|
| C-18 | 수정 | 마이 목록에 "품질보증금 302,000원 보관 중"이 지갑과 나란히 보인다. 내 돈인지, 돌려받는 돈인지, 더 내야 하는 돈인지 줄만 봐서는 알 수 없다. 품질보증금 화면의 줄도 "기사님 지급 예정 {date}"라서 고객 입장에서 내가 할 일이 없는 정보다 | ① 지갑 옆에 있어서 '내 잔액'이나 '잔금'으로 읽힌다 | 줄 값을 "시공 보호 중 · 12월 15일까지"처럼 보호 의미로 바꾼다. 화면 맨 위에 "이미 낸 시공 대금의 일부예요. 따로 내지 않아요"를 둔다 | 테스트 후 판단 | prd §8 Deposit · content my.default.menu-deposit-value · deposit.default · 캡처 my--default--customer-support-sheet.png |
