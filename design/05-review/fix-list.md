해결됨 — 라운드 55 PASS
해결됨 — 라운드 54 PASS
# fix-list · 라운드 52 (수정 라운드 2/3 — design-rules §29 앱 공통 적용 재검수)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-186 | measure-request.estimate · measure-request.confirm · order-detail.production (같은 부품 쓰는 화면 전체) | Major | §29.2 판단 문장(실측비 · 환불 · 면제 · 전액 취소 기한 · 실측비 차감 · 추가 작업 동의)이 14px 보조색 rgb(85,93,109) 로 남음. FeeNote(fee-note__line) · order-detail payinfo__sub · 결제 카드 card__cap 의 해당 문장을 t5(16px) · 결론 fg-neutral / 단서 fg-neutral-muted 로. 메타(주문번호 · 날짜 캡션)만 t4. 같은 부품 사용 화면을 build-log 에 적고 measure (측정: design/04-build/evidence/rv-186--measure-request--confirm--audit.json · rv-186--measure-request--estimate--audit.json · rv-192--order-detail--production--audit.json) | prototype-builder | ui-detail:A · usability:이해가능성 · usability:정확성 |
| 2 | rv-187 | order-detail.production (order-detail 머리 안내 · 결제 카드 쓰는 상태 전체) | Major | §29.3 '한 줄에 한 문장' 미적용 — 머리 안내 '지금은 따로 할 일이 없어요. 제작이 끝나기 / 1주 전에 …'(높이 48, 2줄) · 결제 카드 '시공 대금은 모두 냈어요. 추가 작업이 …'(높이 38, 2줄). status-line-1 · extra-work-note 를 door-detail 처럼 문장마다 <p> 로. 나눈 뒤에도 한 문장이 2줄이면 ux-writer 로 (측정: design/04-build/evidence/rv-192--order-detail--production--audit.json) | prototype-builder | ui-detail:G · writing:원칙5 · usability:이해가능성 |
| 3 | rv-192 | door-detail.default · measure-request.confirm | Minor | 두 어절 꼬리 줄바꿈 — '…가격대를 / 알려 드려요' · '…면이 / 반듯하게 이어져요' · '…다시 의뢰하면 / 실측비는 면제돼요'. 390 · 360 에서 한 줄에 드는 길이로 줄임 (rv-186 반영 뒤 confirm 줄 16px 기준) (측정: design/04-build/evidence/rv-187--door-detail--default--audit.json · rv-186--measure-request--confirm--audit.json) | ux-writer | ui-detail:G · writing:원칙5 |

- 다음 라운드로 넘김(review.json 에만): rv-193 (Minor · rules-builder — §29.3 단계 이름 칸 최소 56 이 5칸 · 360 에 실현 불가, 규칙 값 정정).
- 해결(r52): rv-184 · 185 · 188 · 189 · 190 · 191 · 167 · 165.
