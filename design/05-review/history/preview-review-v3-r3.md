# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B · 토스 소프트 카드) × splash(default · error) · onboarding(default · page-2 · page-3) · login-start(default · phone-consent · name-confirm · name-saving · name-save-error · account-linked · signing-in(kakao · naver) · error) + 회귀 확인 home · 검수일 2026-11-06 · 회차 3 (v3)
- 캡처: design/05-review/preview/b--splash.png · b--onboarding.png · b--login-start.png · b--home.png (화면마다 mobile 390×844)
- 시안 해시: sha256:fc4cea00bf16e81c38949c0e6dc0a9801e367fc90a88ac0a743e24ece5786b2d

> v3 회차 3 (마지막 라운드). 회차 2 판정은 design/05-review/history/preview-review-v3-r2.md 로 남김. 지적 id 는 이어 쓴다 (pv-38 부터).
> code-hash --preview 결과 = index.json previewHash 일치 확인 (sha256:fc4cea00…786b2d).
> a--splash · a--onboarding · a--login-start 는 판정하지 않음 — A안은 이 화면을 그리지 않는다(direction.md PRD v3 메모). 방향은 G3 에서 B 로 확정.
> 고정 점검: `design/rules/audit-checks.project.md` 없음 — 건너뜀.
> 문구 **길이 · 줄바꿈**은 G 로 보고, 문구 **내용**은 판정하지 않는다(ux-writer 몫). 소셜 심볼은 자리 표시라 모양을 판정하지 않는다.
> preview 모드라 수치는 적지 않음. 공식 캡처가 화면마다 default 한 장뿐이라, 나머지 상태는 시안 서버(localhost:5412)의 `?screen=…&state=…` 를 Playwright 로 360 · 390 · 430 폭(높이 844)에서 직접 열어 봤다 (검수자 임시 폴더에만 저장 · 공식 캡처 아님). 요소 존재 · 자리 · 줄바꿈 속성은 같은 페이지의 DOM 조회로 확인했다.

## 지적
| id | 안.화면 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 상태 |
|---|---|---|---|---|---|---|---|
| pv-28 | b.home (390 · 430 폭 · 360 둘째 · 셋째 줄) | Minor | ui-detail:B · llm-inferred | (v2 에서 넘어옴) 한 줄 라벨 칸 아래 빈 줄로 묶음이 위로 쏠렸다. 회차 2 해소 · **회차 3: 그대로 해소 유지** (360 직접 열기 확인) | - | rules-builder | resolved |
| pv-29 | b.login-start.signing-in (360 · 390 · 430) | Major | usability:반응성 · ui-detail:L · prd | 로그인 중 진행 표시가 없고 비활성 구분이 거꾸로 보였다. 회차 2 해소 · **회차 3: 해소 유지** — kakao · naver 둘 다 누른 버튼 안 진행 원 + "로그인하는 중", 나머지 버튼 흐림, [둘러보기]만 또렷 | - | rules-builder | resolved |
| pv-30 | b.login-start.error (360 · 390 · 430) | Major | usability:오류회복성 · ui-detail:F · prd | 계약의 주 행동 [다시 시도]가 없었다. 회차 2 해소 · **회차 3: 해소 유지** — Callout 바로 아래 전체 폭 회색 면 [다시 시도], 카카오 노랑보다 약해 위계가 겹치지 않음 | - | rules-builder | resolved |
| pv-31 | b.splash.error (360 · 390 · 430) | Major | ui-detail:F · usability:행동유도성 · usability:오류회복성 | [다시 시도]가 바탕과 같은 색이었다. 회차 2 해소 · **회차 3: 해소 유지** — 로고 → 안내 한 줄 → 진녹 단색 [다시 시도] | - | rules-builder | resolved |
| pv-32 | b.login-start.name-saving (360 · 390 · 430) | Major | usability:반응성 · prd | 저장 중 버튼에 진행 표시가 없었다. 회차 2 해소 · **회차 3: 해소 유지** | - | rules-builder | resolved |
| pv-33 | b.onboarding (390 폭) | Major | ui-detail:D · usability:예측가능성 | 장을 넘길 때 칸이 위아래로 움직였다. 회차 2 해소 · **회차 3: 해소 유지** — 세 폭 × 세 장 [건너뛰기] · [다음]/[시작하기] 자리 같음(DOM) | - | rules-builder | resolved |
| pv-34 | b.onboarding (390 · 430 폭) | Minor | ui-detail:M · llm-inferred | 3D 그래픽이 카드에 비해 작았다. 회차 2 해소 · **회차 3: 해소 유지** | - | rules-builder | resolved |
| pv-35 | b.login-start.error (360 폭) | Major | prd · usability:서비스 주도권 · usability:대체성 | 360 에서 [둘러보기]가 첫 화면 아래로 밀려 보이지 않았다. **회차 3: 해소** — error 상태에서만 3D 히어로가 작아지고(로고 · 가치 한 줄 · 칸 순서는 기본 상태와 같음) 흰 면이 위로 올라와, Callout → [다시 시도] → 방식 4개 → [둘러보기]가 360 · 390 · 430 × 844 첫 화면 안에 모두 든다. 세 폭 모두 문서 높이 = 창 높이(스크롤 없음) · [둘러보기]가 바닥 위에 여유 있게 앉음. 글자 크기는 줄지 않았다 | - | rules-builder | resolved |
| pv-36 | b.onboarding 1장 (360 · 390) · b.login-start.error (360 · 390) · b.login-start.name-save-error (360) | Minor | ui-detail:G · llm-inferred | 한 덩어리 말이 줄 끝에서 갈렸다. **회차 3: 해소** — 보조 글 · Callout 에 `word-break: keep-all` + `text-wrap: balance` 가 걸렸다(DOM). 온보딩 1장 "몇 가지만 고르면 예상 가격대를 / 바로 알려 드려요" (360 · 390), name-save-error 360 "저장하지 못했어요. 이름은 / 그대로 있으니 다시 시도해 주세요" — 묶음이 깨지지 않는다. login-start.error 의 남은 갈림은 원인이 달라 pv-38 로 따로 | - | rules-builder | resolved |
| pv-37 | b.login-start.account-linked (360) | Minor | ui-detail:M · llm-inferred | 시트 윗변 위로 뒤 화면의 카카오 버튼 조각이 걸쳐 보였다. **회차 3: 해소** — 시트가 버튼 묶음 위에서 시작해 카카오 노랑 · 글자 조각이 보이지 않는다(세 폭). 딤 아래로는 히어로 · 로고 · 가치 한 줄만 남는다. 시트 안 설명과 [계속하기] 사이 빈 면이 조금 넓어졌지만 하단 고정 버튼 자리라 다른 시트와 같은 리듬이다 | - | rules-builder | resolved |
| pv-38 | b.login-start.error (360 · 390 · 430) | Minor | ui-detail:G · llm-inferred | Callout 이 세 폭 모두 "로그인이 끝나지 않았어요. 다시 / 시도하거나 다른 방법을 골라 주세요" 로 갈려 "다시 시도하거나" 가 줄 끝에서 끊긴다. content.json `screens.login-start.error.login-error` 는 이미 "다시" 와 "시도하거나" 사이를 U+00A0 로 묶었는데(ux-writer 반영), 시안 `src/preview/b/Auth.tsx` 의 Callout 문구는 content.json 을 읽지 않고 직접 적은 옛 문구라 "다른 방법" 묶음만 들어 있다(DOM 확인: "다른[NBSP]방법" 만 있음). 넘침은 없고 실제 구현은 content.json 키로 쓰므로 막지 않는다 | 시안 Callout 문구를 content.json 현재 값(U+00A0 두 곳)으로 맞춘다. 실제 구현(P4)에서는 키로 읽으므로 따로 할 일 없음 — 문구 소관 쪽(ux-writer)은 끝남 | rules-builder | open |

## 상태별 확인 (360 · 390 · 430 — 시안 서버 직접 열기 · 공식 캡처 아님)
- **넘침 · 가로 스크롤: 없음.** 15주소 × 3폭 45장 모두 문서 가로 폭 = 창 폭 · 페이지 오류 0. 세로로 창보다 긴 것은 home(원래 스크롤 화면)뿐 — 회차 2 의 login-start.error 세로 넘침은 사라졌다.
- **splash.default**: 연회색 바탕 가운데 로고 하나 — 규칙대로(공식 캡처 b--splash 도 같음). **error**: 로고 → 한 줄 안내 → 진녹 [다시 시도], 360 에서도 안내 한 줄.
- **onboarding**: 세 장 모두 [건너뛰기] 같은 자리 · 하단 흰 면 전체 폭 진녹 [다음] → [시작하기] · 진행 점 현재만 진녹 알약. 3D 3장이 카드 위쪽을 크게 차지. 제목 2 · 3장 360 두 줄 고르게. 보조 글 줄바꿈 pv-36 해소.
- **login-start.default**: 회차 2 와 같다 — 3D 히어로 → 로고 → 가치 한 줄(360 두 줄 고르게 · 390 · 430 한 줄) → 방식 버튼 4개(채운 면은 카카오 하나) → [둘러보기]. 공식 캡처 b--login-start 도 같음. error 의 히어로 축소가 기본 상태에 새지 않았다.
- **signing-in · signing-in&method=naver**: 해소 유지.
- **error**: pv-35 해소 · Callout 줄바꿈 속성 반영 · 남은 "다시 / 시도하거나" 는 pv-38(시안 인라인 문구가 content.json 보다 옛것).
- **phone-consent**: 손잡이 + 진녹 "휴대폰 인증" 머리 · 동의 줄 → 이유 한 줄 → 비활성 [인증번호 받기]. 규칙대로. 360 에서 시트 윗변 바로 위에 딤된 가치 한 줄 첫 줄이 붙어 보이나 글자가 잘리지 않는다(회차 2 와 같음 · 지적 아님).
- **name-confirm · name-saving**: 막대 3칸 + "이름 확인 3/3" · 이름 미리 채움 · 저장 중 진행 원 + "저장하는 중" · 입력칸 잠금. 360 설명 "다르면 / 고쳐 주세요" 는 어절 단위라 괜찮다.
- **name-save-error**: 버튼 위 빨간 Callout + 같은 자리 진녹 [다시 시도] · 이름 유지. pv-36 해소.
- **account-linked**: 3D 프로필 아이콘 → 굵은 제목 → 설명 두 줄 → [계속하기]. pv-37 해소.

## 회귀 확인 (기존 B 화면)
- 이번 회차에 바뀐 시안 파일은 `Auth.tsx` · `auth.css` 다(파일 시각 확인 · `new.css` 는 회차 2 변경 뒤 손대지 않음). 기존 B 화면 공통 파일이 바뀌지 않아 회귀 범위는 auth 화면 안이다. home 을 360 에서 직접 열어 회차 2 와 같은지 확인 — **회귀 없음**.

## 판정 메모 — 최상급 기준으로 보이는가
- 회차 2 의 막는 지적 pv-35 가 해소됐다. 360 지원 폭에서도 로그인 실패 뒤 다시 시도 · 다른 방식 · 비로그인 둘러보기가 한 화면 안에 모두 보이고, 줄일 것은 히어로만 줄여 글자 크기 · 칸 순서를 지켰다.
- 다듬기 두 건(pv-36 줄 끊김 · pv-37 시트 뒤 조각)도 해소. 남은 것은 시안 인라인 문구가 content.json 보다 옛것이라 생긴 Minor 한 건(pv-38)뿐이며, 실제 구현은 content.json 키로 읽으므로 사라진다.

## 요약
- Critical 0 · Major 6 · Minor 5 (미해결 Critical 0 · Major 0 · Minor 1 — pv-38)
- 판정: PASS — 미해결 Critical/Major 0 (회차 3/3)
