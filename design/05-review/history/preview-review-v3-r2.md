# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B · 토스 소프트 카드) × splash(default · error) · onboarding(default · page-2 · page-3) · login-start(default · phone-consent · name-confirm · name-saving · name-save-error · account-linked · signing-in(kakao · naver) · error) + 회귀 확인 home · my-orders · my · chat · 검수일 2026-11-06 · 회차 2 (v3)
- 캡처: design/05-review/preview/b--splash.png · b--onboarding.png · b--login-start.png · b--home.png · b--my-orders.png · b--my.png · b--chat.png (화면마다 mobile 390×844)
- 시안 해시: sha256:70a4092542050224b4009e2083102689aec2004425839f3adb4c7f504eb1294f

> v3 회차 2. 회차 1 판정은 design/05-review/history/preview-review-v3-r1.md 로 남김. 지적 id 는 이어 쓴다 (pv-35 부터).
> code-hash --preview 결과 = index.json previewHash 일치 확인 (sha256:70a40925…294f).
> a--splash · a--onboarding · a--login-start 는 판정하지 않음 — A안은 이 화면을 그리지 않는다(direction.md PRD v3 메모). 방향은 G3 에서 B 로 확정.
> 고정 점검: `design/rules/audit-checks.project.md` 없음 — 건너뜀.
> 이번 회차부터 시안 문구가 content.json 실제 값이다. 문구 **길이 · 줄바꿈**은 G 로 보고, 문구 **내용**은 판정하지 않는다(ux-writer 몫). 소셜 심볼은 자리 표시라 모양을 판정하지 않는다.
> preview 모드라 수치는 적지 않음. 공식 캡처가 화면마다 default 한 장뿐이라, 나머지 상태는 시안 서버(localhost:5412)의 `?screen=…&state=…` 를 Playwright 로 360 · 390 · 430 폭(높이 844)에서 직접 열어 봤다 (검수자 임시 폴더에만 저장 · 공식 캡처 아님). 요소 존재 · 스타일 · 자리는 같은 페이지의 DOM 조회로 확인했다.

## 지적
| id | 안.화면 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 상태 |
|---|---|---|---|---|---|---|---|
| pv-28 | b.home (390 · 430 폭 · 360 둘째 · 셋째 줄) | Minor | ui-detail:B · llm-inferred | (v2 에서 넘어옴) 한 줄 라벨 칸 아래에 빈 한 줄이 남아 칸 안 묶음이 위로 쏠려 보였다. **회차 2: 해소** — 라벨 칸이 두 줄 높이 안에서 세로 가운데로 앉아, 한 줄 라벨(포켓 · 행거 · 피벗 등)과 두 줄 라벨(360 퍼펙트 / 슬라이딩)이 같은 줄에서 고르게 보인다 | - | rules-builder | resolved |
| pv-29 | b.login-start.signing-in (360 · 390 · 430) | Major | usability:반응성 · ui-detail:L · prd | 로그인 중 진행 표시가 없고 비활성 구분이 거꾸로 보였다. **회차 2: 해소** — 누른 버튼 안에 진행 원 + "로그인하는 중", 나머지 세 버튼은 글 · 심볼 · 선이 함께 흐려진다. `method=naver` 에서도 네이버 버튼 안에 진행 원이 들고 카카오 노랑 면까지 옅게 흐려져, 누른 것 = 처리 중 · 나머지 = 잠김으로 읽힌다. [둘러보기]만 또렷이 남음 | - | rules-builder | resolved |
| pv-30 | b.login-start.error (360 · 390 · 430) | Major | usability:오류회복성 · ui-detail:F · prd | 계약의 주 행동 [다시 시도]가 없었다. **회차 2: 해소** — 빨간 Callout 바로 아래 전체 폭 회색 면(`neutralWeak`) [다시 시도]가 생겼고 카카오 노랑보다 낮고 약해 위계가 겹치지 않는다. 360 에서 아래로 밀리는 문제는 pv-35 로 따로 | - | rules-builder | resolved |
| pv-31 | b.splash.error (360 · 390 · 430) | Major | ui-detail:F · usability:행동유도성 · usability:오류회복성 | [다시 시도]가 바탕과 같은 색이라 버튼으로 보이지 않았다. **회차 2: 해소** — 로고 → 안내 한 줄 → 진녹 단색 면의 작은 [다시 시도]. 연회색 바탕 위에서 버튼 모양으로 또렷하다. 360 에서도 안내가 한 줄 | - | rules-builder | resolved |
| pv-32 | b.login-start.name-saving (360 · 390 · 430) | Major | usability:반응성 · prd | 저장 중 버튼에 진행 표시가 없었다. **회차 2: 해소** — [시작하기] 자리 · 크기 그대로 진녹 면 안에 진행 원 + "저장하는 중". 입력칸 회색 잠금 · 시트 유지 · 단계 3/3 유지 | - | rules-builder | resolved |
| pv-33 | b.onboarding (390 폭) | Major | ui-detail:D · usability:예측가능성 | 장을 넘길 때 카드 · 그래픽 · 진행 점이 위아래로 움직였다. **회차 2: 해소** — 세 폭 × 세 장 모두 카드 · 그래픽 칸 · 제목 시작선 · 진행 점 · [다음] 자리가 같다(DOM 확인). 제목 줄 수에 따라 바뀌는 것은 카드 안 보조 글의 시작 자리뿐 | - | rules-builder | resolved |
| pv-34 | b.onboarding (390 · 430 폭) | Minor | ui-detail:M · llm-inferred | 3D 그래픽이 카드에 비해 작았다. **회차 2: 해소** — 카드가 앱 바 바로 아래로 붙고 그래픽 칸이 카드 폭 가까이 커져 카드 위쪽 대부분을 3D 가 차지한다. "3D 중점"에 맞는 비중 | - | rules-builder | resolved |
| pv-35 | b.login-start.error (360 폭) | Major | prd · usability:서비스 주도권 · usability:대체성 | Callout 이 두 줄로 늘고 [다시 시도]가 더해지면서 **[둘러보기]가 첫 화면 아래로 밀려 전혀 보이지 않는다** (문서 높이가 창보다 길어지고, 휴대폰 버튼 아래 흰 여백만 보임 · 스크롤 신호 없음). 390 · 430 은 [둘러보기]가 바닥에 겨우 걸려 보인다. 로그인에 실패한 사람이 "로그인 없이 둘러보기"(온보딩 1장 제목 · PRD 비로그인 견적 흐름)로 빠질 길이 360 에서 사라진다. 다른 방식 버튼 · 다시 시도는 남아 있어 Critical 은 아님 | error 상태에서 위 3D 히어로(또는 히어로 ~ 가치 한 줄 사이 여백)를 줄여 Callout · 다시 시도 · 방식 4개 · 둘러보기가 360×844 첫 화면 안에 모두 들게. 글자 크기를 줄여 맞추지 않는다. 기본 상태와 같은 칸 순서는 유지 | rules-builder | open |
| pv-36 | b.onboarding 1장 (360 · 390) · b.login-start.error (360 · 390) · b.login-start.name-save-error (360) | Minor | ui-detail:G · llm-inferred | 실제 문구로 바뀌며 한 덩어리 말이 줄 끝에서 갈린다: 온보딩 1장 보조 글 "…예상 / 가격대를…", error Callout 360 "…다른 / 방법을 골라 주세요" · 390 "…방법을 / 골라 주세요", name-save-error Callout 360 "…다시 / 시도해 주세요". 넘침은 없지만 읽는 흐름이 끊긴다 | 보조 글 · Callout 에 `word-break: keep-all` + `text-wrap: balance` 를 걸어 줄 길이를 고르게. 그래도 갈리면 문구 길이는 ux-writer 에 넘긴다 | rules-builder | open |
| pv-37 | b.login-start.account-linked (360) | Minor | ui-detail:M · llm-inferred | 시트 윗변이 뒤 화면의 카카오 버튼 한가운데를 지나, 딤 아래로 노랑 띠와 잘린 "카카오로 계속하기" 글자 윗부분이 시트 위에 걸쳐 보인다. 다른 시트(phone-consent · name-*)는 시트가 버튼 묶음을 다 덮어 이런 조각이 없다 | 시트 최소 높이를 다른 시트와 맞추거나(버튼 묶음까지 덮게), 딤을 조금 더 진하게. 최상급 마감 기준의 다듬기 | rules-builder | open |

## 상태별 확인 (360 · 390 · 430 — 시안 서버 직접 열기 · 공식 캡처 아님)
- **넘침 · 가로 스크롤: 없음.** 14주소 × 3폭 42장 모두 문서 가로 폭 = 창 폭 · 페이지 오류 0. 세로로 창보다 긴 것은 login-start.error(세 폭 모두 · pv-35)와 home(원래 스크롤 화면)뿐.
- **splash.default**: 연회색 바탕 가운데 로고 하나 — 규칙대로. **error**: pv-31 해소.
- **onboarding**: [건너뛰기] 세 장 같은 자리 · 주 버튼 하단 흰 면 전체 폭 진녹 [다음] → [시작하기]. 진행 점은 현재만 길쭉한 진녹 알약. 3D 3장(문 + 가격표 · 모자 + 줄자 + 방패 · 휴대폰 + 렌치 + 하트 방패)은 같은 재질 · 진녹 · 크림 계열로 한 집안이고 카드 위쪽을 크게 차지한다. 제목은 360 · 390 에서 2 · 3장이 두 줄로 고르게 갈린다(G 위반 없음). 남은 것은 pv-36 의 1장 보조 글.
- **login-start.default**: 회차 1 과 같다 — 3D 히어로 → 로고 → 가치 한 줄(360 두 줄 고르게) → 방식 버튼 4개(채운 면은 카카오 하나) → [둘러보기].
- **signing-in · signing-in&method=naver**: pv-29 해소.
- **error**: pv-30 해소 · pv-35(360 둘러보기 사라짐) · pv-36(Callout 줄 끊김).
- **phone-consent**: 손잡이 + 진녹 "휴대폰 인증" 머리 · 닫기와 안 겹침 · 동의 줄 → 이유 한 줄 → 회색 면 + 선의 비활성 [인증번호 받기]. 규칙대로.
- **name-confirm**: 막대 3칸 진녹 + "이름 확인 3/3" · 이름 미리 채움 · 전체 폭 진녹 [시작하기]. 360 에서 설명이 "다르면 / 고쳐 주세요"로 갈리지만 끝 어절 단위라 괜찮다.
- **name-saving**: pv-32 해소.
- **name-save-error**: 버튼 바로 위 빨간 Callout + 같은 자리 진녹 [다시 시도] · 이름 유지. 360 Callout 이 두 줄이 되며 "다시 / 시도해" 로 갈림(pv-36).
- **account-linked**: 3D 프로필 아이콘 → 굵은 제목 → 설명 두 줄 → [계속하기]. 360 에서 시트 윗변 뒤로 카카오 버튼 조각(pv-37).

## 회귀 확인 (기존 B 화면)
- 이번 회차에 바뀐 시안 파일은 `Auth.tsx` · `auth.css` · `new.css`(홈 문 종류 라벨 칸 세로 가운데 — pv-28) 다. `new.css` 는 기존 B 화면 공통 클래스라 공식 캡처 b--home · b--my-orders · b--my · b--chat 을 열어 확인 — 카드 · 탭 바 · 목록 · 말풍선 모양이 회차 1 과 같고 **회귀 없음**. 홈 문 종류 칸만 의도대로 바뀌었다(360 · 390 · 430 직접 열기로도 확인).

## 판정 메모 — 최상급 기준으로 보이는가
- 회차 1 의 상태 표현 Major 다섯 건(pv-29 ~ pv-33)은 모두 해소됐다. 진행 표시 · 회복 버튼 · 버튼 모양이 이제 상태마다 읽히고, 온보딩은 장을 넘겨도 칸이 흔들리지 않으며 3D 비중도 방향에 맞다.
- 막는 것은 **360 폭의 login-start.error 한 건(pv-35)** 이다 — 360 은 지원 폭이고, 비로그인 길이 화면에서 사라진다. 나머지(pv-36 줄 끊김 · pv-37 시트 뒤 조각)는 다듬기.

## 요약
- Critical 0 · Major 6 · Minor 4 (미해결 Critical 0 · Major 1 — pv-35 · Minor 2 — pv-36 · pv-37)
- 판정: FAIL — 미해결 Major 1 (담당 rules-builder · 라운드 2/3)
