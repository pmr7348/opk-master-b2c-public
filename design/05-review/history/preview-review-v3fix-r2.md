# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B · 토스 소프트 카드) × splash(error) · login-start(error · default) · onboarding · home · my-orders (+ 공식 캡처 10화면 회귀 확인) · 검수일 2026-11-06 · 회차 2 (정밀 검수 ui-01~41 반영 라운드)
- 캡처: design/05-review/preview/b--{order-detail · quote-checkout · measure-request · home · my-orders · my · chat · splash · onboarding · login-start}.png (화면마다 mobile 390×844 · a--* 는 이번 범위 밖) + 시안 서버 직접 열기 360 · 390 · 430 × 844 (splash error · login-start error · login-start default · onboarding · home · my-orders)
- 시안 해시: sha256:c185383e61ede410e3870f870f1cb54de349f9dbea9274060ad40c038c33f73d

> 앞 판정(회차 1, PASS)은 design/05-review/history/preview-review-v3fix-r1.md 로 남김. 지적 id 는 이어 쓴다 (pv-40 부터).
> code-hash --preview 결과 = index.json previewHash 일치 (sha256:c185383e…c33f73d).
> 범위: design-rules §20 반영으로 바뀐 곳(스플래시 오류 한 모양 · 로그인 오류 [다시 시도] large · 히어로 120 · 쪽 점 색 · 경고 글자색 · 비선택 탭 글자색)의 해소 여부와 회귀만.
> 수치 출처: 시안 주소는 routes.json 밖이라 `measure` 로 잴 수 없다. 아래 크기 · 대비는 같은 페이지를 Playwright 로 열어 `getBoundingClientRect` · `getComputedStyle` 로 읽은 값과 WCAG 대비 계산식 결과다(검수자 임시 폴더 · 공식 증거 아님). 앱(P4)에서는 `measure` 로 다시 잰다.
> 고정 점검: `design/rules/audit-checks.project.md` 없음 — 건너뜀.

## 지적
| id | 안.화면 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 상태 |
|---|---|---|---|---|---|---|---|
| pv-28 | b.home | Minor | ui-detail:B · llm-inferred | (v2 에서 넘어옴) 묶음 위로 쏠림. 해소 유지 | - | rules-builder | resolved |
| pv-29 | b.login-start.signing-in | Major | usability:반응성 · ui-detail:L · prd | 진행 표시 · 비활성 구분. 해소 유지(이번 라운드 대상 아님) | - | rules-builder | resolved |
| pv-30 | b.login-start.error | Major | usability:오류회복성 · ui-detail:F · prd | 주 행동 [다시 시도] 없음. **해소 유지** — 이번 라운드 large 로 커짐 | - | rules-builder | resolved |
| pv-31 | b.splash.error | Major | ui-detail:F · usability:행동유도성 · usability:오류회복성 | [다시 시도]가 바탕과 같은 색. **해소 유지** — §20.3 한 모양(그림 → 제목 → 보조 → 아래 고정 진녹 [다시 시도]) | - | rules-builder | resolved |
| pv-32 | b.login-start.name-saving | Major | usability:반응성 · prd | 저장 중 진행 표시 없음. 해소 유지(이번 라운드 대상 아님) | - | rules-builder | resolved |
| pv-33 | b.onboarding | Major | ui-detail:D · usability:예측가능성 | 장 넘길 때 칸 움직임. 해소 유지 | - | rules-builder | resolved |
| pv-34 | b.onboarding | Minor | ui-detail:M · llm-inferred | 3D 그래픽 작음. 해소 유지 | - | rules-builder | resolved |
| pv-35 | b.login-start.error (360) | Major | prd · usability:서비스 주도권 · usability:대체성 | 360 에서 [둘러보기] 첫 화면 밖. **해소 유지** — 버튼이 large 로 커졌지만 히어로 120 으로 흡수. 세 폭 모두 [둘러보기] 아래 끝 832 · 문서 높이 844 = 창 높이 · 스크롤 없음 | - | rules-builder | resolved |
| pv-36 | b.onboarding · b.login-start | Minor | ui-detail:G · llm-inferred | 말 덩어리 줄끝 갈림. 해소 유지 — 온보딩 1장 360 "…예상 가격대를 / 바로 알려 드려요" | - | rules-builder | resolved |
| pv-37 | b.login-start.account-linked | Minor | ui-detail:M · llm-inferred | 시트 뒤 버튼 조각. 해소 유지(시트 규칙 변경 없음) | - | rules-builder | resolved |
| pv-38 | b.login-start.error (360 · 390 · 430) | Minor | ui-detail:G · llm-inferred | **이번 라운드에도 남음.** Callout 이 세 폭 모두 "로그인이 끝나지 않았어요. 다시 / 시도하거나 다른 방법을 골라 주세요" 로 갈린다(시안 문구가 content.json 의 U+00A0 를 따르지 않음). 넘침 없음 · 앱은 content.json 키로 읽으므로 막지 않는다 | 시안 Callout 문구를 content.json 현재 값으로 맞춘다 | rules-builder | open |
| pv-39 | b.login-start.name-saving | Minor | ui-detail:L · usability:변화제시성 | (회차 1) 저장 중 `input` 에 readonly 미전달 · 테두리 약화. 이번 라운드 변경 대상이 아니라 다시 열지 않음 — 그대로 남김 | 앱(P4)에서 `input` 까지 readOnly 전달 · 테두리 유지 확인 | rules-builder | open |
| pv-40 | b.order-detail (390 공식 캡처 · 시안 서버 390) | Major | ui-detail:A · usability:일관성 · prd | **§20.2 경고 글자색이 order-detail 에 빠졌다.** 상태 머리글 셋째 줄 "기한이 지나면 실측이 종료돼요" 가 여전히 `--seed-color-fg-warning`(rgb 155,120,33) — 연회색 바탕 위 대비 3.74:1 (16px 중간 굵기, 4.5:1 미달). §20.2 가 대상으로 직접 적은 줄(`status-line-2`)이다. 같은 시안의 일정 칸 경고 · quote-checkout 기한 알약 · my-orders 기한 줄은 `fg-warning-contrast`(9.6~10.3:1)로 고쳐져 화면 사이 같은 "기한" 이 두 색으로 보인다. 원인: 공통 `src/preview/shared/toss.css` 의 `.t-warn` 색이 그대로 | `.t-warn` 색을 `--seed-color-fg-warning-contrast` 로 (§20.2 그대로) | rules-builder | open |
| pv-41 | b.home (390 공식 캡처 · 360 · 390 · 430) | Minor | usability:일관성 · ui-detail:L | 홈 주문 카드 기한 줄 "11월 12일(목)까지 확인해 주세요" 가 보조 회색(`t-cap`)이다. §20.2 는 "home 주문 카드 기한 줄" 도 `fg-warning-contrast` 로 정했고, 같은 주문의 my-orders 기한 줄은 경고 갈색이라 두 화면에서 같은 기한이 다르게 보인다. 대비는 6.6:1 로 읽기에는 문제없다 | 홈 카드 기한 줄에 my-orders 와 같은 경고 글자(`tn-warnline` 모양) 적용 | rules-builder | open |
| pv-42 | b.my-orders (360 · 390 · 430) | Minor | ui-detail:L · usability:일관성 | 비선택 탭 "끝난 주문" 글자색은 `fg-neutral-muted` 로 고쳐졌다(연회색 바탕 6.0:1 · 해소). 그러나 굵기가 선택 탭과 같은 bold(700)라 §20.2 "굵게는 선택 탭만" 과 다르고, 선택 · 비선택 차이가 색 하나로만 남는다(밑줄은 있음) | 비선택 탭 굵기를 regular/medium 으로 | rules-builder | open |

## 바뀐 부분 해소 확인 (360 · 390 · 430 직접 열기 + 공식 캡처)
- **스플래시 오류 한 모양(§20.3 · ui-07) — 해소.** 로고 없이 `network-error` 그림 96×96 → 굵은 제목 "인터넷에 연결되지 않았어요" (26px) → 보조 한 줄 (18px · 6.0:1) → 화면 아래 흰 행동 영역의 진녹 [다시 시도] large(높이 52 · 폭 = 화면 − 좌우 20 · 윗변 776). 세 폭 모두 블록이 세로 가운데 · 보조 줄 360 에서도 한 줄 · 넘침 0. 참고: 그림의 문틀이 검정이라 §20.1 "순검정 문틀 금지"와 어긋나는데, 규칙 문서가 이미 소스 담당 판단 요청으로 적어 두어 이번 지적에 올리지 않는다(앱 구현 전 새 PNG 필요).
- **로그인 오류 [다시 시도] large(§20.4 · ui-06) — 해소.** 높이 52 · 글자 18px 굵게 = 카카오와 같은 크기. Callout 바로 아래(윗변 470) · 방식 묶음 맨 위. 흰 글 / 진녹 면 4.98:1.
- **히어로 120(pv-35 흡수) — 해소.** error 의 3D 히어로 120×120(default 는 224 그대로). 세 폭 모두 [둘러보기] 첫 화면 안 · 스크롤 0.
- **쪽 점 색(§20.2 · ui-17) — 해소.** 온보딩 비선택 점 `fg-neutral-subtle`(rgb 134,139,148) — 연회색 바탕 3.11:1(비텍스트 3:1 이상), 현재 점 = 진녹 알약(폭 24) 4.52:1. 시안 home 에는 캐러셀이 없어 해당 없음.
- **경고 글자색(§20.2 · ui-04) — 일부.** my-orders 기한 줄 10.29:1 · quote-checkout 기한 알약 9.61:1 · order-detail 일정 칸 경고 9.61:1 은 해소. order-detail 머리글 셋째 줄 미반영(pv-40) · home 카드 기한 줄 미반영(pv-41).
- **비선택 탭 글자색(§20.2 · ui-05) — 색 해소 · 굵기 남음(pv-42).**

## login-start.error 채움 버튼 둘(진녹 + 카카오 노랑) — 위계 판정과 의견
- **결론: 막지 않는다 (지적 없음).** ui-detail F 의 "주 행동이 가장 크고 대비가 강한가" 기준으로 보면 — 크기는 카카오와 같고(52), 흰 시트 위 면 대비는 진녹 4.98:1 · 카카오 노랑 약 1.3:1 로 진녹이 훨씬 강하다. 순서도 오류 안내(Callout) 바로 아래 1번이고, Callout ↔ [다시 시도] 간격(8)이 [다시 시도] ↔ 카카오 간격(12)보다 좁아 "오류 → 그 해결 행동" 이 한 묶음으로 읽힌다(law:근접의 법칙). default · signing-in 에서는 진녹 버튼이 없어 진녹은 이 상태에서만 쓰인다.
- **의견(규칙에 대해):** 카카오 노랑을 계산에서 빼는 규칙은 타당하다 — 카카오 로그인 버튼은 공식 가이드가 면 색을 정해 바꿀 수 없고, 사용자도 "카카오 로그인" 이라는 익숙한 표지로 읽지 OPK 의 주 행동으로 읽지 않는다. 다만 노랑은 채도 · 밝기로 눈을 먼저 끄는 색이라(폰 레스토르프) 두 면이 붙어 있으면 시선이 진녹 → 노랑으로 바로 넘어간다. 지금 순서 · 간격이면 문제없고, 앞으로 더 손댈 일이 생기면 [다시 시도]와 카카오 사이 간격을 방식 버튼 사이 간격보다 확실히 넓혀(예: x4) "다시 시도" 와 "다른 방법" 두 묶음으로 나누는 것을 권한다. 지금 라운드에서 고칠 필요는 없다.

## 회귀 확인
- 직접 연 6주소 × 3폭 18장: 가로 넘침 0 · 페이지 오류 0 · splash.error · login-start · onboarding · my-orders 문서 높이 = 창 높이.
- 공식 B 캡처 10장: chat 의 비활성 [보내기] 글자 대비 3.11:1 은 비활성 상태라 대비 기준 예외 — 지적 아님. 그 밖 4.5:1 미만 글자는 order-detail 의 pv-40 하나뿐. my · measure-request · quote-checkout · splash(default) · login-start(default) 회귀 없음.

## 요약
- Critical 0 · Major 7 · Minor 8 (미해결 Critical 0 · Major 1 — pv-40 · Minor 4 — pv-38 · pv-39 · pv-41 · pv-42)
- 판정: FAIL — 미해결 Major 1 (pv-40, 담당 rules-builder · 라운드 2/3)
