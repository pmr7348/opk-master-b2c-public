# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B · 토스 소프트 카드) × splash(default · error) · onboarding(default · page-2 · page-3) · login-start(default · phone-consent · name-confirm · name-saving · name-save-error · account-linked · signing-in · error) + 회귀 확인 home · my-orders · my · chat · measure-request · order-detail · quote-checkout · 검수일 2026-11-06 · 회차 1 (v3)
- 캡처: design/05-review/preview/b--splash.png · b--onboarding.png · b--login-start.png (새 화면) · b--home.png · b--measure-request.png 외 기존 B 캡처 (화면마다 mobile 390×844)
- 시안 해시: sha256:f3269e6e01d987883a6a7f609ab15cfb86f955aa8a72a06dcf7ddb1120d16a4c

> v3 회차 1. 앞 판정(v2 회차 3 · PASS)은 design/05-review/history/preview-review-v2-r3.md 로 남김. 지적 id 는 이어 쓴다 (pv-29 부터).
> code-hash --preview 결과 = index.json previewHash 일치 확인 (sha256:f3269e6e…6a4c).
> a--splash · a--onboarding · a--login-start 는 판정하지 않음 — A안은 이 화면을 그리지 않아 order-detail 이 찍힌 중복이다(direction.md PRD v3 메모). 방향은 G3 에서 B 로 확정.
> 고정 점검: `design/rules/audit-checks.project.md` 없음 — 건너뜀.
> 문구는 판정하지 않음 (시안 임시 문구). 길이 · 줄바꿈 자리만 G 로 본다. 소셜 심볼은 자리 표시(`data-symbol-placeholder`)라 모양을 판정하지 않는다 — 크기 · 칸 위치만 본다.
> preview 모드라 수치는 적지 않음. 캡처가 화면마다 default 한 장뿐이라, 나머지 상태는 시안 서버(localhost:5412)의 `?screen=…&state=…` 를 Playwright 로 360 · 390 · 430 폭(높이 844)에서 직접 열어 봤다 (검수자 임시 폴더에만 저장 · 공식 캡처 아님). 요소 존재 · 스타일은 같은 페이지의 DOM 조회로 확인했다.

## 지적
| id | 안.화면 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 상태 |
|---|---|---|---|---|---|---|---|
| pv-28 | b.home (390 · 430 폭 · 360 둘째 · 셋째 줄) | Minor | ui-detail:B · llm-inferred | (v2 에서 넘어옴) 한 줄 라벨 칸 아래에 빈 한 줄이 남아 칸 안 묶음이 위로 쏠려 보인다. 이번 회차 home 시안 코드는 바뀌지 않았고 캡처도 같은 모양 | 아이콘 + 라벨 묶음을 칸 안 세로 가운데로 두거나, 두 줄 자리는 라벨이 꺾이는 좁은 폭에서만. P4 에서 반영해도 됨 | rules-builder | open |
| pv-29 | b.login-start.signing-in (360 · 390 · 430) | Major | usability:반응성 · ui-detail:L · prd | 로그인 중인데 **진행 표시가 화면 어디에도 없다** (DOM 에도 ProgressCircle · progressbar 없음). 네 방식 버튼이 모두 잠겼지만 카카오는 노랑 면 · 검정 굵은 글이 default 와 똑같이 남고, 네이버 · Apple · 휴대폰만 글이 흐려져(심볼은 그대로 진함) "카카오만 누를 수 있다"로 읽힌다. 처리 중이라는 신호가 아니라 비활성 구분이 거꾸로 보인다 | §19.3 대로 버튼 묶음 위에 진행 표시를 두고, 잠긴 카카오도 잠김이 읽히게(예: 누른 버튼 안에 진행 표시 + 나머지 흐림 · 심볼도 함께 흐림). [둘러보기]만 또렷이 남긴다 | rules-builder | open |
| pv-30 | b.login-start.error (360 · 390 · 430) | Major | usability:오류회복성 · ui-detail:F · prd | 계약의 주 행동 [다시 시도](`retry-login`)가 **없다**. 방식 버튼 묶음 위 빨간 Callout 한 줄만 보이고, 화면의 버튼은 카카오 · 네이버 · Apple · 휴대폰 · 둘러보기 다섯뿐 (DOM 확인). 방식 버튼이 그대로 있어 빠져나갈 길은 있으므로 Critical 은 아니지만, "방금 고른 방식을 다시 연다"는 계약 행동이 화면에 없다 | §19.3 대로 Callout 안 또는 바로 아래에 [다시 시도](`neutralWeak medium`)를 둔다. 카카오 노랑이 여전히 가장 강한 버튼이므로 [다시 시도]와 위계가 겹치지 않게 Callout 과 한 묶음으로 | rules-builder | open |
| pv-31 | b.splash.error (360 · 390 · 430) | Major | ui-detail:F · usability:행동유도성 · usability:오류회복성 | 이 상태의 유일한 행동 [다시 시도]가 **버튼으로 보이지 않는다**. `neutralWeak` 면 색이 스플래시 연회색 바탕과 같아 면이 사라지고, 로고 아래 "연결이 안 돼요" 밑에 굵은 글 두 어절만 떠 있다 (390 · 2배 확대에서도 경계 없음) | 연회색 바탕 위에서 면이 보이는 변형으로 — 흰 면 + 얇은 선(`neutralOutline`) 또는 `brandSolid`. 오류 화면에서 다음 행동이 버튼 모양으로 읽혀야 한다(기존 사용자 결정 "버튼은 버튼 모양으로") | rules-builder | open |
| pv-32 | b.login-start.name-saving (360 · 390 · 430) | Major | usability:반응성 · prd | 저장 중 버튼에 **진행 표시(스피너)가 보이지 않는다**. [시작하기] 자리 · 크기는 그대로 유지되고 글이 "저장하는 중"으로 바뀌며 진녹이 조금 어두워질 뿐이라, 정지 화면에서 "잠김"과 "진행 중"이 구분되지 않는다 (2배 확대 확인 · SEED `loading` 표시가 렌더되지 않음). 입력칸 회색 잠금 · 시트 유지 · 단계 표시 3/3 은 규칙대로 | 버튼 안 글 왼쪽(또는 글 대신)에 진행 표시를 실제로 그린다 — SEED `ActionButton loading` 이 스피너를 그리는지 확인하고 안 되면 `ProgressCircle` 을 버튼 안에 넣는다 | rules-builder | open |
| pv-33 | b.onboarding (390 폭) | Major | ui-detail:D · usability:예측가능성 | 장을 넘길 때 **카드 · 3D 그래픽 · 진행 점 자리가 위아래로 움직인다**. 390 에서 2장만 보조 글이 한 줄이라 카드가 낮아지고, 카드를 세로 가운데에 두는 배치 때문에 그래픽 · 진행 점이 1 · 3장보다 위로 올라간다. 360(세 장 모두 두 줄) · 430(세 장 모두 한 줄)에서는 같다 — 문구 길이에 따라 흔들리는 구조라 최종 문구에서도 다시 생긴다. §19.2 "장이 바뀌어도 칸 크기 · 위치 같음"과 어긋남 | 카드를 앱 바 아래 위쪽 기준으로 고정하거나, 제목 두 줄 · 보조 두 줄 높이를 늘 확보해 카드 높이를 장마다 같게 | rules-builder | open |
| pv-34 | b.onboarding (390 · 430 폭) | Minor | ui-detail:M · llm-inferred | 진행 점과 [다음] 사이, 앱 바와 카드 사이에 큰 빈 띠가 남는데 3D 그래픽은 카드 폭보다 꽤 작게 앉아 있다. 확정 방향의 "3D 그래픽 중점"에 비해 그래픽 비중이 작아 보인다 | pv-33 수정과 함께 카드를 위로 붙이고 남는 높이를 그래픽 칸에 돌린다(최대 칸 키우기 검토) | rules-builder | open |

## 상태별 확인 (360 · 390 · 430 — 시안 서버 직접 열기 · 공식 캡처 아님)
- **넘침 · 가로 스크롤: 없음.** 13상태 × 3폭 39장 모두 문서 가로 폭 = 창 폭 · 화면 밖 요소 0 · 페이지 오류 0.
- **splash.default**: 연회색 바탕 가운데 로고 하나뿐 — 규칙대로. **error**: pv-31.
- **onboarding**: [건너뛰기]는 세 장 모두 앱 바 오른쪽 같은 자리에 늘 보인다(보조색 · 작은 글 — 주 버튼보다 확실히 약함). 주 버튼은 하단 흰 면 안 전체 폭 진녹으로 같은 자리 · 같은 모양에서 [다음] → [시작하기]로만 바뀐다(F 충족). 진행 점은 현재만 길쭉한 진녹 알약 — 색 + 길이로 구분. 3D 그래픽 3장은 같은 재질 · 같은 진녹 · 크림 색 계열로 기존 B 의 도어 · 상태 아이콘과 한 집안으로 보인다. 남은 것은 pv-33 · pv-34.
- **login-start.default**: 위 3D 히어로(집 + 미서기 문 + 진녹 열쇠) → 로고 → 가치 한 줄 → 아래 흰 면에 방식 버튼 4개 → 가운데 [둘러보기]. 채워진 버튼은 카카오 노랑 하나뿐이고 네이버 · Apple · 휴대폰은 흰 면 + 얇은 선 · 보통 굵기라 위계가 분명하다. 네 버튼 폭 · 높이 · 모서리 · 심볼 칸 위치가 같고, 화면 다른 곳에 노랑 · 네이버 초록이 퍼지지 않았다. [둘러보기]는 방식 버튼 바로 아래 가운데, 버튼보다 작고 약하다. 가치 한 줄은 390 · 430 한 줄, 360 은 "중문 가격부터 / 시공까지, 한 번에" 로 고르게 두 줄(G 위반 없음). 바탕 · 카드 · 진녹 · 3D 로 다른 앱(미소 · 숨고 · 당근)처럼 보이지 않는다.
- **phone-consent**: 시트 머리에 막대 없이 진녹 "휴대폰 인증" 글자만(§19.4 · pc-48 대로) · 닫기 버튼과 겹치지 않음(360 포함). 동의 줄은 연회색 면 안 빈 체크 칸, 그 아래 이유 한 줄 → 회색 면 + 선의 비활성 [인증번호 받기] — 비활성이 버튼 모양으로 읽힌다.
- **name-confirm**: 막대 3칸 모두 진녹 + "이름 확인 3/3" · 이름 미리 채움 · 전체 폭 진녹 [시작하기]. 규칙대로.
- **name-saving**: pv-32.
- **name-save-error**: 버튼 자리 바로 위 빨간 Callout 한 줄 + 같은 자리 진녹 [다시 시도] · 이름 유지 · 시트 유지. 360 에서 Callout 한 줄 유지. 규칙대로.
- **account-linked**: 시트 머리 3D 프로필 아이콘(왼쪽 끝 = 제목 시작선) → 굵은 제목 → 설명 한 줄 → [계속하기] · 단계 표시 없음. 규칙대로.
- **signing-in**: pv-29. **error**: pv-30.

## 회귀 확인 (기존 B 화면)
- 이번 회차에 바뀐 시안 파일은 `src/preview/b/main.tsx` · `Auth.tsx` · `auth.css` 뿐이고, `auth.css` 는 `.au-*` 클래스와 `--au-*` 변수만 정의한다(다른 화면에 닿는 전역 규칙 없음). 공식 캡처 b--home · b--measure-request 를 열어 v2 회차 3 과 같은 모양임을 확인 — **회귀 없음**. pv-28 은 코드가 그대로라 open 유지.

## 판정 메모 — 같은 앱으로 보이는가
- **보인다.** 연회색 바탕 · 흰 둥근 면 · 진녹 단색 주 버튼 · 같은 재질의 3D 그래픽이 기존 B 와 그대로 이어지고, 소셜 노랑은 카카오 버튼 한 곳에만 갇혀 있다.
- 막는 것은 **상태 표현** 네 건이다: 진행 중 신호가 없는 signing-in(pv-29) · name-saving(pv-32), 계약 행동이 빠진 login-start.error(pv-30), 버튼이 안 보이는 splash.error(pv-31). 여기에 문구 길이에 따라 흔들리는 온보딩 배치(pv-33).

## 요약
- Critical 0 · Major 5 · Minor 2 (미해결 Critical 0 · Major 5 — pv-29 · pv-30 · pv-31 · pv-32 · pv-33 · Minor 2 — pv-28 · pv-34)
- 판정: FAIL — 미해결 Major 5 (담당 rules-builder · 라운드 1/3)
