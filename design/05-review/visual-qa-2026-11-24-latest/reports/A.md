<!-- ui-visual-reviewer 원문 보고 · 최신판(ac6a4d8) 묶음 A · 배정 2026-11-24T15:07:40+09:00 · 수신 약 15:25 · 코디네이터가 그대로 옮김 -->
## 묶음 A 최신판 시각 검수
전체 인상: 흐리게 봐도 화면마다 주황 주 버튼이 하나만 보이고(login-start 는 카카오 노랑), 연회색 바탕 위 흰 카드 묶음이 또렷해서 목적과 위계가 바로 읽힙니다. 다만 같은 흠이 그대로 남아 있습니다. 로딩 뼈대가 실제 배치와 다르고(home · door-detail), 시트 안 비활성 주 버튼 글자가 거의 안 보입니다. 360 폭에서는 홈 카드 머리 제목의 줄바꿈이 어색합니다.
연 파일 수: 390 56장 / 360 36장 (+ 개발 서버 5412 측정. 묶음 전체 상태 · 겹침 화면을 360 · 390 에서 DOM 으로 줄바꿈 꼬리 · 가로 넘침 검사: 가로 넘침 0, 꼬리 2건)
판정: 수정 필수 0 / 수정 권장 7 / 해당 없음 1 / 확인 필요 1 · 예전 지적 점검 13건(그대로 9 · 해결 2 · 해당 없음 2)

### 예전 지적 점검
| VQ | 예전 요지 | 최신판 | 근거(파일 · 측정) |
|---|---|---|---|
| VQ-001 | 토스트 글꼴(Times) | 해당 없음 | 이 묶음 routes.json 겹침 화면에 토스트가 없음. 확인할 요소 없음 |
| VQ-003 | 비활성 주 버튼 글자가 SEED CSS 에 덮여 fg-disabled | **그대로 있음** | login-start 약관 [다음] · [인증번호 받기] · [인증하기] · 휴대폰 [시작하기]: 측정 color rgb(209,211,216) = `fg-disabled`. 테두리(규칙 §4 의 1px `stroke-neutral-weak`)는 적용되어 `src/styles/app.css:576` 규칙은 맞는데 글자색만 SEED 쪽이 이김. #D1D3D8/#F3F4F5 = 1.36:1(규칙 값 `fg-neutral-subtle` 이면 3.11:1). 쓰는 곳: `LoginSheets.tsx`(login-start · measure-payment · my · my-orders · home 공통) |
| VQ-004 | 라디오 ItemIndicator 누락 | 해당 없음 | 이 묶음 화면 · 시트에 RadioGroup 없음 |
| VQ-017 | 로딩 뼈대 ≠ 실제 배치 (home 포함) | **그대로 있음**(home) | home.loading 주문 카드 뼈대: 아이콘 칸 없음 · 막대 시작 x=36 · 높이 164 ↔ 실제는 아이콘 48 + 제목 x=100 · 높이 225. 가격 카드 뼈대는 아이콘이 위에 있고 높이 240 ↔ 실제는 아이콘 왼쪽 · 제목 같은 줄 · 높이 210 (`src/screens/home/index.tsx:53-66`) |
| VQ-018 | home.loading 섹션 제목 뼈대가 바탕과 같은 색 | **그대로 있음** | `.section-title--skel` 막대 rgb(243,244,245) / 바탕 rgb(243,244,245) = 1.00:1 (y=536 · 1018, 128×24) |
| VQ-022 | 390 인증 오류 시트 윗변이 카카오 버튼을 자름 | **그대로 있음** | sms-verify-error 시트 top 556 · 높이 288 / 카카오 top 534 (390). 360 은 490=490 이라 문제 없음. §19.3 pv-37 최소 높이 352 미적용 |
| VQ-023 | 흰 소셜 버튼 테두리가 너무 옅음 | **그대로 있음** | naver · apple · phone 테두리 rgba(0,0,0,0.063) (`stroke-neutral-muted`) = 1.15:1. §19.3 지정 `stroke-neutral-weak` 아님 |
| VQ-024 | 탭 숫자 배지가 현재 탭과 같은 진녹 | 이미 해결됨 | 배지 rgb(200,80,26) = `bg-brand-solid`(주황). 현재 탭은 그린 rgb(31,106,46)이라 서로 구분됨. design-rules §20.21.4 「탭 숫자 = 주황」과 맞음. seed-map 이 아직 critical 이라 아래 A-09 에 따로 둠 |
| VQ-025 | home 360 신뢰 목록 꼬리 어절 | **그대로 있음** | 360 「…먼저 / 보상해요」(마지막 줄이 한 어절). `.facts-list li > span:last-child { text-wrap: wrap }`(round11.css:83). §29.3 문장 규칙(`pretty`)이 적용되지 않음. 모든 home 상태 |
| VQ-047 | placeholder 옅음(SEED) | 그대로 있음(해당 없음 유지) | `fg-placeholder` 2.10:1. 사용자 결정으로 안 고침 |
| VQ-048 | 입력칸 · 체크박스 테두리 옅음(SEED) | 그대로 있음(해당 없음 유지) | `stroke-neutral-weak` 1.35:1 |
| VQ-054 | 온보딩 그림 위 1/3 이 비어 보임 | 이미 해결됨 | §19.2 개정(아래 정렬 ui-39 폐기 · 가운데 묶음 세로 가운데 · 240 칸)대로 그래픽 → 제목 → 점이 가운데에 모임. 390 · 360 세 장 모두 위가 비지 않음 |
| VQ-055 | 시트 설명 360 꼬리 어절(§19.4) | 그대로 있음 | 360 이름 시트 「…다르면 / 고쳐 주세요」. 두 문장이 한 줄에 이어진 문제로 A-06 에 같이 다룸 |
(예전 A-11 캡처 문제는 해결됨. 겹침 화면이 화면 크기로 찍혀 시트 전체가 보임)

### A-01 [수정 권장] [4-6 · 줄바꿈, design-rules §3 · §29.3] home--default · home--multiple · home--no-order 가격 카드 (폭: 360)
- 위치: 「우리 집 중문, 얼마일까요?」 카드 머리 제목, 아이콘 오른쪽 — `src/styles/round51.css:18-23` `.hd-row__title`(`text-wrap: balance`)
- 문제: 360 에서 「우리 집 / 중문, 얼마일까요?」로 꺾여 「우리 집 중문」 말 덩어리가 갈리고, 첫 줄이 두 어절뿐이라 짧게 떠 보입니다.
- 현재: `text-wrap: balance` (칸 폭 216, t8 22px) → 제안: `.hd-row__title { text-wrap: pretty }` (`keep-all` 그대로). 측정하면 「우리 집 중문, / 얼마일까요?」가 됩니다. 다른 홈 카드 제목은 지금과 줄이 같습니다(측정함).
- 근거: Playwright 360 에서 style 만 바꿔 줄 측정. 지금 「우리 집 / 중문, 얼마일까요?」 → pretty 「우리 집 중문, / 얼마일까요?」. 390 은 한 줄이라 바뀌지 않습니다.
- 같은 문제 화면: home default · multiple · no-order (가격 카드)
- 적용 범위: 공통 — `.hd-row__title` 을 쓰는 곳은 `src/screens/home/index.tsx`(주문 카드 · 가격 카드 · 소개 카드 · 신뢰 카드)뿐입니다(grep)
- ⚠ 설계 변경: 아니오 (§29.3 은 제목에 balance 를 허용하지만 §3 「어절 단위 · 말 덩어리」 쪽이 우선이라고 봄)

### A-02 [수정 권장] [4-6 · 줄바꿈, design-rules §3] home--multiple 두 번째 주문 카드 (폭: 360)
- 위치: 가로로 넘기는 주문 카드 중 「결제를 기다리고 있어요」 카드 머리 제목 — `.hd-row__title--1` (carousel 카드 안)
- 문제: 360 에서 t8 제목이 「결제를 기다리고 / 있어요」로 꺾여 둘째 줄에 한 어절만 남습니다.
- 현재: 칸 폭 192(카드 폭 = 콘텐츠 − x8, 아이콘 48 + gap x4) → 제안: 폭이 문구보다 약 40px 모자라 줄바꿈 속성으로는 풀리지 않습니다(pretty 도 같은 결과, 측정함). 문구를 줄이는 쪽(ux-writer, 예: 상태 제목 한 덩어리)이 맞습니다. 글자 크기는 줄이지 않습니다(§3).
- 근거: wrap 검사 360 — last line 「있어요」 · lines 2 · w 192
- 같은 문제 화면: 없음 (390 은 한 줄)
- 적용 범위: 이 화면만 (주문 상태 제목 키는 order-detail 과 같이 씀 — 문구를 바꾸면 그쪽도 바뀜)
- ⚠ 설계 변경: 예 (content.json 기존 값 변경)

### A-03 [수정 권장] [7-1, design-rules §20.3 ui-13 · §29.1] door-detail--loading (폭: 둘 다)
- 위치: 문 상세 로딩 화면 전체 — `src/screens/door-detail/index.tsx:85-100` `door-skeleton`
- 문제: 뼈대가 실제 배치와 다릅니다. 뼈대 카드는 4장(276 · 124 · 124 · 124)인데, 실제는 머리 363 → 설치 조건 512 → 가격 186 → [x8] → 움직임 252 → 장단점 192 → 사례(바탕 위 제목 + 카드) → 옵션 265 입니다. 머리 카드의 공간 칩 줄, 설치 조건 그림 자리, 1차 → 2차 묶음 사이 x8 간격도 뼈대에 없습니다. 불러온 뒤 화면이 크게 튑니다.
- 현재: 같은 높이 카드 3장 반복 → 제안: §20.3 「실제 카드 수 · 순서 · 크기」대로 고칩니다. 머리 카드(그림 면 `--seed-radius-r4` + 이름 + 한 줄 + 칩 줄 `--seed-radius-full`) → 설치 조건(3행 + 3:2 그림 자리 `--seed-radius-r3`) → 가격(t9 줄) → `--seed-dimension-x8` → 움직임 → 장단점 → 바탕 위 제목 줄 + 사례 칸.
- 근거: 측정 `ddload cards` 4장 vs `dd cards` 7블록(y · h 위 값)
- 같은 문제 화면: 예전 VQ-017 과 같은 계열인데, 예전판에 없던 새 화면이라 새 지적으로 둠
- 적용 범위: 이 화면만
- ⚠ 설계 변경: 아니오

### A-04 [수정 권장] [7-1, design-rules §24.5] door-detail--error (폭: 둘 다)
- 위치: 오류 화면 [다시 시도] — door-detail error 블록
- 문제: 같은 「불러오지 못했어요」 예외인데 [다시 시도] 자리가 화면마다 다릅니다. case-list · home error 는 Callout 바로 아래 본문 안(y 513 · 481)에 두고, door-detail 만 화면 아래 고정 흰 영역(y 776)에 둡니다. 그래서 Callout 과 버튼 사이가 290px 벌어집니다.
- 현재: 하단 행동 영역 안 `brandSolid large` → 제안: case-list error 와 같은 배치. Callout 아래 `--seed-dimension-x5` 간격으로 본문 안에 두고 폭은 카드 바깥 여백 `--seed-dimension-x4` 기준.
- 근거: §24.5 「error = case-list error 와 같은 예외 머리글 + [다시 시도]」 · §20.20 case-list error 「본문 안 Callout 아래」. 측정: dderr 버튼 x20 · y776 · w350 / clerr x16 · y513 · w358
- 같은 문제 화면: 없음 (splash.error 는 §19.1 이 하단 고정이라고 정해 둠)
- 적용 범위: 이 화면만 (공통 `ErrorBlock` 을 쓰는지 빌더 확인)
- ⚠ 설계 변경: 아니오

### A-05 [수정 권장] [7-1, design-rules §29.2 · §29.8 · §24.5] case-detail-sheet 정보 행 (폭: 둘 다)
- 위치: 시공 사례 시트 아래 「도어 종류 / 지역 / 공간」 3행의 왼쪽 라벨 — `src/styles/round12.css:107-113` `.casedetail__fact dt`
- 문제: 라벨이 t4(14px) · 보통 굵기 · 열 폭 64 라서, 같은 「라벨 | 값」 행인 door-detail 설치 조건(t5 · medium · 열 96)과 모양이 다릅니다. 값 시작 x 도 88 vs 148 로 다릅니다. §24.5 는 설치 조건 행을 「case-detail-facts 와 같은 줄 모양」으로 정해 둡니다.
- 현재: `font-size t4` · weight 400 · `width x16` → 제안: `--seed-font-size-t5` · `--seed-font-weight-medium` · `--seed-color-fg-neutral-muted` · 열 `calc(var(--seed-dimension-x16) * 1.5)` · 값과 간격 `--seed-dimension-x3`. `door-detail.css:47-48` `.dd-kv__row` 와 같은 값입니다.
- 근거: 측정 sheet dt fs 14 / fw 400 / w 64 · door-detail `.dd-kv__row dt` t5 medium · 열 96
- 같은 문제 화면: home · case-list · door-detail 의 모든 case-detail-sheet
- 적용 범위: 공통 — `src/screens/home/CaseDetailSheet.tsx`(home · case-list · door-detail 이 같이 씀)
- ⚠ 설계 변경: 아니오

### A-06 [수정 권장] [9-3 · 줄바꿈, design-rules §29.3] login-start 오류 Callout · 이름 시트 · 계정 연결 시트 (폭: 둘 다)
- 위치: (1) login-start.error 빨간 Callout 「로그인하지 못했어요. 연결 상태를 확인하고 / 다시 시도하거나…」 (2) 이름 저장 실패 Callout 「저장하지 못했어요. 이름은 그대로 있으니 / 다시 시도해 주세요」 (3) 이름 시트 설명 「…채워 뒀어요. 다르면 (360: / 고쳐 주세요)」 (4) 계정 연결 시트 설명 「…연결했어요. 이름과…」 — `src/screens/_common/LoginSheets.tsx` · `src/screens/login-start/index.tsx:79`
- 문제: 두 문장이 마침표로 이어져 한 줄 안에서 문장이 바뀌고, 둘째 문장 머리가 앞 줄 끝에 붙습니다. login-start.error Callout 은 root 에 `text-wrap: balance` 가 걸려 설명이 322 중 235 폭만 씁니다.
- 현재: 한 덩어리 문단 → 제안: 문장 단위 `<p>`(줄 사이 `--seed-dimension-x1`)로 렌더합니다. `src/screens/_common/Sentences.tsx` 가 이미 있고 다른 화면이 씁니다. Callout 의 balance 는 빼고 `text-wrap: pretty`.
- 근거: §29.3 「두 문장을 마침표로 이은 안내는 문장마다 자기 줄 · 문구가 한 문장이어도 렌더는 문장 단위」 · 「Callout 설명에 balance 금지」. 측정 ls-error Callout root `tw=balance` · description w 235 / content w 322
- 같은 문제 화면: login-method-sheet 의 오류 Callout(같은 컴포넌트) · measure-payment · my · my-orders 에서 뜨는 같은 시트
- 적용 범위: 공통 — `LoginSheets.tsx`(login-start · measure-payment · my · my-orders · home) + `login-start/index.tsx`
- ⚠ 설계 변경: 아니오 (문장을 더 줄이려면 ux-writer)

### A-07 [수정 권장] [4-6 · 줄바꿈, design-rules §29.3] door-detail--default 대략 가격대 (폭: 360)
- 위치: 「대략 가격대」 카드의 큰 금액 — `src/screens/door-detail/door-detail.css:41` `.dd-price`
- 문제: 360 에서 「2,630,000원 / ~3,380,000원」으로 꺾여 둘째 줄이 물결표로 시작합니다. 범위 기호가 뒷 숫자에 붙어 「약 3,380,000원」처럼 읽힙니다.
- 현재: 줄바꿈 기본값 → 제안: 앞 금액과 `~` 를 한 덩어리(`white-space: nowrap` span)로 묶어 「2,630,000원~ / 3,380,000원」으로 꺾이게 합니다. 글자 크기 t9 는 그대로.
- 근거: 360 캡처(door-detail--default). §29.3 「값 · 단위 묶음은 한 줄」
- 같은 문제 화면: 다른 상태(icon-open · cases-many) 같음
- 적용 범위: 이 화면만 (measure-request `estimate__price` 는 이번 묶음 밖이라 확인하지 않음)
- ⚠ 설계 변경: 아니오

### A-08 [해당 없음] [8-1] 시공 사례 카드 사진 모서리 (폭: 둘 다)
- 위치: home · case-list · door-detail 사례 카드 — `.casecell`(r4 16 · 안쪽 8) 안 사진 r3 12
- 관찰: 「안쪽 반경 = 바깥 − 여백」이면 8 인데 12 라서 모서리가 조금 두꺼워 보입니다. §16.2 · §20.13 이 정한 값(카드 r4 · 사진 r3)이라 지적하지 않습니다.
- 적용 범위: 공통 — `CaseCard.tsx`
- ⚠ 설계 변경: 바꾸려면 예 (design-rules §16.2 · §20.13)

### A-09 [확인 필요] 하단 탭 숫자 배지 토큰 — 설계 파일끼리 다름
- 위치: 하단 탭 「내 주문」 숫자 배지 — `BottomTabBar` `NotificationBadge`
- 문제: 화면은 주황 `bg-brand-solid`(design-rules §20.21.4 「탭 숫자 = 주황」)인데, `design/03-rules/seed-map.json` `tab-badge` tokens 는 아직 `--seed-color-bg-critical-solid` 입니다(§16.1 도 critical). 화면은 맞게 보이지만 seed-map 과 다릅니다. 어느 쪽이 정본인지 정해야 합니다.
- 근거: 측정 배지 bg rgb(200,80,26) · 흰 숫자 4.55:1. seed-map.json 18872행
- 적용 범위: 공통 — 탭 화면 3개(home · my-orders · my)
- ⚠ 설계 변경: 예 (seed-map.json · design-rules §16.1 줄 정리)

### 잘 된 점
- 글자 대비가 모두 넉넉합니다(contrast.py). 보조 글 `fg-neutral-muted` 흰 면 6.62:1 · 연회색 6.01:1, 오류 Callout 글 8.05:1, 필수 배지 그린 글 6.02:1, 문 상세 「눌러서 열어 보기」 6.01:1. 360 · 390 모두 가로 넘침 0 이고, 한 글자만 꺾이는 곳이 없습니다(DOM 전수 검사).
- 새 화면 door-detail · case-list 의 시작선과 간격이 규칙대로 맞습니다. 카드 안 시작선 x=36 하나, 1차 → 2차 묶음 사이 x8(32) · 같은 등급 x3(12), 섹션 제목 t8/t6 두 단계, 칩 선택은 그린 면 + 체크 두 신호, 시트 정보 행의 값 시작 x 가 줄마다 같습니다.

참고(파일 수정 없음): 측정 스크립트와 결과는 세션 작업 폴더 lq-A\ (m1.cjs · wrap.cjs · r1~r4-*.json · wrap360.txt · wrap390.txt).
