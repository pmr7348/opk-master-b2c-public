# 내 주문 (`my-orders`)

> 구간: C · 지적 1건 (고객 테스트 전 필수 0 · 테스트 후 판단 1 · 나중 0)
> 원문: [`_drafts/stage-*.md`](../_drafts/) · 요약: [README](../README.md) · 정책 결정: [policy-applied](../policy-applied.md) · [policy-to-decide](../policy-to-decide.md)

## 상태: finished

| id | 구분 | 내용 | 고객 영향 | 제안 | 우선순위 | 근거 |
|---|---|---|---|---|---|---|
| C-17 | 수정 | 끝난 주문 줄에 보조 버튼이 하나만 보인다(행거 = [후기 쓰기]만, 포켓 = [A/S 요청]만). 시공 완료 줄에 보증 만료일이 없다 | ① 후기를 안 쓴 주문은 A/S를 여기서 못 하는 것처럼 보인다. ④ 어느 주문이 아직 보증 기간인지 한눈에 알 수 없다 | 시공 완료 줄에 "무료 A/S ~2027.10.21"을 보이고, 후기·A/S 버튼을 함께(반반) 둔다 | 테스트 후 판단 | prd §4 내 주문 · flows F7 3-1·3-2 · 캡처 my-orders--finished.png |
