# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B · 토스 소프트 카드) × order-detail · home · my-orders · chat · login-start(error) · splash(error) · onboarding (+ 공식 캡처 10화면 회귀 확인) · 검수일 2026-11-06 · 회차 3 (정밀 검수 ui-01~41 반영 라운드 · 마지막)
- 캡처: design/05-review/preview/b--{order-detail · quote-checkout · measure-request · home · my-orders · my · chat · splash · onboarding · login-start}.png (화면마다 mobile 390×844 · a--* 는 이번 범위 밖) + 시안 서버 직접 열기 360 · 390 · 430 × 844 (위 7주소 × 3폭 = 21장)
- 시안 해시: sha256:3bac1107d367f9c78c479ac93fa2876d96c5ffbf824662488f43875a414d16b4

> 앞 판정(회차 2, FAIL)은 design/05-review/history/preview-review-v3fix-r2.md 로 남김. 지적 id 는 이어 쓴다.
> code-hash --preview 결과 = index.json previewHash 일치 (sha256:3bac1107…414d16b4).
> 범위: pv-40 · pv-41 · pv-42 · pv-38 · login-start.error [다시 시도] ↔ 카카오 간격의 해소 여부와 회귀만.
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
| pv-38 | b.login-start.error (360 · 390 · 430) | Minor | ui-detail:G · llm-inferred | **해소.** Callout 문구가 content.json `login-error` 값과 글자 단위로 같다(U+00A0 포함). 세 폭 모두 "…확인하고 / 다시 시도하거나 다른 방법을 골라 주세요" 로 말 덩어리가 갈리지 않는다 | - | rules-builder | resolved |
| pv-39 | b.login-start.name-saving | Minor | ui-detail:L · usability:변화제시성 | (회차 1) 저장 중 `input` 에 readonly 미전달 · 테두리 약화. 이번 라운드 변경 대상이 아니라 다시 열지 않음 — 그대로 남김 | 앱(P4)에서 `input` 까지 readOnly 전달 · 테두리 유지 확인 | rules-builder | open |
| pv-40 | b.order-detail (공식 캡처 · 360 · 390 · 430) | Major | ui-detail:A · usability:일관성 · prd | **해소.** 머리글 셋째 줄 "기한이 지나면 실측이 종료돼요"(`.t-warn`)가 `fg-warning-contrast`(rgb 79,62,31) — 연회색 바탕 9.34:1 (16px · 500). 공통 `toss.css` `.t-warn` 이 고쳐져 다른 화면 기한 글자(10.29:1)와 같은 갈색 계열로 보인다 | - | rules-builder | resolved |
| pv-41 | b.home · b.chat (공식 캡처 · 360 · 390 · 430) | Minor | usability:일관성 · ui-detail:L | **해소.** 홈 주문 카드 기한 줄 "11월 12일(목)까지 확인해 주세요" · 채팅 대화 속 견적 카드 기한 줄이 `tn-warnline`(경고 갈색 · 500) — 흰 카드 위 10.29:1, my-orders 기한 줄과 같은 모양. 채팅 상단 시스템 카드의 기한은 §16.5 대로 보조색(6.62:1)이라 지적 아님 | - | rules-builder | resolved |
| pv-42 | b.my-orders (공식 캡처 · 360 · 390 · 430) | Minor | ui-detail:L · usability:일관성 | **해소.** 비선택 탭 "끝난 주문" 굵기 500 · `fg-neutral-muted`(6.01:1), 선택 탭 "진행 중" 700 · 진녹(6.08:1) + 밑줄. 굵게는 선택 탭만 | - | rules-builder | resolved |

## 바뀐 부분 해소 확인 (360 · 390 · 430 직접 열기 + 공식 캡처)
- **pv-40 경고 글자색 — 해소.** order-detail 머리글 셋째 줄 9.34:1. 일정 칸 기한(경고 면)은 변화 없음.
- **pv-41 홈 · 채팅 기한 줄 — 해소.** 두 화면 모두 my-orders 와 같은 경고 글자.
- **pv-42 비선택 탭 — 해소.** 굵기 500 · 색 muted. 아래 탭 바(홈 · 내 주문 · 마이)도 비선택 400 · 선택 700 으로 같은 방식.
- **pv-38 로그인 오류 Callout 문구 — 해소.** content.json 값과 일치.
- **login-start.error [다시 시도] ↔ 카카오 간격 — 반영 확인.** [다시 시도] 아래 끝 518 → 카카오 윗변 534 = 16, 방식 버튼끼리 간격 10(586→596 · 648→658 · 710→720). "다시 시도" 와 "다른 방법" 두 묶음으로 읽힌다(law:근접의 법칙). 세 폭 모두 [둘러보기] 아래 끝 832 · 문서 높이 844 = 창 높이 · 스크롤 없음.

## 회귀 확인
- 직접 연 7주소 × 3폭 21장: 가로 넘침 0(문서 폭 = 창 폭) · 페이지 오류 0 · my-orders · chat · login-start.error · splash.error · onboarding 문서 높이 = 창 높이.
- 4.5:1 미만 글자: chat 비활성 [보내기] 3.11:1 하나 — 비활성 상태라 대비 기준 예외(§16.5 비활성 모양) · 지적 아님. 그 밖 0.
- 공식 B 캡처(order-detail · home · my-orders 를 열어 봄): 구성 · 주 행동 위치 변화 없음. splash.error 그림은 이번에 크림색 문틀로 바뀌어 회차 2 참고 사항(검정 문틀)도 사라졌다.

## 요약
- Critical 0 · Major 7 · Minor 8 (미해결 Critical 0 · Major 0 · Minor 1 — pv-39)
- 판정: PASS — 미해결 Critical/Major 0 (라운드 3/3)
