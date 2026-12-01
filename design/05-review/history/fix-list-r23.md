# fix-list · 라운드 23 (시공 사례 목록 라운드 1/3 · 최대 3라운드)

> 최종 검수 라운드 23 FAIL (위계 4 · 가독성 4 · 밀도 4 · 일관성 4 · 사용성 3 · 라이팅 4). 앞 목록(라운드 11 · 해결됨)은 history/fix-list-r22-closed.md. 전체 지적은 review.json (미해결 Critical 0 · Major 1 · Minor 4).

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-117 | case-list.from-measure (default · filtered 공통) | Major | 실제 후기 case-1(마포구)의 사진을 예시 case-5(용산구)에 다시 쓰지 않는다 — case-5 에 다른 사진을 주거나 빼고, case-6 도 case-2 와 다른 사진으로 (src/mocks/data/app.ts caseCatalog). 다시 캡처 | prototype-builder | prd · usability:정확성 · pyramid-2 · law:사회적 증거 |
| 2 | rv-120 | measure-request.door-picked | Minor | [이 문 사례 보기]에 누름 단서 하나(끝 › 화살표 또는 제목과의 간격) — 강도는 그대로. §20.20 결정 → 바뀌면 빌더 반영 | rules-builder | ui-detail:H · usability:행동유도성 |
| 3 | rv-118 | measure-request.door-picked · case-list.empty | Minor | visual-spec.json(view-door-cases 위치 · show-all-cases ghost)과 seed-map view-door-cases note 를 §20.20 과 같게 | rules-builder | usability:일반화 가능성 · prd |

- 남은 open Minor 는 review.json 에 두고 다음 라운드로 넘긴다: rv-119(flows.md F18 1 위치 문구 · structure-builder) · rv-104(고객센터 이동 값 — 사용자 결정 대기).
- 규칙 · 계약 문서만 고치는 rv-118 · rv-119 는 화면을 바꾸지 않는다. rv-117 반영 뒤 다시 캡처하고 after 증거는 최종 캡처와 같은 코드 해시로 남길 것.
