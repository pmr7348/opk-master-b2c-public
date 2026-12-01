# fix-list · 라운드 1 (최대 3라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-10 | quote-checkout.default (order-detail.quote-ready · quote-checkout.pay-error · expired 함께) | Major | 견적 기한 '7일 남음 · 11월 12일(목)'이 실측일 11월 9일 · PRD 7일 만료와 모순된다. mock 데이터(quote.ts dueDate · daysLeft, orders.ts quoteDue)를 PRD 7일 규칙에 맞춰 날짜 · 남은 일수가 서로 맞게 고친다 | prototype-builder | ui-detail:I · prd · usability:정확성 |
| 2 | rv-01 | order-detail.unassigned-24h.refund-confirm-dialog (시트 · 다이얼로그 겹침 화면 18장 공통) | Major | 겹침 화면이 열려도 앱 바가 가림막 위에 흰색으로 남는다 (앱 바 픽셀 rgb(255,255,255) · 가림막 rgb(139,139,139) — 측정: design/04-build/evidence/rv-01--order-detail--unassigned-24h--refund-confirm-dialog--audit.json). .appbar 쌓임 순서를 SEED 겹침 레이어 아래로 내린다 | prototype-builder | usability:사전방지성 · usability:예측가능성 |
| 3 | rv-08 | measure-request.default | Major | 첫 질문 단계의 [다음]이 첫 화면 밖(y 959 — 측정: design/04-build/evidence/rv-02--measure-request--default--audit.json)에 있다. 질문 단계 [다음]을 화면 아래 고정(sticky bottom)으로 두고 선택지 바깥 카드를 걷어 높이를 줄인다 | prototype-builder | ui-detail:F · law:피츠의 법칙 · ref:toss |

- 남은 open 지적(Major 11 · Minor 16)은 `review.json` 에 있고 다음 라운드로 넘어간다. 담당이 rules-builder · ux-writer 인 Major(rv-02 · rv-03 · rv-06 · rv-15)는 이번 fix-list 밖이다.
