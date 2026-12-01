# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B) × measure-request · order-detail · quote-checkout · home · my-orders · my · chat · splash · onboarding · login-start · 검수일 2026-11-09 · 회차 2
- 캡처: design/05-review/preview/b--{measure-request · order-detail · quote-checkout · home · my-orders · my · chat · splash · onboarding · login-start}.png (화면마다 mobile 390×844 · a--* 는 범위 밖)
- 시안 해시: sha256:b67e6f077d4c2fb95a59c875b0d4bd2f8684fd81ccc54eeb6a761775960f7b29

> 재검수 이유: 시안 해시 변경 (앞 회차 sha256:36dd9470…54ac3e7 → 이번 sha256:b67e6f07…960f7b29). 앞 회차 파일은 design/05-review/history/preview-review-b-r1.md 로 남김.
> code-hash --preview 결과 = index.json previewHash 일치 (sha256:b67e6f07…960f7b29).
> 바뀐 범위 확인: 앞 판정(2026-11-06 16:37) 뒤 바뀐 src/preview 파일은 src/preview/motion/ 5개(Demos.tsx · frame.tsx · index.html · main.tsx · motion.css)뿐. src/preview/a · b 는 바뀌지 않음 → 앞 회차 판정을 이어받음.
> 이번에 연 캡처: b--measure-request (앞 회차 중심 화면 — 8칸 · 「모르겠어요」 wide 칸 · 하단 [다음] 주 행동 그대로) · b--splash (파일이 가장 작아 빈 화면 여부 확인 — 로고 가운데, 정상). 나머지 b 8장은 코드가 바뀌지 않아 열지 않았고 앞 회차 판정을 그대로 둔다.
> 모션 데모(src/preview/motion/)와 design-rules §6 모션 규칙 개정은 캡처 대상이 아니므로 이번 판정 범위 밖이다.
> 참고(범위 밖): a--{order-detail · home · my-orders · my · chat · splash · onboarding · login-start}.png 8장은 파일 해시가 같은 한 장의 이미지다 (sha256:97089621…). 확정 방향이 B 라 판정하지 않지만, A 캡처는 화면별로 제대로 찍히지 않았다.
> 고정 점검: design/rules/audit-checks.project.md 없음 — 건너뜀.

## 지적
| id | 안.화면 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 상태 |
|---|---|---|---|---|---|---|---|
| pv-43 | b.measure-request | Minor | ui-detail:B · prd | 별칭 → 설명 간격이 8칸 모두 규칙 §20.11 의 x1 보다 좁다 — `b.css` 의 `.t-opt__alias { margin-bottom: 0 }` 가 x1 을 덮음 (앞 회차 관찰, 코드 바뀌지 않음) | 별칭 `margin-bottom: var(--seed-dimension-x1)` 로 되돌리거나 규칙 값을 x0_5 로 고쳐 둘을 맞춘다 | rules-builder | open |
| pv-44 | b.measure-request | Minor | ui-detail:A · prd | 「모르겠어요」 wide 칸 아이콘이 다른 칸 아이콘과 같은 크기로 보인다. §20.11 은 이 예외 칸 아이콘을 더 작게(56) 정함 — 규칙과 시안이 다르다 (앞 회차 관찰, 코드 바뀌지 않음) | wide 칸 아이콘을 56 으로 줄이거나 §20.11 을 72 로 고친다 (둘 중 하나로 일치) | rules-builder | open |

## 회귀 (공식 캡처 b 10장)
- src/preview/b 코드가 바뀌지 않아 앞 회차 판정 그대로 — 주 행동 · 위계 · 줄 정렬에서 새로 깨진 곳 없음. 다시 연 measure-request · splash 도 앞 회차와 같은 모습.

## 요약
- Critical 0 · Major 0 · Minor 2 (미해결 Critical 0 · Major 0)
- 판정: PASS — 미해결 Critical/Major 0 (라운드 2/3)
