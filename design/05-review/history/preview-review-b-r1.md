# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B) × measure-request (사용자 이슈 묶음 · design-rules §20.11 · §20.12 · §20.13) + 공식 캡처 b 10화면 회귀 · 검수일 2026-11-06 · 회차 1
- 캡처: design/05-review/preview/b--{measure-request · order-detail · quote-checkout · home · my-orders · my · chat · splash · onboarding · login-start}.png (화면마다 mobile 390×844 · a--* 는 범위 밖) + 시안 서버 직접 열기 measure-request 360 · 390 · 430 × 844 (3장) · my · my-orders · order-detail 360 · 390 (목록 줄 오른쪽 끝)
- 시안 해시: sha256:36dd94703f030e0b1d7d8350e48e8d15dd17b064c1957dbfbd509296954ac3e7

> 앞 판정(v3fix 회차 3, PASS)은 design/05-review/history/preview-review-v3fix-r3.md 로 남김. 이번은 새 묶음 회차 1, 지적 id 는 이어 쓴다(pv-43~).
> code-hash --preview 결과 = index.json previewHash 일치 (sha256:36dd9470…54ac3e7).
> 수치 출처: 시안 주소는 routes.json 밖이라 `measure` 로 잴 수 없다. 아래 값은 같은 페이지를 Playwright 로 열어 `getBoundingClientRect` · `getComputedStyle` · Range 줄 수로 읽은 값이다(검수자 임시 폴더 · 공식 증거 아님). 앱(P4)에서는 `measure` 로 다시 잰다.
> 시안의 별칭 「바이파팅 · 벽속 · 접이식」 등은 임시 문구(실제 = content.json `common.option.door-type.*.alias`). 문구는 판정하지 않고, 길이로 짜임이 깨지는지만 봤다.
> 고정 점검: `design/rules/audit-checks.project.md` 없음 — 건너뜀.

## §20.11 측정 결과 (measure-request.default · 8칸)
| 폭 | 칸 높이 (8칸) | 아이콘 | 이름 윗변 | 별칭 윗변 | 설명 윗변 · 높이 | 이름 줄 수 | 설명 줄 수 | 판정 |
|---|---|---|---|---|---|---|---|---|
| 360 | 197 모두 같음 | 72×72 · 칸 위 16 | 98 모두 | 122 모두 | 143 · 38 모두 | 8칸 1줄 (넘침 0) | 8칸 모두 2줄 | 성립 |
| 390 | 197 모두 같음 | 72×72 · 16 | 98 | 122 | 143 · 38 | 1줄 | 폴딩 1줄 · 나머지 2줄 (1줄도 2줄 자리 38 차지) | 성립 |
| 430 | 197 모두 같음 | 72×72 · 16 | 98 | 122 | 143 · 38 | 1줄 | 포켓 · 폴딩 · 피벗 1줄 · 나머지 2줄 | 성립 |
- 줄 높이: 이름 22(t5) · 별칭 19(t4) · 설명 19(t4). 이름 → 별칭 = 2 (x0_5, 규칙대로) · 별칭 → 설명 = 2 (규칙 x1 = 4 와 다름 → pv-43).
- 8칸 모두 별칭 · 설명 있음 · 줄 숨김 분기 없음(`.t-opt__alias` display block). 줄마다 두 칸 윗변 같음(360: 219 · 426 · 633 · 840).
- 「모르겠어요」 wide 칸: 높이 104 · 별칭 숨김 · 이름 한 줄 세로 가운데 — 아이콘 72(규칙 56 → pv-44).

## §20.12 확인 (시안에 있는 줄만)
- my 메뉴 줄 7개 · my-orders 줄 머리 3개 · order-detail 도움 줄 2개: 화살표 오른쪽 끝 360 에서 모두 324 · 390 에서 모두 354 (차 0). my 품질보증금 줄 값 칸도 화살표 앞 한 자리.
- 품질보증금 목록(`.deprow`) · 지갑 내역(`.histrow`)은 시안에 없음 — 규칙 문장만 확인. 짜임(왼쪽 칸 `flex: 1 1 0` · 금액/화살표 `flex: none` · 화살표 없는 줄 자리 x5 비움 · ≤ 1px 측정)은 원인(space-between)을 바로 겨냥해 타당. 시안 `new.css .tn-orderrow__head` 는 아직 `space-between` 이지만 자식이 둘이라 지금 어긋남은 없다(앱 P4 에서 규칙대로 바꿀 것).

## §20.13 의견 (시안에 없음 — 규칙 문장만)
- 사례 상세 시트: 주 행동 하나(brandSolid) · 사진 → 별점 → 후기 → 정보 순서 · 닫기 3방법 — 문제 없음. home 시공 사례 카드에는 아직 `예시` 배지 · 누름 모양이 없다(시안 범위 밖, P4 에서 확인).
- 사진 고르기: 체크 원 + 테두리로 색만이 아닌 구분 · 0장 안내 · 접어도 선택 기억 — 타당.
- 개인정보 안내 시트: `deposit-info-sheet` 와 같은 모양 · 버튼 하나 — 타당.
- 내 후기 카드: [공개 그만하기] 를 ghost small `fg-neutral-subtle` 로 낮춘 것은 주 행동 아님(F)에 맞다. 다만 `fg-neutral-subtle` 글자의 흰 바탕 대비는 P4 에서 `measure` 로 확인할 것(§20.2 기준 미달이면 `fg-neutral-muted`). 공개 상태 배지가 글자로 뜻을 말하고 360 에서 아래 줄로 내리는 규칙 — 타당. 확인창 `neutralSolid`(파괴적 아님) — 타당.

## 지적
| id | 안.화면 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 상태 |
|---|---|---|---|---|---|---|---|
| pv-43 | b.measure-request | Minor | ui-detail:B · prd | 별칭 → 설명 간격이 8칸 모두 2(별칭 아래 19 줄 끝 141 · 설명 윗변 143). §20.11 은 x1(4). 8칸이 같아 시작선은 맞으나 규칙 값과 다르다 — `b.css` 101줄이 `.t-opt__alias { margin-bottom: 0 }` 로 86줄의 x1 을 덮음 | 별칭 `margin-bottom: var(--seed-dimension-x1)` 로 되돌리거나(이름↔별칭 x0_5 는 gap 유지) 규칙 값을 x0_5 로 고쳐 둘을 맞춘다 | rules-builder | open |
| pv-44 | b.measure-request | Minor | ui-detail:A · prd | 「모르겠어요」 wide 칸 아이콘이 72×72 (360 · 390 · 430). §20.11 은 이 예외 칸 아이콘을 56 으로 정함. 화면상 큰 문제는 없으나 규칙과 시안이 다르다 | wide 칸 아이콘 56 으로 줄이거나, 72 가 낫다면 §20.11 을 72 로 고친다(둘 중 하나로 일치) | rules-builder | open |

## 회귀 (공식 캡처 b 10장)
- order-detail · quote-checkout · home · my-orders · my · chat · splash · onboarding · login-start: 앞 회차(v3fix r3) 판정 그대로 — 주 행동 · 위계 · 줄 정렬에서 새로 깨진 곳 없음. home 도어 그리드 9칸 이름 줄 같은 높이 유지(pv-27 · pv-28 해소 유지).

## 요약
- Critical 0 · Major 0 · Minor 2 (미해결 Critical 0 · Major 0)
- 판정: PASS — 미해결 Critical/Major 0 (라운드 1/3)
