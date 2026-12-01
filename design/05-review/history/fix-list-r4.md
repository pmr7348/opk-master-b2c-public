해결됨 — 라운드 4 PASS

> 라운드 3 FAIL — 라운드 초과, 새 fix-list 없음 (사용자 판단 필요). 남은 Major: rv-46 (prototype-builder) — review.json 참고. 아래는 라운드 2 목록(기록).

# fix-list · 라운드 2 (최대 3라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-33 | completion-review.default (no-photos 제외 · 시트 · 토스트 뒤 화면 함께) | Major | 시공 전 · 후 사진 짝이 서로 다른 공간이고 시공 후 문이 4짝(주문은 2연동)이라 사진으로 완료를 판단할 수 없다. 같은 공간 · 같은 각도 짝 사진을 연결하고, 짝이 없으면 주문 도어와 맞는 사진만 쓰고 전/후 짝 배치를 쓰지 않는다 (asset-manifest 「아직 없는 것」 — 필요하면 사진 요청부터) | prototype-builder | usability:정확성 · pyramid-2 · prd |
| 2 | rv-32 | quote-checkout.default (recalculating · decline-reason-sheet 함께) | Major | 추천 제품 썸네일(나무 테 한 짝 문)과 옵션 미리보기(검정 프레임 4짝)가 다른 제품이고 제품명 2연동과도 안 맞는다. 같은 제품 · 고른 옵션 사진으로 맞추거나 썸네일을 빼고, 원본이 없는 색(화이트 · 샴페인 골드)은 대체 사진을 보여 주지 않는다 (측정: design/04-build/evidence/rv-33--quote-checkout--default--audit.json) | prototype-builder | usability:정확성 · pyramid-2 · prd |
| 3 | rv-05 | order-detail.measuring (schedule-confirmed · unassigned-24h · in-progress · default 함께) | Major | 상태 머리글이 네 단(26 → 18 → 16 → 14px)이고 환불 · 취소 조건이 가장 작은 14px 보조색 단에 있다 (측정: design/04-build/evidence/rv-31--order-detail--measuring--audit.json). 머리글을 제목 + 보조 한 줄 + 결과 한 줄(t5 중간 굵기)로 줄이고 돈 · 환불 조건을 결과 한 줄 자리로 올린다 | prototype-builder | ui-detail:A · writing:원칙9 · prd |

- 남은 open 지적(Major 1 · Minor 19)은 `review.json` 에 있고 다음 라운드로 넘어간다. 다음 순위 Major 는 rv-31(order-detail 13개 상태 도어 종류 행 라벨 처짐 — 고치기 쉬워 이번 라운드에 같이 고쳐도 된다).
- 담당이 rules-builder(rv-07 · rv-16 · rv-37 · rv-44) · ux-writer(rv-41 · rv-42 · rv-43 · rv-45)인 Minor 는 이번 fix-list 밖이다.
