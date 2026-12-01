# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B · 토스 소프트 카드) × login-start(error · name-confirm · name-saving · phone-consent · signing-in · default) · onboarding · splash(error) · 검수일 2026-11-06 · 회차 1 (v3 수정 라운드 — 최종 검수 Minor 반영분)
- 캡처: design/05-review/preview/b--splash.png · b--onboarding.png · b--login-start.png (화면마다 mobile 390×844) + 시안 서버 직접 열기 360 · 390 · 430 × 844
- 시안 해시: sha256:e5b6c7c0b500911f9a29f2ab40db95306d32a258edb9ebdb08655fdcd8611836

> v3 회차 3 PASS 판정은 design/05-review/history/preview-review-v3-r3.md 로 남김. 지적 id 는 이어 쓴다 (pv-39 부터).
> code-hash --preview 결과 = index.json previewHash 일치 (sha256:e5b6c7c0…611836).
> 범위: 최종 검수 지적(rv-89 · rv-86 · rv-91 · rv-87) 해소 여부와 회귀만. 판정 근거는 design-rules.md §19.8.
> 시안 서버(localhost:5412)의 주소 8개를 Playwright 로 360 · 390 · 430 × 844 에서 직접 열어 장마다 봤다(검수자 임시 폴더 · 공식 캡처 아님). 요소 자리 · 속성은 같은 페이지 DOM 조회로 확인. preview 모드라 수치는 적지 않는다.
> 고정 점검: `design/rules/audit-checks.project.md` 없음 — 건너뜀.

## 지적
| id | 안.화면 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 상태 |
|---|---|---|---|---|---|---|---|
| pv-28 | b.home | Minor | ui-detail:B · llm-inferred | (v2 에서 넘어옴) 묶음 위로 쏠림. 해소 유지(이번 라운드 공통 파일 변경 없음) | - | rules-builder | resolved |
| pv-29 | b.login-start.signing-in | Major | usability:반응성 · ui-detail:L · prd | 진행 표시 · 비활성 구분. **해소 유지** — 세 폭 모두 카카오 안 진행 원 + "로그인하는 중", 나머지 흐림, [둘러보기] 또렷 | - | rules-builder | resolved |
| pv-30 | b.login-start.error | Major | usability:오류회복성 · ui-detail:F · prd | 주 행동 [다시 시도] 없음. **해소 유지** — 이번 라운드에 진녹으로 더 강해짐(rv-89) | - | rules-builder | resolved |
| pv-31 | b.splash.error | Major | ui-detail:F · usability:행동유도성 · usability:오류회복성 | [다시 시도]가 바탕과 같은 색. **해소 유지** — 로고 → 안내 한 줄 → 진녹 [다시 시도] | - | rules-builder | resolved |
| pv-32 | b.login-start.name-saving | Major | usability:반응성 · prd | 저장 중 진행 표시 없음. **해소 유지** — 같은 자리 진녹 버튼 안 진행 원 + "저장하는 중" | - | rules-builder | resolved |
| pv-33 | b.onboarding | Major | ui-detail:D · usability:예측가능성 | 장 넘길 때 칸 움직임. 해소 유지 | - | rules-builder | resolved |
| pv-34 | b.onboarding | Minor | ui-detail:M · llm-inferred | 3D 그래픽 작음. 해소 유지 — 1장 그래픽이 카드 위쪽을 크게 차지 | - | rules-builder | resolved |
| pv-35 | b.login-start.error (360) | Major | prd · usability:서비스 주도권 · usability:대체성 | 360 에서 [둘러보기] 첫 화면 밖. **해소 유지** — 버튼 색만 바뀌고 높이 · 자리는 그대로라 세 폭 모두 문서 높이 = 창 높이, Callout → [다시 시도] → 방식 4 → [둘러보기] 첫 화면 안 | - | rules-builder | resolved |
| pv-36 | b.onboarding · b.login-start | Minor | ui-detail:G · llm-inferred | 말 덩어리 줄끝 갈림. 해소 유지 — 온보딩 1장 360 "…예상 가격대를 / 바로 알려 드려요" | - | rules-builder | resolved |
| pv-37 | b.login-start.account-linked | Minor | ui-detail:M · llm-inferred | 시트 뒤 버튼 조각. 해소 유지(시트 규칙 변경 없음) | - | rules-builder | resolved |
| pv-38 | b.login-start.error (360 · 390 · 430) | Minor | ui-detail:G · llm-inferred | **이번 라운드에도 남음.** Callout 이 세 폭 모두 "로그인이 끝나지 않았어요. 다시 / 시도하거나 다른 방법을 골라 주세요" 로 갈린다. 시안 `src/preview/b/Auth.tsx` Callout 문구가 여전히 직접 적은 옛 문구다 — DOM 에 "다른[NBSP]방법" 만 있고 "다시" 와 "시도하거나" 사이는 보통 공백. content.json `login-error` 는 두 곳 모두 U+00A0. 넘침 없음 · 실제 구현은 content.json 키로 읽으므로 막지 않는다 | 시안 Callout 문구를 content.json 현재 값으로 맞춘다(U+00A0 두 곳) | rules-builder | open |
| pv-39 | b.login-start.name-saving (360 · 390 · 430) | Minor | ui-detail:L · usability:변화제시성 | rv-87 반영 중 **겉모습은 맞고 잠금은 빠졌다.** 글자는 진한 기본 글색 그대로 또렷하고 입력칸 면이 회색으로 바뀌어 잠긴 모습은 §19.8 대로다. 그러나 `readOnly` 가 SEED `TextField.Root` 에만 걸려(`data-readonly`) 실제 `input` 에는 readonly 속성이 없다 — 저장 중 입력칸을 눌러 글자를 치면 값이 "김도현X" 로 바뀐다(Playwright 확인). 또 이름 확인 상태에 있던 입력칸 테두리가 저장 중에는 거의 보이지 않는다(§19.8 "기존 테두리 유지"와 다름) | 앱(P4)에서는 `input` 요소에 `readOnly` 가 실제로 걸리는지 확인(SEED TextField 의 readOnly 전달 방식) · 저장 중 테두리 유지. 시안은 버리는 코드라 규칙 §19.8 문장에 "input 요소까지" 한 줄이면 충분 | rules-builder | open |

## 최종 검수 지적 반영 확인 (360 · 390 · 430 직접 열기)
- **rv-89 login-start.error [다시 시도] 위계 — 해소.** Callout 바로 아래 전체 폭 진녹 면 · 흰 글 [다시 시도]. 이 상태에서 채운 버튼은 진녹(위 · 작음)과 카카오 노랑(아래 · 큼) 둘이며, 오류 안내 → 그 해결 행동 → 다른 방식 순으로 읽힌다. 진녹은 login-start 에서 이 버튼 하나뿐(default · signing-in · 시트 상태에 새지 않음). 360 에서도 [둘러보기]가 첫 화면 안 · 스크롤 없음.
- **rv-86 단계 표시 ↔ 닫기 간격 — 해소.** name-confirm · name-saving 의 "이름 확인 3/3" 글자와 닫기 버튼 사이가 세 폭 모두 같은 간격으로 떨어져 붙어 보이지 않는다(DOM 위치 확인, 수치는 §19.8.1 rules-builder 측정과 일치). phone-consent 의 "휴대폰 인증" 글자는 왼쪽이라 해당 없음.
- **rv-91 이유 줄 정렬 — 해소.** phone-consent 의 "동의하면 인증번호를 받을 수 있어요" 가 세 폭 모두 왼쪽 정렬 · 보조색 · [인증번호 받기] 바로 위 · 시트 제목 · 라벨과 같은 시작선. (시안에 `name-empty-reason` 상태 주소는 없어 같은 클래스 `.au-reason` 의 left 지정으로 확인)
- **rv-87 저장 중 입력칸 — 겉모습 해소 · 잠금 미반영(pv-39).** 글자가 흐려지지 않고 또렷하다(이전 disabled 의 흐린 글자 사라짐) · 면은 회색 · 마우스 모양 진행 중.

## 회귀 확인
- 8주소 × 3폭 24장: 가로 넘침 0 · 문서 높이 = 창 높이 · 페이지 오류 0.
- login-start.default · signing-in: 진녹 버튼 없음, 카카오가 유일한 채운 버튼 — 회귀 없음.
- onboarding · splash.error: 회차 3 과 같음 — 회귀 없음.

## 요약
- Critical 0 · Major 6 · Minor 7 (미해결 Critical 0 · Major 0 · Minor 2 — pv-38 · pv-39)
- 판정: PASS — 미해결 Critical/Major 0
