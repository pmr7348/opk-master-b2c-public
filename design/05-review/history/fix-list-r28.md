해결됨 — 라운드 28 PASS
해결됨 — 라운드 25 PASS

# fix-list · 라운드 24 (시공 사례 목록 라운드 2/3 · 최대 3라운드)

> 최종 검수 라운드 24 FAIL (위계 4 · 가독성 4 · 밀도 4 · 일관성 4 · 사용성 3 · 라이팅 4). 앞 목록(라운드 23)은 history/fix-list-r23.md — rv-117 · rv-120 해소. 전체 지적은 review.json (미해결 Critical 0 · Major 1 · Minor 4).

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rv-121 | case-list.filtered (default · 2연동 걸러진 목록 공통) | Major | case-6(2연동 · 광진구) 사진 door-types/two-sliding-2 는 문짝 한 장 — design-rules 481행 · asset-manifest 가 「종류와 안 맞음」으로 금지한 사진. door-types/two-sliding.webp(문짝 2개 · case-2 와 다른 사진)로 바꾸고 공간을 사진에 맞게(거실-다이닝), 또는 case-6 을 뺀다 (src/mocks/data/app.ts caseCatalog). 다시 캡처 | prototype-builder | prd · usability:정확성 · pyramid-2 |
| 2 | rv-122 | case-list.from-measure | Minor | case-5(용산구) 공간 「거실-다이닝」 ↔ 사진은 옷걸이 · 벤치가 있는 현관 쪽 — 공간을 사진에 맞게 (같은 파일) | prototype-builder | usability:정확성 · prd |
| 3 | rv-118 | case-list.empty (규칙 문서) | Minor | visual-spec.json case-list 결정 「empty 의 [전체 사례 보기] = ghost medium 글자 행동」을 neutralOutline medium 으로, seed-map show-all-cases note 의 「글자 행동」도 함께 (§20 empty 행과 같게). view-door-cases 쪽은 해소됨 | rules-builder | usability:일반화 가능성 · prd |

- 남은 open Minor 는 review.json 에 두고 다음 라운드로 넘긴다: rv-119(flows.md F18 1 위치 문구 · structure-builder — G2 재승인 피해 넘김) · rv-104(고객센터 실제 값 — 사용자 결정 대기).
- rv-118 은 화면을 바꾸지 않는다. rv-121 · rv-122 반영 뒤 다시 캡처하고 after 증거는 최종 캡처와 같은 코드 해시로 남길 것. 다음이 라운드 3/3 — 그래도 FAIL 이면 사용자 판단으로 넘긴다.
