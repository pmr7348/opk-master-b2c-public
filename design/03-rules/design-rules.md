---
status: confirmed
seedVersion: 2.6.1
---
# 디자인 규칙 (SSOT)

> **B안(토스 소프트 카드) 기준 정리본 (status: draft)** — 사용자가 B안을 선택했다(`direction.md` 선택: B). 이 문서는 B 기준이고, A안(토스 플랫) 전용 값(굵은 연회색 구분 띠 · 세로 체크 타임라인 · 구분선 행 · 알약 칩 · 56 행 썸네일 · 화면 전체 흰 바탕)은 모두 뺐다. 시안 검수 회차 3 미해결 Minor 5건(pv-13~17)은 시안 코드가 아니라 이 규칙(§3 · §14)과 visual-spec 에 반영했다 — P4 에서 지킨다. 화면 구조(screens.json) · 문구 · 동작은 그대로다. 토스 브랜드(파랑 · 로고 · 아이콘)는 쓰지 않고 색은 진녹만 쓴다.
> 근거 태그: `prd` · `ref:앱명` · `pyramid-N` · `ui-detail:룰ID` · `ds-spec` · `custom-spec` · `llm-inferred`. 토큰은 `seed-inventory.md` 에 있는 이름만 쓴다.
> 확정(`status: confirmed`)은 사용자가 `/approve G3` 로만 한다.
> **최종 검수 4라운드 뒤 이월 Minor 반영본 (status: draft — G3 재승인 필요)**: 예외 화면 큰 제목(§1 · §7, rv-37) · 안내 톤 정리(§4 · §7, rv-44) · 다이얼로그 버튼 배치(§7, rv-47) · 부가세 배지 outline · 가격 안내 위치 · 견적 옵션 미리보기 없음(§1 · §4) · 기사님 아바타 사진(§9 · §15). 화면 구조 · 문구 · 동작은 그대로다.

> **PRD v2 소비자 앱 12화면 추가 반영 (2026-11-06, status: draft — G3 재승인 필요)**: 새 화면 12개 + v1 보강 상태(지갑 잔액 부족 · A/S 진행)를 **같은 B안**으로 §16(새 화면 규칙 · 3D 아이콘 배치표) · §17(사진)에 추가하고, §14 를 Codex 3D 아이콘 · 고정 칸 규칙으로 고쳤다(아이콘별 왼쪽 보정 폐기). 기존 §0~§13 · §15 값은 바꾸지 않았다.

> **P5 수정 라운드 설계 Minor 반영 (v2 최종 검수 1회차, rules-builder)**: rv-56(§14 시트 안 타일 면) · rv-62(§14 아이콘 보이는 크기 기준값) · rv-65(§2 · §18 보이는 크기와 누르는 영역 분리) · rv-70(§16.6 잠긴 설정 행) · rv-71(§16.6 지갑 부족 기한은 한 곳) · rv-72(§16.8 상태 아이콘 뜻 · 배치표). 방향(B안 소프트 카드) · 화면 구조는 그대로. `status` 는 이 에이전트가 바꾸지 않는다.

> **PRD v3 추가 화면 반영 (2026-11-06, status: draft — G3 재승인 필요)**: 스플래시 · 온보딩(3장) · 로그인 시작과 바뀐 로그인 · 가입 시트 공통(pc-41~48)을 **같은 B안**으로 §19(새 절)에 추가했다. Custom 2개(`SocialLoginButton` · `PageDots`) 신규, 단계 표시는 `QuestionProgress` 재사용. 기존 §0~§18 값은 바꾸지 않았다(§18 `login-sheet` 줄은 §19.4 가 대신한다). 새 화면 규칙이 확정 전이라 status 를 draft 로 돌렸다.

> **전체 정밀 검수 반영 라운드 (2026-11-06, rules-builder, 규칙 부분)**: `design/05-review/full-audit-ui-2026-11-06.md` ui-01~41 중 규칙값이 걸린 것과 screens.json v5 새 상태 · 겹침을 **§20**(새 절)에 모으고, 값이 바뀐 위 절의 줄(§0 로고 예외 · §1 예외 화면 · §7 기한 글자 · §14 크기 96 · §16.3 탭 · §16.7 · §16.8 · §19.1 · §19.2 · §19.3 · §19.8 rv-89)도 함께 고쳤다. 방향(B안 소프트 카드) · 화면 구조는 그대로. 위 절과 §20 이 다르면 §20 이 우선이다.

> **브랜드 색 변경 라운드 (2026-11-10, rules-builder, status: draft — G3 재승인 필요)**: 메인 주황 #F57231 · 서브 그린 #51B95E. 값 · 대비 · 요소별 주황/그린 배정 · 겹침 구분은 **§20.21**(새 절)이 정한다. 이 문서 안의 "진녹" 은 §20.21 의 서브 그린으로, 선택 · 완료 · 진행 · 옅은 면 용도의 `brand-*` 토큰은 `positive-*` 로 읽는다. §20.19 의 brand.css 처리 규칙(hex 한 곳 · 직접 대입)은 유지하고 값만 바뀐다. 문구 · 구조 · 상태는 그대로. 3D 그래픽 · 로고는 이번 라운드 범위 밖.

> **브랜드 마무리 라운드 (2026-11-11, rules-builder, status: draft — G3 재승인 필요)**: 로고를 사용자 원본 `opk Master`(242×69)로 교체하고 3D 그래픽을 새 그린에 맞추는 규칙을 **§20.22**(새 절)에 정했다. §0 로고 예외(ui-40) · §19.1 · §19.3 · §20.19 의 로고 크기 · ® clip-path 처리와 §20.21.7-8 "3D · 로고는 손대지 않는다"는 §20.22 가 대신한다. pv-44 · pv-45 · rv-118 도 같이 정리. 화면 구조 · 문구 · 상태는 그대로.
> **로그인 시작 상단 브랜딩 수정 라운드 (2026-11-10, rules-builder, status: draft — G3 재승인 필요)**: login-start 의 면 · 로고 · 3D 그래픽 · 세로 균형 · 브랜드 색 토큰 처리를 **§20.19**(새 절)에 정했다. §0 · §19.3 · §20.4 와 다르면 §20.19 가 우선이다. 문구(content.json) · 화면 구조 · 동작 · 상태 목록은 그대로다.

> **시각 QA 최신판 라운드 반영 (2026-11-24 · rules-builder · status: draft — G3 재승인 필요)**: `design/05-review/visual-qa-2026-11-24-latest/findings.md` 의 ⚠ 설계 변경 항목(LQ-004 · 012 · 014 · 017 · 023 · 029 · 038 · 039 · 056)과 사용자 결정 5건(LQ-063 · 064 · 065 · 066 · 067)을 해당 줄에 직접 고치고, 한곳에 모아 **§30**(새 절)으로 적었다. §30 과 다른 옛 줄이 남아 있으면 §30 이 우선한다. 화면 구조 · 상태 · 동작은 그대로다.

## 0. 브랜드 테마

| 규칙 | 값 | 근거 |
|---|---|---|
| [※ 2026-11-10 §20.21 이 값을 대신한다 — 주황 + 서브 그린] SEED 브랜드 토큰을 OPK 진녹으로 덮는다. 이름은 그대로, 값만 프로젝트 CSS 한 곳에서 덮는다 | `--seed-color-bg-brand-solid` · `--seed-color-fg-brand` · `--seed-color-bg-brand-weak` · `--seed-color-stroke-brand-weak` (값 표는 seed-inventory.md) | `prd` §9 |
| [※ §20.21 이 폐기 — 주 행동에 #C8501A 주황을 쓴다. SEED 기본 당근 오렌지와는 다른 값] 오렌지(SEED 기본 브랜드)는 화면 어디에도 쓰지 않는다 | — | `prd` §9 |
| 브랜드 색은 진녹 #2B8024 하나만 쓴다. 밝은 녹색 #53B548 은 쓰지 않고 Custom 토큰으로도 등록하지 않는다 (사용자 결정) | — | `prd` §9 · 사용자 결정 |
| **[※ 2026-11-11 §20.22 가 파일 · 크기를 대신한다 — 새 로고 `opk-master-logo.svg`]** **로고 예외 (ui-40, 코디네이터 결정)**: OPK 로고(`opk-logo-black.svg` — 앱 바 · 스플래시 · 로그인 시작)는 **브랜드 원본 그대로** 쓴다. 로고 오른쪽 점의 밝은 녹색은 위 "밝은 녹색 미사용"의 예외이고, 로고 파일 색을 바꾸거나 진녹판을 따로 만들지 않는다. 로고 밖에서는 밝은 녹색을 계속 쓰지 않는다 | — | 사용자(코디네이터) 결정 · `ui-40` |

## 1. 레이아웃

| 규칙 | 값 | 근거 |
|---|---|---|
| 기준 화면은 mobile 390×844 하나뿐이다. 지원 폭 범위와 폭별 값은 §13 「반응형 범위」가 정한다 (360~430 유동 · 430 초과는 콘텐츠 최대 폭 480 가운데) | — (`config` 의 `layout` 고정 치수 없음) | `prd` §2 · screens.json `viewport` |
| **화면 바탕 = 연회색, 섹션 = 흰 둥근 카드(선 없음)**. 바탕 `--seed-color-bg-layer-basement`, 카드 면 `--seed-color-bg-layer-default`, 카드 모서리 `--seed-radius-r6` | `--seed-color-bg-layer-basement` · `--seed-color-bg-layer-default` · `--seed-radius-r6` | `ref:toss` 052 034 · 사용자 결정(B) |
| 좌우 여백은 세 가지뿐이고 화면 최상위 컨테이너와 카드가 각자 한 번만 선언한다: 카드 바깥 `--seed-dimension-x4` · 카드 안쪽 좌우 `--seed-dimension-x5` · 상단 가운데 블록 · 질문 머리글 좌우 `--seed-dimension-x6`. 카드 안의 모든 요소는 같은 왼쪽 시작선에서 시작한다 | `--seed-dimension-x4` · `--seed-dimension-x5` · `--seed-dimension-x6` | `ui-detail:C` · `ui-detail:D` · visual-spec uncataloged |
| 화면 폭을 채우는 요소는 하단 행동 영역뿐이다 (콘텐츠 폭 안에서 전체 폭, 480 초과에서는 콘텐츠와 같은 폭) | — | `ui-detail:D` |
| 화면 뼈대 = 앱 바(높이 `--seed-dimension-x14` · **뒤로 가기만, 가운데 제목 없음** · 바탕과 같은 연회색) → 상단 블록(가운데 정렬) → 카드 묶음 → 하단 행동 영역(주 버튼이 있는 화면) | `--seed-dimension-x14` · `--seed-color-bg-layer-basement` | `ref:toss` 052 · 사용자 결정(B) |
| **탭 첫 화면 예외 (라운드 18)**: 하단 탭 첫 화면(`home` · `my-orders` · `my`, 모든 상태)의 앱 바는 가운데 탭 제목을 둔다 — 높이 `--seed-dimension-x14` · 연회색 · `t6` 굵게 한 가지(`tab-title`, 하단 탭 라벨과 같은 말). `home` 은 같은 자리에 OPK 로고. 안쪽 화면은 위 규칙 그대로(뒤로 가기만) | `--seed-dimension-x14` · `--seed-font-size-t6` · `--seed-font-weight-bold` | 사용자 결정 · `law:일관성` |
| 하단 고정 요소는 안전 영역을 포함하고 본문 끝이 가려지지 않게 본문 아래 여백을 둔다 | `--seed-dimension-spacing-y-screen-bottom` | `ds-spec` |
| **정보 순서(주문 상세)**: **상태 머리글**(가운데 — 아이콘 타일 → 배지 → 큰 제목 `status-title` → 보조 한 줄 `status-line-1`(필수) → 기한 · 결과 한 줄 `status-line-2`(**content.json 에 키가 있는 상태에서만** 그린다 — 키가 없으면 줄도 빈 자리도 없다)) → 예외 배너(해당 시) → 카드[진행 상황] → 카드[담당 기사님] → 카드[일정 2×2 칸] → 카드[의뢰 내용] → 카드[결제 내역] → 카드[고객센터 문의 · 주문 취소 두 행] → 주문번호(가운데) → 하단 행동 영역(주 버튼). 상태 머리글은 항상 가장 위, 주 버튼은 머리글 안이 아니라 화면 아래. 상태에 없는 카드는 빼고 순서는 유지한다 | — | `prd` §4 · `ref:toss` 052 · 041 |
| **정보 순서(견적 결제)**: 상단 가운데 한 블록(`총 결제 금액` 라벨 + Badge(부가세 포함) → **큰 총액** → 견적 기한 알약 → 견적 도착일 · 기한 후 결과 한 줄) → 카드[실측 결과] → 카드[추천 제품 · 옵션] → 카드[금액 내역] → 카드[환불 안내 + 동의] → [이번엔 진행하지 않을게요] 텍스트 버튼 → 하단 고정 결제 바. 돈 · 환불 이야기는 결제 버튼 바로 위 | — | `prd` §4 §9 · ux-04 · 사용자 결정 |
| 견적 맨 위 큰 총액은 카드 없이 연회색 바탕 위 가운데에 둔다. 라벨 `총 결제 금액` + `Badge`(부가세 포함) 한 줄 → 아래 금액 `t13` 굵게. 이 숫자가 화면에서 유일하게 큰 숫자다. 만료(`expired`) 상태에서는 표시하지 않는다 | `--seed-font-size-t13` · `--seed-font-weight-bold` | `ui-detail:I` · `ref:toss` 052 · 사용자 결정 |
| 견적 기한 안내는 큰 총액 바로 아래 같은 가운데 블록에 둔다: SEED `Badge`(tone warning · variant weak · size large + 시계 아이콘) 하나 + 아래 안내 한 줄(견적 도착일 · 기한이 지나면 생기는 일, `t4` 보조색, 가운데). 상단 정렬을 가운데 하나로 통일하고 카드는 그 아래에서 시작한다 (pv-07) | `--seed-color-bg-warning-weak` · `--seed-color-fg-warning-contrast` · `--seed-font-size-t4` | `ui-detail:D` · `ui-detail:I` · pv-07 |
| **질문형 화면(실측 의뢰)**: 앱 바 → 6칸 진행 막대(`QuestionProgress`, 좌우 `--seed-dimension-x4`) → **가운데 정렬 머리글**(`6단계 중 1단계` `t5` 굵게 진녹 → **굵은 큰 질문 `t10`, 한 화면 한 질문**) → 선택지 → 하단 행동 영역. 선택지는 카드로 한 번 더 감싸지 않고 바탕 위에 흰 타일로 직접 둔다 | `--seed-font-size-t10` · `--seed-font-size-t5` · `--seed-color-fg-brand-contrast` | `ref:toss` 037 042 · `ref:imbank` ux-07 · 사용자 결정(B) |
| **정보 순서(실측비 결제 `measure-payment`)**: 앱 바 → 결제 제한 시간 경고(`auto-cancel-timer`, Callout warning, 카드 바깥 여백) → 카드[의뢰 요약 **한 줄**(`request-summary`) · 실측비(`fee-amount`) · 실측비에 포함된 것(`fee-included`)] → 취소 규칙 카드(`cancel-rule`, 흰 카드 안 본문 글자) → 하단 고정 결제 바. 이 화면의 목적(취소 규칙 · 제한 시간)이 첫 화면 안에 보여야 한다 — 390×844 에서 취소 규칙 카드 아래 끝이 결제 바 윗선보다 위(측정은 빌더 `measure`, 안 들어오면 값을 더 넣지 않고 보고). 돈 · 환불 이야기(실측비 · 취소 규칙)는 결제 바 바로 위. 의뢰 요약은 값만 가운데점(·)으로 이은 한 줄(`Text` `--seed-font-size-t4` · `--seed-color-fg-neutral-muted`, 최대 2줄). 새 라벨 문구는 ux-writer 에 요청 | `--seed-font-size-t4` | `prd` §9 · `law:선택적 주의` · `pyramid-4` · 수정 rv-06 |
| **정보 순서(완료 확인 `completion-review`)**: 앱 바 → 자동 완료 안내(Callout) → 카드[시공 전 · 후 사진 비교] → 카드[체크리스트 + 같은 크기 두 버튼] (§8 예외, 두 버튼은 체크리스트 바로 아래 같은 카드 안에 세로로 쌓는다 — 흰 면 위라 `neutralOutline` 모양이 보인다). 후기 작성(`review`): 카드[별점 + 단계 라벨] → 카드[혜택 태그 3열 타일] → 카드[후기 글 · 사진] → 동의 행(회색 면 안 `Checkbox`) → 하단 행동 영역([후기 등록] · 보조 [나중에 쓸게요]) | — | `prd` §4 §6 · screens.json |
| **하단 행동 영역** — 화면 아래 고정(`position: sticky; bottom: 0`) 묶음. 면 `--seed-color-bg-layer-default` + **위 모서리만 `--seed-radius-r6`** · 위 구분선 없음 · 안쪽 좌우 `--seed-dimension-x5` · 위 `--seed-dimension-x4` · 아래 `--seed-dimension-x4` + 안전 영역(`--seed-dimension-spacing-y-screen-bottom`). 안에 주 버튼 1개(전체 폭) + 필요하면 아래 보조 버튼 1개. 담는 화면: 질문형 화면 전 상태 · `completion-review.review` · 모든 오류 · 만료 화면 · `measure-payment.error` · order-detail 의 모든 주 버튼(`view-quote` · `pay-measure-fee` · `call-master` · `start-completion-check` · `change-date`, 보조 `request-refund` 는 `neutralWeak`). 결제 바(PayBar)가 있는 화면은 PayBar 가 이 역할을 한다. 비활성 주 버튼이 연회색 바탕 위에 직접 놓이지 않게 하는 규칙이다(§4). 새 Custom 이 아니라 SEED `Box` 조합이다 | `--seed-color-bg-layer-default` · `--seed-radius-r6` · `--seed-dimension-x5` · `--seed-dimension-x4` | `ui-detail:L` · `law:피츠의 법칙` · `ref:toss` · 수정 rv-02 · rv-08 · rv-23 |
| **예외 화면 구성 (rv-37)** — 대상 7상태: `measure-request.error` · `measure-request.out-of-area` · `measure-payment.error` · `order-detail.error` · `quote-checkout.error` · `quote-checkout.expired` · `completion-review.error`. 요소 이름: `exception-header` · `exception-icon` · `exception-title` · Callout = `error-callout`(`measure-request.out-of-area` 는 `out-of-area-notice` · `measure-payment.error` 는 `pay-error-callout` · `quote-checkout.expired` 는 `expired-callout`). 순서: 앱 바 → **예외 머리글**(`exception-header`, 가운데 `VStack` — 3D 아이콘 타일(크기는 §20.3 — 본문이 이어지지 않는 예외 = **96**(면 · 타일 없음) · 본문이 이어지는 예외 = order-detail 상태 머리글과 같은 `--seed-dimension-x16` · `--seed-radius-r5`) → **큰 제목 `t10` 굵게**(`exception-title`, 무슨 일 한 문장, `text-wrap: balance` · 두 줄까지)) → **카드 바깥 `Callout`**(오류 `critical` · 만료 · 지역 밖 `warning`, **할 일 안내만** 담는다 — 무슨 일은 제목이 말하므로 Callout 안에 되풀이하지 않는다) → 하단 행동 영역(주 버튼). 머리글 요소 사이 `--seed-dimension-x3`, 머리글 아래 Callout 까지 `--seed-dimension-x5`. 배지 · 기한 한 줄은 두지 않는다(상태 머리글과 달리 예외라 단순). `quote-checkout.pay-error` 도 같은 예외 머리글(`pay-fail` 아이콘 64 + `t10` 제목)을 쓴다 — 다른 예외 화면과 같은 패턴(ui-23, 코디네이터 결정으로 규칙을 코드에 맞춤, §20.3). 새 Custom 아님 — SEED `VStack` + `Box` + `Text` | `--seed-font-size-t10` · `--seed-font-weight-bold` · `--seed-dimension-x16` · `--seed-radius-r5` · `--seed-dimension-x3` · `--seed-dimension-x5` | `ui-detail:A` · `ui-detail:M` · `ref:toss` · 수정 rv-37 |
| **견적 옵션은 선택 타일만** — 옵션 미리보기 이미지(프레임 × 유리 조합 사진) 요소는 없다. 색 · 유리는 선택 타일 안 표시로 정한다. 가격 안내(`price-note` · `submit-notice` 중립 Callout)는 카드 바깥이 아니라 **요약 카드(흰 면) 안 맨 끝**에 둔다 — measure-request `estimate`(`estimate-summary` 아래) · `confirm`(`request-summary` 아래) | `--seed-color-bg-layer-default` | 사용자 결정 · 수정 rv-16 · rv-32 |

## 2. 간격

| 규칙 | 값 | 근거 |
|---|---|---|
| **카드와 카드 사이** | `--seed-dimension-x3` | `ref:toss` 052 · 사용자 결정(B) |
| 카드 안쪽 위아래 `--seed-dimension-x6` · 좌우 `--seed-dimension-x5`. 두 행짜리 얇은 카드(고객센터 문의 · 주문 취소)만 위아래 `--seed-dimension-x2` | `--seed-dimension-x6` · `--seed-dimension-x5` · `--seed-dimension-x2` | `ref:toss` 052 034 |
| 상단 가운데 블록: 위 `--seed-dimension-x2` · 아래 `--seed-dimension-x8` · 요소 사이 `--seed-dimension-x3` · 좌우 `--seed-dimension-x6`. 견적 결제 상단은 위 `--seed-dimension-x4`, 큰 총액 ↔ 기한 알약 `--seed-dimension-x3`, 알약 ↔ 안내 한 줄 `--seed-dimension-x1_5` | `--seed-dimension-x2` · `--seed-dimension-x3` · `--seed-dimension-x8` · `--seed-dimension-x1_5` | `ui-detail:B` · `ui-detail:C` |
| 질문 머리글: 위 `--seed-dimension-x7` · 아래 `--seed-dimension-x5` · 단계 글자 ↔ 질문 `--seed-dimension-x3` | `--seed-dimension-x7` · `--seed-dimension-x5` · `--seed-dimension-x3` | `ui-detail:B` |
| 카드 제목 ↔ 첫 내용 `--seed-dimension-x3` (진행 상황 카드 `--seed-dimension-x5` · 기사님 카드 `--seed-dimension-x4`) | `--seed-dimension-x3` · `--seed-dimension-x4` · `--seed-dimension-x5` | `ui-detail:C` |
| 큰 제목 ↔ 보조 한 줄 ↔ 경고 한 줄 `--seed-dimension-x3`, 아이콘 타일 ↔ 배지 `--seed-dimension-x1` 추가 | `--seed-dimension-x3` · `--seed-dimension-x1` | `ui-detail:B` |
| 메타 ↔ 제목, 가격 ↔ 부가 정보, 제목 ↔ 설명(타일) | `--seed-dimension-x0_5` · `--seed-dimension-x1` | `ui-detail:B` |
| 행(라벨 · 값) 위아래 · 금액 행 위아래 | `--seed-dimension-x3_5` | `custom-spec` |
| 2×2 일정 칸 · 실측 수치 칸 사이 `--seed-dimension-x2`, 칸 안쪽 `--seed-dimension-x4`, 칸 안 라벨 ↔ 값 ↔ 보조 줄 `--seed-dimension-x1` | `--seed-dimension-x2` · `--seed-dimension-x4` · `--seed-dimension-x1` | `ui-detail:B` |
| 선택 타일 사이: 2열 큰 타일 `--seed-dimension-x2_5` · 3열 옵션 타일 `--seed-dimension-x2` · 타일 안쪽 `--seed-dimension-x4`(큰) · 아이콘 ↔ 글 `--seed-dimension-x2_5` | `--seed-dimension-x2_5` · `--seed-dimension-x2` · `--seed-dimension-x4` | `custom-spec` |
| 같은 크기 버튼을 나란히 · 쌓아 둘 때의 간격 | `--seed-dimension-x2` | `ui-detail:B` |
| 진행 막대(`StepProgress`): 칸 사이 `--seed-dimension-x1_5` · 막대 ↔ 단계 이름 `--seed-dimension-x2` · 묶음 제목 ↔ 막대 `--seed-dimension-x3_5` · 두 묶음 사이 `--seed-dimension-x6` + 위 구분선 위 `--seed-dimension-x5`. 단계 이름은 어절 단위로 두 줄까지 허용하고 한 줄 고정(nowrap)을 하지 않는다. 이웃 단계 이름이 한 덩어리 말로 읽히지 않는다 | `--seed-dimension-x1_5` · `--seed-dimension-x2` · `--seed-dimension-x3_5` · `--seed-dimension-x6` · `--seed-dimension-x5` | `ui-detail:B` · `law:근접의 법칙` (pv-16 · 회차 1) |
| 터치 영역: 누르는 모든 요소의 **누르는 영역**은 가로 · 세로 모두 `--seed-dimension-x10`(40) 이상. 주 버튼은 `ActionButton size="large"`, 보조 버튼은 `medium` 이상(글자 라벨 필수 — 아이콘만 있는 연락 버튼 금지), 선택 행 · 타일(옵션) 높이 `--seed-dimension-x14`(예외: quote-checkout `option-chips` · measure-request `residence-*` · completion-review 문제 접수 시트 `issue-reasons` 는 `--seed-dimension-x10`, §20.16 · §20.17 · LQ-039. **`issue-reasons`**: 라디오 행 높이 40(`--seed-dimension-x10`) · 행 사이 `--seed-dimension-x1` — 행 전체가 누르는 영역이라 이웃과 겹치지 않고 x10 을 채운다. 근거: 시트 본문이 390 에서 36 · 360 에서 76 넘쳐 입력칸이 34px 만 보였다(56 행 · 간격 60). 예전 라운드 사용자 결정과 같은 방식) | `--seed-dimension-x10` · `--seed-dimension-x14` · `--seed-dimension-x1` | `ds-spec` · `ui-detail:F` · LQ-039 |
| **보이는 크기와 누르는 영역을 나눈다 (rv-65)**: 줄 안 보조 조작(`xsmall` 버튼 · 글자 링크형 버튼 · 칩 · 스위치)은 **눈에 보이는 크기는 `xsmall`/기존 그대로 두되 누르는 영역만** 세로 `--seed-dimension-x10` 이상 · 가로 `--seed-dimension-x10` 이상으로 넓힌다. 구현 = 보이는 면은 그대로 두고 버튼 뒤에 투명 누름 영역을 둔다(요소를 감싸는 `min-height: var(--seed-dimension-x10)` · `min-width: var(--seed-dimension-x10)` 래퍼, 또는 `::after` 의 투명 `inset` 확장 — 보이는 면 · 글자 크기 · 간격은 변하지 않는다). 이웃한 누르는 영역끼리는 겹치지 않는다(줄 높이 `--seed-dimension-x14` 안에서 확보). **줄 전체가 하나의 조작인 행**(알림 설정의 스위치 행)은 줄 전체를 `Switch.Root` 의 라벨(`Switch.Label` 또는 `<label>`)로 감싸 줄 전체가 누르는 영역이다(높이 `--seed-dimension-x14`). **칩 · 한 줄 보조 버튼은 360 폭에서도 높이가 `--seed-dimension-x10` 미만으로 줄지 않는다**(지갑 내역 칩 · 채팅 [안심번호로 전화] — 높이를 `--seed-dimension-x10` 으로 고정). 측정은 빌더 `measure` 의 누르는 영역 크기(보이는 면 크기가 아님) | `--seed-dimension-x10` · `--seed-dimension-x14` | `law:피츠의 법칙` · `usability:접근성` · rv-65 |

## 3. 타이포

| 역할 | 토큰 | 근거 |
|---|---|---|
| 화면 안 1순위 — 상태 제목 · 질문 제목: **큰 굵은 문장형**, 한 화면 한 질문. 둘 다 `t10` 굵게(`text-wrap: balance`, 가운데). 아래 보조 한 줄은 `t6` 보조색, 경고 · 결과 한 줄은 `t5` 중간 굵기 | `--seed-font-size-t10` · `--seed-font-weight-bold` · `--seed-font-size-t6` · `--seed-font-size-t5` | `ui-detail:A` · `ref:toss` 037 038 |
| **글자 단계 사다리(고정)**: 제목 `t10` → 섹션(카드) 제목 `t7` 굵게 → 안내 한 줄 · 기사님 이름 · 제품명 `t6` → 본문 · 행 라벨/값 · 금액 행 · 선택 타일 제목 `t5` → 보조(칸 라벨 · 설명 · 단계 이름 · 안심번호 안내) `t4`. 한 단계씩 고르게 내려간다 (pv-03) | `--seed-font-size-t7` · `--seed-font-size-t6` · `--seed-font-size-t5` · `--seed-font-size-t4` | `ui-detail:A` · pv-03 |
| 견적 맨 위 총 결제 금액 (화면에서 유일하게 큰 숫자) | `--seed-font-size-t13` · `--seed-font-weight-bold` (라벨 `--seed-font-size-t5` 중간 굵기, 보조색) | `ui-detail:I` · 사용자 결정 · `ref:toss` 052 |
| 2순위 — 가격 · 핵심 수치: 금액 행 `--seed-font-size-t5` 중간 굵기, 합계 행은 **같은 `t5` 에 굵게 + 위 구분선만**(맨 위 큰 총액과 이중 강조 금지, pv-04), 실측 치수 `--seed-font-size-t9` 굵게(단위 `mm` 은 `t5` 보조색), 예상 가격대 `--seed-font-size-t9` | `--seed-font-size-t5` · `--seed-font-size-t9` · `--seed-font-weight-medium` | `ui-detail:A` · `ui-detail:I` · vis-08 |
| 선택 타일: 제목 `t5` 중간 굵기(선택되면 굵게), 보충 줄 · 설명 `t4` 보조색. 일정 칸: 라벨 `t4` 보조색 → 날짜 `t5` 굵게 한 줄 → 보조 `t4` 보조색 한 줄 | `--seed-font-size-t5` · `--seed-font-size-t4` · `--seed-font-weight-bold` | `ref:toss` 052 · pv-03 · pv-10 |
| 3순위 — 메타 · 캡션 (단독으로 의미를 전하는 문장에는 쓰지 않는다). `t3` 는 주문번호 같은 부가 정보에만, 판단 근거가 되는 글에는 쓰지 않는다 | `--seed-font-size-t4` · `--seed-font-size-t3` + `--seed-color-fg-neutral-muted` | `ui-detail:A` |
| 큰 숫자에는 라벨(무엇인지)과 기간(언제까지)을 붙인다 | — | `ui-detail:I` |
| 숫자는 자릿수가 맞게 고정폭으로, 통화는 `3,020,000원` 형식 | — | `ui-detail:I` · `prd` |
| 환불 · 취소 규칙 같은 긴 안내문은 문장마다 자기 줄에 `word-break: keep-all` + `text-wrap: balance` 로 둔다. **360 폭에서 둘째 줄에 어절 둘 이하(꼬리)만 남지 않는다** — 카드 안쪽 폭(360−2×x4−2×x5 = 288)이 좁아도 `balance` 가 두 줄을 고르게 나눈다. 그래도 꼬리가 남는 문장은 문구를 의미 단위 두 줄로 나눠 달라고 ux-writer 에 요청한다(예: `제작이 시작되면` / `단순 변심으로는 환불이 안 돼요`). 문구 자체는 ux-writer 확정 | — | `ui-detail:G` · pv-17 |
| 줄바꿈은 어절 단위. 제목 마지막 한두 글자만 다음 줄로 넘어가면 글자 크기보다 폭 · 배치를 먼저 고친다. 칩 · 배지 · 짧은 라벨 · 2×2 칸의 날짜는 한 줄 | — | `ui-detail:G` |

## 4. 색

| 규칙 | 토큰 | 근거 |
|---|---|---|
| 화면 바탕 = 연회색, 카드 · 하단 행동 영역 = 흰색 | `--seed-color-bg-layer-basement` · `--seed-color-bg-layer-default` | `ref:toss` 052 · 사용자 결정(B) |
| 주 행동 버튼 = 화면에서 가장 진한 채움 | `--seed-color-bg-brand-solid` (`ActionButton variant="brandSolid"`) | `prd` §9 · vis-05 |
| 상태 · 날짜에만 강조 색을 쓴다. 현재 단계 · 완료 = 그린(`--seed-color-fg-positive-contrast` — §20.21.4 · 주황은 주 행동 · 링크만, LQ-064), 기한 임박 = 경고(면 `--seed-color-bg-warning-weak` + 글자 `--seed-color-fg-warning-contrast`), 실패 = 위험 | `--seed-color-fg-positive-contrast` · `--seed-color-bg-warning-weak` · `--seed-color-fg-warning-contrast` · `--seed-color-fg-critical` | vis-04 · LQ-064 |
| 차감 금액은 진녹 + `−` + 라벨을 함께 (색만으로 구분하지 않는다) | `--seed-color-fg-brand-contrast` | vis-03 · `ref:baemin` |
| 환불 · 취소 규칙 같은 돈 안내는 **흰 카드 안 본문 글자**(`t5`, 본문색: 제목 + 한두 줄)로 쓴다. 안내 박스(Callout)는 기한 · 오류 · 자동 완료 안내처럼 카드 바깥 알림에만 쓴다 | `--seed-color-fg-neutral` · `--seed-color-bg-neutral-weak` | `prd` §9 · `ref:toss` 052 |
| **안내 톤 (rv-44)**: 앱의 강조 색은 진녹 · 경고 · 위험뿐이다. `Callout`/`Badge` 의 `informative`(파랑) · `positive` · `magic` 톤은 쓰지 않는다. 카드 바깥 알림 `Callout` = 오류 `critical` · 기한 · 자동 완료 · 지역 밖 `warning`. 결과 안내(예: 시공 사진이 없어요)처럼 경고도 오류도 아닌 알림은 Callout 이 아니라 **흰 카드 안 본문**(제목 `t7` 굵게 + 본문 `t5` 보조색)으로 쓴다. 연한 회색 `neutral` 면(`bg-neutral-weak`)은 연회색 바탕과 같은 값이라 카드 바깥에서는 보이지 않으므로, 중립 Callout 은 흰 카드 안에서만 쓴다 | `--seed-color-fg-neutral-muted` · `--seed-color-bg-layer-default` · `--seed-font-size-t7` · `--seed-font-size-t5` | `ui-detail:H` · `usability:일반화 가능성` · 수정 rv-44 |
| **부가세 배지**(견적 큰 총액 옆, `total-hero-vat-badge`): SEED `Badge` `tone="neutral"` · **`variant="outline"`** · `size="medium"` — `weak` 는 면이 바탕과 같은 값이라 보이지 않는다. 정보 표시라 눌림 표현 없음 | `--seed-color-stroke-neutral-weak` · `--seed-color-fg-neutral-muted` | `ui-detail:H` · 수정 rv-07 |
| **비활성 주 버튼 (모든 바탕 공통)**: 면 `--seed-color-bg-disabled` + **1px 안쪽 선 `--seed-color-stroke-neutral-weak`**(크기는 늘리지 않는다) + 글자 `--seed-color-fg-neutral-subtle`. 위치 · 크기는 활성과 같음. 이유: `bg-disabled` 와 `bg-layer-basement` 는 같은 값(gray-200)이라 면만으로는 연회색 바탕 위에서 모양이 사라진다. 그래서 (1) 선으로 버튼 모양을 보이고 (2) 글자를 한 단계 진하게 하고 (3) 바탕 위에 직접 놓지 않고 §1 `하단 행동 영역`(흰 면)에 담는다. 같은 행동 · 같은 비활성 상태는 시트 안이든 화면 아래든 같은 모양이다 | `--seed-color-bg-disabled` · `--seed-color-stroke-neutral-weak` · `--seed-color-fg-neutral-subtle` | `ui-detail:L` · vis-06 · 수정 rv-02 · rv-22 |
| 비활성 주 버튼과 같은 자리의 고스트 보조 버튼(후기 [나중에 쓸게요])은 글자 `--seed-color-fg-neutral-muted`(누르는 글자라 대비 4.5:1 이상 — `fg-neutral-subtle` 은 3.42:1 미달, LQ-004) · 크기 `medium` · 면 없는 ghost 로 둬 주 행동보다 먼저 보이지 않게 한다 | `--seed-color-fg-neutral-muted` | `ui-detail:F` · 수정 rv-02 · LQ-004 |
| **누를 수 있는 선택 요소 — 선택됨은 앱 전체에서 진녹 한 가지**: 질문 선택지 = 2열 큰 선택 타일(`SelectTile layout=choice · wide`), 옵션 · 혜택 태그 · 시간대 = 3열 면 타일(`SelectTile layout=option`). 선택된 타일만 면 `--seed-color-bg-brand-weak` + 안쪽 2px `--seed-color-stroke-brand-solid` + 체크(옵션 타일) · 제목 굵게. 안 선택된 타일은 연회색 면(옵션 `--seed-color-bg-layer-basement`) 또는 흰 면(큰 타일)이며 비활성처럼 흐리게 두지 않는다. 시트 안 사유 목록(거절 · 문제 사유)은 SEED `RadioGroup` 행을 그대로 쓴다 | `--seed-color-bg-brand-weak` · `--seed-color-stroke-brand-solid` · `--seed-color-fg-brand-contrast` · `--seed-color-bg-layer-basement` | `ui-detail:L` · `ref:toss` 037 042 052 · pv-02 |
| 글자색 위계: 1순위 `--seed-color-fg-neutral` · 보조 `--seed-color-fg-neutral-muted` · 더 약한 보조 `--seed-color-fg-neutral-subtle` | — | `ui-detail:A` |
| 선: **카드 외곽선은 쓰지 않는다**. 카드 안 행 구분 · 합계 윗선 · 진행 막대 두 묶음 사이 `--seed-color-stroke-neutral-subtle`(1px), 진행 막대 빈 칸 `--seed-color-stroke-neutral-muted` | `--seed-color-stroke-neutral-subtle` · `--seed-color-stroke-neutral-muted` | `ref:toss` 052 |

## 5. 모서리 · 그림자

| 규칙 | 토큰 | 근거 |
|---|---|---|
| 카드 · 하단 행동 영역 위 모서리 · 시트 윗모서리 | `--seed-radius-r6` | `ref:toss` 052 · `ds-spec` |
| 2×2 일정 칸 · 실측 수치 칸 · 큰 선택 타일 · 기사님 줄 안내 면 · 취소 확인창 | `--seed-radius-r4` | `ds-spec` |
| 옵션 타일 · 동의 행 · 썸네일 · 사진 · 입력 · 안내 박스 | `--seed-radius-r3` | `ds-spec` |
| 상태 머리글 아이콘 타일 | `--seed-radius-r5` | `custom-spec` |
| 칩 · 배지 · 진행 막대 칸 · 원형(기사님 프로필 사진 아바타 포함) | `--seed-radius-full` | `ds-spec` |
| 그림자는 쓰지 않는다 (면 · 선으로 구분). 예외는 지도 · 사진 위에 떠 있는 둥근 버튼 | `--seed-shadow-s1` | `llm-inferred` |

## 6. 모션 (개정 2026-11-09 · 사용자 결정 A~H 반영 — `motion-review.md` 가 후보 48개 전체 표, 이 절이 규칙. status draft — G3 재승인 필요)

시각 스타일은 그대로(B안 소프트 카드 · 흰 바탕 · OPK 진녹 · SEED). 토스 브랜드 요소는 쓰지 않고 원칙(짧고 즉각적인 피드백 · 이어짐)만 쓴다.

### 6.1 범위 — 구현 대상 30개 (결정 A · D)

필수 11 + 권장 code 19 = **30개**. 권장 code 20개 중 mo-11(카운트업)은 결정 D 로 빠졌다. 선택 13(code) · Blender 권장 2(mo-46) · Blender 선택 2(mo-47 · 48)는 이번 구현 제외.

| 구분 | id |
|---|---|
| 필수 11 | mo-01 02 03 04 05 08 09 16 24 27 35 |
| 권장 code 19 | mo-06 07 10 12 13 15 17 20 21 23 25 26 31 32 33 36 38 39 43 |
| 제외 | mo-11(D) · mo-14 18 19 22 28 29 30 34 37 40 41 42 44(선택) · mo-46 47 48(Blender) |
| 자리만 예약 | mo-45(Blender 완료 축하, 6.6) |

### 6.2 모션 토큰

| 이름 | 값 | 출처 | 쓰는 곳 |
|---|---|---|---|
| 짧음 | `--seed-duration-d3` (150ms) | SEED | 눌림 · 면색 · 선택 면 |
| 보통 | `--seed-duration-d5` (250ms) | SEED | 입장 · 교체 · 진행 칸 · 페이드 |
| 김 | `--seed-duration-d6` (300ms) | SEED | 펼침 · 튀어 오름 · 흔들기 |
| 아주 김 | 500ms 직접값 | **SEED 최대(300ms)를 넘는 유일한 직접값 예외 (결정 G)** — `custom-registry.json` 의 `motionTokens` 에 설명만 남김. 변수 별칭 없이 해당 모션 CSS 한 곳에 값으로 적는다 (lint-tokens 가 projectVars 숫자를 허용하지 않음) | **완료 축하 mo-33 에만**. 다른 곳에 쓰지 않는다 (카운트업은 쓰지 않음) |
| 이징 · 들어옴 | `--seed-timing-function-enter` | SEED | 나타남 · 이동 · 올라옴 |
| 이징 · 나감 | `--seed-timing-function-exit` | SEED | 사라짐 |
| 이징 · 일반 | `--seed-timing-function-easing` | SEED | 색 · 투명도 · 흔들기 |
| 이징 · 튀어 오름 | `--seed-timing-function-enter-expressive` | SEED | 체크 · 아이콘 · 별 · 축하 |
| 눌림 | `--seed-duration-pressed-scale` · `--seed-timing-function-pressed-scale` · `--seed-scale-s98` | SEED | 눌림 |
| 거리 · 큼 | `--seed-dimension-x6` (24px) | SEED | 화면 · 단계 옆 이동 |
| 거리 · 작음 | `--seed-dimension-x2` (8px) | SEED | 올라옴 · 안내 박스 |
| 흔들림 | `--seed-dimension-x1` (4px) | SEED | 오류 흔들기 |
| 튀어 오름 시작 크기 | 0.85 | Custom 값(토큰 아님) | 체크 · 아이콘 |
| 반짝임 길이 | 900ms (mo-12) · 1.4초 (mo-36) | Custom 값(토큰 아님) | 옅은 진녹 면 · 빨간 테두리가 사라지는 시간 |

- 모션 CSS 는 `src/styles/app-motion.css` 한 파일에 모으고 위 SEED 토큰(`--seed-duration-*` · `--seed-dimension-*`)을 직접 쓴다. 별칭 변수(`--mo-*` · `--op-motion-slow`)는 만들지 않는다. 500ms 는 mo-33 한 곳에 직접값으로만 적는다.
- 움직이는 속성은 `transform` · `opacity` 만. 예외 3가지(안내 박스 · 새 줄 펼침 `grid-template-rows` / 시트 안 높이 `height` / 색 · 면 `background-color` · `outline-color`)는 짧고 한 번이며 구현 뒤 저사양 확인.

### 6.3 후보별 적용 규칙 (30개)

길이는 ms, 이징은 6.2 이름. "줄이기" = `prefers-reduced-motion` 일 때 대체.

| id | 화면.요소 | 모션 | 길이 · 이징 | 모션 줄이기 |
|---|---|---|---|---|
| mo-01 | 전 화면 · 버튼 · 카드 · 타일 · 줄 | 98% 로 줄고 눌린 면색 (SEED 기본). 직접 만든 button 에 빠짐 없는지 점검 | 눌림 토큰 | SEED 가 처리(크기 변화 없음) |
| mo-02 | 전 화면 · 화면 이동 (본문만 — 앱 바 · 하단 행동 영역 · 하단 탭은 고정) | **앞으로: 새 화면이 오른쪽에서 24px 들어옴 + 투명→불투명. 뒤로: 왼쪽에서**(반대 방향). 나가는 화면은 따로 움직이지 않음 (결정 B) | 250 · enter | 이동 0, **페이드만** (150) |
| mo-03 | 시트 61개 | SEED BottomSheet 기본 유지 | SEED 기본 | 6.7 전체 규칙 |
| mo-04 | 다이얼로그 14개 | SEED Dialog 기본 유지, 장식 추가 안 함 | SEED 기본 | 6.7 |
| mo-05 | 토스트 15개 | SEED Snackbar 기본 유지 | SEED 기본 | 6.7 |
| mo-06 | 데이터 불러오는 `loading` 화면만 (처리 중·계산 중 loading 은 제외) | 뼈대 → 내용: 내용이 페이드로 들어옴 | 250 · easing | 즉시 교체 |
| mo-07 | 안내 박스 (wallet-insufficient · pay-error · out-of-warranty · issue-reported · unassigned-24h 등) | 8px 올라옴 + 페이드 (높이 펼침 아님 — 아래 내용을 밀지 않음) | 250 · enter | 이동 0, 페이드만 |
| mo-08 | 입력칸 있는 오류에만 (충전 금액 오류) | 입력칸 좌우 4px 한 번. 빨간 선은 끝나도 남음 | 300 · easing | 흔들림 없음 (빨간 선 + 문구가 정보) |
| mo-09 | 처리 중 (signing-in · name-saving · paying · charging · refund-requesting) | SEED ActionButton `loading` + ProgressCircle(**버튼 안** = SEED 기본 `tone inherit` 그대로) · **버튼 밖 단독 ProgressCircle**(masked-call `connecting` · 결제 처리 중 `Processing` · quote-checkout `recalculating` · wallet `charging` 의 충전 시트)은 range `--seed-color-fg-positive` + track `--seed-color-bg-positive-weak` 로 덮는다 — `tone="brand"` 금지(주황 면 + SEED 당근 track 이 따로 나오고 §20.21.3 「진행은 그린」과 어긋남), LQ-029 · 기존 「SEED 기본」(neutral)은 흰/회색 바탕에서 1.36~1.50:1 로 안 보여 폐기 | SEED 기본 + 위 덮어쓰기 | ProgressCircle 은 **줄이지 않음**(처리 중 표시) |
| mo-10 | 완료 체크 (account-linked-sheet · submitted · submitted-paid · revisit-confirmed · appeal-submitted · refund-requested · released) | 체크 원 85→100% 튀어 오름 + 문구 8px 올라옴, 한 번 | 300 · enter-expressive | 확대 없이 투명도만 |
| mo-12 | 값 바뀜 (wallet 새 내역 줄 · quote-checkout 바뀐 금액 줄. deposit 줄은 제외) | 새 줄 펼침 + 옅은 진녹 면이 서서히 사라짐 | 펼침 300 · enter / 반짝임 900 · easing | 즉시 펼침, 반짝임은 투명도만 |
| mo-13 | StageProgress · StepProgress 칸 | 새로 채워지는 칸만 왼→오 차오름, 칸 간격 80 (`scaleX`) | 250 · enter | 즉시 채워진 상태 |
| mo-15 | my-orders 탭 전환 목록 | 탭 막대는 SEED 기본, 목록이 8px 올라오며 교체 | 250 · enter | 이동 0, 페이드만 |
| mo-16 | 선택 타일 · 일정 칸 · 사유 옵션 · 충전 금액 · 환불 은행 | 선택 면 바뀜 + 체크 튀어 오름 + 누름 98% | 면 150 · easing / 체크 300 · enter-expressive | 확대 없이 면 색만 |
| mo-17 | notification-settings 잠긴 줄 · 저장 실패 | 잠긴 줄 한 번 흔들림 + 이유 토스트. 저장 실패는 스위치가 제자리로(SEED 기본) | 300 · easing | 흔들림 없음 (토스트가 정보) |
| mo-20 | splash.default | 로고 85→100% 후 홈 페이드. 전체 1.5초 안 (PRD) | 300 · enter-expressive + 250 | 확대 없이 페이드 |
| mo-21 | onboarding 장 전환 | 그림 48px · 글 8px 올라오며 바뀜, 현재 점이 길어짐 | 300 / 250 · enter | 이동 0, 페이드만 |
| mo-23 | 로그인·가입 시트 단계 (login-start · measure-payment) | 시트 안 내용이 옆으로 24px 이어지고 시트 높이가 같이 변함 | 250 · enter | 이동 0, 높이 즉시 |
| mo-24 | measure-request 질문 단계 | 다음 질문은 오른쪽에서, 이전은 왼쪽에서 + 위 막대 한 칸 차오름(mo-13) | 250 · enter | 이동 0, 페이드만 |
| mo-25 | measure-request.loading → estimate | 계산 중 표시 → 카드가 튀어 오르며 나타남. **금액은 끝값을 바로 표시** (결정 D) | 300 · enter-expressive | 확대 없이 페이드 |
| mo-26 | out-of-area → out-of-area-applied | 체크 튀어 오름만 (면 색 변화 없음) | 300 · enter-expressive | 확대 없이 페이드 |
| mo-27 | order-detail 상태 카드 (진행 상태 전부) | 상태 그림 튀어 오름 → 제목 · 설명이 80ms 간격으로 올라옴 + 진행 막대 새 칸만 차오름 | 300 · enter-expressive / 250 · enter | 확대·이동 없이 페이드 |
| mo-31 | 사진 (홈 사례 · PhotoCompare · 썸네일 · 채팅 사진) | 빈 칸 색 위에서 페이드로 나타남 | 250 · easing | 즉시 |
| mo-32 | completion-review 별점 | 고른 별까지 40ms 간격으로 하나씩 튀어 오름 | 300 · enter-expressive | 확대 없이 한 번에 채움 |
| mo-33 | order-detail.done · as-requested · as-request.submitted · submitted-paid · completion-review 제출 | **코드판**: 3D 아이콘이 튀어 오르고(−6°→+2°→0°) 점 10개가 한 번 퍼짐 → 제목 올라옴. 그 순간 한 번만 | **500 직접값 (6.2 예외)** · enter-expressive | 점 끔, 아이콘은 정지 (6.6) |
| mo-35 | chat 새 말풍선 | 8px 올라오며 페이드, 대화창이 부드럽게 맨 아래로. 처음 열 때 있던 말풍선은 움직이지 않음 | 250 · enter | 이동 0, 페이드만 |
| mo-36 | chat.number-warning | 입력창 테두리가 빨갛게 켜졌다 사라짐 + 안내 토스트 | 사라짐 1400 · easing (한 번) | 빨간 테두리 유지 후 즉시 해제 |
| mo-38 | masked-call.connecting | 퍼지는 원 2개 반복 (**허용되는 유일한 루프**). 연결 완료 체크는 없음 (connected 상태 없음) | 주기 1600 · easing | 원 숨김, 문구만 (반복 멈춤) |
| mo-39 | wallet.charging → charge-done | **잔액은 끝값을 바로 표시** + 새 내역 줄 펼침(mo-12) + 반짝임 한 번 (결정 D) | mo-12 와 같음 | mo-12 와 같음 |
| mo-43 | `error` 필수 19개 화면 | 3D 아이콘 튀어 오름(**흔들지 않음**), 제목 → 할 일 안내가 80ms 간격으로 올라옴 | 300 · enter-expressive / 250 · enter | 확대·이동 없이 페이드 |

### 6.4 정지 유지 규칙 (모션을 넣지 않는 곳)

| 대상 | 이유 |
|---|---|
| issue-result.rejected · appeal-rejected · order-detail.cancelled · closed | 거절 · 취소에 장식 금지. mo-02 와 SEED 기본만 |
| withdraw.blocked · withdraw 확인창 | 되돌릴 수 없는 일. 확인창은 SEED 기본만 |
| quote-checkout.expired · masked-call.out-of-hours · my.support-after-hours | 기한 · 시간 안내 — 카운트다운 연출 없음 |
| 모든 금액 (견적 · 결제 합계 · 잔액 · 보상금 · 예상 가격대) | 끝값을 바로 보여 준다 — 카운트업 없음 (결정 D) |
| 입력 중인 필드 · 약관 본문 | 읽는 중에는 움직이지 않음 |
| 앱 바 · 하단 행동 영역 · 하단 탭 | 늘 같은 자리 (mo-02 도 본문만 이동) |

### 6.5 반복(루프) 규칙 (결정 E)

- 반복은 **mo-38(안심번호 연결 중) 하나만**. 연결되면 멈춘다. 그 외 SEED 기본(Skeleton 반짝임 · ProgressCircle 회전)은 그대로 둔다.
- 새로 만드는 모션은 모두 한 번 재생 후 정지(`animation-iteration-count: 1`). 숨쉬기(mo-28) · 입력 중 점(mo-37) · 온보딩 둥실(mo-47) · 돋보기 훑기(mo-48)는 쓰지 않는다.
- 한 화면에서 동시에 움직이는 곳은 둘까지. 주 행동 버튼은 모션 중에도 즉시 눌린다(`pointer-events` 건드리지 않음).

### 6.6 완료 축하 — 자리 예약 (결정 C · F)

- 지금은 mo-33 코드판으로 구현한다. Blender 판(mo-45)은 나중에 **같은 자리**에서 교체한다. 교체해도 화면 코드의 배치는 바뀌지 않아야 한다.
- 자리: 완료 화면의 3D 아이콘 칸(상태 머리글 아이콘 칸 `--seed-radius-r5` · 정사각, 64~96px) 하나. 점 10개는 같은 칸 중심에서 퍼지고 칸 밖 레이아웃을 밀지 않는다.
- 크기: 정사각 256px 원본을 칸 크기로 줄여 쓴다(투명 배경).
- 파일 형식: 투명 webm(VP9 alpha) 256px, 한 번 재생(1.6초) 후 마지막 프레임에서 정지 + **정지 대체 PNG** `celebrate.png`(마지막 프레임). 위치 `public/assets/3d-blender/motion/`.
- 정지 대체: 모션 줄이기 · webm 로드 실패 · 재생 전 첫 칸은 정지 PNG. 반복 재생 없음.
- Blender 시범 제작은 mo-45 1개만(제작은 코디네이터가 별도로). mo-46 · 47 · 48 은 만들지 않는다(정지 이미지 유지).

### 6.7 모션 줄이기 — 앱 전체 (결정 H)

- 앱 전체 CSS 한 번(`app-motion.css`): `@media (prefers-reduced-motion: reduce)` 안에서 움직임(`transform`)은 없애고(`transform: none`), 길이는 SEED 토큰 `--seed-duration-d3`(150ms)의 짧은 페이드만 남긴다. 반복은 멈춘다(`animation-iteration-count: 1`, mo-38 원은 숨김). 단 **ProgressCircle 회전(처리 중 표시)은 제외**한다.
- 거리·크기 변수를 0 으로 바꾸는 방식은 쓰지 않는다(별칭 변수 없음) → 6.3 "줄이기" 열대로 페이드만 남는다.
- 정정: SEED CSS 가 `prefers-reduced-motion` 을 처리하는 곳은 눌림 크기 두 군데뿐이다(`node_modules/@seed-design/css/all.css`). 시트 · 다이얼로그 · 토스트 · 탭 · 스켈레톤은 SEED 가 줄여 주지 않으므로 위 앱 전체 CSS 로 줄인다. (이전 문구 "SEED 기본 동작을 따른다" 는 눌림 크기에만 맞았다.)
- 눌림 · 색 전환은 SEED 기본 모션(`--seed-duration-pressed-scale` · `--seed-duration-color-transition`)을 쓰고 따로 만들지 않는다. 근거 `ds-spec`.

## 7. 상태 표현

| 상태 | 표현 | 근거 |
|---|---|---|
| loading | 자리를 지키는 `Skeleton`(카드 모양 `--seed-radius-r6` · 금액 줄 모양) + 한 줄 설명. 누를 행동이 없으면 버튼을 두지 않는다. 결제 처리 중은 `ProgressCircle` + 문구, 버튼 잠금 | screens.json · `ui-detail:E` |
| error | **예외 머리글**(§1 `예외 화면 구성`: 3D 아이콘 → 큰 제목 `t10` = 무슨 일) + `Callout tone="critical"` 안 **할 일 한 줄**(무슨 일을 되풀이하지 않는다). 주 버튼 `다시 시도` 1개는 **화면 아래 `하단 행동 영역`**(§1)에 둔다 — 오류 · 만료 · 지역 밖 · 결제 실패 화면의 주 버튼 자리는 모두 같다. 입력값은 유지. 결제 실패(`pay-error`)는 큰 총액 화면 맨 위 `Callout critical`(예외: 큰 제목 없음) | `prd` §9 · ux-13 · 수정 rv-23 · rv-37 |
| empty | 이번 범위에서 빈 상태를 만들지 않는다 (screens.json 에서 `required: false`). 사진 칸이 비면 점선 + `+` 타일. 시공 사진이 없는 결과(`completion-review.no-photos`)는 흰 카드 안 제목 + 본문(§4 안내 톤) | vis-07 · 수정 rv-44 |
| 기한 · 남은 기간 · 놓치면 생기는 일 | order-detail: 상태 머리글의 기한 한 줄(`fg-warning-contrast` — §20.2, `fg-warning` 은 글자에 쓰지 않는다) + 2×2 일정 칸의 기한 칸(경고 면). quote-checkout: 큰 총액 아래 기한 알약 + 안내 한 줄. completion-review: 맨 위 `Callout tone="warning"` 에 세 가지를 함께. 기한 남은 기간 글자는 3순위 보조색으로 두지 않는다 | ux-04 · `ui-detail:A` |
| 비활성 (동의 전 결제 · 답 전 다음 · 별점 전 후기 등록) | §4 비활성 주 버튼 모양(회색 면 + 선 + 한 단계 진한 글자), 이유가 되는 입력이 바로 위에 보인다 | ux-08 · vis-06 |
| 결제 금액이 바뀌는 중(`recalculating`) | 큰 총액 자리 · 금액 줄만 `Skeleton`, 총액 아래 `ProgressCircle` + 한 줄 설명, 결제 바 버튼은 잠금 (위치 · 크기는 활성과 같음) | screens.json |
| 겹침(시트 · 다이얼로그 · 토스트) | 시트 `BottomSheet`(제목은 질문형), 되돌리기 어려운 확인 `Dialog`(환불 금액을 먼저 보여 줌), 알림 `Snackbar` | cmp-09 · `prd` §4 |
| 주문 취소 확인창 (order-detail 7상태: default · payment-pending · measure-scheduled · measuring · quote-ready · production · schedule-confirmed) | 요소 이름은 상태와 상관없이 `cancel-refund-dialog` 하나(`Dialog`, 배경 `--seed-color-bg-layer-default` · 모서리 `--seed-radius-r4`). 안쪽 순서: 제목 → 환불 기준 문구 → 환불 금액 줄 `cancel-refund-amount`(`AmountRows`, 지금 상태 기준 금액을 가장 먼저) → (제작 계열만) 고객센터 먼저 문의 안내 `cancel-refund-help`(`Text` `--seed-font-size-t3` · `--seed-color-fg-neutral-muted`) → 버튼. 버튼 둘은 같은 크기(`size="large"`)이고 **세로로 쌓는다**(`cancel-refund-actions` = `VStack` 사이 `--seed-dimension-x2`, 둘 다 전체 폭, 위 안전한 쪽 `cancel-refund-dismiss`(`neutralWeak`) · 아래 취소 확정 `cancel-refund-confirm`(`criticalSolid`)). 라벨은 `large` 기본 크기 그대로(키우지 않음) · 한 줄. 같은 규칙이 `refund-confirm-dialog`(order-detail.unassigned-24h, `refund-confirm-actions`)에도 적용된다. 상태마다 달라지는 것은 문구 키(`cancel-refund-dialog-{상태}-…`)와 금액 줄이다 — payment-pending 은 결제된 금액이 없어 금액 줄 없음, production · schedule-confirmed 는 주문 제작 환불 제한이라 도움말 줄 있음, 나머지는 금액 줄만. in-progress 는 취소 버튼 · 확인창이 없고 `contact-support` 만 둔다 | screens.json · `prd` §4 · cmp-09 |
| **다이얼로그 버튼 배치 (rv-47)** — 일반 규칙: 버튼이 둘일 때 **나란히는 두 라벨이 각각 한 줄이고 버튼 안 좌우 여백이 `--seed-dimension-x4` 이상 남을 때만** 허용한다(기본 폭 112 에 `large` 굵은 라벨은 여백이 없어 불가). 넘치거나 판단이 어려우면 세로 쌓기(위 안전한 쪽 · 아래 확정, 전체 폭, 사이 `--seed-dimension-x2`). **되돌릴 수 없는 확인창(취소 · 환불)은 라벨 길이와 상관없이 세로 쌓기로 고정**한다 — 폭이 상태마다 달라지지 않게. 라벨 크기를 줄이거나 굵기로 맞추지 않는다(터치 영역 `--seed-dimension-x10` 이상 유지, 한 줄) | `--seed-dimension-x2` · `--seed-dimension-x4` · `--seed-dimension-x10` | `ui-detail:G` · `law:피츠의 법칙` · 수정 rv-47 |
| 가입 인증번호 입력 시트 `sms-code-sheet` (measure-payment) | `BottomSheet` 안에 `sms-code-input` → 남은 시간 `sms-code-timer`(`Text` `--seed-font-size-t3` · `--seed-color-fg-neutral-muted`, 입력칸 바로 아래) → `sms-resend`(`ActionButton ghost medium`, 보조) → `sms-verify-submit`(`brandSolid large`, 시트의 유일한 주 버튼). 틀린 번호 · 시간 만료는 `sms-verify-error` 시트가 맡는다 | screens.json · `ui-detail:F` |

## 8. 주 행동 규칙 (ui-detail F) 과 예외

| 규칙 | 내용 | 근거 |
|---|---|---|
| 기본 | 그 상태의 주 행동(`single`)은 화면에서 가장 크고 대비가 강한 조작 요소다. `ActionButton variant="brandSolid" size="large"` 한 화면에 하나. 보조는 `neutralOutline` · `neutralWeak` · `ghost` | `ui-detail:F` · screens.json |
| `none` 상태 | 주 버튼을 두지 않는다. 이유 문장이 상태 머리글에 있다 | screens.json `primaryAction` |
| **예외 — completion-review `default` · `no-photos`** | **[문제없어요, 완료 확인] · [문제가 있어요] 는 같은 크기 · 같은 무게로 둔다** (`ActionButton variant="neutralOutline" size="large"` 둘 다, 높이 `--seed-dimension-x14`). 한쪽이 더 크거나 진하면 안 된다. 이것은 `ui-detail:F` 위반이 아니라 **PRD 성공 기준으로 확정된 사용자 결정**이다 (screens.json `primaryAction.policy: "collection"`). 시안 검수 · 최종 검수는 이 두 버튼의 같은 크기를 지적하지 않는다. **배치**: 두 버튼을 나란히 두지 않고 **세로로 쌓아 둘 다 전체 폭**으로 둔다(`VStack`, 사이 `--seed-dimension-x2`, 체크리스트 카드 안 맨 아래 — 화면 아래 고정이 아니다). 이유: 390 폭에서 나란히 두면 버튼 폭이 175 라 `문제없어요, 완료 확인` 이 두 줄로 꺾인다. 쌓으면 두 라벨 모두 한 줄이고 같은 크기 · 같은 무게도 지켜진다. 순서는 위 [문제없어요, 완료 확인] · 아래 [문제가 있어요]. 라벨 문구는 바꾸지 않는다. 버튼 라벨은 어떤 경우에도 한 줄 | `prd` §6 · ux-03 · `ref:coupang` · `ref:karrot` · `ui-detail:G` · 수정 rv-03 |
| 위 예외의 한계 | 같은 화면의 다른 요소(체크리스트 · 사진 · 시트 안 제출 버튼)는 일반 규칙을 따른다. 시트 안 [접수하기]는 `brandSolid` 한 개가 가장 강하다 | `ui-detail:F` |
| 만료(`quote-checkout.expired`)의 [주문 상세로 돌아가기]도 그 화면의 유일한 주 행동이므로 `brandSolid large`(진녹)이다 — 회색 `neutralSolid` 를 쓰지 않는다. 자리는 `하단 행동 영역`(§1) | `--seed-color-bg-brand-solid` | `ui-detail:F` · 수정 rv-23 |
| 핵심 행동을 더보기 메뉴에 숨기지 않는다 | — | ux-03 |
| 돈과 환불 이야기는 결제 버튼 바로 위에 둔다 | — | `prd` §9 |
| 정보와 조작을 구분한다 — 태그 · 배지 · 메타는 테두리 · 눌림 표현을 주지 않는다. 같은 정보를 한 화면에서 두 번 강조하지 않는다 (예: 큰 총액은 견적 맨 위 한 곳에서만 크게 쓴다. 금액 카드의 총액 행은 굵기만(크기는 다른 행과 같음), 결제 바 버튼 문구의 금액은 버튼 라벨이라 중복 강조로 보지 않는다. order-detail 의 기한은 상태 머리글 한 줄과 일정 기한 칸에 같은 날짜가 나오되 크기는 키우지 않는다) | — | `ui-detail:H` |

## 9. Custom 사용 규칙

- SEED 조합으로 되는 것은 SEED 로 만든다. 아래 **11개**만 Custom 이고 `custom-registry.json` 에 명세가 있다: `StepProgress` · `MasterCard` · `AmountRows` · `PayBar` · `QuestionProgress` · `PhotoCompare` · `StarRating` · `SelectTile` · (v2 새 화면) `BottomTabBar` · `ChatBubble` · `StageProgress`. 새 화면의 목록 행 · 토글 행 · 잔액 카드 · 주문 카드 · 입력 바는 SEED `List` · `Switch` · `Box` · `TextField` 조합이라 Custom 이 아니다(§16). 등록되지 않은 Custom 은 구현하지 않는다. `StatusCard` 는 폐기 — 상태 머리글(`status-header`)은 SEED `VStack` + `Box`(아이콘 타일) + `Badge` + `Text` 조합이다.
- B안 시안 전용 CSS 의 매핑: **기한 알약** = SEED `Badge`(tone warning · variant weak · size large) + 시계 아이콘, **가운데 안내 · 상단 블록** = SEED `VStack alignItems="center"` + `Text`, **카드** = SEED `Box`(면 · 모서리 · 안쪽 여백), **2×2 일정 칸 · 실측 수치 칸** = SEED `Grid columns=2` + `Box`, **선택 타일** = Custom `SelectTile`(SEED `SelectBox` 는 선택선이 검정 `stroke-neutral-contrast` 라 "선택됨 = 진녹" 과 어긋나 쓰지 않는다). 새 Custom 을 더 만들지 않는다.
- Custom 안에서도 값은 SEED 토큰만 쓴다 (직접 색 · 크기 금지).
- `PayBar` 는 `position: sticky; bottom: 0`(안전 영역 포함)이다. `fixed` 가 아니다 — 본문 흐름 끝에 붙어 본문을 가리지 않고, 화면이 짧아도 아래에 머문다. 위 모서리 `--seed-radius-r6` · 위 구분선 없음.
- `MasterCard` 는 기사님 카드 안 한 묶음이다. 아랫줄 버튼은 `ActionButton neutralWeak size="medium"`(높이 `--seed-dimension-x10`)이다. **상태의 주 버튼(하단 행동 영역)이 이미 `기사님께 전화`인 상태(`measure-scheduled` · `measuring`)에서는 MasterCard 의 전화를 빼고 채팅 1개만(전체 폭)** 둔다 — 같은 행동이 한 화면에 두 번 나와 강조를 나눠 갖지 않게(`ui-detail:H`, 수정 rv-30). 주 버튼이 전화가 아닌 상태는 전화 · 채팅 둘 다 같은 크기로 둔다. `schedule-confirmed` 의 `call-master-in-card` 는 이 MasterCard 의 전화 버튼이며 `medium` 이다. **아바타는 프로필 사진**이다(이니셜 원 폐기, §15): SEED `Avatar`(`Avatar.Image` + `Avatar.Fallback`) 48 · 원형 · 사진이 없거나 못 불러오면 이니셜 원.
- Custom 의 안쪽 위계는 등록부 명세를 따르고, 화면 레벨 간격(§2)은 화면이 정한다 (`ui-detail` §1).
- 견적 맨 위 큰 총액은 SEED `Text` + `Badge` 조합이라 새 Custom 이 아니다 (등록하지 않는다).
- `StepProgress`: 한 카드 안에 가로 5칸 막대 두 묶음(실측 · 시공) + 칸마다 단계 이름 `t4`(현재 단계만 굵게). 진행 중이 아닌 묶음은 제목을 보조색으로, 칸을 모두 대기색으로 둔다 (A안의 세로 체크 목록 · 접힘 · `›` 흐름은 폐기).
- `QuestionProgress` 는 막대만 맡는다. `6단계 중 1단계` 글자는 질문 머리글의 SEED `Text` 이다.
- SEED 에 없는 것을 어쩔 수 없이 쓸 때(예: 아이콘)는 인라인 SVG 를 `Icon` 에 넘기고, 새 부품이면 등록부에 먼저 적는다.

## 10. 화면별 요약

| 화면 | 상태 수(필수) | 주 행동 | 카드 구성 | 쓰는 Custom |
|---|---|---|---|---|
| measure-request | 7 | 단계마다 `다음`(single, 하단 행동 영역) · 결과에서 `실측 예약하기` | 선택지는 카드 없이 바탕 위 흰 타일(2열) · 일정 · 결과 · 확인 단계는 카드 1~2개 | QuestionProgress · SelectTile |
| measure-payment | 3 (+ 가입 시트 6개, 인증번호 입력 시트 포함) | `○만 원 결제하고 기사님 찾기` | 카드[요약 · 실측비 · 포함된 것] · 카드[취소 규칙] | AmountRows · PayBar |
| order-detail | 15 | 상태마다 다름(none 7 · single 8; measure-scheduled · measuring 은 하단 행동 영역의 기사님께 전화(이때 기사님 줄은 채팅만), schedule-confirmed 는 기사 줄 안 전화(medium), in-progress 는 취소 행 없음) — 위치는 항상 **하단 행동 영역** | 진행 · 기사님 · 일정 2×2 · 의뢰 내용 · 결제 내역 · 도움 행 | StepProgress · MasterCard · AmountRows |
| quote-checkout | 7 | `○○○원 결제하기` · 보조 `이번엔 진행하지 않을게요` (맨 위 큰 총액 = 정보, 조작 아님) | 실측 결과 · 추천 제품 · 옵션 · 금액 내역 · 환불 안내 | AmountRows · PayBar · SelectTile |
| completion-review | 5 | **collection — 같은 크기 두 버튼 (§8 예외)** · 후기 `후기 등록` | 사진 비교 · 체크리스트 + 두 버튼 / 별점 · 혜택 · 후기 | PhotoCompare · StarRating · SelectTile |
| home | 6 | 진행 중 주문 카드 버튼(주문 있음) · 가격 알아보기(주문 없음) — 탭 화면이라 카드 안 | 주문 카드 · 가격 알아보기 · 도어 3×3 · 사례 2열 · 신뢰 | BottomTabBar |
| my-orders | 6 | 줄마다 열기(collection) · 비면 가격 알아보기 | 주문 줄 카드(머리 · 몸 · 발) | BottomTabBar |
| issue-result | 8 | 상태마다 다름(재방문 · 보상 · 이의 신청 · 고객센터) | 단계 · OPK 판단 · 요약 | StageProgress · SelectTile |
| as-request | 6 | `접수하기`(무상 · 유상 안내가 바로 위) | 사유 · 내용 · 사진 · 희망 일시 | StageProgress |
| chat | 6 | `보내기`(입력 바) · closed 는 고객센터 문의 | 주문 상태 카드 · 대화 | ChatBubble |
| masked-call | 4 | `전화 걸기` · out-of-hours 는 채팅 | 기사님 카드 | — |
| my | 4 | 줄마다 이동(collection) · 로그인 | 프로필 · 지갑 요약 · 메뉴 3묶음 | BottomTabBar |
| profile-edit | 4 | `저장` · 재인증 `확인` | 입력 행 | — |
| notification-settings | 4 | 토글(collection) | 토글 행 카드 | — |
| wallet | 6 | `충전하기` · 시트 안 충전 | 잔액 · 내역 · 충전 시트 | — |
| deposit | 6 | 줄마다 내역 시트(collection) · empty 는 내 주문 | 합계 · 주문별 행 | — |
| withdraw | 5 | `탈퇴하기`(확인창) · blocked 는 진행 중 주문 보기 | 경고 · 사유 · 환불 계좌 | — |

## 11. 날짜 · 줄바꿈 규칙

- 견적 기한 = 견적 도착일 + 7일 (PRD). 시안 데이터: 실측 11월 4일(수) → 견적 도착 11월 5일(목) → 기한 11월 12일(목). 견적 도착일은 주문 상세 일정과 견적 결제 안내에 보인다 (pv-08). | `prd` · `ui-detail:I`
- 코드 속 강제 줄바꿈(`<br />`)을 쓰지 않는다. 줄은 `word-break: keep-all` + `text-wrap: balance` 가 정한다 (pv-06). | `ui-detail:G`
- 2×2 일정 칸은 네 칸 모두 같은 짜임이다: 라벨 → 날짜 한 줄(굵게) → 보조 한 줄. 정해지지 않은 칸(`시공` 등)만 값 `미정`을 보통 굵기 보조색으로 둬 확정된 날짜와 구분한다 (pv-10). 칸 안에서 가운뎃점으로 줄이 꺾이게 하지 않는다 (pv-09 일반화). | `ui-detail:G`

## 12. 토스 원칙 근거 (ref:toss 직접 확인: 013 · 034 · 037 · 038 · 041 · 042 · 043 · 052 · 054)

연회색 바탕 + 테두리 없는 큰 둥근 흰 카드 · 가운데 큰 금액(052 · 034) · 크고 굵은 문장형 제목(한 화면 한 질문) · 금액 크게, 보조 정보 약하게 · 하단 고정 전체 폭 단일 CTA · 위가 둥근 바텀시트 · 선택지는 면 타일. 토스 파랑 · 로고 · 아이콘은 복제하지 않고 색은 OPK 진녹만 쓴다 (`src/styles/brand.css` 의 `--op-brand-*`).

## 13. 반응형 범위 (사용자 결정 — 최소 폭 360)

지원 범위는 **360~430px**(최소 360 · 기준 390 · 최대 430 iPhone Pro Max 급)이다. 320 이하용 축소 · 1열 전환 규칙은 만들지 않는다. config.json 의 기준 화면(390×844)은 바꾸지 않는다.

| 항목 | 360 (최소) | 390 (기준) | 430 (최대) | 430 초과 (큰 폰 · 접는 폰 · 태블릿 · 웹) |
|---|---|---|---|---|
| 콘텐츠 폭 | 유동 100% | 유동 100% | 유동 100% | **최대 480 가운데 정렬** (`max-width: 480px; margin: 0 auto`) |
| 하단 고정 CTA · 바텀시트 폭 | 콘텐츠와 같은 폭 | 같음 | 같음 | 콘텐츠와 같은 폭 480 (화면 전체 폭으로 늘리지 않는다) |
| 좌우 여백 | 카드 바깥 `--seed-dimension-x4` · 카드 안쪽 `--seed-dimension-x5` · 상단 블록 `--seed-dimension-x6` | 같음 | 같음 | 같음 |
| 큰 총액 `t13` | 숫자 한 줄 유지 — SEED `t13` 은 유동 글자 크기(rem 기반 clamp)라 폭에 맞춰 줄고 `max-width: 100%` 로 넘침을 막는다 | 같음 | 같음 | 같음 |
| 큰 제목 `t10` | 두 줄까지 · `text-wrap: balance` · 한 글자 꺾임 금지 | 같음 | 같음 | 같음 |
| 2열 선택 타일 · 2×2 일정 칸 · 3열 옵션 타일 | 2열 · 2열 · 3열 유지 (칸 안 글은 줄 수만 늘고 폭은 넘지 않는다. 2열 타일 높이는 같은 줄 칸끼리 맞춘다) | 같음 | 같음 | 폭은 480 에서 멈춤 |
| 나란한 버튼 줄(전화 · 채팅) | 2열 유지 | 같음 | 같음 | 같음 |
| 선택 타일 아이콘 | 고정 칸 72(큰 타일 · 모르겠어요 가로형 모두) — 줄지 않는다 · 도어 그리드 칸 56 · 메뉴 줄 40 | 같음 | 같음 | 같음 |

| 규칙 | 근거 |
|---|---|
| 레이아웃은 360~430px 폭에서 **넘침 · 가로 스크롤 · 한 글자 꺾임 · 찌그러짐 없이** 유지한다. 폭은 고정값이 아니라 유동(`100%` · `1fr`)으로 두고, 큰 숫자 · 큰 제목은 SEED 유동 글자 크기와 `max-width: 100%` · `text-wrap: balance` 로 폭에 맞춰 줄인다. 한국어는 `word-break: keep-all` | `ui-detail:G` · `prd` §2 · 사용자 결정 |
| 줄바꿈이 구분 기호(› · 가운뎃점 · 괄호)에서 나지 않게 한다 — 묶음 단위로 끊거나 보조 줄로 뗀다 | `ui-detail:G` (pv-09 · pv-10 · pv-11) |
| 확인 방법: 구현 시 360 · 390 · 430 · (480 초과 한 폭)에서 `scrollWidth ≤ 창 폭`, 화면 밖으로 나간 요소 0 | `usability:견고성` |

## 14. 시각 요소 — 3D 아이콘 (Codex 판 · 선택 타일 공통 규칙)

| 규칙 | 값 | 근거 |
|---|---|---|
| 도어 종류 선택지(8종 + 모르겠어요)에 3D 도어 아이콘 9종을 쓴다. **출처 `public/assets/3d-icon-gpt/doors/`**(256px 투명 PNG, Codex 생성 판 — 열리는 방식이 보이는 그림). 예전 경로 `public/assets/3d-blender/door-types/` 와 시안 사본 `src/preview/assets/door/` 는 쓰지 않는다 | — | 사용자 요청 · asset-manifest v2 |
| 선택지 순서 = content.json `option.door-type.*` 키 순서: perfect-sliding · two-sliding(=`double-sliding.png`) · double-sliding(=`bi-parting-sliding.png`) · pocket · hanger(=`hanger-hidden.png`) · folding · pivot(=`center-pivot.png`) · swing, 마지막 `모르겠어요` = `unknown.png` | — | content.json · 사용자 요청 |
| 투명 배경 PNG 만 쓴다. 아이콘에 면 · 테두리 · 그림자를 덧대지 않는다 (선택 상태는 타일의 면 색으로). 장식이므로 `alt=""` | — | `ui-detail:H` |
| **아이콘 칸 규칙 (폐기 · 신설, 사용자 피드백)**: **아이콘별 왼쪽 보정(`margin-left: -{px}` · pv-16 보정표)은 폐기한다.** 코디네이터가 PNG 자체를 같은 정사각 캔버스 · 같은 시각 크기로 정규화해 `3d-icon-gpt/doors` 에 덮어쓴다. 구현은 PNG 를 그대로 쓰고 코드에서 아이콘마다 값을 달리하지 않는다 | — | `ui-detail:D` · 사용자 결정 |
| **선택 타일 안 배치 (2열 큰 타일)**: 타일 안쪽 여백 위 · 좌 · 우 모두 `--seed-dimension-x4`. 아이콘은 **고정 칸 72×72**(`calc(var(--seed-dimension-x16) + var(--seed-dimension-x2)); SEED 에 x18 토큰이 없어 x16 + x2`, `object-fit: contain`)에 넣는다. **칸의 왼쪽 끝 = 제목 글 시작선 = 타일 안쪽 왼쪽 선**(`--seed-dimension-x4`), **칸의 위 끝 = 타일 위에서 `--seed-dimension-x4`**(좌우 여백과 같은 값). 칸 아래 → 제목 간격 `--seed-dimension-x2_5`. 음수 여백 · 아이콘별 보정 금지 — 기준선은 하나(제목 선) | `--seed-dimension-x4` · `--seed-dimension-x16` · `--seed-dimension-x2` · `--seed-dimension-x2_5` | `ui-detail:D` · `law:근접의 법칙` |
| **라디오 자리**: 모든 칸(`모르겠어요` 포함)에서 **아이콘 칸의 위 끝과 같은 높이 선**(타일 위에서 `--seed-dimension-x4`)에 두고 **오른쪽 `--seed-dimension-x4`** 에 붙인다. 라디오 위 끝 = 아이콘 칸 위 끝(SEED 라디오 표시 점 위에 안쪽 여백 `--seed-dimension-x1_5` 가 있어 위치는 `top: x4 − x1_5` 로 잡는다 — 측정: 아이콘 칸 위 16 = 라디오 위 16, 360 · 390 · 430 같음) | `--seed-dimension-x4` | `ui-detail:D` |
| **`모르겠어요` 가로형 칸**: 전체 폭 · 같은 72 칸을 왼쪽(타일 안쪽 `--seed-dimension-x4`)에 두고, 제목은 칸 높이의 세로 가운데(설명이 없는 칸 규칙 pv-14), 라디오는 위 규칙의 같은 자리. 타일 높이 = 72 + 위아래 `--seed-dimension-x4` | `--seed-dimension-x4` | `ui-detail:D` · pv-14 |
| **같은 규칙을 모든 아이콘 선택 타일에 적용한다**: 설치할 곳 4종(`place-entrance-living` · `place-living-kitchen` · `place-dressroom` · `place-other`) · 기존 문 2종(`existing-yes` · `existing-no`) — 경로 `public/assets/3d-icon-gpt/`(바로 아래) — 도 같은 72 칸 · 같은 여백 · 같은 라디오 자리다. 새 화면의 아이콘 칸(마이 메뉴 줄 · 지갑 카드 · 머리글 타일 · 도어 그리드 등)도 §16.11 의 크기 단계에서 **같은 방식**(정사각 칸 · contain · 칸 왼쪽 끝 = 그 줄 글 시작선 · 보정 없음)으로 놓는다 | — | 사용자 결정 |
| **아이콘 칸 크기 단계(전 앱 공통)**: 72(선택 타일) · 64(`--seed-dimension-x16` 머리글 타일 · 시트 머리) · 56(`--seed-dimension-x14` 도어 그리드 칸) · 48(`--seed-dimension-x12` 주문 카드 상태 아이콘) · 40(`--seed-dimension-x10` 메뉴 줄 · 카드 제목 옆). 칸마다 정사각, 가운데 정렬하는 머리글은 칸 가운데 | `--seed-dimension-x16` · `--seed-dimension-x14` · `--seed-dimension-x12` · `--seed-dimension-x10` | `custom-spec` |
| **큰 단계 96 추가 (ui-12 · §20.3)**: 본문이 이어지지 않는 예외 · 빈 · logged-out 머리글의 3D 아이콘 칸 = **96**(`calc(var(--seed-dimension-x16) * 1.5)` — SEED 에 x24 토큰이 없어 x16 의 1.5배). 정사각 · contain · 가운데 · 면 없음. 크기 단계는 이제 96 · 72 · 64 · 56 · 48 · 40 | `--seed-dimension-x16` | `ui-detail:M` · `ui-12` |
| **아이콘 PNG 보이는 크기 기준값 (rv-62, 코디네이터가 PNG 를 다시 자를 때의 기준)**: 정사각 캔버스 256 · 투명 배경. **몸체(알파 > 16)의 큰 변(가로 · 세로 중 큰 쪽) = 224**(캔버스의 87.5%), 몸체는 캔버스 **정가운데**(상하좌우 같은 여백 — 큰 변 쪽 여백 16, 작은 변 쪽은 16 이상). 모든 아이콘(도어 9종 · 설치할 곳 4 · 기존 문 2 · status · 메뉴 · 머리글)이 같은 값이다. 그림자는 몸체 큰 변에 포함해 센다. 이렇게 하면 같은 칸(72 · 64 · 56 · 48 · 40)에서 큰 변이 칸의 87.5% 로 같아져 **보이는 크기가 같다**(72 칸 63 · 56 칸 49). 코드에서 `transform` · 음수 여백 · 아이콘별 `width` 로 보정하지 않는다. 확인 = 정규화 뒤 PNG 를 다시 측정해 (a) 큰 변 224 ± 2 (b) 가로 · 세로 중심이 128 ± 2 인지 본다. **알려진 한계**: 몸체가 좁고 높은 아이콘(피벗 · 2연동 · 여닫이)은 가운데 맞춤이라 몸체 왼쪽 끝이 칸 왼쪽 끝보다 안쪽에서 시작한다 — 칸 기준선(칸 왼쪽 끝 = 제목 시작선)은 지키고, 몸체 왼쪽 끝 맞춤은 요구하지 않는다(가운데 정렬 머리글 · 도어 그리드에서 어긋나기 때문). 이 한계가 거슬리면 사용자 결정 | — | `ui-detail:D` · `ui-detail:M` · rv-62 |
| **시트 안 선택 타일 면 (rv-56)**: 타일의 **미선택 면은 놓인 바탕과 달라야** 한다. 연회색 바탕(`--seed-color-bg-layer-basement`) 위에서는 흰 면 `--seed-color-bg-layer-default`, **흰 시트(`BottomSheet` · 흰 카드) 안에서는 연회색 면 `--seed-color-bg-neutral-weak`**. 선택됨(`bg-brand-weak` + `stroke-brand-solid` 2px)은 어디서나 같다. 대상: `revisit-slot-sheet` 의 2열 일정 타일(`slot-tile`) 외에 시트 · 흰 카드 안에 놓이는 모든 `SelectTile` · 타일형 `RadioGroup` 행. 선택 타일 부품은 `surface` prop(on-basement · on-sheet)으로 면을 받는다(custom-registry) | `--seed-color-bg-neutral-weak` · `--seed-color-bg-layer-default` · `--seed-color-bg-brand-weak` · `--seed-color-stroke-brand-solid` | `ui-detail:H` · `ui-detail:L` · rv-56 |
| **`모르겠어요` 아이콘 (pv-13)**: `unknown.png`(도어 프레임 + 진녹 물음표, Codex 판)를 그대로 쓰고 카드 면 · 테두리 · 그림자를 덧대거나 다른 아이콘으로 바꾸지 않는다 | `public/assets/3d-icon-gpt/doors/unknown.png` | `ui-detail:L` · pv-13 |
| **측정 기록 (참고 — 보정에 쓰지 않는다)**: 256 캔버스 · PNG 알파 투명도 > 16 기준 · 2026-11-06. 몸체 여백(왼쪽 = 오른쪽 · 위 = 아래)은 `bi-parting-sliding` 12 · 35, `center-pivot` 21 · 12, `double-sliding` 17 · 12, `folding` 12 · 26, `hanger-hidden` 19 · 12, `perfect-sliding` 12 · 16, `pocket` 12 · 16, `swing` 28 · 12, `unknown` 33 · 12. 모든 파일이 상하좌우 최소 12(4.7%)는 비워 두었지만 몸체 가로 폭이 144~232 로 달라 시각 크기가 다르다 → 정규화(같은 시각 크기) 후 다시 측정해 "가로 · 세로 중 큰 쪽이 같은 값"인지 확인한다 | — | pv-16 대체 |
| **설명이 없는 칸의 세로 정렬 (pv-14)**: 제목 아래 설명이 없는 가로형 칸은 제목을 아이콘 칸 · 라디오와 같은 세로 가운데에 둔다 | — | `ui-detail:D` · `law:근접의 법칙` · pv-14 |
| **(폐기 — §20.11 이 우선)** 예전 규칙 "보충 줄 없는 타일은 빈 줄을 두지 않고 · 짝 칸에만 빈 자리"(pv-15 · pv-21)는 **8칸 모두 같은 구성 · 같은 높이 · 같은 시작선**(§20.11)으로 바뀌었다. 설명 `t4` 의 `text-wrap: balance` · `keep-all`(pv-22)은 그대로 | `--seed-font-size-t4` · `--seed-color-fg-neutral-muted` | `ui-detail:B` · `ui-detail:G` · §20.11 |
| SEED 매핑: `ImageFrame`(ratio 1:1, src 위 파일) 안에 `SelectTile` 이 담는다 (seed-map `door-type-icon` · `option-tiles` · `dont-know`). `SelectTile` 만 Custom(등록부) | — | SEED 우선 |
| 동의 체크박스는 SEED `Checkbox` + `Checkbox.Indicator checked={<svg>}` — 상자 안 가운데에 놓이는 아이콘으로 | — | pv-12 |

## 15. 사진 — 기사님 프로필 (MasterCard 아바타, 사용자 결정)

| 규칙 | 값 | 근거 |
|---|---|---|
| 기사님 카드(`MasterCard`)의 아바타는 이니셜 원이 아니라 **프로필 사진**이다. 지금 사진은 가안(Unsplash 사진)이고 실제 기사님 프로필이 생기면 사진 주소만 바꾼다(규칙 변경 없음). 가안 사진의 출처는 빌더가 `asset-manifest.md` 에 적는다 | — | 사용자 결정 |
| 부품: SEED `Avatar`(`Avatar.Root` · `Avatar.Image` · `Avatar.Fallback`). 크기 **48**(`Avatar size=48`) 한 가지, 모든 상태 같은 크기. 모양 **원**(SEED Avatar 기본 · `--seed-radius-full`). 사진은 정사각 · `object-fit: cover`, 얼굴이 가운데에 오게 잘라 쓴다. 이름 줄과 간격 `--seed-dimension-x4` | `--seed-radius-full` · `--seed-dimension-x4` | `ds-spec` · `custom-spec` |
| 대체 텍스트: 의미 있는 사진이라 `alt` 를 둔다 — 문구 키 `common.order.master.avatar-alt`(예: `{name} 기사님 프로필 사진`). 이름이 바로 옆에 있어도 `alt=""` 로 두지 않는다(코드 속 한글 직접 쓰기 금지, content 키 사용) | — | `usability:접근성` · `writing:원칙8` |
| 사진이 없거나 못 불러올 때: `Avatar.Fallback` 으로 **이니셜 원**(이름 첫 글자)으로 돌아간다. 같은 48 원이라 줄 높이 · 이름 위치가 변하지 않는다. 면 · 글자는 SEED Avatar 기본값 | — | `custom-spec` |

## 16. 새 화면 12개 적용 규칙 (PRD v2 소비자 앱 — 시각 방향은 §0~§15 그대로)

> 새 화면도 **B안 그대로**다: 연회색 바탕 + 흰 둥근 카드(선 없음) · 진녹만 · 글자 단계 t10/t7/t6/t5/t4 · 하단 행동 영역 · §8 · §13 반응형 · §14 3D 아이콘. 다른 앱의 색 · 카드 모양 · 아이콘 스타일은 따르지 않는다 — 레퍼런스(analysis v2 패턴 ux-16~31 · vis-09~11 · cmp-13~23)는 **구조 근거**로만 쓴다. 새 Custom 은 3개(`BottomTabBar` · `ChatBubble` · `StageProgress`)뿐이고 나머지는 SEED 조합이다.

### 16.1 탭 화면 (home · my-orders · my) 과 하단 탭

| 규칙 | 값 | 근거 |
|---|---|---|
| 하단 탭은 Custom `BottomTabBar` 하나: 홈 · 내 주문 · 마이 3칸, **라벨 항상 표시**, 현재 칸 = 진녹(아이콘 · 라벨 굵게), 나머지 보조색. 탭 화면 3개(와 그 모든 상태, error · loading · logged-out 포함)에서만 보이고 그 밖의 화면에는 없다 | `--seed-color-fg-brand-contrast` · `--seed-color-fg-neutral-muted` · `--seed-font-size-t3` · `--seed-dimension-x14` | `ref:soomgo` · `ref:karrot` · cmp-13 |
| 탭 바는 **하단 행동 영역 자리를 대신**한다(같은 면 · 위 모서리 `--seed-radius-r6` · 안전 영역 포함). 둘을 겹쳐 쌓지 않는다 → **탭 화면의 주 버튼은 본문 카드 안 `ActionButton brandSolid size="large"` 전체 폭**(카드 안쪽 폭)이다. 한 화면에 `brandSolid` 는 하나(§8) | `--seed-color-bg-layer-default` · `--seed-radius-r6` | `ui-detail:F` · `ui-detail:L` |
| 내 주문 칸의 할 일 숫자 배지는 SEED `NotificationBadge`(0 이면 안 보임). 색만이 아니라 숫자로. **면은 주황 `--seed-color-bg-brand-solid` + 흰 숫자 4.55:1**(§20.21.4 「탭 숫자 = 주황」 — 현재 칸 그린과 구분, LQ-063 사용자 결정 2026-11-24 · 옛 critical 폐기) | `--seed-color-bg-brand-solid` | cmp-13 |
| 탭 바 아이콘은 단색 선 SVG(24) — 3D 아이콘은 쓰지 않는다(작아서 읽히지 않음) | — | `ui-detail:H` |
| 탭 화면 앱 바: 뒤로 가기 없음 · 높이 `--seed-dimension-x14` · 연회색 · 가운데 탭 제목 `t6` 굵게(§1 탭 첫 화면 예외). home 은 제목 자리에 OPK 로고, my-orders · my 는 글자 제목(`tab-title`). my-orders 의 본문 큰 제목은 없앤다 — 「진행 중 / 끝난 주문」 탭이 앱 바 바로 아래 | `--seed-dimension-x14` · `--seed-font-size-t6` | 사용자 결정(라운드 18) |

### 16.2 홈 (home)

| 규칙 | 값 | 근거 |
|---|---|---|
| **순서**: 진행 중 주문 카드 → 가격 알아보기 카드 → 도어 종류(3×3 그리드) → 시공 사례(2열) → 신뢰 카드. 주문이 없으면(`no-order` · `logged-out`) 첫 카드가 가격 알아보기 카드이고 그 안 버튼이 **주 버튼**(`brandSolid`), 주문이 있으면 주문 카드 버튼이 주 버튼이고 가격 알아보기는 보조(`neutralWeak large`) | — | `prd` · ux-16 · `ui-detail:F` |
| **주문 카드**(`order-card`, 흰 카드 `r6`): 왼쪽 상태 아이콘 칸 48(`--seed-dimension-x12`) · 오른쪽 상태 문장 `t6` 굵게(1순위) → 날짜 · 기사 이름 `t4` 보조색 **(가운뎃점으로 잇지 않고 줄을 나눈다: 기한 한 줄 · 기사님 한 줄 — pv-19)** → 아래 전체 폭 주 버튼(주문 상세 상태 카드와 같은 문구). 주 버튼이 없는 상태는 카드 전체를 눌러 주문 상세(버튼 없음, 오른쪽 끝 `›`). 주문 상세와 **같은 상태 문장 · 같은 버튼 문구**를 쓴다(문구 키 재사용) | `--seed-font-size-t6` · `--seed-font-size-t4` · `--seed-dimension-x12` | ux-16 · vis-09 · cmp-01 |
| `multiple`: 카드를 가로로 넘긴다. 카드 폭 = 콘텐츠 폭 − `--seed-dimension-x8`(다음 카드 `--seed-dimension-x4` 가 보임), 카드 사이 `--seed-dimension-x3`. 카드마다 같은 모양 · 같은 버튼 규칙 | `--seed-dimension-x8` · `--seed-dimension-x3` | `usability:변화제시성` |
| **도어 종류 그리드**: 3열 × 3행 = 9칸(8종 + `모르겠어요`, 칸 폭 유동 · 사이 `--seed-dimension-x2`). 칸 = 흰 카드(`r4`) · 안쪽 `--seed-dimension-x3` · 3D 아이콘 칸 56 가운데 + 이름 `t4`(**의뢰 화면 타일 제목과 같은 이름** — 괄호 보충만 뗀다: 퍼펙트 슬라이딩 · 2연동 슬라이딩 · 양개 슬라이딩 · 포켓 · 행거 · 폴딩 · 피벗 · 여닫이 · 모르겠어요. **이름 칸은 항상 두 줄 높이로 고정**한다 — `min-height: calc(1.35em * 2)` · 줄 높이 1.35 · 위 정렬(아이콘 ↔ 이름 `--seed-dimension-x2` 고정, 한 줄 이름도 같은 시작선) · `keep-all` · `text-wrap: balance` · 글자 크기는 줄이지 않는다. 360 에서 「퍼펙트 슬라이딩」 만 두 줄로 꺾여도 9칸 높이가 같다(pv-27, 측정: 360 · 390 · 430 모두 칸 높이 125.8). **한 줄 이름은 두 줄 높이 칸 안에서 세로 가운데**(pv-28 — 아래 빈 줄이 남아 묶음이 위로 쏠려 보이던 것을 닫음. P4 실제 앱 `src/screens/home` 에 반영 완료, 시안 `new.css .tn-door__label` 도 같게 맞춤). pv-25). 눌러서 **그 종류를 고른 채** 실측 의뢰 다음 단계로 간다. 선택 상태가 없는 이동 칸이므로 `SelectTile` 이 아니라 SEED `Box`(누르는 요소) | `--seed-dimension-x14` · `--seed-radius-r4` · `--seed-font-size-t4` | ux-17 · cmp-23 |
| **시공 사례**: 2열(사이 `--seed-dimension-x2`) · 카드 = 사진 1장(`ImageFrame` 정사각 `r3`) + 아래 도어 종류 · 지역 2줄(`t5` 중간 · `t4` 보조색, 가격 없음). 공개 동의한 후기만. 불러오는 중에는 같은 크기 `Skeleton` 으로 자리를 지켜 피드가 밀리지 않게 한다 | `--seed-radius-r3` · `--seed-font-size-t5` · `--seed-font-size-t4` | ux-18 |
| **신뢰 카드**: 3D 아이콘 `home-trust` 64 + 제목 `t7` 굵게 + 한 줄 사실 3개(`t5`, PRD 값만 — 지어낸 숫자 금지) | `--seed-font-size-t7` · `--seed-font-size-t5` | ux-19 |
| 섹션 제목(`도어 종류` · `시공 사례`)은 카드가 아니라 연회색 바탕 위 왼쪽 `t7` 굵게(좌우 `--seed-dimension-x5` 로 카드 안쪽 시작선과 맞춤), 제목 ↔ 내용 `--seed-dimension-x3`, 섹션 사이 `--seed-dimension-x8` | `--seed-font-size-t7` · `--seed-dimension-x8` | `ui-detail:B` · `ui-detail:C` |

### 16.3 내 주문 (my-orders) 과 주문 줄

| 규칙 | 값 | 근거 |
|---|---|---|
| 맨 위 SEED `Tabs`(진행 중 / 끝난), 선택 탭 = 진녹 글자 굵게 + 진녹 밑줄, **비선택 탭 글자는 `--seed-color-fg-neutral-muted`**(§20.2, ui-05). 탭 아래 주문 줄 카드를 카드 사이 `--seed-dimension-x3` 로 쌓는다 | `--seed-color-fg-brand-contrast` · `--seed-color-bg-brand-solid` | ux-21 · cmp-07 |
| **주문 줄 카드**(흰 `r6`): 머리 = 진행 중은 상태 문장 `t6` 굵게(1순위), **끝난 줄은 도어 종류 + 날짜가 첫 줄이고 상태 라벨(`Badge neutral weak`)은 한 단계 낮게** → **머리 오른쪽 `›` 는 할 일 버튼이 있는 카드도 같은 자리에 둔다(pv-26)** → 몸 = 도어 사진 56(`ImageFrame` `r3`) + 이름 `t5` 중간 + 다음 일정 `t4` 보조색 → 발 = **할 일이 있을 때만 보조 버튼 1개**(`neutralWeak medium`, 줄을 누르면 주문 상세). 같은 무게 버튼을 여러 개 두지 않는다 | `--seed-font-size-t6` · `--seed-font-size-t5` · `--seed-font-size-t4` · `--seed-radius-r3` | ux-20 · cmp-14 · vis-11 |
| 끝난 주문의 상태(시공 완료 · 실측 종료 · 취소)는 라벨 **글자**로 구분하고 색만으로 구분하지 않는다 | — | ux-21 · `usability:접근성` |
| 진행 중 주문이 없고 끝난 주문만 있는 사람의 진행 중 탭: 흰 카드 안 안내 한 줄(`t5`) + 카드 안 `brandSolid large` 전체 폭 | — | ux-25 |

### 16.4 단계 표시 (문제 접수 결과 · A/S) — `StageProgress`

| 규칙 | 값 | 근거 |
|---|---|---|
| 문제 접수(접수 → 확인 중 → 결과 → 완료)와 A/S(접수 / 배정 / 방문 예정 / 완료)는 Custom `StageProgress`: 막대 4칸 한 묶음. 한 카드 안 **위 = 현재 단계 문장(`t7` 굵게), 아래 = 막대 + 단계 이름(`t4`)**. 지난 · 현재 단계 = 진녹 채움, 다음 = 대기색, 현재 이름만 굵게. 단계 이름과 상태 문장은 같은 말 | `--seed-color-bg-brand-solid` · `--seed-color-stroke-neutral-muted` · `--seed-font-size-t7` · `--seed-font-size-t4` · `--seed-dimension-x1_5` | ux-22 · cmp-15 |
| **issue-result 순서**: 앱 바 → 상태 머리글(3D 아이콘 64 → 큰 제목 `t10` → 보조 한 줄 `t6`) → 카드[단계] → (결과 상태) 카드[OPK 판단 · 재방문 일정 · 보상 · 반려 사유] → 카드[접수 내용 요약] → 자동 완료 기한 안내 `Callout warning` → 하단 행동 영역. **결과가 나오면 OPK 판단을 맨 위로**(카드[단계] 바로 위). 자동 완료 기한 멈춤 · 다시 흐름 안내는 `default` · `appeal` · `rejected` · `appeal-rejected` 에 둔다 | `--seed-font-size-t10` · `--seed-color-bg-warning-weak` | `prd` · ux-09 · ux-22 |
| 보상 금액은 카드 안 큰 숫자(`t9` 굵게) + 라벨 + 지급 방법. 이 화면의 1순위 큰 숫자(§3 2순위 수치) | `--seed-font-size-t9` · `--seed-font-weight-bold` | `ui-detail:I` |
| 재방문 일정 고르기: 2열 `SelectTile`(§4 선택됨 = 진녹) · 고른 뒤 맨 위에 `재방문 ○월 ○일`(`Badge brand weak`). 이의 신청 1회 사용 표시는 `Badge neutral outline`(정보 — 눌림 표현 없음) | `--seed-color-bg-brand-weak` · `--seed-color-stroke-neutral-weak` | ux-24 · `ui-detail:H` |
| **as-request**: 앱 바 → 머리글(as-repair 64 · `t10` · 보조) → 카드[사유 `RadioGroup` 5행 · 제출 뒤 일을 질문 제목 아래에] → 카드[내용 글 `TextField`] → 카드[사진 `AttachmentInput` — 빈 칸은 점선 + `+`, 1장 이상 필수] → 카드[희망 일시 `DatePicker` 최대 3개] → **무상 · 유상 안내(제출 버튼 바로 위, 카드 안 `Callout` — 무상 neutral · 유상 warning)** → 하단 행동 영역 [접수하기]. 사유 · 사진 전 버튼은 §4 비활성 모양 | `--seed-color-stroke-brand-solid` | ux-08 · ux-24 · cmp-16 · `prd` §4 |
| `as-request.status`: 단계 카드 + 접수 내용 카드(행: 사유 · 희망 일시, 사진 3열 썸네일 `r3`) — 읽기 전용, 버튼 없음. `submitted`: 머리글(celebrate 아이콘) + 다음 일 두 줄 카드 + [주문 상세로 돌아가기] | — | ux-09 |
| `order-detail.as-requested`: 시공 완료 카드 아래에 A/S 진행 카드(as-repair 40 + 카드 제목 + `StageProgress`) · [A/S 요청] 숨김 · 보조 [접수된 A/S 보기](`neutralWeak medium`) | `--seed-dimension-x10` | `usability:변화제시성` |

### 16.5 채팅 (chat) 과 안심번호 전화 (masked-call)

| 규칙 | 값 | 근거 |
|---|---|---|
| 채팅 순서: 앱 바(가운데 기사님 이름 `t6` 중간 — 이 화면에서만 제목을 쓴다) → **주문 상태 시스템 카드**(chat-bubble 아이콘 40 + 상태 문장 `t5` 중간 · 그 아래 기한 `t4` 보조색 두 줄(가운뎃점으로 잇지 않는다, pv-19) + 보조 `[주문 상세]` ghost medium) → 대화 → (경고 띠) → 입력 바. 대화 영역 바탕은 연회색 | `--seed-font-size-t6` · `--seed-font-size-t5` | ux-26 · cmp-21 |
| 말풍선은 Custom `ChatBubble`: 내 말 = 진녹 면 · 흰 글자 · 오른쪽 / 기사님 = 흰 면 · 본문색 · 왼쪽(위에 이름 `t4`) / 시스템 카드 = 흰 `r4` 폭 100% · 제목 `t5` 굵게 + 설명 `t4` + 버튼 1개. 시각 `t3` 보조색(같은 사람 연속 메시지는 마지막만) | `--seed-color-bg-brand-solid` · `--seed-color-fg-neutral-inverted` · `--seed-radius-r4` · `--seed-font-size-t5` · `--seed-font-size-t3` | cmp-21 |
| 입력 바: 하단 행동 영역과 같은 자리 · 같은 면 · 위 모서리 `r6`(SEED `TextField` + `ActionButton brandSolid medium` [보내기] — 라벨 글자 필수). 보내기가 입력창 옆 작은 버튼인 것은 §8 의 "전체 폭 주 버튼" 예외다(채팅의 관례 · 높이는 `--seed-dimension-x10` 이상). **입력이 비면 [보내기] 는 §4 비활성 주 버튼 모양**(`--seed-color-bg-disabled` + 1px `--seed-color-stroke-neutral-weak` + 글자 `--seed-color-fg-neutral-subtle`), 글을 쓰면 진녹으로 바뀐다(pv-23) | `--seed-color-bg-layer-default` · `--seed-radius-r6` · `--seed-dimension-x10` | `law:피츠의 법칙` · ref:soomgo |
| `number-warning`: 입력창 **바로 위** 띠 `Callout critical`(직접 연락 · 송금은 보호받을 수 없어요) · 보내기 잠금. `closed`: 입력 바 대신 하단 행동 영역에 닫힌 이유(`t5`) + [고객센터 문의] `brandSolid`. `empty`: 시스템 카드 안 empty-chat 64 + `t7` 제목 + 보조 한 줄 | `--seed-color-bg-neutral-weak` | `prd` · ux-25 |
| **masked-call**: 앱 바 → 머리글(masked-call 아이콘 64 → `t10` → 보조 `t6`) → 카드[기사님 Avatar 48 + 이름 · 안심번호 안내 한 줄(서로의 번호는 보이지 않아요) `t4`] → 하단 행동 영역 [전화 걸기]. `connecting`: 카드 아래 `ProgressCircle` + 보조 [취소](`neutralWeak medium`) — 주 버튼 없음. `out-of-hours`: 머리글 아이콘 expired · `Callout warning`(언제부터 가능) + [채팅으로 문의하기] 주 버튼 | `--seed-radius-full` · `--seed-dimension-x4` | ux-28 · ux-04 |

### 16.6 마이 (my) · 내 정보 · 알림 · 지갑 · 보증금 · 탈퇴

| 규칙 | 값 | 근거 |
|---|---|---|
| **마이 순서**(PRD): 프로필 카드(Avatar 56 왼쪽 + 이름 `t7` 굵게 + 휴대폰 `t4`) → 지갑 요약 카드(라벨 `t4` → 큰 금액 `t9` 굵게 → `›`) → 카드[내 정보 수정 · 알림 설정 · 품질보증금 **(줄 오른쪽 `›` 앞에 맡긴 합계 금액 `t5` 보조색 — 요약, pv-24)**] → 카드[고객센터 · 약관 · 정책] → 카드[로그아웃 · 탈퇴 — 맨 끝 일반 행] → 하단 탭 | `--seed-font-size-t7` · `--seed-font-size-t9` | ux-30 · cmp-19 |
| **메뉴 줄**(SEED `List` 줄 · 높이 `--seed-dimension-x14`): 왼쪽 3D 아이콘 칸 40(`--seed-dimension-x10`, 칸 왼쪽 끝 = 카드 안쪽 시작선) → 아이콘 ↔ 제목 `--seed-dimension-x3` → 제목 `t5` 중간 → 오른쪽 `›`(보조색). 줄 사이 위 구분선 `--seed-color-stroke-neutral-subtle`(§4). 로그아웃 · 탈퇴 줄은 아이콘 없이 제목만(별도 카드라 아이콘 칸만큼 들여쓰지 않고 카드 안쪽 시작선에 맞춘다), 탈퇴는 보조색 | `--seed-dimension-x14` · `--seed-dimension-x10` · `--seed-color-stroke-neutral-subtle` | cmp-18 · `ui-detail:D` |
| 로그아웃은 확인 `Dialog`(§7 되돌릴 수 없는 확인은 세로 쌓기: 위 [취소] `neutralWeak` · 아래 [로그아웃] `criticalSolid`). 탈퇴 줄은 탈퇴 화면으로 이동 | `--seed-radius-r4` | §7 · rv-47 |
| **설정 행**(알림 설정, 카드 안 `List` + SEED `Switch`): 제목 `t5` 중간 + 설명 한 줄 `t4` 보조색 + 오른쪽 스위치(진녹). 섹션: 주문 진행 알림 / 혜택 알림 · 야간 알림(시간 범위를 설명에 적음). **주문 진행 알림은 끌 수 없다(잠긴 행, rv-70)** — 스위치는 SEED `Switch` 의 `disabled` + 켜짐(`checked`)으로 그려 **다른 켜진 스위치(진녹)와 모양이 다르다**(SEED 비활성 켜짐 = 옅은 진녹 면 · 흐린 손잡이). 모양만 바꾸고 줄 높이 · 글자는 같다. 줄을 눌러도 꺼지지 않고 이유 토스트(줄 컨테이너 `onClick` · `aria-disabled="true"`, 이유 문장은 설명 한 줄이 이미 말하므로 토스트는 그대로). 켜고 끌 수 있는 행(혜택 · 이벤트 · 야간)은 줄 전체를 스위치 라벨로 감싸 줄 전체가 눌린다(§2 rv-65) | `--seed-color-bg-brand-solid` · `--seed-font-size-t5` · `--seed-font-size-t4` | ux-29 · cmp-18 |
| **내 정보 수정**: 카드 안 `TextField`(outline large) 행(이름 · 휴대폰 · 기본 주소 — **주소 칸도 같은 outline 모양**: 흰 면 · 1px `--seed-color-stroke-neutral-weak` · `--seed-radius-r3` · 높이 `--seed-dimension-x14`, 직접 만든 회색 버튼 금지. 값이 없을 때만 placeholder 자리(`--seed-color-fg-placeholder`)에 「주소 검색」, **값이 있을 때는 「주소 검색」 글자 없이 오른쪽 화살표만**(`Icon` `--seed-dimension-x5` · `--seed-color-fg-neutral-muted`)을 둬 주소 글이 360 에서도 한 줄에 들어가게 한다 — LQ-023 · §20.21.7-3), 값이 바뀔 때만 하단 행동 영역 [저장] 활성(§4 비활성 모양). 번호를 바꾸면 `reauth`: 머리글(sms 아이콘 64) + 인증번호 입력 · 타이머 `t3` · [재요청] ghost medium · [인증문자가 안 와요] 같은 화면 안 | `--seed-font-size-t3` | ux-11 · cmp-06 |
| **지갑(wallet)**: 앱 바 → 잔액 카드(wallet 아이콘 40 + 라벨 `t4` → 큰 금액 `t9` 굵게 → 충전금 · 환불금 두 행 `t5`) → 하단 행동 영역 [충전하기] `brandSolid large`(이 화면의 주 버튼 · wallet 은 탭 화면이 아니라 하단 행동 영역을 쓴다) → 카드[내역 — 칩 필터(전체 · 충전 · 결제 사용 · 환불 입금) + 행]. **내역 행**: 왼쪽 날짜 · 종류 `t4` 보조색 / 오른쪽 금액 `t5` 굵게 + **부호(+ / −)와 종류 라벨을 함께**(색만으로 구분 금지) | `--seed-font-size-t9` · `--seed-font-size-t5` · `--seed-font-size-t4` | ux-31 · vis-10 · cmp-19 · cmp-20 |
| **충전 시트**(`charge-sheet`, `BottomSheet`): 머리 wallet-charge 64 → 제목(질문형) → 1만 원 단위 `Chip`(선택 = 진녹, 부족 금액 이상 가장 작은 금액을 미리 선택) → 금액 `TextField` → [충전하기] 시트의 유일한 주 버튼. `charging`: 버튼 잠금(비활성 모양) + `ProgressCircle` + 한 줄. `charge-error`: 머리 아이콘 pay-fail · 실패 이유 + `잔액은 그대로예요` `Callout critical` + [다시 시도] | `--seed-color-bg-brand-weak` | `usability:오류회복성` · §7 |
| **지갑 잔액 부족**(`measure-payment` · `quote-checkout` 의 `wallet-insufficient`): 맨 위 `Callout warning`(**부족 금액 · 할 일(충전)만** — rv-71: 같은 정보를 한 화면에서 두 번 이상 강조하지 않는다. 기한 · 남은 시간은 **한 곳**에서만 말한다: `quote-checkout` 은 총액 아래 기한 알약(`deadline-callout`) 한 곳 — Callout 에 기한 문장 없음 · 결제 수단 카드 끝 `quote-deadline-note` 줄 없음(wallet-insufficient 에서 이 줄은 그리지 않는다) · `measure-payment` 는 이 Callout 이 남은 시간(자동 취소 30분)을 말하는 유일한 곳) → 결제 수단 카드(라디오 · 잔액 · **부족 금액 줄: `fg-critical` 글자 + `부족` 라벨 + `−` 부호**) → 하단 행동 영역 **[지갑 충전하기] `brandSolid`(주 행동)**, 결제 버튼은 그 아래에 같은 크기 회색 비활성 모양(§4)으로 세로로 쌓는다(두 버튼 사이 `--seed-dimension-x2`, 주 버튼은 위 하나). 충전 시트는 부족 금액 이상 가장 작은 1만 원 단위를 미리 고른다 | `--seed-color-fg-critical` · `--seed-color-bg-warning-weak` | `law:작업 기억` · ux-04 |
| **품질보증금(deposit)**: 합계 카드(`deposit-summary-card` — §20.5 ui-08 `WalletBalanceCard` 와 같은 배치: my-deposit 아이콘 40 왼쪽 → 오른쪽 `--seed-dimension-x3` 에 라벨 `t4` 보조색 → 큰 금액 `t9` 굵게 한 시작선, LQ-012) → 카드[주문별 행: 왼쪽 도어 종류 · 지급 예정일 / 오른쪽 맡긴 금액 `t5` 굵게 + 상태 라벨 `Badge`(보관 중 · 지급됨 · 보상에 사용) — 글자로 구분]. 행을 누르면 내역 `BottomSheet` | `--seed-font-size-t9` | cmp-19 · cmp-20 · vis-10 |
| **탈퇴(withdraw)**: 머리글(withdraw-wave 64 · `t10` 제목) → 카드[사라지는 것 · 남는 것 문장 목록 `t5`] → 카드[사유 `RadioGroup`(선택 입력)] → 하단 행동 영역 [탈퇴하기] `criticalSolid large` → 확인 `Dialog`(세로 쌓기: [취소] `neutralWeak` 위 · [탈퇴하기] `criticalSolid` 아래, 되돌릴 수 없음). `blocked`: `Callout warning`(몇 개의 주문이 진행 중) + 주 버튼 [진행 중 주문 보기] `brandSolid` + 회색 비활성 [탈퇴하기]. `refund-account`: 환불 금액 카드(`t9` 굵게) + `Select`(은행) + 계좌 `TextField` + [환불 계좌 저장하고 탈퇴] | `--seed-color-bg-critical-solid` | `prd` · cmp-18 · §7 |

### 16.7 공통 상태 패턴 (새 화면)

| 상태 | 표현 | 근거 |
|---|---|---|
| empty (my-orders · wallet · deposit · chat) | 가운데 머리글: **3D 아이콘 96**(§20.3 · 칸 크기 96 — chat.empty 는 시스템 카드 안이라 64)(empty-orders · empty-history · empty-chat) → `t10` 굵게 제목(무슨 일) → 보조 한 줄 `t6`(할 일) → 그 행동 버튼(`brandSolid large` — 탭 화면은 본문 안, 그 밖은 하단 행동 영역). 버튼 없는 빈 상태 금지 | ux-13 · ux-25 |
| logged-out (home · my-orders · my) | 3D 아이콘 `my-profile` 64 + 소개 · 로그인 안내 + 로그인 `brandSolid`(home 은 로그인 없이 가격 알아보기가 주 행동, 로그인은 `ghost medium`) | `prd` · llm-inferred |
| loading | §7 `Skeleton`(카드 모양 `r6`) — 줄 자리를 유지. 탭 화면은 탭 바를 그대로 둔다 | §7 · `ui-detail:E` |
| error | §7 · §1 예외 화면 구성 그대로(아이콘 network-error 96 · `t10` · `Callout critical` 할 일 · [다시 시도]). 탭 화면은 버튼을 본문 안에 두고 탭 바는 유지 | §7 · rv-37 |

### 16.8 3D 아이콘 배치표 (Codex 판 · 사용자 요청: 화면 · 상태별)

크기는 §14 칸(72 · 64 · 56 · 48 · 40). 파일 경로 `public/assets/3d-icon-gpt/`. 모두 장식(`alt=""`).

| 화면 · 상태 | 파일 | 칸 | 자리 |
|---|---|---|---|
| home 전 상태 | `doors/*.png` 9종 | 56 | 도어 그리드 칸 위 가운데 |
| home.no-order · default · multiple · logged-out | `home-price.png` | 64 | 가격 알아보기 카드 제목 위 왼쪽(카드 안쪽 시작선) |
| home 전 상태(신뢰 카드) | `home-trust.png` | 64 | 신뢰 카드 제목 위 왼쪽 |
| home.default · multiple (주문 카드) | `status/{finding·payment·calendar·measuring·quote·production·install·confirm·celebrate·issue}.png` — 주문 상태에 맞는 것(order-detail 과 같은 표) | 48 | 카드 왼쪽 |
| my-orders.empty | `empty-orders.png` | 96 | 가운데 머리글 |
| my-orders · my `logged-out` | `my-profile.png` | 96 | 가운데 머리글 (home.logged-out 소개 카드는 `onboarding/login-hero.png` 64 — §20.1, ui-27) |
| order-detail.closed · cancelled | `status/closed-x.png`(회색 문틀 + 회색 엑스 — §20.1. 닫힌 택배 상자 `closed.png` 는 쓰지 않는다, rv-72). 취소 · 실측 종료 두 종류 모두 같은 아이콘, 구분은 상태 배지 · 제목 글자 | 64 | 상태 머리글 |
| 모든 error | `status/network-error.png`(분리된 문 손잡이) | 96 | 예외 머리글 |
| issue-result.default | `issue-received.png`(`3d-icon-gpt` 바로 아래 · 서류 + 진녹 체크 — 경고 삼각형 `status/issue.png` 는 `withdraw.blocked` 에만, ui-03) | 64 | 머리글 |
| issue-result.reviewing · appeal | `issue-reviewing.png` | 64 | 머리글 (같은 뜻 = 같은 아이콘) |
| issue-result.revisit | `issue-revisit.png` | 64 | 머리글 |
| issue-result.compensation | `issue-compensation.png` | 64 | 머리글 |
| issue-result.rejected · appeal-rejected | `issue-rejected.png` | 64 | 머리글 |
| as-request.default · out-of-warranty · status | `as-repair.png` | 64 | 머리글 |
| order-detail.as-requested | 머리글 `as-repair.png`(3d-icon-gpt 바로 아래 · `celebrate` 가 아님 — A/S 진행 중이라 완료 폭죽은 틀리다, rv-72) · A/S 진행 카드 제목 옆 `as-repair.png` | 머리글 64 · 카드 40 | 머리글 · 카드 제목 옆 |
| as-request.submitted · submitted-paid | `status/celebrate.png`(리본 + 체크 문) | 64 | 머리글 (완료 상태 = celebrate) |
| chat (주문 상태 카드) · chat.closed | `chat-bubble.png` | 40 · closed 64 | 시스템 카드 왼쪽 · closed 머리글 |
| chat.empty | `empty-chat.png` | 64 | 시스템 카드 머리 |
| masked-call.default · connecting | `masked-call.png` | 64 | 머리글 |
| masked-call.out-of-hours | `status/expired.png` | 64 | 머리글 |
| measure-request.out-of-area · out-of-area-applied | `status/out-of-area-green.png`(지도 + 노랑 핀 — 파랑 핀 `out-of-area.png` 는 쓰지 않는다, rv-72) | 96 | 예외 머리글 |
| my 메뉴 줄 | `my-profile` · `my-notification` · `my-deposit` · `my-support` · `my-terms` | 40 | 줄 왼쪽 |
| my 지갑 요약 · wallet 잔액 카드 | `my-wallet.png` | 40 | 카드 라벨 왼쪽 |
| profile-edit.default | `my-profile.png` | 64 | 머리글 |
| profile-edit.reauth | `status/sms.png` | 64 | 머리글 |
| notification-settings 전 상태 | `my-notification.png` | 64 | 머리글 |
| wallet charge-sheet (default · empty · charging) · measure-payment · quote-checkout `wallet-insufficient` 시트 | `wallet-charge.png` | 64 | 시트 머리 |
| wallet.charge-error | `status/pay-fail.png` | 64 | 시트 머리 |
| wallet.empty · deposit.empty | `empty-history.png` | 96 | 머리글 |
| deposit 합계 카드 | `my-deposit.png` | 40 | 카드 라벨 왼쪽 |
| withdraw.default | `withdraw-wave.png` | 64 | 머리글 |
| withdraw.blocked | `status/issue.png` | 64 | 머리글 |
| withdraw.refund-account | `my-wallet.png` | 64 | 머리글 |
| measure-request 선택 타일 | `doors/*.png` · `place-*.png` · `existing-*.png` | 72 | §14 타일 규칙 |

**order-detail 상태 → 머리글 아이콘 (rv-72, 뜻이 상태와 맞는 것만. 홈 주문 카드 48 · 내 주문 줄도 같은 표)**: `default` finding · `payment-pending` payment · `measure-scheduled` calendar · `measuring` measuring · `quote-ready` quote · `production` production · `schedule-confirmed` calendar · `in-progress` install · `confirm-pending` confirm · `done` celebrate · **`closed` closed-x(새)** · `unassigned-24h` expired · `issue-reported` **issue-received(접수 완료 — 서류 + 진녹 체크, 경고 삼각형 `issue` 아님, rv-100)** · **`as-requested` as-repair(3d-icon-gpt 바로 아래, status/ 아님)**. 지역 밖 핀은 **`out-of-area-green`(새)** — 아이콘 세트는 진녹 · 노랑 계열 한 가지이고 파랑 등 다른 색 계열 아이콘을 섞지 않는다. 새 아이콘 2종의 그림(2026-11-06 Codex 판 확정, §20.1 색 기준표): `closed-x` = 회색 문틀 + 회색 엑스 배지 · `out-of-area-green` = 지도 + 노랑 핀. 둘 다 같은 3D 플라스틱 통통한 질감 · 256 투명 PNG · §14 보이는 크기 기준값. 파일은 이미 들어와 있다.

**상태 아이콘 (Codex 판 18종 · 경로 확정)**: 기존 Blender 판 `public/assets/3d-blender/status-icons/` 의 상태 · 보조 아이콘을 Codex 로 다시 만들어 **같은 파일명**으로 `public/assets/3d-icon-gpt/status/` 에 넣는다 — `calendar` · `celebrate` · `closed` · `confirm` · `expired` · `finding` · `install` · `issue` · `measuring` · `network-error` · `out-of-area` · `pay-fail` · `payment` · `production` · `quote` · `recommend` · `sms` · `visit`(18종 — `done` 은 쓰지 않고 완료 상태는 `celebrate`; 파일은 이미 `3d-icon-gpt/status/` 에 있다). 설치할 곳 4 · 기존 문 2 는 이미 `3d-icon-gpt/` 바로 아래에 있다(status 아래로 옮기지 않는다). 빌더는 상태 아이콘 경로를 코드 한 곳(상수 하나)에 두고, 새 파일이 들어오기 전에는 그 상수가 기존 `3d-blender/status-icons/` 를 가리키다가 들어오면 `3d-icon-gpt/status/` 로 한 줄만 바꾼다(파일명이 같아 화면 코드는 그대로). 파일이 이미 들어와 있으므로 처음부터 `3d-icon-gpt/status/` 를 가리킨다. 이 한 줄을 build-log 에 남긴다.

## 17. 사진 사용 규칙 (홈 시공 사례 · 기사님 프로필 · 주문 줄)

| 규칙 | 값 | 근거 |
|---|---|---|
| **홈 시공 사례 사진 = 캡션의 도어 종류와 일치하는 사진만, 출처 `public/assets/photo/cases/`**(pv-18): `case-two-sliding`(2연동 슬라이딩 · 거실-주방) · `case-perfect-sliding`(퍼펙트 슬라이딩 · 거실-다이닝) · `case-swing`(여닫이 · 현관) · `case-folding`(폴딩 · 거실-발코니). 파일 → 종류 → 장면 표는 빌더가 build-log 에 남긴다. 종류가 사진으로 확인되지 않는 `photo/installed/*` 는 사례에 쓰지 않는다. 시공 전 · 실측 사진(`pair*-before` · `measure*`)과 고객 현장 사진도 쓰지 않는다. 한 카드 = 한 장, 카드마다 다른 사진(같은 사진 돌려쓰기 금지) · 정사각 `object-fit: cover` · 모서리 `--seed-radius-r3` · 사진 위에 글자 · 배지를 얹지 않는다 | `--seed-radius-r3` | asset-manifest · ux-18 |
| 사례 캡션은 2줄뿐(도어 종류 `t5` 중간 · 지역 · 공간 `t4` 보조색 — 사진 장면과 맞게, 한 줄 `nowrap`, 가격 없음). 후기 · 별점 · 기사 이름을 사진 아래에 더하지 않는다 | `--seed-font-size-t5` · `--seed-font-size-t4` | `prd` · ux-18 |
| **기사님 프로필 사진**(주문 카드 · 채팅 · 안심번호 전화 · 주문 상세 MasterCard): 지금은 Unsplash 가안이다. SEED `Avatar`(§15) — 크기 48(MasterCard · 채팅 상태 줄 · 안심번호 카드), 마이 프로필 56. 사진 출처는 빌더가 `asset-manifest.md` 에 적고 실제 프로필이 생기면 주소만 바꾼다(규칙 변경 없음). 사진이 없으면 이니셜 원 | `--seed-radius-full` | §15 · 사용자 결정 |
| **주문 줄 · 가격 알아보기의 도어 사진**: 주문 줄 썸네일 56(`r3`)은 그 주문의 도어 종류 사진(`photo/door-types/*.webp`, 종류와 안 맞는 `two-sliding-2` · `swing-2` · `pivot-2` 는 쓰지 않는다). 같은 주문의 흐름(시공 전 → 실측 → 시공 후)에서 새 중문이 보이는 사진은 시공 전 단계에 쓰지 않는다 | — | asset-manifest |
| 사진은 장식이 아니라 정보라 `alt` 를 둔다(기사님 프로필은 `common.order.master.avatar-alt`, 사례 사진은 새 키 `home.default.case-photo-alt`(다른 상태도 같은 이름 키)). 사진이 늦게 오면 같은 크기 `Skeleton` 자리를 지키고, 못 불러오면 SEED `ImageFrame` fallback 면(연회색) | — | `usability:접근성` · ux-18 |

## 18. 결제 수단 · 품질보증금 안내 · 로그인 시트 · 진입 링크 (seed-map 요소 승격 · v2 마무리)

> content.json 키 이름은 그대로 쓴다. 모두 SEED 조합이라 새 Custom 은 없다. 돈 · 환불 이야기는 결제 버튼 바로 위 묶음 안에 둔다(§1).

| 요소 (화면.상태) | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| **결제 수단 줄** `payment-method-row` (`measure-payment.default` · `quote-checkout.default`) | 카드 안 맨 끝 구분선 뒤 한 줄, 높이 `--seed-dimension-x14`. 왼쪽 `payment-method-label`(`t4` 보조색) · 가운데 현재 수단 `payment-method-wallet`/`payment-method-card`(`t5` medium, 지갑이면 `payment-method-wallet-balance` 보조 값) · 오른쪽 `payment-method-change`(`ActionButton neutralWeak xsmall` — **보이는 크기만 xsmall**, 누르는 영역은 세로 · 가로 `--seed-dimension-x10` 이상으로 넓힌다: §2 rv-65, 줄 높이 `--seed-dimension-x14` 안에서 확보). measure-payment 는 실측비 카드 안, quote-checkout 은 금액 내역 카드 안. 정보(현재 수단)와 조작([변경])은 모양으로 구분한다 | `--seed-dimension-x14` · `--seed-font-size-t4` · `--seed-font-size-t5` · `--seed-color-bg-neutral-weak` | `ui-detail:H` · `prd` · flows L1 |
| **결제 수단 시트** `payment-method-sheet` | `BottomSheet` — 제목 `payment-method-sheet-title` · `RadioGroup` 2행(`payment-method-options`: 지갑 · 신용·체크카드, 행 높이 `--seed-dimension-x14`) · 주 버튼 `payment-method-confirm`(`brandSolid large`, 문구 `payment-method-sheet-confirm`) 1개. 두 화면 같은 모양 | `--seed-radius-r6` · `--seed-color-bg-brand-solid` | `usability:일관성` · `ui-detail:F` |
| **품질보증금 한 줄** `deposit-note` (`quote-checkout.default`) | 금액 내역 카드 안 총액 행 바로 아래 `t4` 보조색 한 문장(두 줄까지 · `keep-all`). 총액 행보다 작고 약하게 — 화면의 큰 숫자는 맨 위 총액 하나뿐 | `--seed-font-size-t4` · `--seed-color-fg-neutral-muted` | `ui-detail:I` · `prd` · flows L2 |
| **품질보증금 안내** `deposit-info-note` · `deposit-info-link` (`completion-review.default` · `no-photos`) | 같은 카드의 두 버튼 아래(위 `--seed-dimension-x4`) 가운데 한 줄 `t4` 보조색 + 그 아래 `ActionButton ghost xsmall` 진녹 글자 버튼(보이는 크기 xsmall · 누르는 영역 세로 · 가로 `--seed-dimension-x10` 이상, §2 rv-65) → `deposit-info-sheet`(`BottomSheet`). 같은 면의 `brandSolid`(완료 확인)보다 약하게. **시트의 금액 · 날짜(LQ-014)**: 설명 문장에 섞지 않고 **두 행**(맡아 둔 금액 · 기사님 지급 예정일)으로 나눈다 — 행마다 왼쪽 라벨 `t5` `--seed-color-fg-neutral-muted` · 오른쪽 값 `t5` `--seed-font-weight-bold` `--seed-color-fg-neutral`(값 칸 `flex: none` · 오른쪽 끝 정렬, 행 위아래 `--seed-dimension-x3_5`). `no-photos` 시트도 같다. 문구 키 나누기는 ux-writer 몫 | `--seed-font-size-t4` · `--seed-color-fg-brand-contrast` · `--seed-color-fg-neutral-muted` · `--seed-font-weight-bold` | `ui-detail:F` · flows L3 |
| **A/S 요청 진입** `request-as` (`order-detail.done`) | 상태 머리글 바로 아래 가운데 `ActionButton ghost medium` 보조색 글자 버튼(주 버튼 없음 `none` 상태의 보조 길). 같은 주문에 진행 중 A/S 가 있으면(`as-requested`) 숨기고 `view-as-status` 를 둔다 | `--seed-color-fg-neutral-muted` | `ui-detail:F` · `prd` |
| **접수 결과 보기** `view-issue-result` (`order-detail.issue-reported`, rv-100) | `dispute-banner`(InlineBanner) 안 설명 아래 왼쪽 **보조 버튼** `ActionButton neutralOutline small`(선이 보이는 버튼 모양 — 밑줄 글자 링크 `InlineBanner.Link` 금지). 보이는 크기 small · 누르는 영역 세로 · 가로 `--seed-dimension-x10` 이상. 머리글 아이콘은 `issue-received`(접수 완료) | `--seed-font-size-t5` · `--seed-dimension-x10` | `ui-detail:H` · `usability:어포던스` |
| **로그인 시트** `login-sheet` (`my-orders.logged-out` · `my.logged-out`) | 한 `BottomSheet` 안에서 방식 → 약관 → 문자 인증 → 이름 단계가 바뀐다(measure-payment 가입 시트와 같은 순서 · 같은 모양). 제목 `login-sheet-title`(`t7` 굵게) · 설명 `login-sheet-description`(`t5` 보조색) · 단계마다 주 버튼 1개, 마지막 `login-complete`(`common.login.complete`). 방식 · 약관 · 문자 인증 문구는 measure-payment 키 재사용 | `--seed-font-size-t7` · `--seed-font-size-t5` | `usability:일관성` · flows |

### 18.1 측정 기록 (preview 시안 · Playwright 직접 측정, 시안 서버 5412)

| 항목 | 360 | 390 | 430 | 결과 |
|---|---|---|---|---|
| 홈 도어 그리드 9칸 높이 · 이름 시작선 | 125.8 · 76 (전 칸 같음) | 같음 | 같음 | 통과 (pv-27). 이름 줄 수: 360 「퍼펙트 슬라이딩」 2줄 · 나머지 1줄 |
| 문서 가로 폭 = 창 폭 (넘침 없음) | 360 | 390 | 430 | 통과 |
| 도어 설명 8개 (`common.option.door-type.*.desc`) 줄 수 — 의뢰 타일 | 전부 2줄 | 2줄(「폴딩」 1줄) | 2줄 이하 | **두 줄 안에 듬 — 넘침 없음.** 「피벗」 "가운데 축으로 돌아서 열려요" 360 에서 2줄 |
| 2열 타일 높이 (옛 측정 — §20.11 로 모든 줄 같은 높이로 바뀜) | 설명 있는 줄 207 · 별칭 없는 줄 181 (같은 줄 칸끼리 같음) | 같음 | 같음 | 통과 |


## 19. PRD v3 추가 화면 — 스플래시 · 온보딩 · 로그인 시작 · 로그인 / 가입 시트 공통 (screens.json v4)

> 시각 방향은 §0~§15 **B안 그대로**다: 연회색 바탕 + 테두리 없는 흰 둥근 카드 · 진녹 #2B8024 단색 · 3D 그래픽 중점 · 글자 t10/t7/t6/t5/t4 · §13 반응형(360 · 390 · 430 · 430 초과는 480 가운데). 다른 앱의 색 · 모양(미소 파랑 · 당근 주황 · 숨고 민트 · 토스 그라데이션)은 따르지 않는다 — 근거 패턴(analysis v3 ux-32~48 · vis-12~15 · cmp-24~30)은 **구조 근거**로만 쓴다. 새 Custom 은 2개(`SocialLoginButton` · `PageDots`)이고 단계 표시는 기존 `QuestionProgress` 를 재사용한다. 시안: `src/preview/b/` (`Auth.tsx` · `auth.css`) — `?screen=splash|onboarding|login-start&state=…[&method=kakao|naver|apple|phone]`. 시안 문구는 content.json 의 실제 값이다(v3 회차 1 수정에서 교체).

### 19.1 스플래시 (splash)

| 규칙 | 값 | 근거 |
|---|---|---|
| 연회색 바탕 전체 + **가운데 OPK 로고 하나만**. 문구 · 버튼 · 로딩 표시 없음, 최대 1.5초. 로고는 앱에 있는 `opk-logo-black.svg`(가로 144, 비율 유지). 진녹 전면 바탕 · 흰 로고는 쓰지 않는다(다음 화면과 바탕이 같아 전환이 끊기지 않는다) | `--seed-color-bg-layer-basement` | ux-32 · vis-12 · `prd` |
| `error`: **예외 한 모양**(§20.3, ui-07) — 앱 바 없음 · 로고를 그리지 않는다 · `network-error` 96 → `t10` 제목 → 보조 한 줄 `t6` 보조색(가운데 · `balance`) → 화면 아래 고정 흰 행동 영역에 **`ActionButton brandSolid large`**([다시 시도] `retry-splash`). 작은 가운데 `medium` 버튼 · 로고 + 문장 구성은 폐기. 주 버튼은 이것 하나 | `--seed-font-size-t6` · `--seed-color-fg-neutral-muted` · `--seed-color-bg-brand-solid` · `--seed-color-bg-layer-default` · `--seed-radius-r6` | ux-33 · `ui-detail:F` · pv-31 · `ui-07` |

### 19.2 온보딩 (onboarding · 3장)

| 규칙 | 값 | 근거 |
|---|---|---|
| 뼈대(수정 라운드 · onb-1~7): **면은 `--seed-color-bg-layer-default` 한 장** — 연회색 바탕 · 흰 카드 · 둥근 하단 판 3겹을 두지 않는다(카드 `onboarding-card` 폐기). 순서: 상단 앱 바(**높이 `--seed-dimension-x12`**, 배경 없음, 오른쪽 [건너뛰기]만) → **가운데 묶음**(그래픽 → 제목 · 보조 → 진행 점) → 하단 행동 영역(주 버튼 1개). 가운데 묶음은 앱 바와 하단 영역 사이 칸에서 **세로 가운데 정렬**(`justify-content: center`), 좌우 `--seed-dimension-x6`, 글 가운데 정렬. 장이 바뀌어도 묶음 높이가 같아 위치 같음(pv-33) | `--seed-color-bg-layer-default` · `--seed-dimension-x12` · `--seed-dimension-x6` | ux-34 · vis-13 · cmp-25 · pv-33 · onb-1 · onb-2 · onb-5 |
| 그래픽: `public/assets/3d-icon-gpt/onboarding/` 의 `onboard-price`(1장) · `onboard-master`(2장) · `onboard-care`(3장) — 512 투명 PNG · **고정 정사각 칸 `--seed-dimension-x16` × 3.75 = 240**(flex 1 폐기 — 기기 높이가 바뀌어도 크기 · 위치 안정, onb-3) · 그림은 칸 안 `object-fit: contain` 가운데(아래 정렬 ui-39 폐기 — 묶음이 가운데 정렬이라 위가 비지 않는다) · 장식이라 alt 빈 값(§14). 칸 ↔ 글 칸 `--seed-dimension-x6`. **접지**: 그림 아래 가운데에 연한 타원 그림자(`--seed-color-bg-neutral-weak`, 폭 칸의 64% · 높이 `--seed-dimension-x5` · `blur(--seed-dimension-x2)`)를 깔아 떠 보이지 않게 한다(onb-7) | `--seed-dimension-x16` · `--seed-dimension-x6` · `--seed-dimension-x5` · `--seed-dimension-x2` · `--seed-color-bg-neutral-weak` | §14 · vis-13 · pv-33 · onb-3 · onb-7 |
| 제목 **`t11`**(한 단계 키움, onb-6) 굵게(두 줄까지 · `text-wrap: balance`) → 보조 `t6` 보통 보조색(두 줄까지) · **제목과 보조 사이 `--seed-dimension-x4`**(x3 → x4). 제목은 한 줄이 아니라 **한 문장**. **글 칸은 위 정렬 · 최소 높이 = 제목 두 줄(`--seed-line-height-t11` × 2) + x4 + 보조 두 줄(`--seed-font-size-t6` × 3)로 고정** — 제목이 한 줄이어도 칸 높이는 같고 제목 시작선은 세 장 같다. 글 칸 ↔ 진행 점 `--seed-dimension-x4`. 문구가 길어져 세 줄이 되면 ux-writer 에 줄이기를 요청한다(제목이 t11 로 커졌으니 360 폭에서 제목 두 줄을 넘지 않는지 prototype 캡처로 확인) | `--seed-font-size-t11` · `--seed-line-height-t11` · `--seed-font-size-t6` · `--seed-color-fg-neutral-muted` · `--seed-dimension-x4` | `ui-detail:A` · `ui-detail:D` · ux-35 · pv-33 · onb-6 |
| **[건너뛰기]** = `ActionButton ghost medium` 보조색, 앱 바 오른쪽, 누르는 영역 가로 · 세로 `--seed-dimension-x12` 이상(앱 바 높이 x14 → x12 로 줄여 상단 낭비를 없앰, onb-5). 1장 첫 순간부터 마지막 장까지 늘 보인다 | `--seed-dimension-x12` · `--seed-color-fg-neutral-muted` | ux-36 · ux-42 · `law:피츠의 법칙` · onb-5 |
| **주 버튼** 1개 = `brandSolid large` 전체 폭, 하단 행동 영역(§1) — **별도 배경 · 둥근 모서리 없음**(바텀시트 오해 방지, onb-1): 영역 안 위 `--seed-dimension-x3` · 좌우 x5 · 아래 x4 + safe-area. 1~2장 [다음] · 3장 [시작하기]. 같은 자리 · 같은 모양에서 문구만 바뀐다. 건너뛰기보다 확실히 크고 진하다 | `--seed-color-bg-brand-solid` · `--seed-dimension-x3` · `--seed-dimension-x5` · `--seed-dimension-x4` | `ui-detail:F` · onb-1 |
| **진행 점** `onboarding-dots`(Custom `PageDots`) — **글 묶음 바로 아래 가운데**(가운데 묶음의 마지막 줄, 버튼과 떨어져 있어 묶음 소속이 분명, onb-4). 점 지름 x2 · 사이 x2 · **현재만 길이 x6 알약 + 진녹**, 나머지 `--seed-color-fg-neutral-subtle`(ui-17 — 바탕 대비 3:1 이상, §20.2). 색만이 아니라 길이로 구분. 누를 수 있는 점이 아님 | `--seed-dimension-x2` · `--seed-dimension-x6` · `--seed-dimension-x4` · `--seed-color-bg-brand-solid` · `--seed-color-fg-neutral-subtle` | ux-35 · ui-17 · `usability:가시성` · onb-4 |
| 360 · 390 · 430: 가운데 묶음은 유동 폭(그래픽 240 고정 · 글만 폭을 따름). 430 초과: 480 가운데. 가로 넘침 0 (시안 390×844 캡처 확인 · 360 · 430 은 prototype 단계 재측정) | — | §13 |

### 19.3 로그인 시작 (login-start) 과 소셜 로그인 버튼

| 규칙 | 값 | 근거 |
|---|---|---|
| **[※ §20.19 가 면 · 로고 · 그래픽 · 세로 균형을 대신한다 — 흰 둥근 판 폐기 · 로고 96 · 진녹 원]** 뼈대: 위 가운데 블록(3D 히어로 `login-hero` 칸 224 정사각 → OPK 로고 가로 72 → 한 줄 가치 `t10` 굵게, 간격 `--seed-dimension-x4`) → 화면 아래 **흰 면**(위 모서리만 `--seed-radius-r6`, 안쪽 좌우 · 위 `--seed-dimension-x5`, 아래 x3 + 안전 영역) 안에 방식 버튼 4개 → 바로 아래 가운데 [둘러보기]. 하단 행동 영역과 같은 모양. 약관 문구는 이 화면에 두지 않는다 | `--seed-radius-r6` · `--seed-dimension-x5` · `--seed-dimension-x4` · `--seed-color-bg-layer-default` | ux-37 · ux-40 · vis-15 · cmp-24 |
| 방식 버튼 4개(`login-kakao` → `login-naver` → `login-apple` → `login-phone`): **같은 폭(면 안 전체) · 같은 높이(SEED large) · 사이 `--seed-dimension-x2_5`**. 글은 가운데, 심볼은 **왼쪽 안쪽 `--seed-dimension-x5` 고정 칸 `--seed-dimension-x6` 정사각**(글과 겹치지 않게 글 좌우 x8 비움). Custom `SocialLoginButton`(SEED `ActionButton` 위에 심볼 칸 · 브랜드 색만 얹음) | `--seed-dimension-x2_5` · `--seed-dimension-x5` · `--seed-dimension-x6` · `--seed-dimension-x8` | ux-38 · cmp-26 |
| **계약(카카오만 진하게) + 브랜드 가이드를 함께 만족하는 규칙**: ① 카카오 = **공식 노랑 면(#FEE500) + 검정 85% 글 + 공식 말풍선 심볼** — 화면에서 채워진 버튼은 이것 하나(주). ② 네이버 · Apple = **각 사의 흰 면 변형** — 흰 면 + 얇은 선(`ActionButton neutralOutline`) + 글 medium + 공식 심볼(네이버 초록 N · Apple 검정 사과). ③ 휴대폰 = 같은 흰 면 + 보조색 전화 아이콘. ④ 네 버튼 모양(모서리 · 높이 · 심볼 칸)은 같고 **면 · 글 굵기**만 다르다. ⑤ 브랜드 색은 SocialLoginButton 안 한 곳에서만 쓰고 화면 어디에도 노랑 · 초록을 퍼뜨리지 않는다(진녹은 OPK 하나). 진녹 `brandSolid` 는 이 화면의 `error` 상태 [다시 시도] 하나에만 쓴다(§19.8) — 그 밖 상태는 노랑 버튼이 주 행동이다 | `--seed-font-weight-bold`(카카오) · `--seed-font-weight-medium`(나머지) · `--seed-color-stroke-neutral-weak` · `--seed-color-fg-neutral` | `prd` · `ui-detail:F` · ux-38 · ux-39 · cmp-27 |
| **브랜드 색 등록(lint-tokens)**: 카카오 노랑 · 검정 글 · 네이버 초록 N 은 SEED 토큰이 아니다. `design/stack.json` `projectVars` 에 `--op-social-kakao-bg` · `--op-social-kakao-fg` · `--op-social-naver-mark` 를 더하고 값은 `brand.css`(brandFile) 한 곳에서만 `#RRGGBB` 한 개로 정의한다(`--op-*` 규칙과 같음). Apple 심볼 · 글은 `--seed-color-fg-neutral` 를 쓴다(공식은 순검정 · 흰 — 앱 아이콘 파일이 오면 파일 색 우선). stack.json 은 이 에이전트 편집 범위 밖이라 **등록은 코디네이터 · prototype-builder 가 한다** | — | `ds-spec` · lint-tokens |
| **공식 심볼**: 카카오 말풍선 · 네이버 N · Apple 로고는 각 사 공식 배포 파일(SVG)이어야 한다. 이 시안의 도형은 자리 표시(`data-symbol-placeholder`)이고 실제 파일은 아직 없다. 자리 규격: 칸 24 정사각 안 가운데 20 · `fill: currentColor` 가 아니라 **공식 파일 그대로**(색 바꾸기 · 비틀기 금지). 파일 위치(제안): `public/assets/brand/social/{kakao,naver,apple}.svg`. 네이버의 흰 면 변형 허용 여부는 최신 네이버 가이드 확인 필요 | `--seed-dimension-x6` | `ds-spec` · 사용자 확인 필요 |
| **[둘러보기]** `browse-around` = `ActionButton ghost medium` 보조색 · 가운데 · 누르는 영역 `--seed-dimension-x12` 이상 · 방식 버튼 바로 아래(위 `--seed-dimension-x3`) · 늘 보임. 방식 버튼보다 작고 약하다 | `--seed-color-fg-neutral-muted` · `--seed-dimension-x12` | ux-40 · `ui-detail:F` |
| 상태: **`signing-in`** = 방식 버튼 4개 모두 잠금(눌러도 반응 없음 · `aria-disabled`) — **방금 고른 방식 버튼은 같은 자리 · 같은 크기에서 심볼 칸 · 글 대신 `ProgressCircle`(24, `tone inherit` = 버튼 글색) + 진행 글(content `signing-progress`)로 바뀐다. 나머지 세 버튼은 심볼 · 글 · 면이 함께 같은 정도(`opacity 0.4`)로 흐려진다 — 카카오 노랑도 같은 규칙이라 "카카오만 누를 수 있다"로 읽히지 않는다(pv-29).** [둘러보기]는 또렷하고 눌림. **`error`** = 묶음 **위** `Callout critical` 한 줄 + **그 바로 아래 같은 묶음(간격 `--seed-dimension-x2`)에 전체 폭 [다시 시도](`retry-login`, **`brandSolid large`** — rv-89 로 `neutralWeak` → medium, ui-06 으로 medium → large, §20.4) — 누르면 직전에 고른 방식을 다시 연다(pv-30)**. 방식 버튼 · [둘러보기]는 그대로 보임(다른 방식으로 바로 바꿀 수 있다). `existing-member` = 첫 화면은 `default` 와 같다 | `--seed-color-bg-neutral-weak` · `--seed-radius-r3` · `--seed-dimension-x2` · `--seed-dimension-x6` · `--seed-dimension-x2_5` | ux-44 · pc-44 · pv-29 · pv-30 |
| **진행 표시 구현 (SEED 확인, pv-29 · pv-32)**: SEED `ActionButton loading` 은 `data-loading`(눌린 색)만 켜고 **스피너를 그리지 않는다** — 스피너는 `LoadingIndicator`(`indicator` 자리) 또는 버튼 안 `ProgressCircle` 을 직접 넣어야 한다. 이 규칙은 `ProgressCircle` 을 버튼 글 왼쪽(간격 `--seed-dimension-x2_5`)에 넣는다(`--track-color` = 글색 25% · `--range-color` = 글색, 멈춘 캡처에서도 돌아가는 호 한 조각이 보인다). 진행 글은 굵게 · 한 줄 | `--seed-dimension-x2_5` · `--seed-dimension-x6` | pv-29 · pv-32 · `usability:시스템 상태 가시성` |
| 3D 히어로: `onboarding/login-hero.png`(집 + 열린 슬라이딩 문 + 진녹 열쇠) 칸 224 · contain · 장식. 파일이 없으면 같은 칸 `brand-weak` 자리 | `--seed-color-bg-brand-weak` | §14 · vis-14 |
| **`error` 첫 화면 규칙 (pv-35)**: 360×844 첫 화면 안에 Callout · [다시 시도] · 방식 버튼 4 · [둘러보기]가 **모두 든다**(스크롤 없이, 문서 높이 = 창 높이). 오류 Callout(두 줄) + [다시 시도]가 더해진 높이를 위 가운데 블록이 흡수한다 — `error` 상태에서만 3D 히어로 칸 224 → **120**(§20.4 — 이전 136), 위 가운데 블록 안쪽 위 `--seed-dimension-x4` · 아래 `--seed-dimension-x5` · 요소 사이 `--seed-dimension-x3`, 로고 위 여백 0. **글자 크기는 줄이지 않는다.** 아래 흰 면(Callout → [다시 시도] → 방식 4 → [둘러보기])의 칸 순서 · 크기는 기본 상태와 같다. 같은 구조의 다른 상태(`signing-in` · 시트 상태)는 Callout 이 없어 기본 높이로 이미 든다 | `--seed-dimension-x4` · `--seed-dimension-x5` · `--seed-dimension-x3` | `usability:서비스 주도권` · pv-35 |

**시트 높이 · 뒤 화면 (pv-37)**: login-start 위에 뜨는 시트(`sms-verify-sheet` · `signup-name-sheet` · `account-linked-sheet`)는 모두 **최소 높이 `calc(var(--seed-dimension-x16) * 5.5)`(= 352, 844 창 기준 윗변 y≤492)** 로 뒤 화면 방식 버튼 묶음(윗변 y≈514)을 **다 덮는다** — 시트 윗변이 버튼 한가운데를 지나 노랑 띠 · 잘린 글자가 보이지 않게. 시트 안은 위 정렬 + **푸터(주 버튼)는 시트 바닥에 붙는다**(`margin-top: auto`) — 높이가 남아도 버튼이 공중에 뜨지 않는다. 딤은 SEED `BottomSheet.Backdrop` 기본값. 근거 `ui-detail:M` · pv-37

**말 덩어리 줄끝 (pv-36)**: 온보딩 보조 글 · 오류 Callout · 시트 설명 · 푸터 안내에는 `word-break: keep-all` + `text-wrap: balance` 를 건다(한글은 어절 단위, 줄 길이 고르게). 그래도 한 덩어리 말이 줄 끝에서 갈리는 문구는 **줄바꿈 없는 공백(U+00A0)으로 낱말을 묶는 것이 ux-writer(content.json) 몫**이고, 시안 · 앱 문구는 content.json 값을 그대로 옮긴다(공백 임의 변경 금지). 근거 `ui-detail:G` · pv-36

### 19.4 로그인 · 가입 시트 공통 (login-start · measure-payment · my · my-orders — 같은 컴포넌트 · 같은 testid · pc-45)

> 시트는 SEED `BottomSheet`(손잡이 · 닫기 · 제목 · 설명 · 본문 · 푸터 한 개의 주 버튼). 바탕 `--seed-color-bg-layer-default` · 위 모서리 `--seed-radius-r6`. 한 시트에 주 버튼 1개. 화면마다 시트 id 를 새로 짓지 않는다 (`login-method-sheet` · `signup-terms-sheet` · `sms-verify-sheet` · `sms-code-sheet` · `sms-verify-error` · `signup-name-sheet` · `account-linked-sheet`).

| 요소 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| **방식 시트** `login-method-sheet` (login-start 외 화면) | 시트 안 방식 버튼 = 19.3 과 같은 `SocialLoginButton` 4개 · 같은 순서 · 같은 testid. (login-start 는 버튼이 화면에 바로 있어 시트 없음) | — | pc-45 · ux-37 |
| **단계 표시** `signup-step-indicator` (Custom `QuestionProgress` 재사용) | 시트 머리 손잡이 바로 아래: 막대 3칸(높이 `--seed-dimension-x1_5` · 칸 사이 x1_5, 지난 단계 · 현재 = 진녹, 남은 = `stroke-neutral-muted`) + 오른쪽 글자 한 줄(`t4` 굵게 진녹 — 문구는 ux-writer). 글자는 닫기 버튼과 겹치지 않게 오른쪽 `--seed-dimension-x14` 를 비운다(시안 360 확인). 신규 소셜 = 약관 · 문자 인증 · 이름 3단계, 신규 휴대폰 = 판정 전 **막대 없이 "휴대폰 인증" 글자만**, 신규 판정 뒤 약관 2/3 · 이름 3/3, 소셜 기존 가입자 = "인증 1/1". `account-linked-sheet` 에는 두지 않는다(완료 안내) | `--seed-color-bg-brand-solid` · `--seed-color-stroke-neutral-muted` · `--seed-dimension-x1_5` · `--seed-font-size-t4` | pc-41 · pc-48 · ux-43 |
| **휴대폰 동의 한 줄** `sms-phone-consent` | 번호 입력 아래 · [인증번호 받기] 바로 위. `--seed-color-bg-layer-basement` 면(모서리 r3 · 높이 x14 · 안쪽 좌우 x4) 안 `Checkbox large` + 한 줄. **처음엔 비어 있다.** 체크 전 [인증번호 받기]는 `disabled`(회색 면 + 1px 안쪽 선, §4) + 그 바로 위 가운데 이유 한 줄(`sms-consent-reason`, `t4` 보조색). 소셜 방식에는 이 줄이 없다(약관을 먼저 받음) | `--seed-color-bg-layer-basement` · `--seed-radius-r3` · `--seed-dimension-x14` · `--seed-dimension-x4` · `--seed-font-size-t4` | pc-47 · ux-41 |
| **약관 시트** `signup-terms-sheet` | 기존 규칙(§18) 그대로 — 처음엔 모두 비어 있음 · 필수만 동의하면 [다음]. 신규일 때만 열림 | — | pc-41 |
| **이름 확인** `signup-name-sheet` | 입력칸 `signup-name-input`(`TextField outline large`): 소셜은 계정 이름이 미리 채워짐, 휴대폰은 직접. 비어 있으면 [시작하기]는 회색 + 이유 한 줄. 같은 컴포넌트 한 개, 상태만 다름 | `--seed-radius-r3` · `--seed-color-stroke-neutral-weak` | pc-42 |
| **이름 저장 중** `name-saving` · `name-save-progress` | [시작하기]가 **같은 자리 · 같은 크기**에서 **`ProgressCircle` 24 + "저장하는 중"**(`ActionButton brandSolid large loading` 안에 위 "진행 표시 구현"대로 직접 넣음, `aria-disabled`)으로 바뀌고 잠긴다 — 정지 화면에서도 돌아가는 호가 보여 "잠김"과 "진행 중"이 구분된다(pv-32). 입력칸도 잠금(회색). 시트는 열린 채. 버튼이 사라지거나 높이가 변하지 않는다 | `--seed-color-bg-brand-solid` | pc-42 · `usability:시스템 상태 가시성` |
| **이름 저장 실패** `name-save-error` · `name-save-retry` | 시트 안 [시작하기] 자리 바로 위 `Callout critical` 한 줄(할 일 포함: 이름은 남아 있다는 말) + 같은 자리 [다시 시도](`brandSolid large`). 시트는 닫히지 않고 이름은 유지. 같은 저장을 다시 한다 | `--seed-color-bg-neutral-weak` · `--seed-radius-r3` · `--seed-dimension-x4` | pc-42 · `usability:오류 복구` |
| **계정 연결 안내** `account-linked-sheet` · `account-linked-continue` | 시트 머리에 3D 아이콘 64(`my-profile`, 칸 왼쪽 끝 = 제목 시작선) → 제목 `t7` 굵게("이미 가입한 번호예요") → 설명(고른 방식 이름이 들어감 — 문구 ux-writer) → 주 버튼 [계속하기] 1개. 단계 표시 없음. 누르면 returnTo | `--seed-dimension-x16`(아이콘 칸 64) · `--seed-font-size-t7` | pc-46 |
| 시트 글 · 줄바꿈 | `word-break: keep-all` · 설명은 어절 단위(balance 쓰지 않음, 기존 `sheet-opk` 규칙). 닫기 버튼은 모든 시트에 있다 | — | `ui-detail:G` |
| 이름 확인 뒤 이동 | 눌렀는데 아무 일도 없는 상태 없음 — 눌림 → 저장 중 → 닫힘 + returnTo(login-start→home · measure-payment→결제 자동 이어짐 · my · my-orders→들어온 탭). 실패는 위 표 | — | pc-42 · 사용자 제보 |

### 19.5 measure-payment 새 상태 (existing-member · name-saving · name-save-error)

| 상태 | 화면 | 규칙 |
|---|---|---|
| `existing-member` | default 와 같은 결제 화면 | 주 버튼 [결제하고 기사님 찾기] 그대로. 누르면 방식 시트 → (약관 · 이름 없이) 문자 인증 1단계. 소셜은 단계 표시 "인증 1/1", 휴대폰은 판정 전이라 신규와 같은 모습. 인증 끝나면 시트 닫힘 + 결제 자동 이어짐 |
| `name-saving` | 결제 화면 위에 `signup-name-sheet`(19.4 저장 중) | 주 행동 없음. 결제 바는 가림막 뒤에 그대로 |
| `name-save-error` | 결제 화면 위에 `signup-name-sheet`(19.4 실패) | 주 행동 = [다시 시도]. 결제는 저장이 끝난 뒤에 이어진다 |

모두 §18 · §19.4 와 같은 시트 컴포넌트를 쓰고 새 Custom 은 없다(seed-map `measure-payment.existing-member · name-saving · name-save-error`).

### 19.6 3D 그래픽 배치표 (v3 추가)

| 파일 | 화면 · 요소 | 칸 |
|---|---|---|
| `onboarding/onboard-price.png` | onboarding.default `onboarding-graphic` | 최대 256 |
| `onboarding/onboard-master.png` | onboarding.page-2 | 최대 256 |
| `onboarding/onboard-care.png` | onboarding.page-3 | 최대 256 |
| `onboarding/login-hero.png` | login-start 전 상태 `login-hero` | 224 |
| `my-profile.png` (기존) | `account-linked-sheet` 머리 | 64 |

### 19.7 측정 기록 (preview 시안 · Playwright 직접 측정)

| 항목 | 360 | 390 | 430 | 600 |
|---|---|---|---|---|
| 문서 가로 폭 = 창 폭 · 화면 밖으로 나간 요소 0 (splash 2상태 · onboarding 3장 · login-start 8상태, 시트 포함) | 통과 | 통과 | 통과 | 통과 |
| 페이지 오류 | 0 | 0 | 0 | 0 |
| v3 회차 1 수정 후(2026-11-06): 문서 가로 폭 = 창 폭 · 페이지 오류 0 — splash.error · onboarding 3장 · login-start default · signing-in · error · name-saving · home | 통과 | 통과 | 통과 | — |
| 온보딩 장 사이 위치(1 · 2 · 3장): 그래픽 칸 y · 높이 / 제목 시작 y / 진행 점 y / 버튼 y | 72 · 480 / 564 / 740 / 776 세 장 같음 | 72 · 480 / 564 / 740 / 776 같음 | 72 · 480 / 564 / 740 / 776 같음 | — |
| v3 회차 2 수정 후(2026-11-06 · 높이 844): 문서 가로 폭 = 창 폭 · 문서 높이 = 창 높이(세로 스크롤 0) · 페이지 오류 0 — splash.error · onboarding · login-start default · error · signing-in · phone-consent · name-confirm · name-save-error · account-linked (9주소 × 3폭) / login-start.error [둘러보기] 아래 끝 = 832 (밀림 0) / account-linked 시트 윗변 y = 492 (버튼 묶음 윗변 514 위) | 통과 | 통과 | 통과 | — |
| 온보딩 그래픽 칸 폭 | 288 | 318 | 358 | — |
| 단계 표시 글자 ↔ 닫기 버튼 겹침 | 겹침 → `--seed-dimension-x14` 비움으로 해결, 재확인 통과 | 통과 | 통과 | — |

### 19.8 v3 최종 검수 Minor 정리 (수정 라운드 · rv-89 · rv-86 · rv-91 · rv-87) — 빌더 반영 값

| 항목 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| **rv-89 login-start.error [다시 시도] 위계** (※ §20.4 가 대신함 — `medium` → `large` · 히어로 136 → 120) | 계약 주 행동(`retry-login` single)이므로 **`ActionButton brandSolid medium`**(진녹 면 + 흰 글, 전체 폭, 대비 4.98:1). 높이는 medium 40 그대로라 **히어로 136 · 위 블록 여백 · 방식 버튼 4 · [둘러보기] 위치는 §19.3 pv-35 규칙 그대로** — 360×844 에서 [다시 시도] 윗변 482 · 카카오 윗변 534 · [둘러보기] 아래 끝 832 · 문서 높이 844(스크롤 0) 유지, 360 · 390 · 430 같음. 위계: ① 이 상태에서 **채워진 버튼은 둘** — [다시 시도](진녹, 위, 작음 40)와 카카오(노랑, 아래, 큼 48 · 굵게). 오류를 푸는 행동이 먼저 읽히도록 **위 · 진한 면 · Callout 바로 아래**에 두고, 카카오 공식 노랑 · 크기는 브랜드 가이드라 바꾸지 않는다. ② 네이버 · Apple · 휴대폰은 흰 면 그대로. ③ `neutralWeak` · 회색 보조 버튼은 이 자리에 쓰지 않는다. ④ 진녹 `brandSolid` 는 login-start 에서 **error 의 이 버튼 하나뿐**(default · signing-in · 시트 상태 규칙 불변) | `--seed-color-bg-brand-solid` · `--seed-dimension-x2` | `ui-detail:F` · pv-30 · pv-35 · rv-89 |
| **rv-86 단계 표시 ↔ 닫기 간격** | 시트 맨 위 단계 표시 줄에서 **글자(`signup-step-indicator` 글자) 오른쪽 끝과 닫기 버튼 왼쪽 끝 사이 최소 `--seed-dimension-x3`(12px)**. 줄 오른쪽 안쪽 비움 = 닫기 버튼 너비 + 오른쪽 끝 여백 + x3 이상 — 시안 값 `--seed-dimension-x14`(=56)에서 360 · 390 · 430 모두 간격 12 측정. 앱은 값이 아니라 **측정 간격 ≥ 12** 로 확인(이번 검수 측정 0). 모든 시트(약관 · 인증 · 이름 · 휴대폰) 같은 줄 구조라 한 곳(QuestionProgress `signup-step-indicator` 줄)만 고치면 된다. 막대는 글자 왼쪽에서 늘어나므로 막대 길이만 줄어든다 | `--seed-dimension-x3` · `--seed-dimension-x14` | `ui-detail:B` · `law:근접` · rv-86 |
| **rv-91 눌리지 않는 이유 줄 정렬** | 시트 안 **눌리지 않는 주 버튼의 이유 줄은 모두 같은 규칙**: **왼쪽 정렬** · `t4` 보조색(`fg-neutral-muted`) · 주 버튼 **바로 위** · 줄과 버튼 사이 `--seed-dimension-x3` · 줄바꿈 §19.3 pv-36 그대로. 대상: `terms-required-hint`(약관 [다음]) · `sms-consent-reason`(인증번호 받기) · `name-empty-reason`(시작하기). 한 줄이 모자라 두 줄이 되어도 같은 왼쪽 선. 왜 왼쪽: 시트 제목 · 설명 · 입력 라벨이 모두 왼쪽 선이라 이유 줄도 같은 시작선에 둔다(가운데는 이 줄만 떠 보임). **`text-align: center` 는 시트의 이유 줄에 쓰지 않는다**(시안 `.au-reason` 도 left 로 바꿈). 약관 시트의 선택 항목 안내(`terms-marketing-hint`)는 이유 줄이 아니라 항목 설명이라 이 규칙 밖 | `--seed-font-size-t4` · `--seed-color-fg-neutral-muted` · `--seed-dimension-x3` | `ui-detail:D` · pc-41 · pc-47 · rv-91 |
| **rv-87 저장 중 입력칸 (`name-saving` — login-start · measure-payment · my · my-orders 같은 컴포넌트)** | 저장 중 이름 입력칸은 **`disabled` 를 쓰지 않고 읽기 전용(`readOnly`)**. 글자 색 `--seed-color-fg-neutral`(바뀌지 않음, 입력한 이름이 또렷) — **대비 4.5:1 이상**(시안 측정 15.49:1, 이전 disabled 1.36:1). 잠긴 모습은 **글자가 아니라 면**으로: 입력칸 바탕 `--seed-color-bg-layer-basement` + 기존 테두리 유지, 마우스 모양 진행 중(`cursor: progress`). 입력 · 포커스 이동으로 값이 바뀌지 않는다(`readOnly`). 진행 표시는 [시작하기] 자리 버튼의 `ProgressCircle` + "저장하는 중"이 이미 맡으므로 입력칸을 흐리게 만들어 알리지 않는다. 같은 규칙: 이름 확인 시트 안 다른 입력(없음) | `--seed-color-fg-neutral` · `--seed-color-bg-layer-basement` | `ui-detail:L` · `usability:변화제시성` · rv-87 |

**빌더 반영 목록 (요소 · 값)**
1. `login-start.error` · `retry-login` — `ActionButton variant="brandSolid" size="medium"`(neutralWeak 제거), 전체 폭, 위치 Callout 바로 아래(간격 x2). 히어로 136 등 다른 값 변경 없음. 확인: 360×844 [둘러보기] 아래 끝 ≤ 832 · 스크롤 0.
2. `signup-step-indicator` 줄(`src/screens/_common/LoginSheets.tsx` `.lstep`) — 글자 오른쪽 끝 ↔ 닫기 버튼 왼쪽 끝 ≥ `--seed-dimension-x3`. 시안 값: `.lstep` 오른쪽 안쪽 비움 `--seed-dimension-x14`(닫기 버튼 위치에 맞춰 측정으로 12 이상 확인).
3. 이유 줄 3개 — `terms-required-hint`(현재 `.sheet-note`) · `sms-consent-reason` · `name-empty-reason`(현재 `.sheet-reason` 가운데): 모두 `text-align: left`, `t4` · `fg-neutral-muted`, 버튼 바로 위, 줄과 버튼 사이 x3. 한 클래스로 합치면 좋다(`.sheet-reason`). `terms-marketing-hint` 는 그대로.
4. `signup-name-input` 저장 중(`name-saving` 상태 전부) — `disabled` → `readOnly`, 글자 `--seed-color-fg-neutral`, 입력칸 면 `--seed-color-bg-layer-basement`, `cursor: progress`. 확인: 측정 글자 대비 ≥ 4.5.

#### 19.8.1 측정 기록 (시안 · Playwright 직접 측정, 2026-11-06)

| 항목 | 360 | 390 | 430 |
|---|---|---|---|
| login-start.error [다시 시도] 면 · 글 · 대비 / 높이 | #2B8024 · 흰 · 4.98 / 40 | 같음 | 같음 |
| login-start.error [다시 시도] 윗변 · 카카오 윗변 · [둘러보기] 아래 끝 · 문서 높이(창 844) | 482 · 534 · 832 · 844 | 같음 | 같음 |
| 단계 글자 오른쪽 끝 ↔ 닫기 왼쪽 끝 (이름 확인 시트) | 304 → 316 = 12 | 334 → 346 = 12 | 374 → 386 = 12 |
| 이름 저장 중 입력칸 글자 색 · 바탕 · 대비 | rgb(26,28,32) · rgb(243,244,245) · 15.49 | 같음 | 같음 |
| 페이지 오류 | 0 | 0 | 0 |

## 20. 전체 정밀 검수 반영 (2026-11-06 · ui-01~41 · screens.json v5) — §0~§19 와 다르면 이 절이 우선

> 방향은 B안(소프트 카드) 그대로다. 값이 바뀐 곳은 위 절의 해당 줄도 함께 고쳐 두었다. 근거 `ui-NN` = `design/05-review/full-audit-ui-2026-11-06.md` 지적 id. 새 Custom 은 없다 (`PageDots` 쓰는 곳 추가 · `StarRating` 읽기 전용 모양 추가만). 이 절의 값은 모두 SEED 토큰 이름이고, SEED 에 없는 칸 크기 96 은 `calc(var(--seed-dimension-x16) * 1.5)` 로 만든다(x24 토큰 없음). 새 문구는 ux-writer 요청 목록(§20.9)에 모았다.

### 20.1 3D 아이콘 색 기준표 (ui-01 · ui-02 · ui-03)

| 항목 | 기준 | 근거 |
|---|---|---|
| **허용 색 6가지** | ① 진녹 #2B8024 계열(체크 · 배지 · 핀 · 지갑 · 열쇠 — 완료 · 선택 · 정상) ② 크림(문틀 · 서류 · 상자 몸체) ③ 따뜻한 노랑(접수 · 주의 · 손잡이 · 표시) ④ 흰색(배지 안 기호 · 하이라이트) ⑤ 따뜻한 회색(취소 · 종료 · 지역 밖 · 비활성 문틀) ⑥ 옅은 하늘 — **유리 면에만** | `ui-01` · `ui-detail:M` · §0 |
| **금지** | 파랑 · 라벤더(연보라) · 민트 · 주황(오렌지 §0) · 무지개(빨강 · 파랑 · 분홍 혼합) · 금속 재질(은색 · 크롬 · 금색 광택) · 순검정 문틀(상태 · 감정 아이콘에만 적용 — 크림 문틀로, 온보딩 3장도 같음 ui-39). **예외(코디네이터 결정)**: 실제 주문 제품을 보여 주는 도어 아이콘(`doors/` · `doors-tile/` · 온보딩 1 · 2장 · `login-hero` · `celebrate`)은 제품이 검정 슬림 알루미늄 프레임이라 검정 문틀을 허용한다. **예외 하나**: 오류 뜻의 작은 배지(몸체 면적 1/4 이하)에만 위험 빨강 허용 — 지금 `status/pay-fail.png` 의 빨강 엑스 배지가 이 경우 | `ui-01` · `ui-39` |
| **그림 문법** | 통통한 플라스틱 3D 하나. 이모지풍 그림(폭죽 · 흔드는 손 · 구름 + 플러그) 금지 — 감정이 큰 순간도 **도어 모티프**: 완료 = 리본 + 체크 문(`celebrate`) · 오류 = 분리된 문 손잡이(`network-error`) · 탈퇴 = 문 닫히는 손(`withdraw-wave`) · 취소 = 회색 문틀 + 회색 엑스(`closed-x`) · 지역 밖 = 지도 + 노랑 핀(`out-of-area-green`) · 접수 완료 = 서류 + 진녹 체크(`issue-received`) | `ui-02` |
| **뜻과 색** | 진녹 = 완료 · 선택 · 정상 / 노랑 = 접수 · 주의 / 회색 = 취소 · 종료 · 지역 밖. **취소 엑스는 회색**(진녹 엑스 금지). 경고 삼각형 `status/issue.png` 는 `withdraw.blocked` 같은 **실제 경고**에만 — 정상 접수(`issue-result.default`)에는 쓰지 않는다 | `ui-03` · §4 · rv-72 |
| 크기 · 파일 | §14 크기 단계(96 추가) · 큰 변 224 · 가운데 · 256 투명 PNG. 경로 `public/assets/3d-icon-gpt/` | §14 |
| 새 판 확인 (2026-11-06, 규칙 담당 본 확인) | `issue-received` · `closed-x` = 기준에 맞음. `status/network-error.png` 는 크림 문틀 + 진녹 손잡이로 교체되어 기준에 맞음(판단 요청 해소). 다른 새 파일(`my-deposit` · `masked-call` · `empty-*` · `withdraw-wave` · `celebrate` · `out-of-area-green`)은 파일명 · 칸이 그대로라 코드 변경 없음 | `ui-01` |

**§16.8 배치표 갱신 (이 표가 §16.8 과 다르면 이 표가 우선)**

| 화면 · 상태 | 파일 | 칸 | 자리 |
|---|---|---|---|
| 모든 error (본문이 이어지지 않는 예외) | `status/network-error.png` | **96** | 예외 머리글 (§20.3) |
| my-orders.empty | `empty-orders.png` | **96** | 가운데 머리글 |
| wallet.empty · deposit.empty | `empty-history.png` | **96** | 가운데 머리글 |
| chat.empty | `empty-chat.png` | 64 | 시스템 카드 머리 (카드 안이라 64 유지) |
| my-orders · my `logged-out` | `my-profile.png` | **96** | 가운데 머리글 |
| home.logged-out 소개 카드 | `onboarding/login-hero.png`(집 + 열쇠) | 64 | 소개 카드 제목 위 왼쪽 — `my-profile` 아님 (ui-27) |
| order-detail.closed · **cancelled** | `status/closed-x.png`(회색 문틀 + 회색 엑스, 두 상태 같은 아이콘 — 구분은 배지 · 제목 글자) | 64 | 상태 머리글 |
| measure-request.out-of-area · **out-of-area-applied** | `status/out-of-area-green.png`(지도 + 노랑 핀) | **96** | 예외 머리글 |
| issue-result.default | `issue-received.png`(`3d-icon-gpt` 바로 아래 — status/ 아님, 서류 + 진녹 체크) | 64 | 머리글 (`status/issue.png` 는 이 상태에서 폐기) |
| issue-result.**compensation-received** | `issue-compensation.png` | 64 | 머리글 (보상 = 같은 아이콘) |
| as-request.submitted · **submitted-paid** · order-detail.done | `status/celebrate.png`(리본 + 체크 문) | 64 | 머리글 |
| as-request.**pay-error** | `status/pay-fail.png` | **96** | 예외 머리글 (본문이 이어지지 않음) |
| as-request.**wallet-insufficient** 충전 시트 | `wallet-charge.png` | 64 | 시트 머리 |
| as-request.**paying** | 아이콘 없음 — `ProgressCircle`(`quote-checkout.paying` 과 같은 모양) | — | — |
| **customer-support-sheet** (공통 8곳) | `my-support.png` | 64 | 시트 머리 (칸 왼쪽 끝 = 제목 시작선) |
| my.default 프로필 | 사진 없으면 `Avatar.Fallback` 진녹 면 + 흰 이니셜 (§20.5) | 56 | 프로필 카드 왼쪽 |
| 그 밖 | §16.8 · §19.6 그대로 | | |

### 20.2 대비 · 글자색 (ui-04 · 05 · 17 · 21 · 09 · 10 · 41)

| 규칙 | 값 | 근거 |
|---|---|---|
| **경고 글자 = 항상 `--seed-color-fg-warning-contrast`**(SEED yellow-900 #4F3E1F, 흰 면 · 경고 연노랑 면 위 9:1 이상). **`--seed-color-fg-warning`(yellow-700 #9B7821 — 흰 면 4.12:1 · 연노랑 면 3.84:1)은 글자에 쓰지 않는다**(별 그림에만 — 평점 별 전용, §20.21.5-5). 토큰 값을 덮지 않으므로 `brand.css` 변경 없음. 굵기 `--seed-font-weight-medium` 유지. 대상: order-detail 머리글 기한 줄(`status-line-2`) · home 주문 카드 기한 줄 · my-orders 줄 기한 줄(`order-row-meta` 경고) · 일정 칸 경고 면 · 기한 알약. 측정 ≥ 4.5 는 빌더 `measure` | `--seed-color-fg-warning-contrast` · `--seed-color-bg-warning-weak` | `usability:접근성` · `ui-detail:A` · `ui-04` |
| **비선택 탭**(my-orders 상단 `Tabs`): 글자 `--seed-color-fg-neutral-muted`(하단 탭 비선택과 같은 값, 연회색 바탕 6.0:1). 굵게는 선택 탭만. `fg-neutral-subtle`(3.11:1)은 탭 글자에 쓰지 않는다 | `--seed-color-fg-neutral-muted` | `ui-detail:L` · `ui-05` |
| **쪽 점(`PageDots`)**: 비선택 점 `--seed-color-fg-neutral-subtle`(연회색 바탕 3.1:1 · 흰 면 3.4:1 — 비텍스트 3:1 이상), 현재 점 = 길이 x6 알약 **그린**(§20.21.4). `stroke-neutral-muted` 는 점에 쓰지 않는다. 온보딩 · 홈 캐러셀 같은 부품 | `--seed-color-fg-neutral-subtle` · `--seed-color-bg-positive-solid` | `usability:접근성` · `ui-17` |
| **달력**(`measure-request.schedule` · `change-date-sheet` · `as-slot-sheet`): 요일 글자 `--seed-color-fg-neutral-muted` · 고를 수 있는 날짜 `--seed-color-fg-neutral` · 지난 날짜 `--seed-color-fg-neutral-subtle`(취소선 없음) · **오늘 = 숫자 아래 점**(지름 `--seed-dimension-x1` · `--seed-color-bg-positive-solid` 그린 점)이고 원 · 면을 두르지 않는다 — 면 있는 원은 "선택됨"(주황 면 — 달력 선택된 날은 흰 글자 면이라 `bg-brand-solid`, §20.21.4) 하나뿐 | `--seed-color-fg-neutral-muted` · `--seed-color-fg-neutral` · `--seed-color-fg-neutral-subtle` · `--seed-dimension-x1` · `--seed-color-bg-positive-solid` | `usability:접근성` · `ui-detail:L` · `ui-21` |
| **상태 머리글 셋째 줄(`status-line-2`) = 한 역할 · 한 모양**: `t5` 중간 굵기, 색만 역할로 구분 — 기한이 걸린 줄 `fg-warning-contrast`, 그 밖(결과 · 안내) `--seed-color-fg-neutral-muted`(둘째 줄과 같은 회색). **본문 검정 셋째 줄은 없앤다**(둘째 `t6` 보조가 셋째보다 더 흐려지는 역전 금지). 둘째 줄 `t6` 은 그대로 | `--seed-font-size-t5` · `--seed-font-weight-medium` · `--seed-color-fg-warning-contrast` · `--seed-color-fg-neutral-muted` | `ui-detail:A` · `ui-09` |
| **머리글 줄 수 ≤ 3(ui-41)**: 상태 머리글 글(제목 + 보조 + 셋째 줄)은 360 · 390 에서 합쳐 3줄 이내를 목표로 한다. 넘는 상태(`measure-scheduled` · `default` + **LQ-056 로 `unassigned-24h` · `in-progress` · `measuring` · `production` · `payment-pending` · `confirm-pending` 6상태 추가** — 360 에서 4~7줄)는 **전화 안내 문장을 기사님 카드 안 안내 줄**(`master-call-note`, `t4` 보조색, 카드 안 버튼 바로 위)로 옮긴다. 문구 이동 · 단축은 ux-writer 요청(§20.9) | `--seed-font-size-t4` · `--seed-color-fg-neutral-muted` | `law:선택적 주의` · `ui-41` |
| **상태 배지(ui-10)**: 모든 상태 배지 = `Badge size="large"`(order-detail 머리글 · quote-checkout 부가세 · completion-review 남은 일수). **같은 라벨 = 같은 톤**(기사 찾는 중 = brand weak). 지연(`unassigned-24h`)은 톤이 아니라 **라벨 자체를 다른 말**("배정 지연" 등, ux-writer 요청)로 바꿔 warning weak. 노랑 Callout 안 배지는 노랑 배지 금지 → **흰 알약**(`Box` 면 `--seed-color-bg-layer-default` · `--seed-radius-full` · 안쪽 좌우 `--seed-dimension-x2_5` · 글자 `t4` 굵게 `fg-warning-contrast`) | `--seed-color-bg-layer-default` · `--seed-radius-full` · `--seed-dimension-x2_5` | `ui-detail:H` · `usability:일관성` · `ui-10` |

### 20.3 예외 · 빈 · 로딩 한 모양 (ui-07 · 12 · 13 · 16 · 23)

| 규칙 | 값 | 근거 |
|---|---|---|
| **한 모양**: 예외(error · empty · logged-out · 만료 · 지역 밖 · 닫힘)는 **진입점과 관계없이 같은 구조** — 아이콘 → `t10` 굵게 제목(무슨 일) → 보조 `t6` 또는 `Callout`(할 일) → 행동 버튼. 스플래시 오류도 같다 — 로고 + 작은 가운데 버튼은 폐기(§19.1 대체). 같은 "연결 실패"가 어디서 나도 같은 그림 · 같은 제목 위치 · 같은 크기 버튼 | §7 · §1 예외 · `usability:일관성` · `ui-07` |
| **아이콘 크기 두 가지(기준 = 본문이 이어지는가)**: ① **본문이 이어지지 않는 예외**(위 모든 상태 + 앱 `error` 전부 · `as-request.pay-error` · `measure-request.out-of-area` · `out-of-area-applied`) = **96**(`calc(var(--seed-dimension-x16) * 1.5)`, 면 · 타일 없이 PNG 만 — §1 의 `bg-brand-weak` 타일은 96 단계에서 쓰지 않는다). ② **본문이 이어지는 예외**(`quote-checkout.pay-error`) · 상태 머리글 · 시트 머리 = 64 그대로 | `--seed-dimension-x16` | `ui-detail:M` · `ref:toss` · `ui-12` |
| **세로 위치**: 본문 영역(앱 바 아래 ~ 하단 행동 영역 · 탭 바 위)을 `flex: 1` 로 잡고 그 안에서 블록을 **세로 가운데**에 두되 눈에 가운데로 보이게 **아래 보정 `padding-bottom: --seed-dimension-x16`**. 위 1/3 에 몰리고 아래가 빈 배치 금지. 탭 화면은 탭 바 위 영역에서 같은 규칙, 버튼은 블록 안(§16.1). 블록 좌우 `--seed-dimension-x6`, 블록 안 간격은 §1 예외 화면 구성 그대로 | `--seed-dimension-x16` · `--seed-dimension-x6` | `ui-detail:M` · `ui-12` |
| **스플래시 오류**: 앱 바 없음. 위 한 모양 그대로 — `network-error` 96 → `t10` 제목 → 보조 한 줄 `t6` → 화면 아래 고정 흰 행동 영역에 **`brandSolid large`**([다시 시도] `retry-splash`). 로고는 오류에서 그리지 않는다(기본 상태만 로고) | `--seed-color-bg-brand-solid` · `--seed-color-bg-layer-default` · `--seed-radius-r6` | `ui-07` |
| **둘째 길(ui-12)**: `my-orders.empty` 만 주 버튼([실측 의뢰하기]) 바로 아래 `ActionButton ghost medium` 한 줄([시공 사례 보기] — 홈 시공 사례로 이동). 새 라벨은 ux-writer 요청 · 구조(screens.json 주 행동)는 바뀌지 않는 보조라서 코디네이터 확인 필요. wallet · deposit · chat 의 빈 상태는 둘째 길 없음 | `--seed-color-fg-neutral-muted` | `ui-12` |
| **로딩 뼈대 = 실제 배치(ui-13)**: 뼈대는 **실제 부품의 크기 · 순서 · 모서리 그대로**, 낱개로. `home.loading` = 주문 카드 `r6`(실제 카드 높이) → 가격 알아보기 카드 `r6` → 바탕 위 섹션 제목 줄(폭 `calc(var(--seed-dimension-x16) * 2)` · 높이 `--seed-dimension-x6`) → **도어 칸 9개 낱개**(`r4`, 3열, 칸 높이는 실제 칸) → 섹션 제목 줄 → 사례 카드 2개(정사각 `r3` + 글 두 줄 자리) 2열 → 탭 바 그대로. 도어 9칸 · 사례 4칸을 큰 흰 카드 하나에 담거나 주문 · 가격 카드를 하나로 합치지 않는다. 다른 화면 loading 도 같다(실제 카드 수 · 순서) | `--seed-radius-r6` · `--seed-radius-r4` · `--seed-radius-r3` · `--seed-dimension-x6` | `ui-detail:E` · §7 · `ui-13` |
| **`quote-checkout.pay-error`(ui-23, 코디네이터 결정 — 규칙을 코드에 맞춤)**: 다른 예외 화면과 같은 **예외 머리글**(`pay-fail` 아이콘 64 + `t10` 제목)을 그대로 쓴다 → `Callout critical`(할 일만) → 큰 총액 · 카드 → 결제 바. 본문이 이어지므로 아이콘은 64. 제목 = 무슨 일, 큰 총액 = 다시 결제할 금액이라 다른 정보로 보고 둘 다 둔다(§1 의 "큰 제목을 더하지 않는다" 문장 대체) | `--seed-font-size-t10` · `--seed-font-size-t13` | `ui-23` · `ui-detail:H` |
| **`measure-request.out-of-area-applied`(ui-16)**: 예외 머리글(`out-of-area-green` 96 + 제목) → **진녹 체크 + 한 줄 안내**(`applied-notice`: `Icon` 체크 20 `--seed-color-fg-brand-contrast` + `Text` `t5` `--seed-color-fg-neutral`, 가운데, Callout 아님 · 면 없음) → 하단 행동 영역 [주소 다시 입력](`edit-address`, **`brandSolid large`** — 이 상태의 유일한 주 행동). 비활성 [알림 신청 완료] 버튼은 없다. `out-of-area`(신청 전)는 [알림 받기] `brandSolid large` + 보조 [주소 다시 입력] `ghost medium` 그대로 | `--seed-color-fg-brand-contrast` · `--seed-color-bg-brand-solid` · `--seed-color-fg-neutral` | `usability:피드백` · `ui-16` |

### 20.4 login-start.error 위계 (ui-06)

| 규칙 | 값 | 근거 |
|---|---|---|
| **"채움 버튼 하나" 와 카카오 노랑의 관계**: §8 의 "채움 주 버튼 하나"는 **OPK 면 색(진녹) 기준**이다. 카카오 공식 노랑 면은 제3자 브랜드 가이드가 면 색을 정한 부품이라(§19.3 ①) 이 계산에서 빼고, 위계는 **크기 · 순서 · 위치**로 만든다 | `--seed-color-bg-brand-solid` | `ui-detail:F` · §19.3 · `ui-06` |
| **error 에서**: [다시 시도](`retry-login`) = **`ActionButton brandSolid size="large"`**(카카오와 같은 높이 · 글자 크기 — medium 40 폐기, §19.8 rv-89 값 대체), `Callout critical` 바로 아래(간격 `--seed-dimension-x2`) · 방식 버튼 묶음 맨 위 = **읽는 순서 1번**. 카카오는 공식 면 · 글 그대로 둘째. 네이버 · Apple · 휴대폰 흰 면 그대로. 진녹 `brandSolid` 는 login-start 에서 이 버튼 하나뿐(다른 상태 불변) | `--seed-color-bg-brand-solid` · `--seed-dimension-x2` | `law:피츠의 법칙` · `ui-06` |
| **두 묶음 간격(검수 권장 · pv-38 후속)**: error 에서 [다시 시도] 와 카카오 사이 간격 = **`--seed-dimension-x4`**(방식 버튼끼리 `--seed-dimension-x2_5` 보다 넓게 — 위 [다시 시도] 한 묶음 · 아래 방식 버튼 4개 한 묶음으로 읽힘). 시안은 시트 gap x3 + 오류 묶음 아래 x1. 360×844 스크롤 0 · [둘러보기] 아래 끝 ≤ 832 는 재측정 | `--seed-dimension-x4` · `--seed-dimension-x2_5` | `ui-detail:H` · `usability:근접성` |
| **첫 화면 높이(pv-35)**: large 는 medium 보다 높아 error 의 3D 히어로 칸을 **136 → 120** 으로 줄여 흡수한다(글자 크기 · 방식 버튼 · [둘러보기] 크기는 불변). 360×844 에서 [둘러보기] 아래 끝 ≤ 832 · 스크롤 0 은 빌더가 `measure` 로 확인한다 — 안 들어오면 값을 더 넣지 않고 보고 | `--seed-dimension-x4` · `--seed-dimension-x5` | `usability:서비스 주도권` · pv-35 |

### 20.5 같은 부품 같은 모양 (ui-08 · 11 · 25 · 29 · 30 · 31 · 34 · 35 · 36 · 37 · 38)

| 요소 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| **지갑 잔액 카드**(`wallet-balance-card`, my 지갑 요약 · wallet 잔액 카드 · **deposit 합계 카드 `deposit-summary-card` 공통**, ui-08 · LQ-012 — 지갑 → 보증금으로 오가도 금액 위치가 튀지 않는다. 보증금은 아이콘 `my-deposit` 40 · 충전금/환불금 행 없음 · `›` 없음) | 한 부품 · 한 배치: 왼쪽 아이콘 칸 40 → 오른쪽에 **라벨 `t4` 보조색 → 금액 `t9` 굵게 두 줄이 한 시작선**(아이콘 칸 오른쪽 `--seed-dimension-x3`). wallet 의 충전금 · 환불금 두 행은 카드 안 아래(위 구분선 `stroke-neutral-subtle` · 위 `--seed-dimension-x4`) 전체 폭 — 금액이 카드 왼쪽으로 내려오지 않는다. 마이만 오른쪽 `›` | `--seed-dimension-x10` · `--seed-dimension-x3` · `--seed-font-size-t9` · `--seed-color-stroke-neutral-subtle` | `ui-detail:D` · `ui-08` |
| **인증번호 다시 받기**(`sms-resend` · `sms-help-link`, ui-11) | `sms-resend` = `ActionButton neutralWeak medium` **전체 폭**, 그 아래 가운데 `sms-help-link`(인증문자가 안 와요) `ghost medium`. 시트 · `profile-edit.reauth` 모두 같다. 흰 면(시트 · 카드) 위에서만(§4) | `--seed-dimension-x10` · `--seed-color-fg-neutral-muted` | `usability:일관성` · `ui-11` |
| **단계 표시줄**(`signup-step-indicator`, ui-34) | 오른쪽 라벨 칸 **폭 고정**(`calc(var(--seed-dimension-x16) * 1.5)`, 오른쪽 정렬) — 단계가 바뀌어도 막대 길이가 흔들리지 않는다. 단계가 1개인 시트(기존 회원 인증)는 **막대와 라벨을 모두 숨긴다**. §19.8 rv-86 간격(≥ x3)은 그대로 | `--seed-dimension-x16` · `--seed-dimension-x3` | `ui-detail:D` · `ui-34` |
| **은행 · 계좌 입력**(`bank-select` · `account-input`, ui-31) | 둘 다 outline large 입력 모양(흰 면 · 1px `stroke-neutral-weak` · `r3` · 높이 `--seed-dimension-x14`). 은행 `Select` 가 outline 변형을 주지 않으면 같은 값을 CSS 로 맞춘다(빌더 확인) — 회색 채움 칸 금지 | `--seed-radius-r3` · `--seed-color-stroke-neutral-weak` · `--seed-dimension-x14` | `usability:일관성` · `ui-31` |
| **도어 타일 보충 줄**(`measure-request.default`, ui-29) | 제목 `t5` 중간 → 보충 줄 `t4` **`fg-neutral` 중간 굵기**(본문색 — 설명보다 한 단계 진함) → 설명 `t4` `fg-neutral-muted` 보통. 보충 ↔ 설명 `--seed-dimension-x1`(기존 x0_5). 세 줄이 한 문단으로 읽히지 않게 한다 | `--seed-color-fg-neutral` · `--seed-color-fg-neutral-muted` · `--seed-dimension-x1` | `ui-detail:A` · `ui-detail:B` · `ui-29` |
| **탈퇴 두 카드**(`withdraw.default`, ui-30) | 두 카드 모두 제목(`t7` 굵게) + **같은 글머리**(앞 칸 `--seed-dimension-x5`): 사라지는 것 = 엑스 `--seed-color-fg-critical`, 남는 것 = 체크 `--seed-color-fg-brand-contrast`. 색만이 아니라 모양(엑스 · 체크)과 제목 글자로 구분. "사라지는 것" 제목 문구는 ux-writer | `--seed-font-size-t7` · `--seed-color-fg-critical` · `--seed-color-fg-brand-contrast` | `ui-detail:A` · `ui-30` |
| **내가 남긴 후기**(`order-detail.done-review-*` · `as-requested`, ui-37 — `done` 은 후기 없는 주문이라 후기 카드 없음, rv-103) | 읽기 전용 `StarRating`(`readOnly` · 별 크기 `--seed-dimension-x5` · 단계 라벨 없음) + 고른 장점 태그(`Badge neutral weak medium`). 글자만 "별점 5점" 금지 | `--seed-dimension-x5` | `usability:일관성` · `ui-37` |
| **사진 카드 숫자**(`as-request.default`, ui-38) | `0/5` 는 **추가 칸 안 하나만**. 카드 머리 오른쪽 숫자는 없앤다 | — | `ui-detail:H` · `ui-38` |
| **프로필 아바타**(`my.default` 56 · `MasterCard` 48, ui-36) | 사진이 없으면 `Avatar.Fallback` = 면 `--seed-color-bg-brand-solid` + 글자 `--seed-color-fg-neutral-inverted` 굵게(56 칸 `t7` · 48 칸 `t6`). 흰 원 + 회색 글자 폐기 | `--seed-color-bg-brand-solid` · `--seed-color-fg-neutral-inverted` · `--seed-font-size-t7` · `--seed-font-size-t6` | `ui-detail:M` · `ui-36` |
| **신뢰 카드 사실 줄**(`home` 전 상태, ui-35) | 사실 줄은 `text-wrap: balance` 를 쓰지 않고 `keep-all` 기본 줄바꿈 · 체크 동그라미는 **첫 줄 높이 칸의 가운데**(`align-items: flex-start`) | `--seed-font-size-t5` | `ui-detail:G` · `ui-detail:D` · `ui-35` |
| **주문 줄 썸네일**(`my-orders`, ui-25) | 모든 줄 정사각 `object-fit: cover` — 세로로 긴 사진도 칸을 채운다(§17). 회색 여백 금지 | `--seed-radius-r3` | §17 · `ui-25` |

### 20.6 잠김 · 완료 · 그 밖 표현 (ui-14 · 15 · 18 · 19 · 20 · 22 · 24 · 26 · 27 · 28 · 32 · 33 · 39)

| 요소 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| `chat.number-warning` **잠긴 보내기**(ui-14) | `chat-send` 잠금 = §4 비활성 주 버튼 모양(면 `bg-disabled` + 1px `stroke-neutral-weak` + 글자 `fg-neutral-subtle`) — 입력이 빈 때와 한 모양. 검정 글자 + 회색 면 변형 금지 | `--seed-color-bg-disabled` · `--seed-color-stroke-neutral-weak` · `--seed-color-fg-neutral-subtle` | `ui-detail:L` · §16.5 · `ui-14` |
| `masked-call.connecting` **[취소]**(ui-15) | 연회색 바탕 위라 `ActionButton neutralOutline medium`(흰 면 + 선). `neutralWeak` 는 바탕과 같은 면이라 안 보인다(§4) | `--seed-color-stroke-neutral-weak` | `ui-detail:H` · `ui-15` |
| `measure-payment` **요약 한 줄**(`request-summary`, ui-18) | 값 묶음마다 `white-space: nowrap` 덩어리(`<span>`), 가운뎃점은 **앞 덩어리 끝에 붙인다**(줄이 점으로 시작하지 않게) — 줄은 덩어리 사이에서만 꺾인다. 최대 2줄 · `t4` 보조색 | `--seed-font-size-t4` · `--seed-color-fg-neutral-muted` | §13 · `ui-detail:G` · `ui-18` |
| **진행 막대 단계 이름 칸**(`StepProgress` · `StageProgress`, ui-19) | 이름 칸 `min-height: calc(1.35em * 2)` · 위 정렬(홈 도어 칸 이름과 같은 방식) — 한 줄 이름이 섞여도 칸 높이가 같아 막대 아래가 들쭉날쭉하지 않다. 줄바꿈은 어절 단위 그대로 | `--seed-font-size-t4` | `ui-detail:G` · `ui-19` |
| `measure-payment.default` **첫 화면**(ui-20) | `fee-included` 세 줄 행 높이 `--seed-dimension-x10`(기존 x14 → 줄임) · 아이콘 `--seed-dimension-x6`. 360×780 에서 `cancel-rule` 카드 제목 + 첫 문장이 결제 바 윗선 위에 오는지 `measure` 로 확인 — 안 되면 값을 더 넣지 않고 보고 | `--seed-dimension-x10` · `--seed-dimension-x6` | §1 · `law:선택적 주의` · `ui-20` |
| `wallet.charge-sheet` **충전 입력**(ui-22) | `charge-input` 값은 천 단위 쉼표 + 접미 `원`(예 `10,000원`) — 칩 선택 · 직접 입력 모두 같은 형식. 입력 동작(`inputMode numeric`)은 그대로, **표시만** 형식. 바로 아래 [10,000원 충전하기] 와 같은 형식 | — | §3 통화 형식 · `ui-detail:I` · `ui-22` |
| `order-detail.done` **A/S 요청**(`request-as`, ui-24) | 머리글 아래 글자 버튼 폐기 → 카드 행 **"A/S 요청 ›"**(`List` 줄 · 높이 `--seed-dimension-x14` · 글 `t5` 중간 · 오른쪽 `›`)로, 고객센터 문의 행과 같은 카드 안. 동작(`open-as-request` · 보증 기간 분기)은 그대로 | `--seed-dimension-x14` · `--seed-font-size-t5` | `ui-detail:F` · `usability:가시성` · `ui-24` |
| **빈 사진 칸**(`completion-review.review` · `issue-report-sheet` · `as-request.default`, ui-26) | 점선 `1px dashed var(--seed-color-stroke-neutral-muted)` + 가운데 `+`(`fg-neutral-subtle`) · 모서리 `r3`. 실선 테두리 흰 칸 금지(§7 empty) | `--seed-color-stroke-neutral-muted` · `--seed-color-fg-neutral-subtle` · `--seed-radius-r3` | §7 · `ui-26` |
| `home.multiple` **카드 위치 표시**(`order-card-dots`, ui-28) | 가로 넘기는 주문 카드 아래 가운데 `PageDots`(Custom 재사용, 위 `--seed-dimension-x3`) — 스크롤 위치로 현재 점 갱신, 접근성 이름 `n/전체`. 점 색 §20.2 | `--seed-dimension-x3` · `--seed-color-fg-neutral-subtle` | `usability:변화제시성` · `ui-28` |
| `quote-checkout.recalculating` **잠긴 결제**(`pay-locked`, ui-32) | 라벨은 행동 그대로("결제하기") · 잠금 모양(§4). **이유 문장은 버튼 바로 위 한 줄**(`pay-locked-reason`, `t4` 보조색, 가운데, 줄과 버튼 사이 `--seed-dimension-x3`) — 라벨에 넣지 않는다 | `--seed-font-size-t4` · `--seed-color-fg-neutral-muted` · `--seed-dimension-x3` | `ui-detail:L` · `ui-32` |
| `quote-checkout.default` **글자 버튼**(`decline-quote`, ui-33) | 밑줄 없음 · 다른 글자 버튼(둘러보기 · 로그인)과 같은 `ghost medium` 보조색 | `--seed-color-fg-neutral-muted` | `usability:일관성` · `ui-33` |
| `onboarding` **그림 세로 자리**(ui-39 → onb-2 로 대체) | 그림 아래 정렬은 폐기. 그래픽 칸(고정 240)은 글 · 점과 한 묶음으로 세로 가운데 정렬 — 위 40% 가 비는 문제 해소. 제목 시작선은 세 장 같다(§19.2). 그림 재질 = 크림 문틀(§20.1, 소스 담당) | `--seed-dimension-x6` | `ui-detail:D` · `ui-detail:M` · onb-2 |

### 20.7 screens.json v5 새 상태 · 겹침 (seed-map · visual-spec 에 반영)

| 상태 | 구성 · 규칙 | 근거 |
|---|---|---|
| `as-request.paying` (주 행동 none) | 입력 폼 화면 그대로(읽기 전용) + 하단 행동 영역의 버튼이 **같은 자리 · 같은 크기에서 `ProgressCircle` 24 + "결제하고 있어요"**(`brandSolid large loading`, `aria-disabled` — §19.4 `name-saving` 과 같은 모양). 눌림 없음 · 입력 잠금. 새 요소 `pay-progress` | `usability:오류감지성` · pv-32 |
| `as-request.pay-error` (single: `retry-payment`) | 앱 바 → 예외 머리글(`pay-fail` **96** + `t10` 제목) → `Callout critical`(할 일: "A/S 요청은 아직 접수되지 않았고 입력한 내용은 그대로예요") → 하단 행동 영역 [다시 결제하기] `brandSolid large`. `measure-payment.error` 와 같은 구조 | §1 예외 · `usability:오류회복성` |
| `as-request.wallet-insufficient` (single: `charge-wallet`) | §16.6 「지갑 잔액 부족」과 같은 구조: 맨 위 `Callout warning`(부족 금액 · 할 일만) → 카드[방문비 요약 `visit-fee-card`] → 결제 수단 카드(라디오 · 잔액 · 부족 금액 줄 `fg-critical` + `부족` + `−`) → 하단 행동 영역 [지갑 충전하기] `brandSolid large` 위 + 회색 비활성 [방문비 결제하기](§4) 아래. 충전은 시트(`wallet-charge` 64, 부족 금액 이상 가장 작은 1만 원 단위 미리 선택) → 끝나면 이 화면으로 자동 복귀 | `law:작업 기억` · rv-71 |
| `as-request.submitted-paid` (single: `back-to-order`) | `submitted` 와 같은 머리글(`celebrate` 64) → 카드[결제한 방문비: `AmountRows` 결제 수단 · 금액 + **환불 안내 `visit-refund-note`**("기사님이 방문하지 못하면 전액 환불해요" — 카드 안 본문 `t5`, §4 돈 안내는 카드 글자)] → 카드[다음 일 두 줄] → [주문 상세로 돌아가기] `brandSolid large` | ux-09 · wr-01 |
| `issue-result.compensation-received` (single: `view-wallet-compensation`) | `compensation` 과 같은 순서에서 받기 버튼을 빼고: 보상 카드에 받은 금액 `t9` 굵게 + **"지갑 환불금으로 들어왔어요" 한 줄**(`compensation-received-note`, `t5` 본문색) → 하단 행동 영역 [지갑에서 확인하기] `brandSolid large`(지갑 `?filter=compensation`). 머리글 아이콘 `issue-compensation` 64 | wr-02 · `usability:피드백` |
| `order-detail.cancelled` (none) | `closed` 와 같은 구조(머리글 아이콘 `closed-x` 64 → 배지 `Badge neutral outline large`("취소" — `weak` 는 같은 회색 바탕 위에서 1.00:1 로 사라져 이 상태만 outline: 선 `--seed-color-stroke-neutral-muted` · 글자 `--seed-color-fg-neutral-muted`, LQ-017. `closed` 의 배지는 그대로) → 제목 → 보조 한 줄, 기한 줄 없음) → 카드[진행 상황: 실측 단계 "취소" · 시공 단계 "진행하지 않음"] → 카드[취소 이유 · 환불 여부 `closed-reason`] → 카드[의뢰 내용 · 결제 내역] → 카드[고객센터 문의 한 행 `contact-support`] → `customer-support-sheet`. "종료" 말 · 주 버튼 없음 | wr-11 |
| `measure-request.out-of-area-applied` (single: `edit-address`) | §20.3 | ui-16 |
| `customer-support-sheet` (공통: order-detail in-progress · closed · cancelled · issue-reported · issue-result.appeal-rejected · chat.closed · my.default · my.logged-out) | SEED `BottomSheet`(§19.4 시트 공통 — 손잡이 · 닫기). 머리 `my-support` 64(칸 왼쪽 끝 = 제목 시작선) → 제목 `t7` 굵게 → 안내 한 줄 `t4` 보조색(전화는 평일 오전 9시~오후 6시, 가 값 — content) → **[카카오톡 채널 상담] `brandSolid large`(주, 시트의 유일한 주 버튼)** → [전화 상담] `neutralWeak large`(흰 시트 위라 면이 보인다, 사이 `--seed-dimension-x2`). **카카오 노랑은 쓰지 않는다**(§19.3 ⑤ — 노랑은 `SocialLoginButton` 안에서만). 8곳 모두 같은 testid · 같은 모양 | `ui-detail:F` · pc-45 · F16 |
| `wallet` **보상 칩 · 보상 행**(`history-chip-compensation`) | 내역 칩 순서: 전체 · 충전 · 결제 사용 · 환불 입금 · **보상**. 칩 5개는 가로 스크롤 없이 `flex-wrap`(간격 `--seed-dimension-x2`, 칩 높이 `--seed-dimension-x10` 고정) — 360 에서도 넘침 0. 보상 행: 왼쪽 날짜 · "보상 입금" `t4` 보조색 / 오른쪽 `+` 금액 `t5` 굵게(§16.6 부호 + 라벨). `?filter=compensation` 으로 열면 보상 칩이 미리 선택(진녹 solid) | `--seed-dimension-x2` · `--seed-dimension-x10` | wr-02 · §16.6 |

### 20.7b 환불 계좌 · 보상 받는 곳 · 환불 안내 · 운영 시간 밖 (screens.json v5 회차 16 · pc-56 · 57 · 58)

| 요소 | 구성 · 규칙 | 토큰 | 근거 |
|---|---|---|---|
| **환불 계좌 입력 한 부품**(`wallet.refund-account-sheet` · `withdraw.refund-account` 공통) | 은행 `select-bank`(`Select` · 누르면 `refund-bank-select-sheet` — 은행 `RadioGroup` 행) → `account-number-input`(`TextField outline large` `inputMode numeric`) → `account-holder-input`(예금주, `outline large`). **세 입력이 같은 모양**(흰 면 · 1px `stroke-neutral-weak` · `r3` · 높이 x14, §20.5 ui-31), 사이 `--seed-dimension-x3`. 두 화면은 같은 부품 · 같은 testid | `--seed-radius-r3` · `--seed-color-stroke-neutral-weak` · `--seed-dimension-x14` · `--seed-dimension-x3` | `usability:일관성` · pc-57 |
| **wallet 환불금 줄 `withdraw-refund`** | 잔액 카드(§20.5 `wallet-balance-card`) 아래 환불금 행 오른쪽에 [계좌로 받기] `neutralWeak medium`(누르는 영역 x10 이상, 흰 카드 위). 충전금 행에는 버튼 없음. **`refund-zero` · `empty`(환불금 0원)**: 같은 버튼을 §4 비활성 모양으로 두고 **바로 아래 한 줄** `refund-disabled-reason`(`t4` 보조색) — 눌러도 반응 없는 버튼을 이유 없이 두지 않는다. 주 버튼은 [충전하기] 하나(`brandSolid large`) 그대로 | `--seed-dimension-x10` · `--seed-color-fg-neutral-muted` | `usability:오류예방` · pc-57 |
| **`refund-account-sheet`** | `BottomSheet`(§19.4 시트 공통). 머리 `my-wallet` 64(칸 왼쪽 끝 = 제목 시작선) → 제목 `t7` 굵게 → **신청 금액 면**(`Box` `--seed-color-bg-neutral-weak` · `r3` · 안쪽 x4: 라벨 `t4` 보조색 + 금액 `t9` 굵게 — 환불금 전액, 흰 시트 안이라 회색 면 rv-56) → 입력 3개 → 입금 시기 `refund-timing-note`(`t4` 보조색 · **왼쪽 정렬** · 입력 아래 · 버튼 바로 위, rv-91) → [환불 신청하기] `submit-refund` `brandSolid large`(시트의 유일한 주 버튼, 입력이 비면 §4 비활성 모양) | `--seed-color-bg-neutral-weak` · `--seed-radius-r3` · `--seed-font-size-t9` · `--seed-font-size-t4` | rv-56 · rv-91 |
| **`refund-requesting`**(none) | `submit-refund` 가 **같은 자리 · 같은 크기에서 `ProgressCircle` 24 + "신청하고 있어요"**로 바뀌고 잠긴다(§19.4 `name-saving` 과 같은 모양). 입력 3개는 `readOnly`(글자 `fg-neutral` · 면 `bg-layer-basement`, §19.8 rv-87) | `--seed-color-fg-neutral` · `--seed-color-bg-layer-basement` | pv-32 · rv-87 |
| **`refund-error`**(single `retry-refund`) | 시트 머리 아이콘 `status/pay-fail.png` 64(`charge-error` 와 같은 기준) · 버튼 바로 위 `Callout critical`(`refund-error-message` — 실패 이유 + "신청되지 않았고 잔액은 그대로예요") · `submit-refund` 자리에 [다시 시도] `brandSolid large`. 입력한 은행 · 계좌번호 · 예금주는 유지 | `--seed-color-bg-brand-solid` | `usability:오류회복성` |
| **`refund-requested`**(single `open-charge`) | 시트가 닫히고 `refund-requested-toast`(`Snackbar`)가 뜬 뒤에도 **화면 위(앱 바 아래 · 잔액 카드 위)에 신청 완료 카드** `refund-requested-notice`가 남는다: 흰 카드 `r6` 안 진녹 체크 20(`fg-brand-contrast`) + 한 줄 굵게(신청 금액) + `t4` 보조색 한 줄(입금 계좌 끝 4자리 · 영업일 3~5일). **Callout 아님**(§4 안내 톤). 환불금 칸은 신청한 만큼 줄고 내역에 "환불 신청" 줄(부호 + 라벨, §16.6) | `--seed-color-fg-brand-contrast` · `--seed-radius-r6` | `usability:피드백` |
| **`compensation-method-sheet`**(issue-result.compensation) | `BottomSheet`. 머리 `issue-compensation` 64 → 제목 `t7` → 보상 금액 `t9` 굵게 → **[지갑 환불금으로 받기] `brandSolid large`**(`compensation-to-wallet`, 시트의 유일한 주 버튼 — 바로 받는 쪽) → [계좌로 받기] `neutralWeak large`(`compensation-to-account`, 사이 `--seed-dimension-x2`) → 그 아래 입금 시기 한 줄 `compensation-account-note`(`t4` 보조색). 어느 쪽이든 `compensation-received` 로 이어진다(지갑 선택은 `compensation-received-toast`) | `--seed-color-bg-brand-solid` · `--seed-dimension-x2` · `--seed-font-size-t9` | `ui-detail:F` · pc-58 |
| **환불 안내 세 줄**(`refund-amount-line` · `refund-destination-line` · `refund-timing-note`) | 취소 확인창 7 · `refund-confirm-dialog` · `order-detail.cancelled` 카드 공통, 같은 순서 · 같은 모양: **환불 금액**(`AmountRows` 줄, `t6` 굵게 — 가장 먼저) → **받는 곳**(라벨 `t4` 보조색 + 값 `t5` — 결제한 수단 그대로, 지갑으로 냈으면 지갑 환불금) → **입금 시기**(`t4` 보조색 한 줄, 영업일 3~5일). 환불 없음(결제 전 · 당일 취소 등)은 **"환불 금액 0원 + 이유" 한 줄만**. 확인창은 §7 규칙(금액을 가장 먼저 · 버튼 세로 쌓기) 그대로. `cancelled` 는 카드[취소 이유 · 환불 안내] `refund-info-card` 안 | `--seed-font-size-t6` · `--seed-font-size-t5` · `--seed-font-size-t4` · `--seed-color-fg-neutral-muted` | `usability:정확성` · pc-56 |
| **운영 시간 밖 고객센터 시트**(`my.support-after-hours` · `customer-support-sheet-after-hours`) | `customer-support-sheet`(§20.7)의 시간 밖 모습 — 같은 컴포넌트라 8개 진입점이 함께 바뀐다. 전화 줄 `support-call` = **§4 비활성 모양**(면 `bg-disabled` + 1px `stroke-neutral-weak` + 글자 `fg-neutral-subtle`, tel 링크 없음), 버튼 바로 위 `support-hours-note`(`t4` 보조색 · 두 줄까지 · 왼쪽 정렬 · 이유 줄 규칙 rv-91). [카카오톡 채널 상담] `support-kakao` 는 그대로 눌린다(시트의 주 버튼) | `--seed-color-bg-disabled` · `--seed-color-stroke-neutral-weak` · `--seed-color-fg-neutral-subtle` · `--seed-font-size-t4` | `ui-detail:L` · rv-91 |


### 20.8 빌더 반영 목록 (지적 id별 — 요소 · 값)

| id | 요소 | 반영 값 |
|---|---|---|
| ui-01 · 02 · 03 | 3D 아이콘 전체 | §20.1 배치표 파일 · 칸으로 교체. `issue-result.default` → `issue-received.png`(`status/issue.png` 는 `withdraw.blocked` 만) · `home.logged-out` 소개 → `onboarding/login-hero.png` · 취소 `closed-x`(회색) · 지역 밖 `out-of-area-green`. 코드 속 파일명 상수만 바꾼다 |
| ui-04 | `status-line-2` · 홈 주문 카드 · my-orders 줄의 기한 글자 | 글자색 `--seed-color-fg-warning` → `--seed-color-fg-warning-contrast`(전부). 측정 ≥ 4.5 |
| ui-05 | my-orders 상단 `Tabs` 비선택 | 글자 `--seed-color-fg-neutral-muted` |
| ui-06 | `login-start.error` `retry-login` | `brandSolid large` · 히어로 칸 136 → 120 · Callout 바로 아래 x2 · 360×844 [둘러보기] 아래 끝 ≤ 832 · 스크롤 0 |
| ui-07 | `splash.error` · 모든 error | 아이콘 96 → `t10` 제목 → 보조 → 아래 고정 `brandSolid large`. 스플래시 로고 · 작은 가운데 버튼 삭제 |
| ui-08 | `wallet-balance-card`(my · wallet) | 한 부품 · 라벨 · 금액 한 시작선(아이콘 칸 오른쪽 x3), 충전금 · 환불금 행은 카드 아래 전체 폭 |
| ui-09 | order-detail `status-line-2` | `t5` 중간 · 기한 = `fg-warning-contrast` · 그 밖 `fg-neutral-muted`(본문 검정 삭제) |
| ui-10 | 상태 배지 전체 · 남은 일수 배지 | `Badge size="large"` · 같은 라벨 = 같은 톤 · `unassigned-24h` 라벨 교체(ux-writer) 후 warning weak · 노랑 Callout 안 배지 = 흰 알약 |
| ui-11 | `sms-resend` · `sms-help-link`(시트 3곳 + `profile-edit.reauth`) | `neutralWeak medium` 전체 폭 + 아래 가운데 `ghost medium` |
| ui-12 | 빈 · logged-out 상태 | 아이콘 96 · 본문 영역 세로 가운데(아래 보정 x16) · `my-orders.empty` 둘째 길 `ghost medium` |
| ui-13 | `home.loading` | 실제 배치 그대로 낱개 뼈대(§20.3) |
| ui-14 | `chat-send`(number-warning) | §4 비활성 모양 |
| ui-15 | `cancel-call`(masked-call.connecting) | `neutralOutline medium` |
| ui-16 | `measure-request.out-of-area-applied` | `applied-notice` 진녹 체크 + 한 줄 · [주소 다시 입력] `brandSolid large` · 비활성 [알림 신청 완료] 삭제 |
| ui-17 | `PageDots` 비선택 점 | `--seed-color-fg-neutral-subtle` |
| ui-18 | `request-summary`(measure-payment) | 값 묶음 nowrap · 가운뎃점은 앞 덩어리 끝 |
| ui-19 | `StepProgress` · `StageProgress` 이름 칸 | `min-height: calc(1.35em * 2)` 위 정렬 |
| ui-20 | `fee-included`(measure-payment.default) | 행 높이 x14 → x10 · 360×780 취소 규칙 첫 문장 결제 바 위 측정 |
| ui-21 | 달력 3곳 | 요일 muted · 날짜 `fg-neutral` · 지난 날짜 `fg-neutral-subtle` 취소선 없음 · 오늘 = 아래 점 x1 |
| ui-22 | `charge-input` | `10,000원` 형식 표시 |
| ui-23 | `quote-checkout.pay-error` | 규칙을 코드에 맞춤 — 코드 변경 없음(예외 머리글 64 유지) |
| ui-24 | `request-as`(order-detail.done) | 카드 행 "A/S 요청 ›" |
| ui-25 | `order-row-thumb` | `object-fit: cover` 정사각 |
| ui-26 | 빈 사진 칸 3곳 | 점선 + `+` |
| ui-27 | home.logged-out 소개 아이콘 | `onboarding/login-hero.png` 64 |
| ui-28 | `home.multiple` | `order-card-dots`(`PageDots`) |
| ui-29 | 도어 타일 보충 줄 | `t4` `fg-neutral` 중간 · 보충 ↔ 설명 x1 |
| ui-30 | `withdraw.default` 두 카드 | 제목 + 엑스 · 체크 글머리 |
| ui-31 | `bank-select` · `account-input` | 같은 outline large |
| ui-32 | `pay-locked`(recalculating) | 라벨 "결제하기" + 이유는 버튼 위 `pay-locked-reason` |
| ui-33 | `decline-quote` | 밑줄 삭제 `ghost medium` |
| ui-34 | `signup-step-indicator` | 라벨 칸 폭 고정 96 · 1단계 시트는 막대 · 라벨 숨김 |
| ui-35 | home 신뢰 카드 | `balance` 삭제 · 체크 첫 줄 높이 맞춤 |
| ui-36 | `profile-avatar` · MasterCard Avatar.Fallback | 진녹 면 + 흰 이니셜 굵게 |
| ui-37 | order-detail.done · as-requested `my-review` | 읽기 전용 `StarRating` + 장점 태그 |
| ui-38 | `as-photo-card` | 카드 머리 `0/5` 삭제 · 칸 안만 |
| ui-39 | `onboarding-graphic` | (수정 라운드에서 onb-2 로 대체) 아래 정렬 폐기 · 가운데 묶음 정렬 · 그림 재질 크림 문틀(소스) |
| ui-40 | 로고 | 변경 없음(§0 예외 한 줄) |
| ui-41 | order-detail.measure-scheduled · default | 전화 안내 → `master-call-note`(기사님 카드 안) · 머리글 ≤ 3줄 |
| v5 | as-request 결제 4상태 · issue-result.compensation-received · order-detail.cancelled · measure-request.out-of-area-applied · customer-support-sheet · wallet 보상 칩 | §20.7 · seed-map 새 상태 7개 + 시트 8곳 |
| v5b | wallet 환불 4상태 · refund-account-sheet 계열 · compensation-method-sheet · my.support-after-hours · 환불 안내 세 줄 | §20.7b · seed-map 새 상태 5개(wallet 4 + my 1) · 시트 · 환불 안내 요소 · withdraw 입력 3개 · 환불 확인창 |

### 20.9 ux-writer 요청 (새 문구 · 키 이동 — 이 에이전트는 content.json 을 쓰지 않는다)

1. `customer-support-sheet` 문구 전부(제목 · 전화 시간 안내 · [카카오톡 채널 상담] · [전화 상담]) — 8곳 공통 키.
2. 새 상태 문구: `as-request.paying`(결제하고 있어요) · `pay-error` · `wallet-insufficient` · `submitted-paid` · `issue-result.compensation-received` · `order-detail.cancelled` · `measure-request.out-of-area-applied`(`applied-notice`) — content.json 에 있는지 확인 후 빠진 키만.
3. `unassigned-24h` 배지 라벨("배정 지연" 등) · 탈퇴 첫 카드 제목("사라지는 것") · `my-orders.empty` 둘째 길 라벨("시공 사례 보기") · `pay-locked-reason`(계산이 끝나면 결제할 수 있어요 — 라벨에서 이유 줄로 이동) · `master-call-note`(measure-scheduled 전화 안내를 셋째 줄에서 기사님 카드로 이동) · 스플래시 오류 제목.
4. 머리글 줄 수(ui-41): `order-detail.default` · `measure-scheduled` 제목 · 보조 · 셋째 줄 합쳐 3줄 이내 단축.
5. 회차 16 문구: wallet 환불 4상태 · 환불 계좌 시트(신청 금액 · 입금 시기 · 신청하기 · 처리 중 · 실패 · 완료 카드 · 비활성 이유 `refund-disabled-reason`) · 보상 받는 곳 시트 두 선택지 · `support-hours-note`(시간 밖) · 환불 안내 세 줄(받는 곳 · 입금 시기).

6. (v6 이번 묶음) **도어 타일 별칭 8칸 모두**(`measure-request.default`, 설명은 360 에서 2줄 이내) · `case-example-badge`("예시") · `case-detail-sheet` 문구(점 라벨 · 별점 읽기 라벨 · 정보 라벨 도어/지역/공간 · [이 문으로 가격 알아보기] · 닫기 이름) · `showcase-photo-picker`(소제목 "내가 올린 사진" · "기사님 시공 후 사진" · 0장 안내 · 선택 안내) · `privacy-guide-sheet`(제목 · 문장 3줄 · [확인했어요]) · `review-submitted-toast` · `review-visibility-badge` 3종 · `unpublish-case` · `unpublish-confirm-dialog` · `unpublished-toast` — 키 이름은 §20.13 요소 이름을 따른다.

### 20.10 측정 기록 (시안 · Playwright 직접 측정, 2026-11-06)

| 항목 | 360 | 390 |
|---|---|---|
| splash.error 문서 높이 · 가로 폭 · [다시 시도] 높이 · 윗변 | 844 · 360 · 52 · 776 | 844 · 390 · 52 · 776 |
| login-start.error [다시 시도] 높이 · 윗변 · [둘러보기] 아래 끝 · 문서 높이(창 844) | 52 · 470 · 832 · 844 | 같음 |
| my-orders 비선택 탭 글자 색 | rgb(85,93,109) = fg-neutral-muted | 같음 |
| 페이지 오류 · 가로 넘침 (splash.error · login-start.error · my-orders · onboarding) | 0 · 0 | 0 · 0 |

시안 캡처: capture --preview 20/20장 통과 (시안 해시 sha256:c185383e61ede410e3870f870f1cb54de349f9dbea9274060ad40c038c33f73d).

### 20.11 도어 종류 선택 타일 — 칸 구성 고정 (사용자 캡처 지적 · `measure-request.default` 8칸 + 모르겠어요)

> 문제: 별칭 줄이 일부(양개 · 포켓 · 폴딩)에만 없고 설명이 폴딩만 1줄이라 줄마다 칸 높이 · 설명 시작선이 달랐다(이전 pv-15 · pv-21 의 "없는 칸은 빈 줄 · 짝 칸에만 자리" 방식이 원인). 같은 부품이 칸마다 다른 모양이면 일관성이 깨진다(ux-principles §2.5). **내용이 아니라 칸의 짜임을 고정**한다. 별칭 문구는 ux-writer 가 동시에 쓴다(§20.9 6번).

| 규칙 | 값 · 토큰 | 근거 |
|---|---|---|
| **칸 짜임 고정(choice 8칸)** | 위에서 아래로 **아이콘 칸 72 → 이름 1줄 → 별칭 1줄 → 설명 2줄** 이 항상 이 순서 · 이 자리에 있다. 칸마다 있고 없고가 다르지 않다 — 별칭 · 설명은 **8칸 모두 문구가 있어야** 한다(없는 칸은 빈 줄로 메우는 것이 아니라 문구 누락이다). 안쪽 `--seed-dimension-x4` · 모서리 `--seed-radius-r4` · 아이콘 ↔ 이름 `--seed-dimension-x2_5` 모두 8칸 같다 | `ui-detail:B` · `ui-detail:D` · §2.5 |
| **자리 높이 고정(빈 줄이 아니라 최소 높이)** | 이름 = 1줄(`--seed-line-height-t5`, `word-break: keep-all` · 360 에서 한 줄에 들어와야 하며 넘치면 ux-writer 가 단축) · 별칭 = 1줄 높이(`--seed-line-height-t4`) · 설명 = **2줄 높이**(`min-height: calc(var(--seed-line-height-t4) * 2)`). 설명이 1줄이어도 2줄 자리를 차지한다. 이름 ↔ 별칭 `--seed-dimension-x0_5` · 별칭 ↔ 설명 `--seed-dimension-x1`, 8칸 같음 | `--seed-line-height-t5` · `--seed-line-height-t4` · `--seed-dimension-x0_5` · `--seed-dimension-x1` | `ui-detail:B` · `ui-detail:G` |
| **같은 높이 · 같은 시작선** | 8칸 모두 높이가 같고, **모든 줄**에서 이름 · 별칭 · 설명 윗변이 칸 윗변에서 같은 거리다. 360 · 390 · 430 모두 성립. 설명은 `text-wrap: balance` · `word-break: keep-all`, **360 에서 2줄을 넘기면 안 된다**(넘는 문구는 ux-writer 가 줄인다 — 높이를 최대로 막아 글이 잘리게 하지 않는다) | `--seed-dimension-x4` | `ui-detail:G` · `law:일관성` |
| **「모르겠어요」(wide 칸)** | 가로 한 칸 그대로(2열 전체 폭). 아이콘 **56**(`--seed-dimension-x14` — 다른 8칸의 72 보다 작게, pv-44 시안 코드 일치 2026-11-11) 왼쪽 + 이름 한 줄, 세로 가운데 정렬, 별칭 · 설명 없음 — **예외 칸이라 8칸 짜임을 따르지 않는다**. 라디오는 모든 칸 오른쪽 위 같은 자리 | `--seed-dimension-x14` | `ui-detail:D` |
| **홈 도어 그리드(3×3)** | 이미 이름 칸 두 줄 높이 고정(home `door-grid-label-height`)이라 같은 원칙 — 변경 없음 | — | pv-27 |

**빌더 확인**: `measure-request.default` 8칸 `.t-opt` 의 이름 · 별칭 · 설명 윗변 y 가 칸 윗변 기준 같은 거리(측정 · 360 · 390). `:empty { display: none }` · `.t-opt--pad` 처럼 칸마다 줄을 숨기거나 짝 칸 자리를 따로 두는 분기를 모두 없앤다.

### 20.12 "왼쪽 칸 · 금액/배지 칸 · 화살표" 목록 줄 — 오른쪽 끝이 한 세로선 (사용자 캡처 · 품질보증금 목록 금액 열이 줄마다 33px 어긋남)

> 원인: `.deprow` 가 `justify-content: space-between` 이라 왼쪽 글(도어 종류 이름)의 길이에 따라 금액 칸이 밀렸다. 금액은 줄끼리 비교해 읽는 값이라 오른쪽 끝이 한 세로선이어야 한다.

| 규칙 | 값 · 토큰 | 근거 |
|---|---|---|
| **짜임** | 줄 = `[왼쪽 칸] [금액/배지 칸] [화살표]` 세 칸. **왼쪽 칸이 남는 폭을 모두 차지**(`flex: 1 1 0` · `min-width: 0`). `justify-content: space-between` 으로 빈 곳을 나누지 않는다. 금액/배지 칸 · 화살표는 `flex: none` | `ui-detail:C` · `law:Gestalt-연속` |
| **세로선** | 모든 줄에서 **금액 · 배지 오른쪽 끝이 한 세로선**, **화살표도 한 세로선**. 금액 칸은 `align-items: flex-end` · `text-align: right` · `font-variant-numeric: tabular-nums`. 화살표가 없는 줄이 목록에 섞이면 그 자리를 비워(`width: var(--seed-dimension-x5)`) 오른쪽 끝을 같게 한다 | `--seed-dimension-x5` · `--seed-dimension-x3` | `ui-detail:C` · `ui-detail:D` |
| **왼쪽 칸이 길 때** | 오른쪽 칸을 밀지 않고 왼쪽 칸 안에서 줄을 바꾼다(`keep-all` · `text-wrap: balance`) | — | `ui-detail:G` |
| **측정** | 같은 목록 모든 줄의 금액/배지 칸 오른쪽 끝 x · 화살표 x 차 ≤ 1px (360 · 390) | `measure` | CLAUDE.md 원칙 |

**같은 구조 목록 — 빌더가 함께 점검 · 고칠 곳**

| 화면 · 줄 | 클래스 | 해야 할 일 |
|---|---|---|
| deposit 주문별 행(품질보증금 목록) | `.deprow` (`__left` · `__right` · `__chev`) — **33px 어긋남 확인** | `justify-content: space-between` 제거 · `.deprow__left { flex: 1 1 0; min-width: 0 }` · `.deprow__right`, `__chev` `flex: none` |
| wallet 내역 줄 | `.histrow` (`__left` · `__amount`, 화살표 없음) | `__left { flex: 1 1 0; min-width: 0 }` · `__amount { flex: none; text-align: right }` |
| my-orders 줄 머리 · 본문 | `.orderrow__head` (status · chev) · `.orderrow__body` (thumb · text · `__badge`) | 머리 `__status { flex: 1 1 0; min-width: 0 }` · 화살표 `flex: none` · 본문 배지는 모든 줄 오른쪽 끝 한 세로선 |
| my 메뉴 줄 | `MenuRow` → `.menurow` (아이콘 · `__title` · `__value` · `__chev`) | `__title { flex: 1 1 0; min-width: 0 }` · 값 · 화살표 `flex: none` (값 없는 줄도 화살표 같은 세로선) |
| profile-edit 메뉴 줄 · wallet 잔액 카드 | `.menurow__chev` 쓰는 줄(`WalletBalanceCard`) | 위 `menurow` 규칙과 같게 |
| order-detail 도움 줄 | `.helprow` (`space-between`) | 라벨 `flex: 1 1 0; min-width: 0` · 화살표 `flex: none` |
| order-detail · quote-checkout 금액 줄 | `AmountRows`(`.ar__row`) | 금액 칸 오른쪽 끝이 줄마다 같은지 확인 · 라벨 `flex: 1 1 0` |
| 알림 설정 줄 | `.setrow` (text · Switch) | text `flex: 1 1 0; min-width: 0` · Switch `flex: none` — 스위치 한 세로선 |

### 20.13 screens.json v6 — 시공 사례 상세 · 후기 공개 · 내 후기 카드 (새 Custom 없음 — SEED 조합 · 기존 `StarRating` · `PageDots` 재사용)

> 방향은 B안 소프트 카드 그대로. 새 문구는 ux-writer 가 쓴다(§20.9 6번). 3D 아이콘은 §20.1 색 기준을 따르고 **새 그림은 만들지 않고** 기존 파일(`public/assets/3d-icon-gpt/`)만 쓴다.

| 요소 | 구성 (SEED · 토큰) | 근거 |
|---|---|---|
| **사례 카드 누름 모양 `case-card`** (home 4상태 공통) | 카드는 `button` 한 덩어리(누르면 `case-detail-sheet`). 눌리는 동안 `scale: var(--seed-scale-s98)` + 면 `--seed-color-bg-layer-default-pressed`, 전환 `--seed-duration-pressed-scale` · `--seed-duration-color-transition` (SEED 버튼과 같은 눌림). 키보드 포커스는 `outline: var(--seed-dimension-x0_5) solid var(--seed-color-stroke-focus-ring)`. 사진 모서리 `--seed-radius-r3` · 카드 `--seed-radius-r4` 그대로. 화살표를 덧붙이지 않는다(누름 피드백이 단서) | `usability:어포던스` · §6 · `ds-spec` |
| **예시 표시 `case-example-badge`** | 예시 사례 카드 **사진 왼쪽 위**(안쪽 `--seed-dimension-x2`)에 `Badge tone="neutral" variant="solid" size="medium"` 한 개("예시"). 사진 위라 `weak` 가 아니라 `solid`(대비). 실제 후기 카드에는 없다. 시트 안 사진에도 같은 자리 · 같은 배지 | `usability:오류예방(오인)` · `prd` |
| **사례 상세 시트 `case-detail-sheet`** | SEED `BottomSheet`(§19.4 시트 공통 · 닫기 `case-detail-close`). 위에서 아래로: **사진 `case-detail-photos`**(가로 넘김 `ImageFrame` 4:3 · 모서리 `--seed-radius-r4` · 한 장 폭 = 시트 안쪽 폭 · 다음 사진이 `--seed-dimension-x4` 살짝 보임 · `scroll-snap`) + `PageDots`(위 `--seed-dimension-x3`, 한 장이면 점 없음) → **실제 후기 사례만**: **별점 줄**(`StarRating readOnly size=small` + 숫자 `t5` 굵게, 위 x4) → **후기 한 줄**(`t6` · `keep-all` · `balance`, 위 x2, 말줄임 없이 전체) / **예시 사례(`case-example-badge` 가 있는 사례)는 별점 영역(별 5 · 숫자 5)을 그리지 않는다** — 실제 후기와 같은 모양으로 보이면 안 되기 때문(rv-98). 후기 한 줄 · `case-detail-review-empty` 도 그리지 않고, 사진 아래 위 x4 에 안내 `case-detail-example-note` 한 줄(`t5` `--seed-color-fg-neutral-muted` · `keep-all` · "예시 사례라는 것"만)뿐 → **정보 3줄 `List`**(도어 · 지역 · 공간: 라벨 `t4` `--seed-color-fg-neutral-muted` 왼쪽 고정 폭 `--seed-dimension-x16` + 값 `t5` 중간 · 줄 사이 `--seed-dimension-x3`, 위 x5, 위 구분선 `--seed-color-stroke-neutral-subtle`) → 푸터 **[이 문으로 가격 알아보기] `case-detail-start`** = `ActionButton brandSolid large` 전체 폭(시트의 유일한 큰 버튼 · 홈 상태의 주 행동은 그대로 홈 카드). 닫기 `case-detail-close` = 시트 머리 오른쪽 위 X(아이콘만 · 별도 글자 버튼 없음, rv-103) · 시트 밖 · 뒤로. 바탕 `--seed-color-bg-layer-default` · 위 모서리 `--seed-radius-r6`. 360 에서 버튼 라벨 한 줄 | `ui-detail:F` · `usability:변화제시성` · §19.4 |
| **공개할 사진 고르기 `showcase-photo-picker`** (completion-review.review) | 공개 동의 `showcase-consent`(기존 `Checkbox`)를 체크하면 **동의 행 바로 아래**에 같은 카드 안으로 펼쳐진다(`--seed-duration-d3`). 안내 한 줄 `t4`(0장 선택이면 `--seed-color-fg-neutral`, 고르면 보조색) → 소제목 두 개("내가 올린 사진" · "기사님 시공 후 사진", `t4` 굵게 보조색) 아래 각각 **3열 사진 그리드**(`Grid columns=3 gap=x2` · 칸 `ImageFrame` 1:1 · 모서리 `--seed-radius-r3`). 칸 하나 = `Checkbox`(`showcase-photo-{n}`) 모양: 고른 칸은 `--seed-color-stroke-brand-solid` 2px 안쪽 테두리 + 오른쪽 위 진녹 체크 원(`--seed-color-bg-brand-solid` · 흰 체크 · 지름 `--seed-dimension-x6`) — **색만이 아니라 체크 모양으로도 구분**. 칸 누름 영역은 사진 칸 전체(≥ `--seed-dimension-x10`). 동의를 풀면 접히고 고른 선택은 기억(다시 체크하면 복원). 올린 사진이 하나도 없으면 그리드 자리에 `Callout tone=neutral` 한 줄 | `usability:오류예방` · `prd` · §20.5 |
| **개인정보 안내 시트 `privacy-guide-sheet`** | 동의 행의 `privacy-guide-link`(`ActionButton ghost xsmall` 진녹 글자 · 누르는 영역 §2 rv-65)가 여는 `BottomSheet`. 머리 3D 아이콘 64(기존 `my-terms` 계열 파일 재사용) → 제목 `t7` 굵게 → **문장 목록 3줄**(`List` · 줄마다 진녹 체크 20 + `t5`: 가리는 것(주소 · 사람 · 문패) · OPK 검토 뒤 올라감 · 언제든 [공개 그만하기]) → [확인했어요] `neutralWeak large`(유일한 버튼 · 닫기). `deposit-info-sheet` 와 같은 모양 | §19.4 · `law:투명성` |
| **등록 완료 토스트 `review-submitted-toast`** | SEED `Snackbar variant="default"` 한 줄(`positive` 쓰지 않음 — 공개가 확정이 아니라 검토 중이라 성공 색을 쓰지 않는다). SEED 기본 위치 | `usability:변화제시성` |
| **내 후기 카드 `my-review-card`** (order-detail `done-review-pending` · `-published` · `-private`) | 시공 완료 카드 아래 흰 카드 한 장(`Box` `--seed-radius-r6` · 안쪽 위아래 `--seed-dimension-x6` · 좌우 x5). 위에서 아래로: 머리 줄 `[내 후기 t7 굵게] … [review-visibility-badge]`(§20.12 — 머리 글이 남는 폭, 배지 `flex: none`) → `StarRating readOnly small` + 고른 장점 `Badge neutral weak medium`(§20.5 ui-37) → **후기 글**(`t5`, 위 x3, `keep-all` · `balance`) → **사진 줄**(고른 사진만 `ImageFrame` 1:1 `--seed-dimension-x16` · 간격 x2 · 가로 넘김, 0장이면 줄 없음) → **공개 상태 안내 `review-visibility-note`**(머리 줄 아래 위 x2 · `t4` `--seed-color-fg-neutral-muted` 한 줄 · `keep-all` — 검토 중 · 공개됨 · 비공개 모두) + 비공개일 때만 바로 아래 **사유 `review-private-reason-{no-consent|no-photo|rejected|unpublished}`** 중 코드가 고른 하나(같은 `t4` 보조색 한 줄, 위 `--seed-dimension-x1`). `as-requested` 의 내 후기 카드도 같은 머리 줄 · 배지 · 안내 줄 모양(rv-103) → **[공개 그만하기]** `unpublish-case` = `ActionButton ghost small` `--seed-color-fg-neutral-muted`(LQ-004 — subtle 은 3.42:1 로 4.5 미달 · `pending` · `published` 에만, `private` 에는 없음 · 위 구분선 `--seed-color-stroke-neutral-subtle` · 위 x3). **주 행동이 아니다**(primaryAction none) — 진한 버튼 · 위험색 금지 | `ui-detail:F` · `ui-detail:H` · §20.5 |
| **공개 상태 배지 `review-visibility-badge`** | `Badge size="medium" variant="weak"` — 검토 중 `tone="warning"`(노랑 = 접수 · 확인 중, §20.1) · 공개됨 `tone="brand"`(진녹 = 완료 · 정상) · 비공개 `tone="neutral"`. **색만이 아니라 글자가 뜻을 말한다**. 글자색은 `--seed-color-fg-warning-contrast`(§20.2 ui-04). 360 에서 머리 줄에 한 줄로 안 들어가면 배지를 머리 줄 **아래 한 줄**로 내린다 | `usability:변화제시성` · §20.2 |
| **공개 그만하기 확인창 `unpublish-confirm-dialog`** | SEED `Dialog`(§7 세로 쌓기): 제목 → 설명 `t5`(지금 바로 사례에서 내려가고 비공개로 바뀐다 · 글은 내 후기로 남는다) → 위 [취소] `neutralWeak large`(안전한 쪽) → 아래 [공개 그만하기] `unpublish-confirm` = `neutralSolid large`(글이 남아 파괴적이지 않다 — 위험색 쓰지 않는다) | §7 · `usability:오류예방` |
| **내림 완료 토스트 `unpublished-toast`** | `Snackbar variant="default"` 한 줄. 확인창이 닫히면 카드가 즉시 `private`(배지 비공개 · [공개 그만하기] 사라짐)로 바뀐다 | `usability:변화제시성` |
| **3D 아이콘** | 이번 묶음에 **새 3D 아이콘 없음**(§20.1 색 기준표 그대로 · 기존 파일 재사용) | §20.1 |

### 20.14 빌더 반영 목록 (이번 묶음 — 한국어 요약)

1. **measure-request 도어 타일 8칸**: 칸 짜임 고정(§20.11) — 아이콘 72 → 이름 1줄 → 별칭 1줄 → 설명 2줄(최소 높이). `:empty { display: none }` · `.t-opt--pad` 분기 삭제. 8칸 모두 별칭 · 설명이 있어야 함(ux-writer 별칭 키와 함께 반영). 「모르겠어요」 가로 한 칸 그대로. 측정: 360 · 390 에서 칸 높이 · 이름/별칭/설명 윗변이 모든 줄에서 칸 윗변 기준 같은 거리.
2. **목록 줄 정렬(§20.12)**: `.deprow` · `.histrow` · `.orderrow__head`/`__body` · `.menurow` · `.helprow` · `.setrow` · `AmountRows` — 왼쪽 칸 `flex: 1 1 0; min-width: 0`, 금액 · 배지 · 화살표 · 스위치 `flex: none`, `space-between` 제거. 줄마다 오른쪽 끝 · 화살표 x 차 ≤ 1px 측정 증거.
3. **home 시공 사례**: 사례 카드 누름 모양 · `예시` 배지 · `case-detail-sheet`(사진 가로 넘김 + `PageDots` · 별점 읽기 · 후기 한 줄 · 정보 3줄 · [이 문으로 가격 알아보기] · 닫기) · 시트 버튼 → `measure-request` 가 그 사례의 도어 종류를 고른 채 시작.
4. **completion-review.review**: 공개 동의 아래 `showcase-photo-picker`(3열 · 체크 모양 · 0장 안내) · `privacy-guide-link` + `privacy-guide-sheet` · 등록 후 `review-submitted-toast`.
5. **order-detail**: `done-review-pending` · `done-review-published` · `done-review-private` 3상태 신설 — `my-review-card` · `review-visibility-badge` · `unpublish-case` · `unpublish-confirm-dialog` · `unpublished-toast`, 확정 시 즉시 `private` 로 전환. (`done` 은 후기 없음 카드 그대로)

### 20.15 여러 개 고르기 = 한 줄 칩 · 하나 고르기 = 큰 타일 (수정 라운드 15 · 사용자 결정 · completion-review 장점 태그 지적)

공통 규칙 — 앱 전체에서 같은 모양이다. §14 · §16.4 의 "선택 타일" 중 **여러 개 고르는 곳**은 이 절이 우선한다.

| 규칙 | 값 | 근거 |
|---|---|---|
| **여러 개 고르기**(장점 태그 · 오전/오후 등) | SEED `Chip.Root`(variant `outlineWeak` · size `large`) + `Chip.Label`. 글자 길이만큼 폭(고정 열 · 같은 폭 금지) · 칩 묶음은 `flex-wrap` 으로 넘치면 다음 줄로 흐름 · **칩 안 글자는 줄바꿈 금지**(SEED `white-space: nowrap`, 칩마다 한 줄 → 줄 수 들쭉날쭉 해소) | `ui-detail:G` · `usability:일관성` |
| 칩 크기 | 높이 40(`Chip large`, `recipes/chip.css`) · 좌우 여백 합 16(`--seed-dimension-x2_5` 10 + 라벨 `x1_5` 6) · 글자 `--seed-font-size-t4` · 모서리 `--seed-radius-full` | `ds-spec` |
| 칩 간격 | 가로 · 세로 모두 `--seed-dimension-x2`(wallet 칩 필터와 같음, §20.3) — 줄 사이 위아래가 빠듯하지 않다 | `ds-spec` |
| 선택 상태 | 진녹 강조(`--seed-color-bg-brand-weak` 면 + `--seed-color-stroke-brand-solid` 선 + `--seed-color-fg-brand-contrast` 글자, `.chip-pick[data-checked]` 기존 값 그대로) **+ 체크 아이콘**(`Chip.PrefixIcon`) — 색만으로 구분하지 않는다. 체크는 mo-26 튀어 오름 유지 | §4 · §6.3 mo-26 · `usability:변화제시성` |
| **하나 고르기** | 큰 선택 타일 `SelectTile`(Custom, 그대로) — 도어 종류 · 옵션 · 재방문 일정 등 | §14 · §20.11 |
| 누름 영역 | 보이는 높이 40 그대로, `.chip-pick::after` 로 세로 x10 이상 확보(기존 규칙) | §2 · rv-65 |
| 360 | 칩이 줄을 넘기는 건 허용(flex-wrap), 칩 하나가 두 줄이 되는 건 금지. 가로 넘침 0 | §13 |

**적용 대상(여러 개 고르기)**: `completion-review.review` 의 `benefit-tags`(장점 태그) · 일정 고르기 `ampm-chips`(오전/오후, 공통 `SlotPicker` — `measure-request` · `as-request` · `order-detail` 재방문 시트 모두 같은 부품). 나머지 `option-chips`(quote-checkout 라디오) · 도어 종류 · 재방문 일정 등 **하나만 고르는 곳**은 `SelectTile` 그대로. `Checkbox` 행(약관 동의 등)은 목록 줄이라 대상 아님. 새 Custom 없음(`SelectTile` 은 하나 고르기 전용으로 남고 `multiple` 용도는 폐기).

**빌더 반영**: `completion-review` 장점 태그 · `SlotPicker` 오전/오후 → `Chip` 으로 교체(`SelectTile multiple` 삭제), 묶음 `.chips`(flex-wrap · gap `x2`), 선택 칩 앞 체크.

### 20.16 quote-checkout 옵션 칸(`option-chips`) 높이 40 (수정 라운드 19 · 사용자 요청)

프레임 색상 · 유리 3열 하나 고르기 칸의 높이를 56 에서 40 으로 줄인다. §20.15 의 "하나 고르기 = `SelectTile`" 은 그대로고 이 요소만 `density="compact"` 로 받는다.

| 규칙 | 값 | 근거 |
|---|---|---|
| 높이 | `--seed-dimension-x10`(40). 보이는 높이 = 누르는 영역(가로는 칸 폭 전체, 세로 40 이상) | `ds-spec` · `ui-detail:F` |
| 글자 | `--seed-font-size-t4` 중간 굵기, 선택됨 `--seed-font-weight-bold` + `--seed-color-fg-brand-contrast`. 한 줄(`white-space: nowrap`) | `ui-detail:G` |
| 좌우 안쪽 | `--seed-dimension-x1`(4) — 기존 x2(8)에서 줄여 글 자리를 넓힌다. 칸 사이 `--seed-dimension-x2` · 모서리 `--seed-radius-r3` 그대로 | `custom-spec` |
| 선택됨 | 면 `--seed-color-bg-brand-weak` + 안쪽 2px `--seed-color-stroke-brand-solid` + 체크. 체크는 글자 옆이 아니라 **칸 오른쪽 위 모서리**에 걸친 지름 `--seed-dimension-x4` 진녹 원(`--seed-color-bg-brand-solid` + 흰 체크, 칸 위·오른쪽 바깥으로 `--seed-dimension-x1_5`). 글자 위치는 선택 전후 같다 | `usability:변화제시성` · §4 |
| 360 폭 한 줄 계산 | 카드 안 폭 360 − 바깥 2×x4(32) − 안쪽 2×x5(40) = 288 → 칸 사이 2×x2(16) 뺀 272 ÷ 3 = **칸 90.7**. 글 자리 = 90.7 − 2×x1(8) = **82.7**. 가장 긴 「샴페인 골드」= 한글 5자 + 띄어쓰기 ≈ 5.25em × t4(14px) ≈ **73.5** → 여유 약 9 (390 은 칸 99.3 · 430 은 112.7 로 더 넓다). 체크를 글자 옆에 두면 선택 때 글 자리가 62.7(체크 16 + 간격 4)로 줄어 두 줄이 되므로 모서리로 뺀다. 옛 값(t5 · 좌우 x2)은 74.7 안에 84 가 들어가 한 줄이 불가능했다 | `ui-detail:G` |
| 검증 | 빌더는 360 · 390 · 430 에서 세 칸 모두 한 줄 · 높이 40 · 가로 넘침 0 을 `measure` 로 확인한다 (계산은 근거고 증거는 측정값) | CLAUDE.md 원칙 |

**같은 모양을 쓰는 다른 곳**: §20.17 에서 처리한다(`residence-*` 적용 · `issue-result` 는 모양이 달라 보류). `src/preview/motion/Demos.tsx` 는 버리는 코드라 대상 아님.

### 20.17 하나 고르기 옵션 칸 40 — 거주 형태 · 재방문 일정으로 확대 (수정 라운드 19 · 사용자 결정)

사용자가 일관성을 위해 세 곳 모두 40 으로 맞추라고 결정했다. 3열(quote-checkout)은 §20.16 그대로(체크 모서리).

| 대상 | 처리 | 근거 |
|---|---|---|
| `measure-request.default` 거주 형태 `residence-*`(2열, `layout="option"`) | `density="compact"` 적용: 높이 `--seed-dimension-x10` · 글자 `--seed-font-size-t4` · 한 줄(nowrap). 체크는 **글자 옆 그대로** | `ds-spec` · `ui-detail:F` · `ui-detail:G` |
| 360 폭 계산 | 카드 안 360 − 바깥 2×x4 − 안쪽 2×x5 = 288 → 칸 사이 x2(8) 뺀 280 ÷ 2 = **칸 140**. 글 자리 = 140 − 좌우 2×x2(16) = 124 − 체크 16 − 간격 x1(4) = **104**. 가장 긴 「아파트」(한글 3자) ≈ 3em × t4(14px) ≈ **42** → 여유 62, 선택 전후 모두 한 줄. 모서리 체크 불필요 | `ui-detail:G` |
| `issue-result.revisit` 재방문 일정 칸 `slot-tile` | **적용 보류 · 사용자 확인 필요.** 이 칸은 옵션 칸(`layout="option"`)이 아니라 `layout="choice"` — 날짜 제목 + 오전/오후 보조 줄 두 줄에 라디오(오른쪽 위)가 붙은 타일이다(§20.16 의 "같은 옵션 칸" 서술은 오류, 정정). 2열 시트 안 칸 폭 ≈ 160 − 안쪽 2×x4(16) = 144 − 라디오 영역 ≈ 120 에 「11월 12일 (수) · 오후」≈ 9.5em ≈ 133 이 들어가지 않아 한 줄 40 이 불가능하고, 두 줄을 40 에 넣으면 줄 간격 0 이 된다. 날짜와 오전/오후를 합쳐 줄이려면 칸 구성(문구 배치) 결정이 필요 | `ui-detail:G` |
| 검증 | 빌더는 residence 4칸을 360 · 390 · 430 에서 한 줄 · 높이 40 · 가로 넘침 0 을 `measure` 로 확인한다 | CLAUDE.md 원칙 |

### 20.18 기사 매칭 대기 안내 배치 (라운드 20 · order-detail.default · default-notif-off · G2 재승인)
| 항목 | 규칙 | 근거 |
|---|---|---|
| 배치 | 머리글(status-header) 아래 안내 묶음 = 한 흰 카드 `match-notice-group`(`--seed-color-bg-layer-default` · `--seed-radius-r3` · 안쪽 `--seed-dimension-x4` · 줄 간격 `--seed-dimension-x1_5` · 두 줄 같은 왼쪽 시작선) 안에 `match-wait-notice`(Text t5Medium `--seed-color-fg-neutral` · 핵심 답) → `match-eta-note`(Text t4Regular `--seed-color-fg-neutral-muted` · 보조, 핵심보다 작다). Callout neutral 은 면이 페이지 바탕과 같아 상자가 안 보여 쓰지 않는다(rv-115). 알림 꺼짐 줄 `notif-off-notice`(Callout warning · default-notif-off 만)은 그 묶음 위. 주 버튼은 하단 행동 영역(`bottom-action-area`): default = [홈으로] 주 · default-notif-off = [알림 켜기] 주(brandSolid) + [홈으로] 보조(neutralWeak). [주문 취소]는 그 아래 보조 | `usability:시스템 상태 가시성` · `prd` |

### 20.19 login-start 상단 브랜딩 · 면 · 세로 균형 · 브랜드 색 토큰 처리 (2026-11-10 · 사용자 확정 제안 · §0 · §19.3 · §20.4 보다 우선)
시안: `src/preview/b/Auth.tsx` `LoginStartB` · `auth.css` — `?screen=login-start&state=default|error|signing-in`. 이전 문제: 로고 72 가 그래픽 · 제목 사이 캡션처럼 끼어 가장 약함 · 카카오 노랑이 가장 채도 높아 브랜드가 밀림 · 온보딩은 흰 한 면인데 로그인만 회색 + 둥근 판 · 제목과 버튼 묶음 사이 회색 빈 공간.

| 항목 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| **면 한 장** | 화면 바탕 = `--seed-color-bg-layer-default` 한 면(온보딩 §19.2 와 같음). **둥근 흰 판(`login__sheet`의 `border-radius` · 별도 배경) 폐기** — 방식 버튼 묶음은 면 위에 그대로 놓이고 아래 묶음 요소 `login-sheet-area` 는 testid 만 유지(배경 · 모서리 없음, 안쪽 위 x3 · 좌우 x5 · 아래 x3 + 안전 영역). 노랑 · 흰 · 선 버튼 구분은 버튼 자체 면으로 충분 | `--seed-color-bg-layer-default` · `--seed-dimension-x3` · `--seed-dimension-x5` | `law:일관성`(온보딩과 흐름) · 사용자 |
| **위계 순서** | 그래픽(원 안) → **로고 + 제목 한 덩어리** → (세로 균형 빈 칸) → 방식 버튼 4 → [둘러보기]. 로고를 그래픽과 제목 사이 캡션이 아니라 **브랜드 기준점(제목 바로 위 · 한 덩어리)** 으로. 로고 아래 제목 간격 x3, 그래픽(원) 아래 로고 간격 x3 | `--seed-dimension-x3` | `ui-detail:C` · `ui-detail:F` |
| **로고 크기** | 가로 **96**(`calc(var(--seed-dimension-x16) * 1.5)`, 높이 자동 ≈ 53) — 이전 72. 제목(t10)과 한 덩어리지만 로고가 더 위에 있고 가장 큰 가로 폭의 글자 모양이라 첫 인상이 로고 → 제목 순서가 된다 | `--seed-dimension-x16` | `ui-detail:F` |
| **[※ §20.22 폐기 — 새 로고에는 ® 가 없고 clip-path 도 쓰지 않는다]** **로고 오른쪽 위 ®** | 이 크기(96)에서 ® 는 얼룩으로 보인다. **CSS 로 잘라 뺀다**: `clip-path: polygon(0 0, 87% 0, 87% 17%, 100% 17%, 100% 100%, 0 100%)` (® 는 로고 원본 viewBox 오른쪽 위 구석 x≥157 · y≤13.5 — `k` 줄기 · 점은 그대로 남는다). **로고 파일(`opk-logo-black.svg`)은 수정하지 않는다**(§0 로고 예외 ui-40 유지). 스플래시 · 앱 바 로고는 이 규칙 밖(그대로 ®). 상표 표기 제거는 브랜드 결정이므로 **사용자 확인 필요** — 원치 않으면 이 한 줄만 빼면 된다. 영구 해법은 로고 소유자에게 ® 없는 작은 크기용 파일을 받는 것이며 **그 경우에만 로고 자산 교체가 필요**(이 라운드는 불필요) | — | `ui-40` · 사용자 요청 |
| **3D 그래픽 + 옅은 진녹 원** | 그래픽 칸 = 정사각 `calc(var(--seed-dimension-x16) * 4)`(256) · 그 안 3D 이미지 224(기존 칸 값, 장식 contain 가운데). 칸 뒤에 **원**(`border-radius: var(--seed-radius-full)` · 칸 전체) 면 `--seed-color-bg-brand-weak`(#EDF6EB, 흰 면 위에서 아주 옅은 진녹). 새 hex · 새 `--op-*` 없음. 그림자 타원은 두지 않는다(원이 그라운드 역할 — 온보딩의 `bg-neutral-weak` 타원은 회색이라 진녹 원과 톤이 섞이지 않게 뺌). 원은 장식(`aria-hidden`, 이미지 `alt` 는 `NO_ALT`) | `--seed-radius-full` · `--seed-color-bg-brand-weak` · `--seed-dimension-x16` | 사용자 · `ui-detail:F` |
| **브랜드 존재감** | 채도가 높은 요소는 카카오 노랑 하나였다. 이제 위 칸에 진녹 3D(집 지붕 · 열쇠) + 옅은 진녹 원 + 로고의 점이 함께 있어 노랑과 균형을 이룬다. 카카오 버튼(공식 노랑 · 크기 · 위치)은 **바꾸지 않는다**. 진녹 `brandSolid` 는 여전히 `error` 의 [다시 시도] 하나뿐(§20.4) | — | §19.3 · §20.4 |
| **세로 균형** | `login__top`(`flex: 1; min-height: 0`) 안 한 묶음(`login__brand`)을 **세로 가운데**(`justify-content: center`), 안쪽 좌우 `--seed-dimension-x6` · 위아래 `--seed-dimension-x4`. 이전 `x8` 아래 패딩 · 회색 빈 칸 폐기. 390×844 측정: 위 빈 칸(화면 위 ~ 원 윗변) 77 = 아래 빈 칸(제목 아래 ~ 방식 묶음 윗변) 77. 공간이 남으면 위 · 아래로 **같게** 나뉜다(한쪽에 몰리지 않음) | `--seed-dimension-x4` · `--seed-dimension-x6` | `ui-detail:F` · 사용자 |
| **error 첫 화면 (pv-35 유지)** | `error` 에서 그래픽 칸 256 → **128**(안 이미지 224 → 112) — 로고 96 · 제목 t10 · 간격은 그대로(글자 · 로고 줄이지 않음). 360×844 · 390×844 · 430×844 측정: 문서 높이 = 844(스크롤 0) · Callout · [다시 시도] · 방식 4 · [둘러보기] 모두 첫 화면 · [둘러보기] 아래 끝 832. 360 에서 제목이 두 줄(`text-wrap: balance`)이어도 같다(Callout 윗변 y≈390, 위 묶음 아래 끝 327). §19.3 · §20.4 의 "히어로 120" 은 이 값(128)으로 대신한다 | `--seed-dimension-x16` | `usability:서비스 주도권` · pv-35 |
| **구현 주의 (lint-tokens)** | 앱 CSS 는 `--au-gfx` 같은 **프로젝트 로컬 변수를 만들지 않는다**(`var(--…)` 는 SEED 토큰만 허용). 그래픽 칸 크기는 `.login__gfx { width/height: calc(var(--seed-dimension-x16) * 4) }` · `.login[data-error] .login__gfx { … * 2 }` 로 직접 적는다. 시안의 변수는 시안 한정 | — | lint-tokens |
| **시안 시각 검수 값** | 360 · 390 · 430 × 844 (default · error · signing-in) 문서 폭 = 창 폭 · 문서 높이 = 844 · 페이지 오류 0. 카카오 윗변 534 · [둘러보기] 아래 끝 832 | — | 시안 Playwright 측정 2026-11-10 |

**브랜드 색 토큰 처리 (lint-tokens · 이번 결정)** — 브랜드 초록은 SEED 에 같은 색이 없다(SEED `green` 팔레트는 #117956 · #10AB7D 등 청록 계열이라 #2B8024 와 다르다 — 대체하면 브랜드 색 변경이라 **권하지 않고 사용자 결정 사항**). 그래서 예외를 한 곳으로 모은다.
| # | 규칙 | 근거 |
|---|---|---|
| 1 | **hex 는 `src/styles/brand.css` 한 파일에만** 둔다(`design/stack.json` `brandFile`). 거기서 SEED 브랜드 의미 토큰(`--seed-color-bg-brand-solid` · `-pressed` · `fg-brand` · `fg-brand-contrast` · `stroke-brand-solid` · `bg-brand-weak` · `-pressed` · `stroke-brand-weak`)의 **값으로 hex 를 직접 대입**한다. 이름은 SEED 그대로. **`--op-brand-*` 6개 변수는 폐기** — brand.css 안에서 서로 참조할 뿐이라 `var(--op-…)` FAIL 줄만 만든다 | §0 · lint-tokens |
| 2 | 앱 코드 어디서도 `--op-brand-*` 를 참조하지 않는다. `app-motion.css` 의 `var(--op-brand-weak-pressed)`(2곳: `mo-flash` 키프레임 · `.mo-confetti:nth-child(even)`)는 **`var(--seed-color-bg-brand-weak-pressed)`** 로 바꾼다(brand.css 가 이 토큰을 같은 값으로 덮으므로 보이는 색 동일). 화면 · 부품에 새 진녹 값이 필요하면 SEED 브랜드 의미 토큰만 쓰고 hex · `--op-*` 를 새로 만들지 않는다. 이번 원 배경도 `--seed-color-bg-brand-weak` | §0 · 이 절 |
| 3 | **소셜 사 공식 색**(`--op-social-kakao-bg` · `-kakao-fg` · `-naver-mark`)은 SEED 토큰으로 대체할 수 없는 제3자 브랜드 가이드 색이다 — `custom-registry.json` `SocialLoginButton` 의 **등록된 예외**(`brandColorException`). brand.css 에서 hex 한 개씩 정의하고 `SocialLoginButton.css` 만 참조한다. 다른 파일에서 쓰지 않는다 | §19.3 · custom-registry |
| 4 | **남는 lint-tokens FAIL 의 범위**: 위 1~3 을 지키면 남는 줄은 정확히 ① `brand.css` hex 9줄(브랜드 6 + 소셜 3 — 브랜드 6 은 위 #1 로 8개 토큰에 대입되는 hex) ② `SocialLoginButton.css` `var(--op-social-*)` 3줄 뿐이다. 이 줄들은 **lint-tokens 스크립트가 `stack.json` 의 `brandFile` · `projectVars` 를 읽지 않아**(스크립트에 두 키 언급 0건 — 확인함) 막힌다. 해소는 코드가 아니라 **하네스 쪽**(lint-tokens 가 `brandFile` 의 hex · `projectVars` 의 `var(--op-…)` 를 허용) 몫이며, 이 에이전트 편집 범위 밖이라 **코디네이터 · 사용자 결정 필요**. 그 전까지 prototype-builder 는 FAIL 이 이 두 곳 밖으로 번지지 않게 한다 | lint-tokens · stack.json |
| 5 | `stack.json` `projectVars` 에서 `--op-brand-*` 6개를 지우고 소셜 3개만 남긴다(코디네이터 · prototype-builder 가 한다 — 이 에이전트 편집 범위 밖) | stack.json |

#### 20.19 빌더 반영 목록
1. `src/screens/login-start/index.tsx`: `<main className="login__top">` 안을 `div.login__brand`(`div.login__gfx[data-testid=login-hero-wrap]` 에 3D 이미지 `login-hero` → `div.login__id` 에 `login-logo` · `login-title`) 로 바꾼다. testid 모두 유지. 아래 `section` 은 `login-sheet-area` testid 유지, 클래스는 `login__actions`.
2. `src/styles/auth.css` · `round11.css`: `.login__sheet` 둥근 판 · 배경 삭제, `.page.login { background: var(--seed-color-bg-layer-default) }`, 위 표 값 적용. `.login__hero` 224(error 112) · `.login__logo` 가로 96 + ® 잘라냄.
3. `src/styles/brand.css` · `app-motion.css` 위 "브랜드 색 토큰 처리" 1~2. 이후 `lint-tokens` 재실행 → 남는 FAIL 이 위 4 의 두 곳뿐인지 확인해 보고.
4. 360 · 390 · 430 × 844 default · error 에서 문서 높이 844 · 가로 넘침 0 을 `measure` 로 확인.

### 20.20 시공 사례 목록 (case-list) · 홈 전체 보기 · 실측 의뢰 door-picked (라운드 23 · G2 재승인 2026-11-10T14:59:16 · 방향은 B안 그대로 · 새 Custom 없음)

시안: `src/preview/b/CaseList.tsx` · `new.css` — `?screen=case-list&state=default|filtered|from-measure|loading|empty|error[&ctx=measure]`. 홈 `?screen=home`(전체 보기) · 실측 의뢰 `?screen=measure-request&state=door-picked`. 문구는 임시, ux-writer 가 content.json 에 쓴다. 새 3D 아이콘 없음(`empty-history.png` · `status/network-error.png` 재사용). 이 절은 §16.2 · §20.3 · §20.13 · §20.15 를 **재사용**하고 아래만 새로 정한다.

| 항목 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| **화면 구조** | 푸시 화면(탭 바 · 하단 행동 영역 없음). 위에서 아래로: 앱 바(`case-list-app-bar`) → 도어 종류 칩 한 줄(`case-filters`) → 본문(상태별). 바탕은 페이지 바탕(`--seed-color-bg-layer-basement`), 카드는 흰 면 | `--seed-color-bg-layer-basement` · `--seed-dimension-x14` | `prd` · §16.1 |
| **머리 뒤로가기 `case-list-back`** | 앱 바 왼쪽 `ActionButton ghost medium` — 맥락 없음: 화살표 아이콘만(aria-label 뒤로 가기) · **맥락 있음(from=measure): 화살표 + 글자 `실측 의뢰로`**(`t5` Medium · 아이콘 오른쪽 `--seed-dimension-x1` · 한 줄). 가운데 `case-list-title`(`t6` Medium). 누르는 영역 가로 · 세로 `--seed-dimension-x12` 이상. 앱 바 3열 = 왼쪽 `1fr` · 제목 `auto` · 오른쪽 `1fr`(글자가 있어도 제목이 가운데) | `--seed-font-size-t5` · `--seed-font-size-t6` · `--seed-dimension-x12` | `usability:예측가능성` · precheck 회차 21 (다) · 22 (가) |
| **도어 종류 칩 `case-filters`** | `Chip.Root variant="outlineWeak" size="medium"` · 칩 9개 = `case-filter-all`([전체]) + `case-filter-{종류}` 8종(이름 = 실측 의뢰 타일 · 홈 도어 그리드와 같음). **단일 선택**(같은 칩을 다시 눌러도 선택 유지, 해제는 [전체]). 선택 = 앱 `chip-pick` 모양 그대로: `--seed-color-bg-brand-weak` 면 + `--seed-color-stroke-brand-solid` 선(`inset` `--seed-dimension-x0_5`) + `--seed-color-fg-brand-contrast` 글자 + **앞 체크**(색만으로 구분하지 않음, §20.15). **한 줄 가로 넘김**: `overflow-x: auto` · 스크롤바 숨김 · `flex-wrap: nowrap` · 칩 안 글자 줄바꿈 금지 · 칩 간격 `--seed-dimension-x2` · 줄 안쪽 좌우 `--seed-dimension-x5` · 위 `--seed-dimension-x2` · 아래 `--seed-dimension-x4`. 고른 칩이 화면 밖이면 보이는 자리로 스크롤(진입 시 · 상태 이동 뒤). 누름 영역 세로 `--seed-dimension-x10` 이상(`::after`). 칩은 **loading · empty 에서도 그대로 남는다**(error 는 §20.3 예외 한 모양이라 칩 없음). wallet 내역 칩(5개 · wrap)과 달리 9개는 360 한 줄에 못 들어가 넘김으로 한다(screens.json 계약) | `--seed-radius-full` · `--seed-color-bg-brand-weak` · `--seed-color-stroke-brand-solid` · `--seed-dimension-x2` | `prd` · §20.15 · `usability:일관성` |
| **카드 그리드 `case-grid`** | `Grid columns=2 gap=x2`, 좌우 `--seed-dimension-x5`, 아래 `--seed-dimension-x6`. 카드 = 홈 `case-card` **같은 부품 · 같은 데이터**(시안은 `CaseCard.tsx` 하나를 홈 · 목록이 쓴다 — 같은 사례의 예시 배지 일치, 홈도 실제 먼저 · 예시 뒤, pv-47)(§20.13 — 눌림 s98 · 면 pressed · 사진 `r3` · 카드 `r4` · 도어 종류 `t5` Medium + 지역 · 공간 `t4` 보조색 2줄). 예시 사례는 사진 왼쪽 위 `Badge neutral solid medium` 예시(§20.13 `case-example-badge`) · 실제 후기 카드에는 없다. 정렬: **실제 후기 먼저, 예시 뒤**. 카드를 누르면 홈과 같은 `case-detail-sheet` | `--seed-dimension-x2` · `--seed-dimension-x6` · `--seed-radius-r4` · `--seed-scale-s98` | `prd` · §20.13 |
| **시트 행동 — 맥락에 따라 하나** | 시트 푸터 유일한 큰 버튼 `brandSolid large`: 맥락 없음 → [이 문으로 가격 알아보기](`case-detail-start`) · **from=measure 맥락 → [이 문으로 고르기](`case-detail-pick`)** 하나(`case-detail-start` 는 그리지 않는다). 둘은 같은 자리 · 같은 모양, 글자와 도착만 다르다(시트 내용 사진 · 별점 · 후기 · 정보는 같음) | `--seed-color-bg-brand-solid` · `--seed-dimension-x4` | `usability:사전방지성` · precheck 회차 21 6) |
| **상태 — default · filtered · from-measure** | 머리 + 칩 + 카드 그리드. `default` = [전체] 선택. `filtered` = 종류 칩 하나 선택 · 같은 종류만(캡처 목업 = 실제 후기 0건 · 예시만 있는 2연동 슬라이딩, 카드마다 예시 배지 — **실제 0건이라도 예시가 있으면 empty 가 아니라 filtered**). `from-measure` = 실측 의뢰에서 온 맥락 + 그 종류로 걸러진 목록(칩이 이미 선택) | — | `prd` |
| **loading** | 머리 + **칩 그대로** + 카드 뼈대 `Skeleton radius="8"` 4개(2열 · 실제 카드와 같은 크기 — 정사각 사진 자리 + 글 두 줄 자리 · 카드 면 흰색 `r4` 그대로, §20.3 로딩 뼈대 = 실제 배치). 누를 행동 없음 | `--seed-radius-r3` · `--seed-dimension-x2` | `ui-13` · ux-18 |
| **empty** | 머리 + **칩 그대로**(다른 종류를 바로 고를 수 있음) + 본문 영역 세로 가운데(아래 보정 `--seed-dimension-x16`): 아이콘 96(`empty-history.png`) → `t10` 굵게 제목(무슨 일) → `t6` 보조 한 줄(할 일) → 행동 [전체 사례 보기](`show-all-cases`, `ActionButton neutralOutline medium` — 선이 있어 안내 문장의 끝줄이 아니라 누를 곳으로 읽힘, 라운드 23 pv-48) 하나. 다른 종류 사례를 끼워 넣지 않는다. 막다른 곳이 아니다(칩이 남음) | `--seed-font-size-t10` · `--seed-font-size-t6` · `--seed-dimension-x16` | §20.3 · `ui-12` · ux-13 |
| **error** | §20.3 예외 한 모양 — 머리(뒤로가기 유지) + 아이콘 96(`network-error.png`) → `t10` 제목 → `Callout critical`(할 일만) → [다시 시도](`retry`, `brandSolid large`, 본문 안 Callout 아래) | `--seed-color-bg-brand-solid` · `--seed-font-size-t10` | §20.3 · §20.19 · `ui-07` |
| **맥락 유무 규칙 (precheck 회차 22 의견)** | **loading · empty · error 는 맥락 있음 · 없음에서 머리 뒤로가기 글자 말고는 모두 같다** — 있으면 `실측 의뢰로` 글자가 머리에 붙고, 없으면 아이콘만. 그 밖의 모양 · 칩 · 주 행동 · 문구 · 크기 · 위치는 바뀌지 않는다. 맥락은 칩 · [전체] · loading · error [다시 시도] · empty [전체 사례 보기] 뒤에도 유지되어 목록 모습(걸러진 · 전체 · loading · empty · error)만 바뀐다. 맥락 안의 시트 행동 = [이 문으로 고르기] 하나, 뒤로(`case-list-back` · 시스템 뒤로) = measure-request 고르던 상태 그대로. 칩으로 다른 종류를 보아도 measure-request 에서 고른 종류는 [이 문으로 고르기]를 누르기 전까지 바뀌지 않는다 | — | `usability:일관성` · `usability:예측가능성` · precheck 회차 22 (가) |
| **홈 [전체 보기] `case-view-all`** | 시공 사례 구간 제목 줄(`case-feed-title`) 오른쪽 끝 `ActionButton ghost small` · 보조색 `--seed-color-fg-neutral-muted`(ghost 글자색은 `--seed-box-color` 로 정해지므로 이 변수를 바꿔 적용 — pv-49) · 제목 왼쪽 · 링크 오른쪽 · 세로 가운데 · 줄 오른쪽 안쪽 `--seed-dimension-x3` · 누름 영역 세로 `--seed-dimension-x10` 이상. **주 행동과 다투지 않는다** — 화면의 주 버튼(`brandSolid large`)보다 작고 약한 글자 링크 · 제목보다 작다. `default` · `multiple` · `no-order` · `logged-out` 에 그리고 `loading` 에서는 그리지 않는다. 누르면 case-list(전체, 로그인 요구 없음, 맥락 없음) | `--seed-color-fg-neutral-muted` · `--seed-dimension-x3` | `ui-detail:F` · `prd` |
| **실측 의뢰 door-picked `view-door-cases`** | 도어 종류를 하나 고른 뒤에만, 질문 제목 **바로 아래 · 도어 종류 그리드 위 가운데**(첫 화면에 보이는 자리 — 라운드 23 pv-50)에 `ActionButton ghost medium` 보조색 한 줄 [이 문 사례 보기] — 글자 끝에 작은 › 화살표 아이콘(`IcChevron` 인라인 SVG 를 `Icon svg` 로, `size x4` — 누를 수 있다는 단서, 라운드 23 rv-120; 보조 강도는 그대로, 글자 아님). 기본(아무것도 안 고름)에는 없고 [다음]은 비활성 모양(pv-51). 하단 [다음](`next-step`, `brandSolid large`)이 계속 주 행동이고 이 링크는 본문 안이라 하단 행동 영역을 밀지 않는다. 모르겠어요를 고르면 그리지 않는다. 누르면 case-list(from-measure, 고른 종류로 걸러짐). 돌아오면 고른 종류 · 앞서 답한 질문 그대로 | `--seed-color-fg-neutral-muted` · `--seed-dimension-x3` · `--seed-dimension-x4` | `ui-detail:F` · `ui-detail:H` · `prd` |
| **my-orders.empty 둘째 길** | [시공 사례 보기](`browse-cases`, `ghost medium`)의 모양 · 위치는 §20.3 그대로, **도착만 case-list(전체, 맥락 없음)** 로 바뀐다(이전: 홈 시공 사례) | `--seed-color-fg-neutral-muted` | `prd` |

#### 20.20 빌더 반영 목록
1. `src/screens/case-list/` 신설(탭 바 없는 푸시 화면): 머리(`case-list-back` · 제목) · `case-filters`(Chip outlineWeak medium · 가로 넘김 · 선택 칩 앞 체크 · 선택 칩 scrollIntoView) · `case-grid`(홈 case-card 재사용 — 공통 부품으로 뽑는다) · 상태 6개 + 겹침 `case-detail-sheet`(홈 시트 재사용, 푸터 버튼만 맥락으로 `case-detail-start` ↔ `case-detail-pick`).
2. 진입 맥락 `from=measure` 는 칩 · loading · error · empty 이동 뒤에도 유지하고, 맥락이 있으면 모든 상태의 뒤로가기 글자를 `실측 의뢰로` 로 그린다(맥락 말고는 모양 같음).
3. 홈: 시공 사례 제목 줄 오른쪽 `case-view-all`. 실측 의뢰: `door-picked` 에서 `view-door-cases`. my-orders.empty `browse-cases` 도착을 case-list 로.
4. `check-rules`(상태 키 · seed-map) · `lint-tokens`(새 CSS 는 SEED 토큰만 — 시안 `new.css` 의 `.cl-*` 값 참고) 재실행.
5. 360 · 390 · 430 × 844 에서 가로 넘침 0(칩 줄은 자체 가로 스크롤이라 문서 폭은 그대로) · 칩 선택 · from-measure 머리 글자 한 줄 · 제목 가운데를 `measure` 로 확인.
6. ux-writer 요청: case-list 제목 · 칩 9개 이름 · empty 제목 · 보조 · [전체 사례 보기] · error 제목 · 설명 · [다시 시도] · 뒤로가기 `실측 의뢰로` · 시트 [이 문으로 고르기] · 홈 [전체 보기] · [이 문 사례 보기]. 이 에이전트는 content.json 을 쓰지 않는다.

**측정 기록 (시안 · Playwright, 390×844)**: case-list default · filtered · from-measure · loading · empty(맥락 없음 · 있음) · error · home · measure-request door-picked 8화면 문서 폭 = 390 · 페이지 오류 0. 360 · 430 측정은 P4 몫.

### 20.21 브랜드 색 변경 — 메인 주황 + 서브 그린 (2026-11-10 · 사용자 결정 · §0 · §20.19 의 진녹 값보다 우선)
시안: `src/preview/shared/brand-v2.css`(앱 brand.css 와 같은 값의 시안 한정 복사본) — `?screen=home|measure-request|login-start|case-list` (a · b 양쪽). 문구 · 구조 · 상태 · 동작 변경 없음. status 는 draft.

**20.21.1 단계별 값 · 대비 (흰 #FFFFFF 기준, WCAG 상대 휘도로 계산)**
| 단계 | hex | 흰 바탕 대비 | 쓰는 곳 |
|---|---|---|---|
| 주황 포인트(브랜드 원색) | #F57231 | 2.86:1 (글자 불가 · 비텍스트 3:1 도 모자람) | **UI 토큰에 대입하지 않는다.** 3D 그래픽 · 로고 점 · 마케팅 등 글자 없는 장식 기준색(다음 라운드 3D 재렌더 기준). 앱 UI 면 · 선에는 진한 주황을 쓴다. 원색을 UI 에 쓰고 싶으면 `--op-brand-point` 신설이 필요(코디네이터 · lint-tokens 결정 사항) |
| 주황 주 버튼 면 | #C8501A | **4.55:1** (흰 글자) | `bg-brand-solid` · `stroke-brand-solid` · `fg-brand`(주황 글자 · 링크 4.55:1) — **흰 면 위에서만**. 회색 바탕(#F2F3F5) 위 주황 글자는 4.10:1 이라 `fg-brand-contrast`(#A8430F) 를 쓴다 |
| 주황 눌림 | #A8410F | 6.13:1 | `bg-brand-solid-pressed` |
| 주황 진한 글자 | #A8430F | 6.04:1 (회색 #F2F3F5 위 5.44:1 · 옅은 주황 면 위 5.39:1) | `fg-brand-contrast` |
| 주황 옅은 면 | #FEEFE7 · 눌림 #FCDDCB · 선 #F8C3A5 | 면 위 진한 글자 5.39:1 | `bg-brand-weak` · `-pressed` · `stroke-brand-weak` — **쓰는 곳 거의 없음**(주 행동 강조 면이 필요할 때만) |
| 그린 서브(원색) | #51B95E | 2.48:1 (글자 · 흰 글자 면 불가. 회색 트랙 #F2F3F5 위 2.24:1) | `bg-positive-solid` — **글자 없는 면만**: 진행 막대 채움 · 점. (스위치 켜짐은 원색이 아니라 진한 그린 #2A7F3A — 아래 "그린 글자 · 체크 면" 행 · §20.21.7-9) 진행은 "n단계 중 m단계" 글자가 함께 말하므로 색만으로 구분하지 않는다 |
| 그린 눌림 | #3F9F4D | — | `bg-positive-solid-pressed` |
| 그린 선 | #3B9A4A | 3.56:1 (비텍스트 3:1 통과) | `stroke-positive-solid` — 선택된 칩 · 타일 2px 선 · 라디오 |
| 그린 글자 · 체크 면 | #2A7F3A | **5.01:1** (흰 글자 · 흰 체크) | `fg-positive`(그린 글자). **켜진 Switch · Checkbox · 라디오 점 면도 이 값**(§20.21.7-9 의 mark 재지정 결과). 체크 원 면에는 같은 hex 의 `fg-positive` 를 면으로 쓴다(SEED 에 이 값의 bg 토큰이 없다) |
| 그린 진한 글자 | #1F6A2E | 6.65:1 (옅은 그린 면 위 6.02:1) | `fg-positive-contrast` — 선택 · 완료 · 차감 글자, 단계 라벨, 탭 현재 |
| 그린 옅은 면 | #EAF7EC · 눌림 #D5EFD9 · 선 #BFE5C5 | 면 위 진한 그린 글자 6.02:1 | `bg-positive-weak` · `-pressed` · `stroke-positive-weak` — 선택 면 · 로고 뒤 원 · 아이콘 타일 · 내 말풍선 |

**20.21.2 brand.css 대입값 (prototype-builder 가 `src/styles/brand.css` 에 반영 — 이 에이전트는 src/styles 를 고치지 않는다)**
```css
:root:root:root {
  --seed-color-bg-brand-solid: #c8501a;  --seed-color-bg-brand-solid-pressed: #a8410f;
  --seed-color-fg-brand: #c8501a;        --seed-color-fg-brand-contrast: #a8430f;
  --seed-color-stroke-brand-solid: #c8501a;
  --seed-color-bg-brand-weak: #feefe7;   --seed-color-bg-brand-weak-pressed: #fcddcb;  --seed-color-stroke-brand-weak: #f8c3a5;
  --seed-color-bg-positive-solid: #51b95e;  --seed-color-bg-positive-solid-pressed: #3f9f4d;
  --seed-color-bg-positive-weak: #eaf7ec;   --seed-color-bg-positive-weak-pressed: #d5efd9;
  --seed-color-fg-positive: #2a7f3a;        --seed-color-fg-positive-contrast: #1f6a2e;
  --seed-color-stroke-positive-solid: #3b9a4a;  --seed-color-stroke-positive-weak: #bfe5c5;
  /* 위험(critical) — rv-123, §20.21.5-4 */
  --seed-color-bg-critical-solid: #be123c;  --seed-color-bg-critical-solid-pressed: #9f0f2f;
  --seed-color-fg-critical: #be123c;        --seed-color-stroke-critical-solid: #be123c;
}
```
이름은 SEED 그대로, 새 `--op-*` 변수 없음(소셜 3색 예외는 그대로). 브랜드 8개 + positive 8개 + critical 4개 = 20개 대입(critical 은 rv-123 추가: 값 근거 §20.21.5-4). `bg-critical-weak`(#FDF0F0) · `fg-critical-contrast`(#921708) · `stroke-critical-weak` 은 SEED 기본 그대로. lint-tokens 의 남는 FAIL(brand.css hex)은 §20.19 4 와 같은 사유(하네스 쪽 해소). **알림**: SEED `positive` 토큰을 쓰던 곳(Callout · Badge positive 의 성공 표시)도 그린으로 바뀐다 — 성공 = 서브 그린이므로 일관된다. **warning 토큰은 바꾸지 않는다**(SEED 노랑 계열 면 #FFF7DE · 선 #FBDC65 · 글자 #9B7821 · #4F3E1F).

**20.21.3 사용 비율 · 원칙** — 포인트(주황) : 서브(그린) : 바탕(흰 · 회색) = 1 : 2~3 : 6~7. 한 화면의 주황 채움은 **주 행동 버튼 하나**(기존 "채움 버튼 하나" 규칙과 같다)와 주황 링크 글자뿐. 선택 · 완료 · 진행 · 옅은 면 · 체크는 그린. 나머지는 `bg-layer-*` · `fg-neutral-*`. **흰 글자 · 흰 체크가 올라가는 면은 주황 #C8501A 또는 진한 그린(`fg-positive`) 뿐이고, 원색 그린 #51B95E · 원색 주황 #F57231 면 위에는 글자 · 아이콘 글리프를 올리지 않는다.**

**20.21.4 요소별 주황 / 그린 배정 (지금 진녹이 쓰이는 곳)**
| 요소 | 지금(진녹) | 새 색 | 토큰 |
|---|---|---|---|
| 주 행동 버튼 `ActionButton brandSolid`(PayBar · 하단 행동 영역 · 카드 안 주 버튼 · 다시 시도) | bg-brand-solid | **주황** | `bg-brand-solid` · 눌림 `-pressed` |
| 글자 링크 · 텍스트 행동(시트 안 글자 링크 등 — 주소 칸 [검색] 글자는 LQ-023 으로 값이 있을 때 화살표만) · 포커스 링 | fg-brand-contrast · stroke-brand-solid | **주황**(흰 면 위만 `fg-brand` · 회색 #F2F3F5 바탕 위는 4.10:1 이라 `fg-brand-contrast` 5.44:1 — §20.21.7-10) | `fg-brand` · `fg-brand-contrast` · `stroke-brand-solid` |
| DatePicker 선택된 날(흰 글자 면) · 버튼 안 ProgressCircle | bg-brand-solid | **주황**(흰 글자 4.55:1) | `bg-brand-solid` |
| **별(평점) 전부** — StarRating 채움 · MasterCard 평점 별 · 사례 시트 별(글자 없는 그래픽) (rv-124) | bg-brand-solid · fg-warning(MasterCard) | **금색 한 색**(SEED warning 계열 #9B7821 — 흰 면 4.12:1 · 회색 #F2F3F5 위 3.71:1, 그래픽 3:1 이상 통과). 주황은 1:2:7 비율에서 별에 쓰지 않는다 | `fg-warning`(값 대입 없음) |
| 프로필 아바타 폴백 · MasterCard 아바타 폴백(흰 이니셜 면) | bg-brand-solid | **그린**(진한 그린 면 5.01:1) — 주황이 화면에 번지지 않게 | `fg-positive` |
| 선택된 칩 · SelectTile · 선택 타일(옅은 면 + 2px 선 + 진한 글자) · 시공 사례 필터 칩 | bg-brand-weak · stroke-brand-solid · fg-brand-contrast | **그린** | `bg-positive-weak` · `stroke-positive-solid` · `fg-positive-contrast` |
| 체크 표시(SelectTile 체크 원 · Checkbox 켜짐 · 신뢰 목록 체크 · notice 체크 · 시공 사례 선택 사진 체크) | bg-brand-solid + 흰 체크 | **그린**(진한 그린 면 + 흰 체크 5.01:1) | `fg-positive`(면) |
| RadioGroup 선택 · Switch 켜짐 · 결제수단 라디오 | bg-brand-solid · stroke-brand-solid | **그린** — Switch 켜짐 면 · Checkbox 켜짐 · 라디오 점 = 진한 그린 **#2A7F3A**(`fg-positive`, §20.21.7-9) · 결제수단 라디오 선 `stroke-positive-solid` | `fg-positive`(Switch · mark 면) · `stroke-positive-solid`(라디오 선) |
| 진행 막대(QuestionProgress · StepProgress · StageProgress) · PageDots 현재 점 · 단계 연결선 | bg-brand-solid | **그린** | `bg-positive-solid` |
| 단계 라벨 "6단계 중 1단계" · 가입 단계 글자 · 현재 단계 · 완료 상태 글자 · 차감 금액 · 체크 글머리 글자 | fg-brand-contrast | **그린** | `fg-positive-contrast` |
| 하단 탭 현재 칸 · 주문 탭(Tabs) 현재 글자 · 밑줄 | fg-brand-contrast · bg-brand-solid | **그린** | `fg-positive-contrast` · `bg-positive-solid` |
| 내 말풍선 ChatBubble mine | bg-brand-solid + 흰 글자 | **옅은 그린 면 + 진한 그린 글자**(6.02:1 — 주황 면이 대화에 번지지 않게) | `bg-positive-weak` · `fg-positive-contrast` |
| 상태 머리글 아이콘 타일 · 질문 아이콘 타일 · 온보딩 그래픽 칸 · **로그인 그래픽 뒤 원** | bg-brand-weak(옅은 진녹) | **옅은 그린 면**(3D 가 진녹 그대로라 그린과 어울린다) | `bg-positive-weak` |
| 위험 행동 버튼 · 부족 금액 글자(withdraw · 확인 Dialog 의 `criticalSolid` · wallet-insufficient 「부족 −18,000원」) (rv-123) | bg-critical-solid #FA342C(흰 글자 3.76:1) | **진한 장미 빨강 #BE123C**(§20.21.2 · 흰 글자 6.29:1) | `bg-critical-solid` · `-pressed` · `fg-critical` · `stroke-critical-solid` |
| Badge tone brand(공개됨 등 상태) | brand | **tone positive** | SEED Badge `tone` |
| 안 읽음 숫자 배지(Badge solid) · 탭 숫자 | brand solid | **주황**(흰 숫자 4.55:1) | `bg-brand-solid` |
| 깜박임 · 색종이(app-motion `mo-flash` · `mo-confetti`) · `mo-ring` | brand-solid · brand-weak-pressed | 색종이 홀수 **주황** · 짝수 **그린**(`bg-positive-weak-pressed`) · mo-flash · mo-ring 그린 | `bg-brand-solid` · `bg-positive-weak-pressed` · `bg-positive-solid` |
| 로그인 시작 | 진녹 원 · 카카오 노랑 | 원 = 옅은 그린 면 · 카카오 공식 노랑 그대로 · **주황은 error 의 [다시 시도] 하나뿐** | `bg-positive-weak` · `bg-brand-solid` |

**20.21.5 겹침 · 구분 규칙**
1. **주황 vs 경고(warning)**: SEED warning 은 노랑 계열(면 #FFF7DE · 글자 #4F3E1F · 선 `stroke-warning-weak` #FBDC65 — 별 금색 #9B7821 과 같은 hex 를 경고 선에 쓰지 않는다, §20.21.5-5)이라 주황과 색상(hue)이 다르다. 그래도 헷갈리지 않게: ① 경고 면은 **Callout warning 만**(아이콘 + 글자로 뜻을 말함, 색 단독 금지) ② 주황 면은 **버튼 모양**(채움 · 라운드 r3 · 가운데 글자)과 숫자 배지만 ③ 경고에 주황 면 · 주황 글자를 쓰지 않고, 주 행동에 노랑을 쓰지 않는다 ④ 기한 임박은 `bg-warning-weak` + `fg-warning-contrast` 그대로. 노랑 면 위에 주황 글자를 올리지 않는다(#C8501A 대 #FFF7DE 4.25:1 로 모자람).
2. **카카오 노랑 인접(로그인)**: 주황과 노랑이 한 화면에 함께 있는 곳은 login-start.error 한 곳뿐. 카카오 노랑(#FEE500)은 면 크기로 가장 강하므로 주황 [다시 시도] 는 Callout 바로 아래 묶음에 두고 카카오와 같은 높이 · 같은 폭 — 노랑 위에 주황 글자는 쓰지 않는다(#C8501A 대 #FEE500 3.56:1, 글자 불가). 소셜 버튼 안에는 주황 · 그린을 넣지 않는다.
3. **당근(SEED 기본 당근 오렌지)과 다르게**: 당근은 밝고 채도 높은 주황이 앱 전체(선택 · 탭 · 아이콘)에 쓰인다. OPK 는 ① 주황을 **주 버튼 하나 + 링크 글자**로만 줄이고 ② 선택 · 완료 · 진행은 그린으로 보내 화면 대부분이 흰 · 회색 + 그린이며 ③ 주 버튼 면이 더 어두운 #C8501A(번트 오렌지)라 같은 주황 계열이어도 따로 보인다. 탭 바 · 칩 · 체크 · 진행에 주황을 되돌리지 않는다.
4. **주황 vs 위험(critical 빨강)** (rv-123): SEED 기본 위험 빨강 #FA342C(색상 2°)는 주 버튼 #C8501A(색상 19°)와 가깝고 흰 글자 3.76:1 로 4.5 미달이다. ① **critical 면 값을 #BE123C 로 대입**(색상 345° — 주황과 34° 떨어진 차가운 장미 빨강 · 흰 글자 **6.29:1** · 눌림 #9F0F2F 흰 글자 **8.13:1** · 옅은 빨강 면 #FDF0F0 위 글자 5.66:1 · 회색 #F2F3F5 위 5.66:1 · 주황 면과의 명도 대비 1.38:1 이라 명도로도 어두운 쪽이 구분). ② **색만으로 구분하지 않는다**: 위험 행동은 빨강 면 외에 문구(`[탈퇴하기]` 처럼 되돌릴 수 없는 동사) · 확인 `Dialog`(되돌릴 수 없음 · 세로 쌓기, [취소] 위) · 아이콘 · 같은 화면에 주황 채움 버튼과 빨강 채움 버튼이 **함께 있지 않다**(withdraw.blocked 는 주황 [진행 중 주문 보기] + 회색 비활성 [탈퇴하기]. wallet-insufficient 의 빨강은 **글자**(「부족 −18,000원」)이고 아래 주황 버튼은 면이라 모양이 다르다)로 단서를 남긴다. 확인 `Dialog` 가 떠 있을 때 딤 아래 주황은 공존으로 셈하지 않는다 · Dialog 안에는 회색 + 빨강 두 선택지만 둔다(주황 없음). ③ 하단 고정 위험 행동은 `criticalSolid` 를 유지한다(구조 변경 없음 · 모양 · 문구 · Dialog 확인 단서가 이미 있어 선 버튼으로 바꾸지 않는다). ④ critical 값은 `Callout critical`(옅은 면 + 진한 글자 `fg-critical-contrast`)에는 영향이 없다.
5. **`fg-warning` 은 평점 별 전용 (pv-59)**: `fg-warning`(#9B7821)은 평점 별 그림에만 쓴다. 경고는 옅은 노랑 면(`bg-warning-weak`) + 글자 `fg-warning-contrast` 로만 표현하고, 경고 선이 필요하면 `stroke-warning-weak`(#FBDC65)를 쓴다 — 별 금색과 겹치지 않는다. 경고 글자 · 아이콘 · 선에 `fg-warning` 을 쓰지 않는다.

**20.21.6 Custom 컴포넌트 토큰 변경 (custom-registry.json 갱신 완료)**
`StepProgress` · `QuestionProgress` · `StageProgress` · `PageDots`: `bg-positive-solid`(QuestionProgress 글자 `fg-positive-contrast`) · `SelectTile`: 선택 면 `bg-positive-weak` + 선 `stroke-positive-solid` + 제목 `fg-positive-contrast` + 체크 원 `fg-positive`(면) · `AmountRows`: 차감 `fg-positive-contrast` · `BottomTabBar`: 현재 `fg-positive-contrast` · `ChatBubble`: mine `bg-positive-weak` + `fg-positive-contrast` · `PayBar`: 주황 유지 · `StarRating`: 채움 금색 `fg-warning`(rv-124 — 주황 아님) · `MasterCard`: 아바타 폴백은 그린 `fg-positive` 로 바꾸는 것을 권고(코드 반영 시 `bg-brand-solid` → `fg-positive`; registry 도 `fg-positive` 로 맞춤 — 2026-11-10 pv-55). 새 Custom 없음 · 새 토큰 이름 없음.

**20.21.7 빌더 반영 목록 (prototype-builder)**
1. `src/styles/brand.css` 에 20.21.2 값 대입(진녹 hex 삭제). `stack.json` projectVars 변경 없음.
2. 선택 · 체크 · 진행 · 탭 · 라벨 · 차감 글자 · 아이콘 타일 · 원: 아래 파일의 `brand` 토큰을 `positive` 로 바꾼다 — `components/custom/{AmountRows,BottomTabBar,PageDots,QuestionProgress,SelectTile,StageProgress,StepProgress}.css` · `ChatBubble.css`(mine 면 `bg-positive-weak` + 글자 `fg-positive-contrast`) · `styles/app.css`(hero__icon · qhead__step · kv__v--brand) · `auth.css`(login__gfx::before · lstep__label) · `round11.css`(notice-card__check · applied-notice__check · loselist__mark--keep · date-picker 오늘 점) · `round12.css`(showpick__* · privrows__check) · `screens.css`(chip-pick · facts-list__check · ordertabs · paymethod__radio; 포커스 링 `inputbar__input:focus-visible` 은 주황 유지). 흰 체크가 올라가는 면(SelectTile 체크 · showpick__check · Checkbox)은 `fg-positive` 를 면으로.
3. 주황 유지: ActionButton brandSolid · PayBar · DatePicker 선택된 날 · 포커스 링. (`addressfield__action` 의 「주소 검색」 글자는 LQ-023 으로 개정 — 값이 없을 때 placeholder 자리에만 두고, 값이 있으면 글자 없이 화살표만. §16.6 · §30)
4. `app-motion.css`: 위 표 깜박임 · 색종이 · `mo-ring`.
5. 아바타 폴백(round11 `seed-avatar__fallback` · MasterCard)은 `fg-positive` 면.
6. SEED Badge `tone="brand"` 를 쓴 곳은 `tone="positive"`.
7. 360 · 390 · 430 에서 가로 넘침 0, 흰 글자 면이 주황 #C8501A · 진한 그린 위에만 있는지 `measure` · 캡처로 확인.
8. [※ 2026-11-11 §20.22 가 대신한다 — 로고 교체 · 3D 색 변환] 3D 그래픽(진녹) · 로고(opk)는 이번 라운드 손대지 않는다.
9. **SEED 부품 안쪽 색(pv-54)**: SEED Checkbox · RadioGroup · Switch 는 `tone="brand"` 의 켜짐 면을 부품 안에서 `--seed-color-bg-brand-solid`(눌림 `-pressed`, 고스트 체크는 `--seed-color-fg-brand`)로 읽어 그대로 두면 주황이 된다. 부품 범위 CSS 변수 재지정으로 그린으로 돌린다 — hex 없이 SEED 토큰만 가리켜 lint-tokens 에 걸리지 않고, 주 버튼 · 링크의 주황은 건드리지 않는다. 선택자는 mark 요소 한정: `.seed-checkmark__root--variant_square-tone_brand, .seed-radiomark__root--tone_brand, .seed-switchmark__root--tone_brand { --seed-color-bg-brand-solid: var(--seed-color-fg-positive); --seed-color-bg-brand-solid-pressed: var(--seed-color-fg-positive-contrast); }` · `.seed-checkmark__root--variant_ghost-tone_brand, .seed-checkmark__icon--variant_ghost-tone_brand { --seed-color-fg-brand: var(--seed-color-fg-positive); }`. 앱 반영은 `src/styles/brand.css` 뒤(또는 같은 파일 끝)에 같은 블록을 둔다(시안 사본: `src/preview/shared/brand-v2.css`). 적용 대상: 환불 동의 등 모든 Checkbox · 결제수단 · 문 종류 · 일정 RadioGroup · 알림 Switch. 확인: 켜진 체크 · 라디오 점 · 스위치가 그린이고 같은 화면 주 버튼만 주황.
10. **회색 바탕 위 주황 글자(pv-56)**: `fg-brand`(#C8501A, 4.55:1)는 **흰 면 위**에서만 쓴다. 회색 바탕(#F2F3F5) 위 주황 글자는 4.10:1 이라 모자라므로 `fg-brand-contrast`(#A8430F, 5.44:1)를 쓴다. 노랑 면 위 주황 글자 금지(§20.21.5-1)는 그대로.
11. **위험 빨강(rv-123)**: `brand.css` 에 20.21.2 의 critical 4줄을 더한다(hex 는 brand.css 한 곳). 확인: withdraw · 확인 Dialog 의 [탈퇴하기] 흰 글자 ≥ 4.5 · 같은 화면에 주황 채움 버튼이 없다 · wallet-insufficient 「부족」 글자 · Callout critical 이 깨지지 않는다.
12. **별 한 색(rv-124)**: `components/custom/StarRating/StarRating.css` 의 채움 `color: var(--seed-color-bg-brand-solid)` → `var(--seed-color-fg-warning)`. `MasterCard.css` `.mc__star` · case-list 사례 시트 별 · 홈 사례 별은 이미 / 같은 `fg-warning` 인지 확인(주황 별이 남아 있으면 바꾼다). 같은 화면에 별 두 색이 없는지 캡처로 확인.
13. **낡은 주석(rv-125)**: `src/styles/round11.css` 의 날짜 선택 주석 「선택됨(그린 면)」은 실제 `bg-brand-solid`(주황 — DatePicker 선택된 날은 주황 유지, 표 §20.21.4)와 다르다 → 주석을 「주황 면」으로 고친다.

### 20.22 브랜드 마무리 — 로고 교체(opk Master) · 3D 그래픽 새 색 맞춤 (2026-11-11 · 사용자 결정 · §0 로고 예외 · §19 · §20.19 의 로고 줄 · §20.21.7-8 보다 우선)
시안: `src/preview/b/` `?screen=splash|login-start|onboarding|home` (로고 `src/preview/assets/opk-master-logo.svg` · 3D 변환본 `src/preview/shared/3d-v3/`). 문구 · 구조 · 상태 · 동작 변경 없음. 새 Custom 없음. status 는 draft.

**20.22.1 로고 — 파일 · 색 · 크기**
| 항목 | 규칙 | 근거 |
|---|---|---|
| 원본 | `assets-source/logo/opk-master-logo.svg` — 사용자 원본 「opk Master」 242×69(비율 3.5 : 1). 글자 #444445 · 주황 알약 「Master」 #F4511E · 그린 점 #4BA94F. **® 없음.** 파일을 고치지 않는다 | 사용자 결정 2026-11-11 |
| 앱에 둘 파일 | `public/assets/brand/opk-master-logo.svg` (원본을 그대로 복사). 기존 `public/assets/brand/opk-logo-black.svg` · 시안용 옛 사본은 참조가 모두 바뀐 뒤 삭제 | §20.22.4 |
| 색 | **로고 자체 색은 브랜드 아트워크**라 UI 토큰(`--seed-color-*` · brand.css)에 대입하지 않고 파일 그대로 쓴다(`<img>` 로 불러오며 `filter` · `fill` · `mask` 로 바꾸지 않는다). 로고의 주황 #F4511E · 그린 #4BA94F 는 UI 의 #C8501A · #51B95E 와 값이 다르지만 가까운 계열이라 한 화면에 나란히 있어도 어긋나 보이지 않는다(캡처 확인). UI 의 주황 글자 · 버튼 규칙(§20.21.3)은 로고에 적용하지 않는다 | `ui-40` 예외 확장 |
| 바탕 | **흰(#FFFFFF) · 연회색(#F2F3F5 basement) 바탕용만 있다**(글자 #444445 의 대비: 흰 9.7:1 · 연회색 8.8:1). 앱은 라이트 전용(`data-seed-color-mode="light-only"`)이라 어두운 바탕 위에 로고가 올 일이 없고 지금 화면 어디에도 없다. 어두운 바탕이 필요해지면 ① 흰 판(`--seed-color-bg-layer-default` · `--seed-radius-r3` · 안쪽 `--seed-dimension-x3`) 위에 얹거나 ② 글자색만 #FFFFFF 로 바꾼 별도 파일 `opk-master-logo-white.svg`(주황 알약 · 그린 점은 그대로)를 로고 소유자에게 받는다. 임의로 반전 · 흰색 필터를 만들지 않는다 | 사용자 결정 · `llm-inferred` |
| 확대 상한 | 원본이 **0.5 단위 사각형을 이어 붙인 픽셀 트레이스**라 크게 키우면 가장자리에 계단이 보인다. **그려지는 가로 ≤ 200**(원본 242 의 83% — 한 칸 0.41px, 2배 화면에서 한 픽셀 미만이라 계단이 안 보임). 절대 상한 242(1 : 1). 그 이상 필요하면(마케팅 · 큰 이미지) 진짜 벡터 파일을 사용자에게 요청한다 | 캡처 확인(3배 확대 시 계단 · 2배 이하 매끈) |
| 최소 | 가로 **96**(높이 27 — 「Master」 글자 읽힘). 이보다 작은 자리(탭 바 · 칩 안 등)에는 쓰지 않는다 | `ui-detail:E` |
| 여백(보호 영역) | 사방으로 **로고 높이의 1/4 이상**(`--seed-dimension-x2` 이상) 비운다. 다른 글자 · 그림이 이 안에 들어오지 않는다 | `ui-detail:C` |

**20.22.2 로고 쓰는 곳 — 전부 교체 (찾아본 곳: src · public · index.html · 시안 · 모션 데모)**
| 자리 | 크기 | 여백 · 정렬 | 토큰 |
|---|---|---|---|
| splash.default 가운데 | **가로 160**(`calc(var(--seed-dimension-x16) * 2.5)`, 높이 ≈ 46) | 연회색 basement 가운데 · 다른 요소 없음. 진입 모션(mo-20 85→100%)은 그대로 | `--seed-dimension-x16` |
| login-start (default · error · signing-in · existing-member · name-saving · name-save-error) | **가로 128**(`calc(var(--seed-dimension-x16) * 2)`, 높이 ≈ 36) — 이전 96 | 그래픽 칸 아래 x3 · 제목 위 x3(한 덩어리 §20.19). **오른쪽 위 ® 를 잘라내던 `clip-path` 를 지운다(폐기)** — `.login__logo` · 시안 `.au-login__logo` | `--seed-dimension-x16` · `--seed-dimension-x3` |
| home 앱 바(`TabAppBar logo`) — home 모든 상태 | **높이 32**(`--seed-dimension-x8`, 가로 ≈ 112) — 이전 24. 새 로고는 가로가 3.5배로 길어 24 에서는 「Master」 가 7px 이하 | 앱 바 높이 x14 의 가운데 · 위아래 각 x3 이상 · 연회색 | `--seed-dimension-x8` · `--seed-dimension-x14` |
| 그 밖 | 코드 · 시안 · 모션 데모를 검색한 결과 이 3곳이 전부. `index.html` 에 favicon · 메타 로고 링크 없음. `public/assets/brand/social/` 은 소셜 로그인 심볼이라 로고 아님 | — | — |

로고 `alt` 글: `splash.default.splash-logo-alt` · `login-start.default.login-logo-alt` · `common.appbar.home-logo`(content.json, 지금 「OPK」) — **ux-writer 요청**: 「opk Master」로 바꾼다(이 에이전트는 content.json 을 쓰지 않는다).

**20.22.3 3D 그래픽 — 새 그린 맞춤 (a 스크립트 자동 변환 · b 첫인상 4장 재생성)**

(a) **자동 변환** — 대상은 앱이 쓰는 `public/assets/3d-icon-gpt/` 투명 PNG **69장**(루트 27 · doors 9 · doors-tile 9 · status 20 · onboarding 4). 스크립트 `design/03-rules/tools/convert-3d-green.py`(Pillow 만 필요, 입력 폴더를 건드리지 않고 출력 폴더에 같은 구조로 쓴다). 69장을 모두 돌려 앞 · 뒤 대조표로 확인했다.

| 항목 | 규칙 |
|---|---|
| 대상 색 범위(HSV) | 색상 85~125° 는 100%, 70~85° · 125~140° 는 0 까지 선형으로 줄어드는 진녹 띠 **×** 채도 0.30 미만 제외 · 0.50 이상 100% **×** 명도 0.10 미만 제외 · 0.20 이상 100%. 세 가중치를 곱한 만큼만 변환 색을 섞어(알파 합성) 가장자리 띠가 생기지 않는다 |
| 매핑 | 색상 **+25°**(현재 진녹 중앙값 103° → 128° = #51B95E) · 채도 **×0.72**(0.78 → 0.56) · 명도 꺾은선 (0 → 0) (0.56 → 0.73) (1 → 1) — 중앙값 진녹 → #51B95E 의 명도, 밝은 쪽은 눌림 없이 1 로 모이고 어두운 음영은 비율대로 남는다. 입체 음영 · 하이라이트는 그대로 유지 |
| 제외(손대지 않음) | 크림 · 노랑 · 금색(10~65°) · 하늘 유리(180~215°) · 빨강 배지(350~10°: `pay-fail`) · 주황 · 검정 문틀 · 회색(`closed-x` · 취소) · 흰색 · 투명 픽셀(알파 그대로) · 파랑 핀(`out-of-area`, §20.1 금지색이지만 이번 라운드 범위 밖 — 별도 재생성 권고) |
| 원본 보존 | **`assets-source/3d-icon-gpt/codex/` 는 Codex 원본(흰 배경)이라 그대로 둔다**(변환하지 않는다 — 투명 처리 · 크기 정규화를 거친 앱용 파일과 다르다). 앱용 현재 69장은 덮어쓰기 전에 `assets-source/3d-icon-gpt/app-v2/`(같은 하위 구조)에 먼저 복사해 둔다. 변환 결과를 `public/assets/3d-icon-gpt/` 에 덮어쓴다 |
| 실행(빌더) | `python design/03-rules/tools/convert-3d-green.py --src assets-source/3d-icon-gpt/app-v2 --out public/assets/3d-icon-gpt` (입력은 항상 백업본 — 변환본을 다시 변환하면 색이 두 번 옮겨진다). 재생성본이 들어온 뒤에는 재생성한 아이콘 전부(첫인상 4 + v6/v7 14 + v8 3 + v9 1 = 22장)를 `--skip "onboarding/onboard-price,onboarding/onboard-master,onboarding/onboard-care,onboarding/login-hero,home-price,home-trust,my-notification,issue-reviewing,issue-received,masked-call,my-deposit,place-dressroom,place-other,place-living-kitchen,status/measuring,status/expired,status/closed,status/issue,status/visit,status/out-of-area-green,withdraw-wave,place-entrance-living"` 로 붙이고(asset-manifest 117행과 같은 목록), 그 장들은 백업 폴더에서 빼 둔다 |
| 결과 확인(시안) | 시안 `src/preview/shared/3d-v3/`(변환 69장)로 home · onboarding · login-start · measure-request · case-list · order-detail 를 다시 캡처해 진녹이 한 톤(#51B95E 계열)으로 바뀌고 크림 · 노랑 · 하늘 · 검정 · 회색 · 빨강 배지가 그대로인 것을 확인 |

(b) **첫인상 4장 재생성**(사용자가 Codex 로 직접) — `onboarding/{onboard-price, onboard-master, onboard-care, login-hero}.png`. 프롬프트 · 색 위치 · 방법은 `design/03-rules/asset-prompts-v3.md`. 장마다 **주황 #F57231 한 물체**(가격표 고리 · 작업 모자 · 렌치 · 열쇠) · 그린 #51B95E · 나머지 크림 · 검정 · 하늘 = **1 : 2~3 : 6~7**(§20.21.3). 노랑 · 금 · 빨강 금지. 재생성본이 올 때까지는 (a) 변환본을 쓴다. 주황 #F57231 은 글자 없는 그래픽이라 UI 토큰으로 대입하지 않는다(§20.21.1 그대로).

**진녹 3D ↔ PageDots 밝은 그린 두 톤 해소 확인**: 변환 전 온보딩은 3D 코인 · 체크가 진녹 #2B8024 계열이고 PageDots 현재 점이 #51B95E 라 두 톤이었다. 변환 후(`b--onboarding` 캡처) 3D 그린 면과 점이 같은 계열의 밝은 그린으로 읽힌다. 3D 의 가장 어두운 음영은 원색보다 어둡지만 입체 표현이라 같은 색으로 본다. `bg-positive-weak` 원(login-start) 위 변환 그린 지붕도 윤곽이 보인다(캡처 확인).

**20.22.4 빌더 반영 목록 (prototype-builder — 이 에이전트는 src/ 앱 코드 · public/ 을 고치지 않는다)**
1. `public/assets/brand/opk-master-logo.svg` ← `assets-source/logo/opk-master-logo.svg` 복사. 참조 교체: `src/screens/splash/index.tsx`(61행) · `src/screens/login-start/index.tsx`(62행) · `src/screens/_common/kit.tsx`(185행 `TabAppBar`). 모션 데모는 시안이라 이미 교체됨.
2. CSS: `src/styles/screens.css` `.appbar__logo { height: var(--seed-dimension-x8) }` · `src/styles/auth.css` `.splash__logo { width: calc(var(--seed-dimension-x16) * 2.5) }` · `.login__logo { width: calc(var(--seed-dimension-x16) * 2); height: auto }` **+ `clip-path` 줄과 「® 는 이 화면에서만 잘라 숨김」 주석 삭제**. `app-motion.css` `.splash__logo` 진입 모션은 그대로.
3. 3D 변환: §20.22.3 (a) 실행(백업 → 변환 → 덮어쓰기). 69장 가운데 로드 실패 · 흰 띠가 없는지 캡처로.
4. `public/assets/brand/opk-logo-black.svg` 삭제 · `rg opk-logo-black` 결과 0 확인.
5. 확인: 360 · 390 · 430 에서 로고 가로 넘침 0 · 앱 바 높이 x14 안 · 로고 계단 없음(2배) · lint-tokens(hex 없음).
6. ux-writer: alt 3개 「opk Master」(§20.22.2).

**20.22.5 정리한 지적**
| id | 내용 | 처리 |
|---|---|---|
| pv-45 | onboarding 1장 제목이 한 줄일 때 설명 ↔ 점 사이가 벌어짐 | 글 칸을 **아래 정렬**(`justify-content: flex-end`) — 보조 글 ↔ 점 간격이 늘 x4 로 같고, 남는 높이는 그래픽 ↔ 제목 사이로 간다(1장에서 그래픽 ↔ 제목이 한 줄만큼 더 뜸 — 그래픽 칸 · 점 위치는 3장 모두 같다). 시안 `auth.css` `.au-onb__text` |
| pv-44 | measure-request 「모르겠어요」 칸 아이콘이 §20.11 의 56 과 다름 | **규칙(56)에 시안을 맞춤** — `.t-opts--tiles .t-opt:last-child .t-opt__icon` 가로 · 세로 `--seed-dimension-x14`. §20.11 문장에 56 · 토큰 명시. 앱: wide 칸 아이콘 56 |
| rv-118 | visual-spec `stateNotes.door-picked` 「그리드 아래 가운데」 vs 같은 파일 260행 결정 | `stateNotes.door-picked.value` 를 「질문 제목 아래 · 도어 종류 그리드(+ 모르겠어요) 위 가운데」로 맞춤(seed-map `view-door-cases` · §20.20 과 같다) |

### 20.23 3D 아이콘 색 규칙 — 전체 정리 (2026-11-11 · 사용자 결정 · §20.21.3 · §20.22.3 과 같이 읽는다, 색 사용 범위는 이 절이 우선)
화면 구조 · 문구 · 시안(`src/preview/`) 변경 없음 — 문서만. status 는 draft(G3 재승인 필요). 새 Custom 없음.

**20.23.1 팔레트 — 어느 색을 어디에 쓰나**
| 색 | 값 | 써도 되는 곳 | 그 밖에서는 |
|---|---|---|---|
| 재질(바탕) | 크림 #F6E9CF · 흰 · 검정 창틀 #2B2B2D · 하늘 유리 | 모든 아이콘의 몸통 · 틀 · 유리 | — |
| 주인공 | 새 그린 #51B95E (음영은 #3F9F4D 이상으로 밝게 — 진녹 #2B8024 계열 금지) | 모든 아이콘의 주인공 물체 | — |
| 주황 | #F57231 | **첫인상 4장**(onboarding 3: onboard-price · onboard-master · onboard-care + login-hero)만, **한 장에 한 물체** | 다른 아이콘 금지 |
| 노랑 | 경고 노랑 | **경고 의미만**(status/issue 의 경고 삼각형) | 종 · 가격표 · 줄자 · 모래 등 금지 |
| 금색 | 금 | **돈**(동전: my-wallet · wallet-charge · status/payment · issue-compensation)과 **평점 별**만 | 메달 등 금지 |
| 빨강 | 오류 빨강 | **오류 X**(status/pay-fail · issue-rejected 등)만 | 옷 · 주방 등 금지 |
| 하늘색 | 하늘 | **유리**(창 · 문 유리)만 | 그 밖 면 금지(파랑 · 보라 문서 금지) |
| 갈색 | 나무 갈색 | 예외: `existing-yes`(기존 오래된 나무 문 — 새 중문과 구분되는 갈색 의미) | 다른 아이콘 금지 |

예외 유지: ① `existing-yes` 갈색 문 그대로. ② `status/out-of-area`(파랑 핀)는 앱에서 쓰지 않으므로 예외로 두지 않고 `public/` 에서 삭제한다(원본은 `assets-source` 백업에 남김) — `status/out-of-area-green` 을 쓴다(참조도 만들지 않는다). 근거: `prd` · `ui-detail:E` · §20.21.3.
③ 팔레트 밖 색이 남는 4장은 **표현상 예외**로 유지한다(주인공 색이 아니라 표현 요소라서): `existing-no` 반짝임 · `status/celebrate` 빛살 — 축하 · 반짝임 표현이라 빛 색이 필요 · `status/recommend` 별 — 평점 별이 아니라 추천 표현이므로 금색 평점 별 규칙(20.23.1)의 대상이 아님 · `status/pay-fail` 카드 칩 금색 — 실제 카드 사물의 칩 표현(돈 · 평점이 아니며 오류 X 빨강과 별개). 이 4장 외에는 확장하지 않는다.

**20.23.2 재생성 목록 (코디네이터가 Codex 로 생성 — 원본 `assets-source/3d-icon-gpt/codex/v9/` · `v8/` · `v7/` · `v6/`, 앱용 `v9/app/` · `v8/app/` 생성 완료분 포함)**
| 아이콘 | 지금 | 새 색 |
|---|---|---|
| home-price | 노랑 가격표 | 크림 + 그린 |
| home-trust | 금메달 | 그린 |
| my-notification | 노랑 종 | 크림 + 그린 |
| status/measuring | 노랑 줄자 | 그린 |
| status/expired | 노랑 모래 | 크림 |
| issue-reviewing | 파랑 · 보라 문서 | 크림 + 그린 돋보기 |
| status/closed | 갈색 상자 | 크림 + 그린 |
| place-dressroom | 알록달록 옷 | 그린 · 크림 |
| place-other | 주황 지붕 | 그린 |
| place-living-kitchen | 빨강 | 그린 · 크림 |
| masked-call | (재생성) | 20.23.1 팔레트 |
| my-deposit | 진녹 잔재(rv-126) | 새 그린 |
| issue-received | (재생성) | 20.23.1 팔레트 |
| status/issue (v6) | 진녹 잔재(rv-126) | 새 그린 + 노랑 경고 삼각형 유지 |
| status/visit (v8) | 노랑 창 · 문 | 크림 · 하늘 유리 |
| status/out-of-area-green (v8) | 노랑 핀 | 그린 핀 |
| withdraw-wave (v8) | 노랑 하트 | 그린 하트 |
| place-entrance-living (v9) | 주황빛 나무 신발장 · 파랑 신발 | 크림 신발장 + 그린 손잡이 · 흰 신발 + 그린 |

원본(`codex/`)은 흰 배경이라 변환하지 않고 그대로 둔다. 새 파일은 아래 20.23.4 규격으로 앱용으로 만든 뒤 `public/assets/3d-icon-gpt/` 에 둔다. 재생성본이 들어온 아이콘은 §20.22.3 (a) 자동 변환 `--skip` 에 더하고(변환본으로 덮어쓰지 않는다), 변환 입력은 백업본만 쓴다.

**20.23.3 새 아이콘을 만들 때 체크리스트**
1. 팔레트 — 20.23.1 의 색만(재질 + 그린 주인공). 노랑 · 금 · 빨강 · 하늘 · 주황은 위 표의 자리일 때만.
2. 한 아이콘에 주인공 물체 하나 — 그린 : 크림 : 검정 · 하늘 = 1 : 2~3 : 6~7 비율에 가깝게(§20.21.3).
3. 56px 읽힘 — 56px(`--seed-dimension-x14`)로 줄여서 무엇인지 알아보인다(가는 선 · 작은 글자 · 얇은 디테일 금지). 대표 장면에서 캡처로 확인.
4. 규격 — 흰 배경을 **투명**으로 바꾼 **512 · 256** 두 크기, 같은 이름(`name.png`)으로 둔다. 가장자리에 흰 띠가 없는지 어두운 · 연회색 바탕 위에서 확인.
5. 진녹 #2B8024 계열 잔재 없음(rv-126) — 가장 어두운 음영도 #3F9F4D 이상.
6. 이름 · 위치는 기존 아이콘과 같게(`public/assets/3d-icon-gpt/…`) — 참조 코드를 바꾸지 않는다.

**20.23.4 빌더 목록 (prototype-builder — 이 에이전트는 asset-manifest · public/ · src/ 를 고치지 않는다)**
1. `public/assets/3d-icon-gpt/` 에 20.23.2 의 18장(v6/v7 14 + v8 3 + v9 1)을 받은 대로 교체(투명 512 · 256 규격 확인).
2. **asset-manifest 기록**: 교체한 18장마다 출처(`assets-source/3d-icon-gpt/codex/v9|v8|v7|v6/…`) · 규격 · 교체 날짜 · 사유(색 규칙 §20.23)를 기록하고, `status/out-of-area` 는 「앱 미사용 — public/ 에서 삭제, 원본은 assets-source 백업」, `existing-yes` 는 「갈색 예외 유지」로 적는다.
3. §20.22.3 (a) 변환 `--skip` 에 교체한 아이콘을 더한다(`status/issue` 포함).
4. **삭제**: `public/assets/3d-icon-gpt/status/out-of-area.png`(및 256 등 같은 이름의 크기 변형)를 삭제한다. 원본은 `assets-source` 백업에 남기고, 코드에 이 파일 참조가 없는지 Grep 으로 확인한다.
5. 확인: 교체 18장이 보이는 화면(home · my · wallet · measure-request · order-detail 의 status 아이콘 · issue 계열)에서 로드 실패 · 흰 띠 · 진녹 잔재 없음, 주황은 첫인상 4장에만, 노랑 · 금 · 빨강이 20.23.1 의 자리에만 있음을 캡처로.


## 21. 고객 관점 기획 검토 반영 (2026-11-11 · G2 재승인 2026-11-11T11:45:54 · 방향 B안 그대로 · status draft — G3 재승인 필요 · §0~§20 과 다르면 이 절이 우선)
근거: `design/06-planning-review/README.md`(필수 25건) · `policy-applied.md`(가 값) · screens.json v6 새 상태 8 + 새 요소 · 겹침. 문구는 ux-writer 가 content.json 에 쓴다(이 절은 문구를 정하지 않음). 새 Custom **1개**(`WidthGuideFigure`) · 기존 Custom 3개 확장(`AmountRows` desc · when-amount / `SelectTile` 1열 · wide 무아이콘 / `StarRating` 입력 모양 재사용). 값은 모두 SEED 토큰.

### 21.1 돈 이야기 배치 — 높이 예산 (A-12 · A-13 · B-02 · B-03 · B-14 · B-15 · B-16)
| 항목 | 규칙 | 토큰 · 부품 | 근거 |
|---|---|---|---|
| 순서 원칙 | 돈 · 환불 이야기는 **결제(예약) 버튼 바로 위**. 버튼은 하단 행동 영역(sticky)이라 늘 보이고, 안내 블록은 본문 끝(버튼 바로 위 흰 카드)에 둔다 | `Box` `--seed-color-bg-layer-default` · `--seed-radius-r6` | `prd` §9 · `ui-detail:F` |
| 가격대 포함 범위 `price-scope-note` | 가격대(t9 굵게) 바로 아래 t4 보조색 가운데 2줄 이내. 가격대보다 작고 약하게 | `Text` `--seed-font-size-t4` · `--seed-color-fg-neutral-muted` | P-01 · `ui-detail:A` |
| 실측비 안내 블록 `measure-fee-note` · `confirm-fee-note` | **같은 모양** 흰 카드 한 장(안쪽 위아래 `--seed-dimension-x4` · 좌우 x5): 제목 t5 굵게 1줄(실측비 3만 원 · 예약 때 결제) → 본문 t4 보조색 2~3줄(시공하면 차감 · 진행 안 하면 환불 없음 · 배정 전 전액 환불). 높이 **128 이하**(x16 두 칸). 칩 · 아이콘 · 버튼처럼 보이는 면 없음 | `Box` + `Text` | P-03 · `ui-detail:H` |
| **높이 예산** (measure-request estimate) | 390×844: 앱 바 56 + 진행 막대 + 가격대 카드(약 150) + 답 요약 카드(약 300) + 실측비 블록(약 105) + 버튼 영역(약 118) = **문서 높이 844 이하** — 시안 캡처에서 [실측 예약하기]와 실측비 블록이 모두 스크롤 없이 첫 화면 안. 360×640 에서는 실측비 블록이 접힌 아래로 밀려도 버튼은 sticky 로 남는다(추정 · 구현 때 measure). 그래서 블록 줄 수를 늘리지 않고(본문 3줄 상한) 답 요약 카드를 더 키우지 않는다 | — | `ui-detail:F` · 시안 캡처 |
| 취소 · 환불 표 `cancel-refund-table` | `AmountRows` when-amount 모드. 머리줄(언제 · 얼마, t4 보조색) + 4행: 왼쪽 언제 t5 본문색 · 오른쪽 얼마 t5 중간 굵기. **환불 없음 행만** `--seed-color-fg-warning-contrast` 굵게(반대쪽 사실을 놓치지 않게 · 빨강 아님). 행 위아래 `--seed-dimension-x3_5` | `AmountRows` | B-03 · P-03 · P-11 · `ui-detail:K` |
| 예상가 비교 줄 `estimate-compare` | 금액 내역 카드 맨 위: 라벨 t5 보조색 + 오른쪽 `Badge tone="positive" variant="weak" size="medium"`(범위 안이에요). 벗어나면 `tone="warning"` + 이유 t4 한 줄. 아래 구분선 1px 로 금액 줄과 분리. Badge 는 정보라 테두리 · 눌림 표현 없음 | `Badge` | B-14 · `ui-detail:H` |
| 금액 항목 설명 줄 `amount-item-desc` | `AmountRows` desc 슬롯: 라벨 바로 아래 t4 보조색 1줄, 라벨 ↔ 설명 `--seed-dimension-x0_5`. 금액은 라벨 첫 줄 기준선. 설명 없는 행은 줄 자체를 두지 않음. 같은 규칙을 order-detail 결제 내역(결제 수단 · 날짜 줄)에 쓴다 | `AmountRows` | B-15 · C-06 · `ui-detail:B` |
| 결제 전 확인 카드 `pay-info-card` | 금액 카드와 환불 동의 카드 사이 새 카드 1장: install-eta-note(t5 중간 굵기, 핵심 답) → deposit-note · warranty-note(t4 보조색). 줄 사이 x3 · 아이콘 없음 | `Box` + `Text` | S-03 · W-02 · P-07 |
| 환불 동의 카드 | 카드 맨 위 `cancel-deadline-line` = **t5 굵게**(날짜 · 시각이 카드의 1순위) → 이후 규칙 t5 보통 → 체크박스. 날짜는 한 덩어리(§11) | `Text` | B-16 · P-04 |
| 거절 시트 `decline-reason-sheet` | 제목 → `decline-fee-note`(`Callout tone="warning"`, 시트 흰 면 위) → 사유 → 대안 둘(`ActionButton neutralWeak medium`, 세로 쌓기) → 거절 확정. 대안은 확정보다 약하다 | `Callout` · `ActionButton` | B-19 |
| 추가 작업 규칙 `extra-work-note` | 금액 카드 합계 아래(quote-checkout) · 결제 내역 카드 맨 아래(order-detail 시공 단계) t4 보조색 2줄 이내 | `Text` | P-06 · C-06 |

### 21.2 폭 재는 법 그림 (A-09 · D-02) — **§26.1 로 개정: 2D SVG Custom 폐기, 3D 이미지 + SEED `ImageFrame`**
- SEED 에 도식 부품이 없어 Custom(`custom-registry.json` 에 사유 · 명세). **그림 안에 글자를 넣지 않는다**(ui-detail J — 비율 확대로 글자가 커짐). 설명은 아래 `width-guide-caption`(`Text` t4 보조색) 한 문장.
- 위치: step-width 질문 제목 바로 아래 · 선택지 위. 흰 카드(r6) 안 가운데, 그림 높이 112 목표(`--seed-dimension-x16` × 7) — 구현 때 선택지 첫 칸이 첫 화면에 남는지 measure.
- 도형: 양쪽 벽 = `--seed-color-bg-neutral-weak` 면 + `--seed-color-stroke-neutral-muted` 선, 가로 양방향 화살표 = `--seed-color-stroke-positive-solid` 2px, 문틀은 점선 사각형(문틀이 있으면 안쪽 기준을 같은 그림에서 보임). 색은 그린 계열만(주황 없음).
- 구간 선택지 `width-tile`: `SelectTile layout="wide"` 아이콘 없이, 한 줄에 하나. 제목 = 구간(t5 중간 굵기) · 아래 기준 글 t4 보조색 1줄(예: 아파트 현관에 많아요). 모르겠어요는 기존 wide.
- 이번 시안(`src/preview/`)은 핵심 3화면만 렌더하므로 이 그림은 **시안에 없다** — 구현 후 캡처로 처음 확인(검수 대상).

### 21.3 새 질문 단계 5개 (step-place · step-width · step-existing · step-address · step-extra)
- 공통 짜임 = default 와 같다: 앱 바 → 진행 막대(`QuestionProgress` 6칸) → 단계 글(t5) · 큰 제목(t10) → 입력 → 하단 [다음](`brandSolid large`, 답 전 비활성). 새 부품 없음.
- step-place · step-existing: 선택 타일 2열(`SelectTile choice` · 3D 아이콘 · §20.11 칸 구성 고정) + 모르겠어요 wide. step-address: `TextField outline large` 둘(사이 x3) + 주거 형태 타일. step-extra: 사진 칸 + 요청사항 `Textarea`, 둘 다 선택이라 비워도 [다음] 활성.

### 21.4 가격대 두 상태 (estimate · estimate-unsure — A-11 · P-02)
- estimate-unsure 는 estimate 와 같은 구성이다. 차이 둘만: ① 가격대 카드 맨 위 `unsure-reason-note`(`Callout tone="warning"`, 한 줄) ② 가격대 범위가 넓다. **가격대 글자 크기는 같다**(넓어졌다고 키우지 않음). 주 행동 [실측 예약하기]는 같다.

### 21.5 결제 실패 보조 버튼 (B-06 · P-13)
- 순서: 이유 `Callout critical` → `no-charge-note`(인라인 SVG 체크 + t5 중간 굵기 `--seed-color-fg-positive-contrast`, 면 · 테두리 없음 = 정보) → 하단 행동 영역에서 [다시 결제하기](`brandSolid large`) 바로 아래 가운데 [다른 결제 수단으로 결제](`ActionButton ghost medium`, 높이 `--seed-dimension-x10`). 보조는 항상 ghost 라 주 행동보다 약하다. 누르면 기존 `payment-method-sheet`(재사용).

### 21.6 시공 일정 (order-detail schedule-pick · schedule-confirmed · schedule-change-requested — C-01 · C-03 · C-04 · C-05 · P-05)
| 요소 | 규칙 | 근거 |
|---|---|---|
| `schedule-pick` 주 행동 | 하단 행동 영역 [시공 일정 고르기] `brandSolid large` 하나. 취소는 아래 보조 | `ui-detail:F` |
| `install-slot-sheet` | issue-result `revisit-slot-sheet` 와 같은 패턴 재사용: `BottomSheet` 제목(질문형) → 후보 3개 → 주 버튼. **후보 타일은 한 줄에 하나(전체 폭)** — 날짜 + 시간대가 한 줄에 들어가 줄바꿈이 없게(룰 G). `SelectTile option` 1열, 시트 흰 면 위라 미선택 면 `--seed-color-bg-neutral-weak`(`surface="on-sheet"`). 고르기 전 [이 일정으로 확정]은 §4 비활성 모양 | C-01 · rv-56 |
| [맞는 날짜가 없어요] `install-slot-none` | 주 버튼 아래 가운데 `ghost medium`. 눌러도 시트가 닫히지 않고 같은 시트가 희망 날짜 부분(`install-change-sheet` 의 `DatePicker` · 오전/오후 `Chip large` · 사유 `RadioGroup`)으로 바뀌며 주 버튼 라벨이 [다른 날짜 요청하기]로 | pc-72 |
| `install-change-sheet` ([일정 바꾸기]) | 제목 → (있으면) 기사님이 보낸 다른 후보(후보 타일과 같은 모양) → 희망 날짜 → 오전/오후 → 사유 → [변경 요청하기] `brandSolid large`. 제출 뒤 `Snackbar` | C-04 |
| [일정 바꾸기] 위치 | 상태 머리글 일정 줄 아래 가운데 `ghost medium` + 마감 한 줄(t4 보조색). 주 행동이 아니다(none) | C-04 |
| 변경 결과 노트 3종 + 마감 지남 | 머리글 바로 아래 같은 자리, 한 번에 하나: 수락 = `Callout positive`(○월 ○일 → ○월 ○일) · 불가 = `Callout warning`(+ 이유 한 줄) · 무응답 / 마감 지남 = `Callout neutral`(**흰 카드 안에서만** — 바탕과 같은 면 금지 rv-115). 불가 · 무응답 · 마감 지남은 노트 안 [기사님께 연락] `neutralWeak medium` | pc-73 · rv-115 |
| `schedule-change-requested` | `InlineBanner`(informative) 배너: 기존 확정 일정 + 확정 전까지 기존 일정 유효 한 줄. 상태 머리글 아래 · 진행 표시 위. 버튼 없음. 확정 일정 없는 변형(schedule-pick 에서 넘어옴)은 기존 일정 줄 없이 | C-04 |
| '시공 날 준비할 것' `prep-card` | 상태 머리글 바로 아래 흰 카드: 제목 t7 굵게 → **6줄 세로 2단**(위 라벨 t4 보조색 · 아래 값 t5 중간 굵기, 줄 사이 x3). 값이 길어 왼쪽 라벨 / 오른쪽 값 2열은 쓰지 않는다. 도착 시간대 값만 굵게(1순위). 줄마다 한 문장 — 줄 머리가 가운뎃점이 되지 않게(시안에서 한 줄에 둘을 이어 붙였다가 점으로 시작하는 줄이 생겨 분리) | C-03 · S-02 · 룰 G |
| 상태 머리글 셋째 줄 | 환불 경고 대신 준비 안내 요약(t5 보조색). 환불 제한은 [주문 취소] 확인창에만 | C-05 |

### 21.7 시공 완료 이후 (done · done-review-* · as-requested — C-08 · C-09 · C-10 · C-13)
| 요소 | 규칙 | 근거 |
|---|---|---|
| `warranty-card` | 상태 머리글 바로 아래 흰 카드 = 보증 한 줄(t5 중간 굵기, 날짜 한 덩어리) + 버튼 둘 **나란히 같은 모양**(`neutralWeak medium`: [보증 내용 보기] · [A/S 요청]). as-requested 는 [A/S 요청]이 없어 [보증 내용 보기]만 전체 폭. 옛 `request-as` List 행(ui-24)은 이 카드로 올려 폐기 | C-10 · P-07 |
| `warranty-sheet` | 읽는 시트: 제목(질문형) → '무료' `Badge positive weak` + 항목 → '유료가 될 수 있어요' `Badge warning weak` + 항목 → 방문비 안내 t4 → [닫기] `neutralWeak large`. **주 행동 없음이라 brandSolid 금지**. 두 묶음은 같은 줄 모양(비교가 쉽게) | P-07 · P-08 |
| `review-prompt-card` (done) | `warranty-card` 아래 흰 카드: 제목 t7 굵게 → `StarRating` 5칸(터치 `--seed-dimension-x10`) → [후기 남기기] `brandSolid large` 전체 폭. 이 화면의 brandSolid 는 이것 하나 — 보증 카드 버튼들은 neutralWeak 라 더 약하다. 별은 저장하지 않고 completion-review review 로 값을 건넨다. done-review-* 에서는 이 카드 대신 기존 `my-review-card` | C-09 · W-03 · `ui-detail:F` |
| `complete-effect-box` (completion-review) | 두 버튼(같은 크기 예외 §8) 바로 위 흰 카드: 완료 확인하면 바뀌는 것 t5 보통 + 보증 한 줄 t4 보조색 | C-08 · W-01 |
| `as-visit-card` (as-requested · as-request status) | 진행 카드 맨 위 흰 카드: 확정 방문 일시 t6 굵게(**1순위**) → 담당 기사 t5 → 원래 시공 기사님이면 `Badge neutral weak`. 확정 전 "방문 일정 조율 중" + `Badge warning weak` + 내가 고른 희망 일시 t4 보조색 | C-13 · P-09 |
| `inspection-fee-note` (as-request out-of-warranty) | visit-fee-card 안 방문비 줄 바로 아래 t4 보조색 한 줄. 버튼 · 주 행동 변화 없음 | C-12 · P-08 |

### 21.8 상담 연결 안내 (C-16 · P-15)
- 고객센터 시트의 [카카오톡 채널로 상담하기] · [전화로 상담하기]를 누르면 **`ContentDialog`(확인 1개)** 로 "테스트 버전이라 상담 연결은 되지 않아요"와 대신 갈 길(시공 당일 급한 일은 기사님 안심번호)을 보인다. 토스트가 아닌 이유: 문장이 두 줄 이상이고 읽어야 할 길 안내가 있어 몇 초 만에 사라지면 막다른 길이 된다. 시트는 닫히지 않는다. [확인] = `neutralWeak large`(되돌릴 일 없음). 시트 안 `support-masked-hint` = t4 보조색 한 줄. 출시 전 실제 연결로 교체(policy-to-decide).

### 21.9 측정 · 시안 (2026-11-11)
- 시안: `src/preview/b/` 핵심 3화면 갱신 — measure-request(`estimate`, 기본 상태 · 질문 단계는 `?state=default`) · quote-checkout(`default`) · order-detail(`schedule-confirmed`, 기본 상태 · 견적 확인 대기는 `?state=quote-ready`). A안은 그대로(방향 B 유지). 새 부품은 `planning.tsx` · `planning.css`.
- 측정(캡처 눈대중): measure-request estimate 390×844 에서 [실측 예약하기] · 실측비 블록이 모두 첫 화면 안. 나머지 새 상태(step-* · schedule-pick · 시트 · Dialog)는 시안에 없고 구현 뒤 캡처로 처음 확인한다.

### 21.10 빌더 · ux-writer 인계
1. 빌더: seed-map 의 새 상태 8 + 새 요소(note 에 지적 id A-12 · B-03 · C-03 … 가 적힌 것)를 이 절대로. `AmountRows` desc · when-amount, `WidthGuideFigure` 구현. `request-as` List 행 → `warranty-card` 버튼.
2. ux-writer(동시 작업 중): 이 절은 문구를 정하지 않는다. 줄 수 제약만 — 실측비 블록 본문 3줄 · price-scope-note 2줄 · 금액 설명 1줄 · 준비 카드 값 1문장 · 노트 2줄 · 다이얼로그 본문 3줄 이내.
3. 사용자 확인 필요(visual-spec uncataloged 에 기록): 일정 후보 타일 1열 · 실측비 블록 높이 상한 128 — 카탈로그에 없는 결정.


## 22. 고객 테스트 전 마무리 (2026-11-11 · G2 재승인 2026-11-11T14:16:59 · 방향 B안 그대로 · status draft — G3 재승인 필요 · §0~§21 과 다르면 이 절이 우선)
근거: `design/05-review/review.json` rv-140 · 141 · 143 · 144 · 147 + `design/06-planning-review/` A-05 · B-18 · B-20. 새 Custom 없음. 문구는 ux-writer 가 content.json 에 쓴다(이 절은 문구를 정하지 않음). 시안은 `src/preview/b/QuoteCheckout.tsx`(`?screen=quote-checkout` · B-18 · B-20)만 갱신했다.

### 22.1 [일정 바꾸기] 조작 단서 (rv-140 · order-detail.schedule-confirmed `change-install-date`)
| 항목 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| 모양 | `ActionButton ghost medium`(면 없음 · 보조 강도 유지) · 글자 끝에 작은 › (`IcChevron` 인라인 SVG 를 `Icon svg` 로, size `--seed-dimension-x4`) — §20.20 `view-door-cases` 와 같은 패턴 | `--seed-dimension-x4` · `--seed-dimension-x10` | `ui-detail:H` · §20.20 |
| 글자색 | **`--seed-color-fg-brand-contrast`**(회색 바탕 위 5.44:1 · §20.21.1). 글자와 › 가 같은 색. ghost 글자색은 `--seed-box-color` 로 정해지므로 이 변수를 바꿔 적용(pv-49). 굵기 · 크기는 지금 그대로 — 소제목처럼 읽힌 원인은 색이 본문 검정과 같고 단서가 없던 것 | `--seed-color-fg-brand-contrast` | rv-140 · `ui-detail:F` |
| 예외 범위 | 이 화면은 주 행동이 없어(none) 주황 글자 링크가 주 버튼과 다투지 않는다. **하단에 `brandSolid` 가 있는 화면의 글자 행동**(`view-door-cases` · `ask-master` · `case-view-all`)은 계속 `--seed-color-fg-neutral-muted` + › | — | `ui-detail:F` |
| 자리 · 크기 | 일정 줄 아래 가운데 · 바로 아래 마감 한 줄(`change-deadline-note` t4 보조색)과 위아래 간격 `--seed-dimension-x1`. 누름 높이 x10 이상 · 글자는 한 줄 | `--seed-dimension-x1` | `usability:행동유도성` |

### 22.2 360×640 높이 예산 (rv-143 · measure-request estimate · estimate-unsure — §21.1 높이 예산 보강)
| 항목 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| 첫 화면 보장 범위 | **390×844**: [실측 예약하기]와 `measure-fee-note` 블록 **전체**가 첫 화면 안 — 블록 아래선 ≤ 하단 행동 영역 윗선 − `--seed-dimension-x3`(estimate · estimate-unsure 둘 다). **360×640**: 블록은 첫 화면 밖이어도 된다(높이가 모자란 화면이라 줄 수를 줄여 맞추지 않음). 대신 ① [실측 예약하기]는 항상 첫 화면 안(sticky) ② 가격대 · 가격 포함 범위 · 답 요약 윗부분이 첫 화면 안 ③ 끝까지 스크롤하면 블록 전체가 버튼 영역 **위**에 온다 | `--seed-dimension-x3` | `ui-detail:F` |
| 끝 여백 (rv-150 — 코드에 맞춤) | **본문에 행동 영역 높이만큼의 추가 아래 여백을 두지 않는다.** 하단 행동 영역은 본문 **흐름 안 sticky** 라 끝까지 스크롤하면 블록이 버튼 위에 온다(가려지지 않음). 추가 여백은 390 에서 불필요한 스크롤만 만든다(build-log 라운드 34). 겹쳐 그리는 구조(fixed · 흐름 밖)로 바꾸게 되면 그때만 행동 영역 실제 높이(`ResizeObserver` 측정) + `--seed-dimension-x4` 를 다시 둔다. 이전 "행동 영역 높이 + x4" 규칙은 폐기 | `--seed-dimension-x4` | rv-143 · rv-150 |
| 차감 캡션 `fee-deduct-note` (rv-150) | **블록 밖 아래 캡션을 두지 않고 `measure-fee-note` 블록 안 마지막 줄로 넣는다**(estimate · estimate-unsure 모두 같은 자리 · t4 보조색 · 본문과 `--seed-dimension-x1`). 블록이 한 덩어리라 블록 전체가 보이면 캡션도 보이고, 캡션만 버튼 영역 뒤로 잘리지 않는다. 블록 높이 상한 128 은 본문 + 캡션 합계로 읽는다(넘으면 문구 단축은 ux-writer · 글자 크기는 그대로). 빌더: `src/screens/measure-request/index.tsx` 의 블록 밖 `card__cap` 을 블록 안으로 이동 | `--seed-dimension-x1` · `--seed-font-size-t4` · `--seed-color-fg-neutral-muted` | `ui-detail:H` · `law:근접` · rv-150 |
| 줄여서 맞출 곳 | (a) 가격대 카드 · 답 요약 카드 안쪽 위아래 `--seed-dimension-x6` → `--seed-dimension-x5` (b) `estimate-summary` 4행의 행 위아래 `--seed-dimension-x3` → `--seed-dimension-x2_5` (c) `unsure-reason-note`(Callout) 아래 간격 `--seed-dimension-x2` → `--seed-dimension-x1` · 글은 한 줄 상한. 합계 약 36 줄어(390: 블록 아래선 794 → 약 758 ≤ 버튼 윗선 776 − 12, 계산값 — 구현 뒤 측정). **줄이지 않는 것**: 가격대 글자 크기(t9) · 블록 본문 줄 수(3줄 상한) · 버튼 크기 | `--seed-dimension-x5` · `--seed-dimension-x2_5` · `--seed-dimension-x1` | rv-143 |
| 360 폭 글 줄 | 블록 안쪽 폭 = 360 − 2×x4 − 2×x5 = 288. 본문 t4 가 3줄을 넘으면 높이 128 상한을 넘으니 줄이는 쪽은 문구(ux-writer)이지 글자 크기가 아니다. `max-height` 로 글을 자르지 않는다(넘치면 보이게 두고 측정에서 걸린다) | — | `ui-detail:G` |
| 보완(pv-62) | 360×640 에서 실측비 블록을 첫 화면에서 못 본 사용자가 안내 없이 예약하지 않도록, 이후 단계에서 **실측비 30,000원과 환불 규칙을 다시 보여 준다** — 확인 단계 `confirm-fee-note`(같은 모양 블록)와 실측비 결제 화면(measure-payment)의 요약 · 취소/환불 규칙 표. 모두 이미 있는 요소이며 새 요소를 추가하지 않는다 | — | pv-62 |
| 측정 | 구현 후 `measure` 로 estimate · estimate-unsure × 360×640 · 390×844 의 블록 위 · 아래 · 버튼 영역 윗선 기록(§22.8) | — | — |

### 22.3 줄바꿈 전역 (rv-144 — 확인 결과)
- **전역 `word-break: keep-all` 은 이미 있다**(`src/styles/app.css` `html, body` · `.page` · `.page *`, 포털 시트 · 다이얼로그 포함). 낱말 한가운데(글자 사이)로 꺾이지 않는다. rv-144 의 "진행하지 / 않으면" 은 어절 사이 줄바꿈이라 이 규칙이 막지 않는다.
- 어절 사이에서도 **의미 덩어리가 갈리지 않게**: 설명 글(`measure-fee-note` 본문 · 질문 제목 아래 보조 글(step-width 포함) · 모든 t4 안내 줄)에는 `text-wrap: balance`를 건다(전역 `.page` 의 `pretty` 위에 덮어쓰기). 문장은 **마침표 단위로 자기 줄** — 한 `<p>` 에 두 문장을 이어 두지 않는다. 그래도 덩어리가 갈리면 문구를 의미 단위로 끊는다(ux-writer 문장 나누기). `<br>` 강제 줄바꿈은 쓰지 않는다(§3).
- 수치 덩어리(`9~12시` · `3,020,000원` · 날짜)는 줄이 갈리지 않게 한 덩어리 `white-space: nowrap` 로 감싼다(§11). 이 절의 값은 토큰이 아니라 속성 규칙이다. 근거 `ui-detail:G`.

### 22.4 service-area-note — 서비스 지역 한 줄 (A-05 · P-12 · home no-order · logged-out)
| 항목 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| 모양 | `Text` t4 보조색 **가운데 한 줄**. 면 · 테두리 · 아이콘 · 배지 없음(정보 — 눌러지는 것처럼 보이지 않음). 눌림 없음 | `--seed-font-size-t4` · `--seed-color-fg-neutral-muted` | `ui-detail:H` |
| 자리 | no-order: `price-entry-card` 안 [우리 집 중문 가격 알아보기](`start-estimate`) **바로 아래**, 버튼과 간격 `--seed-dimension-x2`. logged-out: `intro-card` 안 `start-estimate` 바로 아래(같은 모양 · 같은 간격) — 아래 `login-link` 와는 `--seed-dimension-x3` 띄워 서비스 지역 줄이 주 버튼 묶음으로 읽히게 | `--seed-dimension-x2` · `--seed-dimension-x3` | `ui-detail:B` |
| 위계 | 주 버튼(`brandSolid large`)보다 작고 약하다 | — | `ui-detail:F` |
| 360 폭 | 한 줄 상한(안쪽 폭 약 288 · 한글 20자 안팎). 넘치면 ux-writer 가 단축. 가운뎃점 줄 머리 금지 | — | `ui-detail:G` |

### 22.5 ask-master — 기사님께 물어보기 (B-18 · quote-checkout.default)
| 항목 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| 모양 | 보조 글자 행동: `ActionButton ghost medium` · `--seed-color-fg-neutral-muted` · 글자 끝 › (x4). 면 · 테두리 · 밑줄 없음. 누름 높이 `--seed-dimension-x10` 이상 | `--seed-color-fg-neutral-muted` · `--seed-dimension-x10` | `ui-detail:F` · `ui-detail:H` |
| 자리 | `실측 결과` 카드 안 기사 메모 **바로 아래 왼쪽**(메모와 간격 `--seed-dimension-x1`). 하단 [결제하기](`pay-construction`)와 **세로로 멀다**(사이에 카드 4장 · 하단 행동 영역) — 결제 버튼 옆에 두지 않는다 | `--seed-dimension-x1` | `usability:사전방지성` · B-18 |
| 위계 | 결제 버튼(`brandSolid large`)보다 작고 약하다. `decline-quote` 와 같은 보조 단계 · 같은 색. 시트 안 `decline-ask-master`(`neutralWeak medium`, 면 있음)와는 자리가 달라 모양이 다르다 | — | `ui-detail:F` |
| 뒤로 | 채팅에서 돌아오면 옵션 선택 · 동의 체크 유지(동작 — 빌더). 화면 모양은 변화 없음 | — | flows F4 6a |
| 상태 | `default` 에만 둔다(본문 카드가 없는 다른 상태에는 그리지 않음) | — | — |

### 22.6 option-price-delta — 옵션 차액 (B-20 · quote-checkout.default `option-chips`)
| 항목 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| 자리 | **칩 안이 아니라 칩 바로 아래**. 360 폭 칩 폭 90.7 · 높이 40 한 줄(§20.16)이라 안에 넣으면 「샴페인 골드」와 한 줄에 못 들어간다 | `--seed-dimension-x10` | §20.16 |
| 글자 | `Text` t4 보조색 가운데 한 줄(`+50,000원` 폭 ≈ 75 ≤ 90.7). 판단 근거라 t3 금지. 선택 여부와 무관하게 같은 색 · 같은 굵기(칩 선택 표시와 충돌 안 함). 숫자 고정폭 · 한 덩어리 | `--seed-font-size-t4` · `--seed-color-fg-neutral-muted` | `ui-detail:A` · `ui-detail:I` |
| 간격 | 칩 ↔ 차액 `--seed-dimension-x1`. 다음 옵션 라벨까지 간격은 기존 그대로 | `--seed-dimension-x1` | `ui-detail:B` |
| 마이너스 (rv-148) | 기본보다 싼 옵션의 차액(`-30,000원`)도 **같은 t4 보조색 · 같은 굵기 · 같은 자리**. 플러스와 다른 것은 기호(`+` / `-`)뿐 — 색(빨강 · 파랑)으로 구분하지 않는다(가격 판단 근거라 강조색 금지). 기호는 숫자와 한 덩어리(`nowrap`), 기호 글자는 content.json 값을 그대로 옮긴다 | `--seed-font-size-t4` · `--seed-color-fg-neutral-muted` | `ui-detail:A` · `ui-detail:I` · rv-148 |
| 차이 없음 | **차액 글자 없음**(0원 · - 표시 안 함). 그룹 안에 차액이 하나라도 있으면 그 줄 자리를 모든 칸에 둬서 열이 어긋나지 않게 하고, 하나도 없으면 줄 자체를 두지 않는다 | — | B-20 |
| 접근성 | 칩의 읽는 이름 = 옵션 이름 + 차액(`aria-describedby` 로 차액 글자 연결) | — | `usability:접근성` |
| 큰 숫자 | 차액은 총액처럼 크지 않다(큰 숫자는 맨 위 총액 하나) | — | `ui-detail:I` |

### 22.7 도착 시간대 · 원래 기사님 배지 (rv-141 · rv-147 요소 매핑)
| 요소 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| `arrival-window` (order-detail.schedule-confirmed `prep-card` 첫 줄 값) | §21.6 의 2단: 위 라벨 t4 보조색 → 아래 값 t5 **굵게**(카드 1순위 — 값 중 이것만 굵게). 값은 시간대 범위 한 덩어리(`nowrap`). 아래 `arrival-contact-note`(도착 전 연락 안내) = t4 보조색 한 줄, 간격 `--seed-dimension-x1`. 한 줄 문장으로 이어 붙이지 않는다 | `--seed-font-size-t5` · `--seed-font-weight-bold` · `--seed-font-size-t4` · `--seed-dimension-x1` | rv-141 · §21.6 |
| `as-original-master-badge` (order-detail.as-requested · as-request.status `as-visit-card`) | 담당 기사 이름(`as-master-name` t5) **오른쪽 같은 줄**, 간격 `--seed-dimension-x2`: `Badge tone="neutral" variant="weak" size="medium"`. **원래 시공 기사님일 때만** 그린다(다른 기사님이면 이름만). 정보 표시라 눌림 · 테두리 없음. 좁으면 배지가 아래 줄로 내려가도 된다(이름은 줄바꿈 금지) | `--seed-color-bg-neutral-weak` · `--seed-dimension-x2` | rv-147 · P-09 |
| 방문 블록 라벨 | 카드 제목이 라벨이다. 확정 방문 일시 줄(t6 굵게)에 **별도 "방문 일시" 라벨을 두지 않는다**(겹침 해소 — 키 정리는 ux-writer) | — | rv-147 · `ui-detail:H` |

### 22.8 빌더 · ux-writer 인계
1. 빌더: seed-map 의 새 요소(`service-area-note` · `ask-master` · `option-price-delta` · `arrival-window` · `arrival-contact-note` · `as-original-master-badge`) · 바뀐 값(`change-install-date` 색 · ›, measure-request estimate 계열 간격)을 이 절대로. 끝 여백 없음(§22.2 · 흐름 안 sticky) · `fee-deduct-note` 블록 안 이동(§22.2) · `text-wrap: balance`(§22.3, 한 줄 한 문장) 적용. `arrival-window` 2단(§22.7 · §21.6)은 이미 규정됨 — 키 이름은 ux-writer(content.json) 값을 그대로 쓴다.
2. 측정: estimate · estimate-unsure × 360×640 · 390×844 블록 위/아래/버튼 윗선(`measure`) — 이 에이전트는 앱을 돌려 측정하지 않았다(시안 캡처만).
3. ux-writer(동시 작업): 이 절은 문구를 정하지 않는다. 줄 수 제약만 — `service-area-note` 한 줄 · 차액 한 줄 · 도착 시간대 값 한 덩어리 + 연락 안내 한 줄 · 설명 글 문장 단위.
4. 사용자 확인 필요(visual-spec uncataloged): [일정 바꾸기]만 주황 글자 링크 · 칩 아래 차액 줄 · 360×640 블록 첫 화면 밖 허용.

## 23. 작은 화면(높이 640 이하) 규칙 (2026-11-12 · 근거 `design/05-review/viewport-360.md` 참고 검수 Major 1 · Minor 8 · 게이트 밖 · 시안 `src/preview/` 변경 없음 · status draft — G3 재승인 필요 · §0~§22 와 다르면 이 절이 우선)
**적용 조건**: 폭 360 · **높이 640 이하**(`@media (max-height: 640px)`, 로그인만 700 이하). 높이가 더 큰 화면(390×844 등)은 지금 규칙 그대로다. 새 Custom 없음 — 기존 Custom(`PayBar` · `PhotoCompare` · `WidthGuideFigure`)의 작은 화면 상태만 더한다. 값은 모두 기존 토큰(또는 §20 이 이미 쓰는 `calc(var(--seed-dimension-x16) * n)`). 이 에이전트는 앱을 돌려 측정하지 않았다 — 각 항의 "확인"은 구현 뒤 360×640 캡처 · `measure` 로 한다. 문구는 이 절이 정하지 않는다(§23.9 목록).

### 23.1 my.default 메뉴 라벨 줄바꿈 금지 (Major · `ui-detail:G`) — 높이와 무관하게 모든 폭
| 항목 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| 라벨 | 메뉴 줄(`menu-*` List)의 왼쪽 라벨은 **`white-space: nowrap` + `word-break: keep-all` + `flex-shrink: 0`**. 낱말 한가운데("품질보증 / 금")로 꺾이지 않는다. 라벨은 절대 줄어들지 않는다 | — | `ui-detail:G` |
| 값 칸 | 오른쪽 값(`302,000원 보관 중`)이 **줄어드는 칸**이다(`flex: 1; min-width: 0; text-align: right`). 자리가 모자라면 값이 어절 경계에서만 두 줄이 된다 — `302,000원`(금액 한 덩어리 `nowrap`)과 `보관 중`(`nowrap`)을 각각 한 덩어리로 감싸 둘 사이에서만 꺾인다. 값을 자르거나(`ellipsis`) 글자 크기를 줄이지 않는다 | — | `ui-detail:G` · §11 |
| 간격 | 라벨 ↔ 값 최소 간격 `--seed-dimension-x3`. 값이 두 줄이 돼도 줄 높이만 늘고 행 정렬(라벨 · › 세로 가운데)은 그대로 | `--seed-dimension-x3` | `ui-detail:B` |
| 확인 | 360×640 · 360×844 에서 `menu-deposit` 라벨이 한 줄 | — | viewport-360 |

### 23.2 login-start 히어로 축소 (Minor · `usability:효율성` · `law:피츠`)
| 항목 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| 조건 | **높이 700 이하**(`@media (max-height: 700px)`)이면 `default` · `existing-member`(+ 시트 없는 그 밖 상태)도 `error` 와 같은 작은 그래픽 — **칸 256 → 128**(`calc(var(--seed-dimension-x16) * 2)`) · 안 이미지 224 → **112**(`calc(var(--seed-dimension-x16) * 1.75)`). §20.4 의 `error` 값과 **같은 컴포넌트 · 같은 값 재사용**(새 값 없음). 로고 96 · 제목 t10 · 간격은 줄이지 않는다 | `--seed-dimension-x16` | §20.4 pv-35 |
| 확인 | 360×640 첫 화면 안에 **방식 버튼 4개(카카오 · 네이버 · Apple · 휴대폰) + [둘러보기]** 가 모두 들어온다([둘러보기] 아랫변 ≤ 화면 높이 − 안전 영역) | — | `usability:효율성` |
| 모자랄 때(측정 뒤 한 번만) | 그래도 못 들어오면 순서대로: ① `login__brand` 위아래 안쪽 `--seed-dimension-x4` → `--seed-dimension-x2` ② 그래픽 아래 로고 간격 `--seed-dimension-x3` → `--seed-dimension-x2`. 방식 버튼 크기 · 간격 · 로고 · 제목 글자 크기는 줄이지 않는다 | `--seed-dimension-x2` · `--seed-dimension-x4` | `ui-detail:F` |

### 23.3 measure-request.step-width 그림 축소 (Minor · `ui-detail:M` · `law:밀러`)
| 항목 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| 그림 높이 | 높이 640 이하에서 `WidthGuideFigure` 높이 x28(112) → **`calc(var(--seed-dimension-x16) * 1.25)`(80)**. 카드 안쪽 위아래 `--seed-dimension-x6` → `--seed-dimension-x4`. 캡션은 t4 보조색 **한 줄**(두 줄이면 문구 단축 — §23.9). 그림은 도형만이라 높이만 줄고 글자는 안 변한다(`ui-detail:J`) | `--seed-dimension-x16` · `--seed-dimension-x4` · `--seed-dimension-x6` | `ui-detail:M` |
| 확인 | 360×640 첫 화면에서 하단 행동 영역 **윗선 위에 구간 선택지가 2개 이상**(제목 · 기준 글 포함 온전히) 보인다. 다음 버튼은 지금처럼 비활성 | — | `law:밀러` |

### 23.4 measure-request.schedule 달력 (Minor · `ui-detail:M`)
| 항목 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| 압축 | 높이 640 이하에서 ① 질문 제목 위 여백과 보조 문구 아래 간격을 각각 한 단계 줄임(`--seed-dimension-x6` → `--seed-dimension-x4`) ② `date-picker` 달력 한 행 높이를 `--seed-dimension-x10`(40, 누름 최소 높이 · 이미 그 이하면 그대로)으로 ③ 달력 카드 안쪽 위아래 `--seed-dimension-x6` → `--seed-dimension-x4`. 글자 크기 · 날짜 누름 칸 폭은 줄이지 않는다 | `--seed-dimension-x10` · `--seed-dimension-x4` · `--seed-dimension-x6` | `ui-detail:M` · `usability:효율성` |
| 첫 선택 가능 주 | 압축 뒤에도 고를 수 있는 날짜가 첫 화면에 없으면, 화면에 들어올 때 **첫 선택 가능한 주가 하단 행동 영역 윗선 − `--seed-dimension-x3` 안에 오도록 스크롤 위치를 한 번만 맞춘다**(즉시 이동, 애니메이션 없음). 사용자가 이미 스크롤했으면 다시 맞추지 않는다 | `--seed-dimension-x3` | `usability:효율성` |
| 확인 | 360×640 첫 화면(또는 위 스크롤 맞춤 뒤)에 **선택 가능한 날짜가 2개 이상** 보인다 | — | viewport-360 |

### 23.5 quote-checkout.default 비활성 결제 버튼 단서 (Minor · `usability:효율성` · `ui-detail:L`)
확인 결과: 단서 문구는 **이미 있다**(`pay-disabled-hint` — content.json, PayBar 안 버튼 위 한 줄). 모자란 것은 "동의 항목이 어디 있는지"다(동의 체크는 첫 화면 한참 아래).
| 항목 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| 힌트를 누를 수 있게 | **환불 동의가 안 된 동안**(PayBar disabled) `pay-disabled-hint` 를 눌림 칸으로 만든다: `ActionButton ghost xsmall` · t4 · `--seed-color-fg-neutral-muted` · 누름 높이 `--seed-dimension-x10` 이상 · 면 · 밑줄 없음 · 한 줄. 누르면 **환불 동의 카드(`refund-notice` + `refund-checkbox`)가 하단 행동 영역 윗선 위에 오도록 스크롤**(즉시 이동)하고 체크박스에 포커스. 동의가 되면 힌트는 사라지고 결제 버튼이 활성(지금 동작) | `--seed-color-fg-neutral-muted` · `--seed-dimension-x10` | `ui-detail:H` · `usability:행동유도성` |
| 높이 | 모든 높이에 같은 동작. 힌트 앞에 아이콘을 두지 않는다(한 줄 유지). 결제 버튼 크기 · 위치는 그대로 — 힌트가 버튼보다 크거나 진해지지 않는다 | — | `ui-detail:F` |
| 문구 | 지금 문구("환불 제한 안내에 동의하면 결제할 수 있어요")는 누르면 이동한다는 단서가 없다 — 후보를 §23.9 로 요청 | — | — |

### 23.6 wallet-insufficient 하단 고정 영역 (Minor · `ui-detail:M` · `law:밀러`) — `quote-checkout` · `measure-payment`
| 항목 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| 높이 640 이하: 하단은 버튼 하나 | 하단 행동 영역에는 **[지갑 충전하기] `brandSolid large` 하나만** 둔다(안내 줄 `pay-disabled-hint` · 비활성 결제 버튼 `pay-disabled` 를 뺀다). 두 버튼을 가로로 나란히 두지 않는다(라벨 두 줄로 꺾임 · §8) | `--seed-dimension-x4` · `--seed-dimension-x5` | `ui-detail:F` · `ui-detail:G` |
| 비활성 결제 버튼의 자리 | 뺀 `pay-disabled` 는 **결제 수단 카드(흰 면) 안 맨 아래**로 내린다 — 부족 금액 줄 아래 구분선 · 위 `--seed-dimension-x3` · 전체 폭 · 같은 크기(`large`) · 같은 회색 비활성 모양(§4 — 흰 카드 안이라 "연회색 바탕 위에 직접 놓지 않는" 규칙 충족). 그 바로 위에 `pay-disabled-hint` 한 줄(t4 보조색 · 가운데). `aria-disabled` · 눌림 없음 | `--seed-color-bg-disabled` · `--seed-color-stroke-neutral-weak` · `--seed-color-fg-neutral-subtle` · `--seed-dimension-x3` | §4 · `ui-detail:H` |
| 높이 641 이상 | 지금 그대로(하단 영역에 충전 버튼 + 아래 비활성 결제 버튼) | — | §16.6 |
| `quote-checkout` 기한 중복 제거 (모든 높이) | 견적 기한은 **총액 아래 `deadline-callout` 알약 한 곳**에서만 말한다(§16.6 rv-71 이 이미 규정). 그런데 지금 content 의 `wallet-insufficient-callout-description` 이 "충전하고 {date}까지 결제해 주세요. 기한이 지나면…" 으로 **기한을 한 번 더** 말한다 → Callout 은 **제목(부족 금액)만** 두거나 기한 없는 한 문장으로 바꾼다(§23.9 요청). `quote-deadline-note` 줄은 계속 그리지 않는다. `measure-payment` 는 Callout 이 남은 시간을 말하는 유일한 곳이라 그대로 | — | rv-71 · `law:밀러` |
| 확인 | 360×640 두 화면 모두 결제 수단 카드(라디오 · 잔액 · 부족 금액 줄)가 하단 영역에 가려지지 않고 첫 화면에 보인다 | — | viewport-360 |

### 23.7 order-detail.done 후기 카드 순서 (Minor · `ui-detail:F`)
| 항목 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| 순서 | 높이 640 이하의 `done` 에서 `review-prompt-card`(제목 → `StarRating` → [후기 남기기])를 **`status-header` 바로 아래 첫 카드**로 올린다(원래 `warranty-card` 아래). 이 화면의 유일한 `brandSolid`(C-09)가 첫 화면에서 잘리지 않게 한다. 높이 641 이상은 지금 순서. 화면 순서와 포커스 · 읽는 순서를 같게(CSS `order` 만 쓰지 않고 렌더 순서를 바꾼다) | `--seed-dimension-x3` | `ui-detail:F` · C-09 |
| 간격 | 카드 사이 `--seed-dimension-x3` 그대로. 카드 안쪽 위아래가 모자라면 `--seed-dimension-x6` → `--seed-dimension-x5`(별 누름 칸 `--seed-dimension-x10` 은 그대로) | `--seed-dimension-x5` · `--seed-dimension-x6` | `ui-detail:M` |
| 확인 | 360×640 `done` 첫 화면에 [후기 남기기]가 **온전히**(아랫변 ≤ 화면 높이 − `--seed-dimension-x3`) 보인다. `done-review-*` 는 해당 없음(`my-review-card` 그대로) | `--seed-dimension-x3` | viewport-360 |

### 23.8 completion-review.default · no-photos 주 행동 (Minor · `usability:효율성` · ux-03)
확인 결과: 두 버튼은 체크리스트 카드 **안 맨 아래**(§8 예외)라 높이 640 에서 첫 화면에 없다. 사진을 먼저 보게 하는 의도(§1 정보 순서)는 유지하고, 사진을 줄이고 두 버튼을 하단 고정으로 올린다.
| 항목 | 규칙 | 토큰 | 근거 |
|---|---|---|---|
| 사진 | 높이 640 이하에서 `PhotoCompare` 를 **가로 스크롤 한 줄**로(스냅 · 다음 사진이 오른쪽에 조금 걸쳐 보임, 사진 폭 ≈ 카드 안쪽 폭의 절반 · 4:3 · r3 · 간격 `--seed-dimension-x2` · 라벨 "시공 전 · 후" t4 굵게 유지). 사진을 숨기지 않는다 — 기한 띠(`auto-confirm-callout`) → 사진 순서는 그대로 | `--seed-dimension-x2` · `--seed-radius-r3` | `ui-detail:M` |
| 주 행동 고정 | 높이 640 이하에서 `decision-buttons`(`confirm-complete` · `report-issue`)를 카드 안에서 **하단 행동 영역(§3 · sticky)** 으로 옮긴다. **같은 크기 · 같은 무게 · 세로로 쌓음 · 사이 `--seed-dimension-x2` · 높이 `--seed-dimension-x14` 유지**(§8 예외 · ux-03 — 한쪽을 더 크게 하지 않는다). 가로로 나란히 두지 않는다(두 줄 꺾임). 체크리스트 · 활성/비활성 규칙은 그대로. 높이 641 이상은 지금(카드 안) 그대로 | `--seed-dimension-x14` · `--seed-dimension-x2` · `--seed-dimension-x4` · `--seed-dimension-x5` | §8 · ux-03 · `usability:효율성` |
| 요약 한 줄 (C-08) | 높이 640 이하에서 하단 행동 영역 **안**, 두 버튼 바로 위(간격 `--seed-dimension-x2`)에 `complete-effect-short`(content 키)를 한 줄 `t4` 로 둔다 — 완료 확인 결과(품질보증금 7일 뒤 지급 · 이후 무료 A/S)를 카드를 읽지 않고 눌러도 버튼 바로 위에서 보이게 한다. 한 줄을 넘기지 않는다(줄바꿈이 필요하면 §23.1 어절 경계). 높이 641 이상은 렌더하지 않는다(카드 안 `complete-effect-note` 가 그 역할). **높이 예산**: sticky 영역 = 위 `--seed-dimension-x4` + 요약 한 줄(t4 줄 높이 ≈ 20px) + `--seed-dimension-x2` + 두 버튼(`--seed-dimension-x14` × 2 + `--seed-dimension-x2`) + 아래 `--seed-dimension-x5` ≈ 184px(요약 없을 때 ≈ 156px, +약 28px). 640 중 약 29% — 본문 스크롤 영역은 ≈ 456px 이상 남는다 | `--seed-font-size-t4` · `--seed-color-fg-neutral` · `--seed-dimension-x2` · `--seed-dimension-x4` · `--seed-dimension-x5` · `--seed-dimension-x14` | C-08 · W-01 · `usability:오류 예방` |
| 돈 안내 | `complete-effect-box`(완료하면 바뀌는 것 · 보증)와 `deposit-info-note` · `[자세히 보기]` 는 카드 안에 남는다(본문 끝에서 고정 영역 위에 온다) | — | C-08 · W-01 |
| 확인 | 360×640 첫 화면에 두 버튼이 같은 크기로 보이고, 본문 끝에서 `deposit-info-link` 가 고정 영역에 가려지지 않는다(흐름 안 sticky) | — | viewport-360 |

### 23.9 ux-writer 요청 목록 · 빌더 인계
| 키 | 요청 | 이유 |
|---|---|---|
| `quote-checkout.wallet-insufficient.wallet-insufficient-callout-description` | 기한(날짜 · 기한 이후 결과) **말고** 한 문장으로 바꾸거나 비운다(제목만). 후보 방향: "충전하면 바로 결제할 수 있어요" | §23.6 기한 중복(알약과) |
| `quote-checkout.default.pay-disabled-hint` | 누르면 동의 항목으로 간다는 단서가 드러나게(한 줄 t4 · 약 20자). 후보 방향: "환불 안내 확인하러 가기" 또는 기존 문구 뒤 짧은 행동어. 새 키가 필요하면 `pay-disabled-hint-action` | §23.5 |
| `measure-request.step-width` 의 `width-guide-caption` | 한 줄(약 20자 안팎)로 단축 가능한지 | §23.3 한 줄 상한 |
| `my.default` 보증금 값 | 값 `{amount}원 보관 중` 을 `{amount}원` + `보관 중` 두 덩어리로 감쌀 수 있게(키 분리 또는 한 키 안 공백 구분) | §23.1 어절 경계 줄바꿈 |

빌더: 이 절을 `max-height` 미디어쿼리로 적용. seed-map 은 해당 요소 `note` 에 작은 화면 값을 적었다(새 요소는 `completion-review.default · no-photos` 의 `complete-effect-short` 하나). 측정: 360×640 에서 login-start default · existing-member 첫 화면, step-width · schedule 선택 가능 요소 수, quote-checkout · measure-payment `wallet-insufficient` 하단 영역 높이, order-detail.done 후기 버튼 아랫변, completion-review.default 두 버튼.

### 23.10 사용자 확인 필요 (visual-spec uncataloged)
- `completion-review` 작은 화면에서 완료 확인 · 문제 신고를 하단 고정으로 올리면 "완료하면 바뀌는 것" 카드를 안 읽고 누를 수 있다(스크롤 없이 첫 화면에서 바로 누름). 사진을 먼저 보게 한다는 의도와의 균형 — 확인 필요. → 완화: §23.8 '요약 한 줄' (sticky 안 `complete-effect-short`). 남는 확인: 한 줄 요약만으로 충분한지.
- `order-detail.done` 작은 화면에서 후기 카드가 보증 카드보다 위(높이별 순서 다름).
- `wallet-insufficient` 작은 화면에서 비활성 결제 버튼이 하단 고정이 아니라 카드 안으로 이동(충전 버튼만 고정).

---

## 24. 구조 먼저 개정 — 옆벽 · 천장 · 도어 추천 · 설치 가능 결과 · door-detail (2026-11-13 · G2 재승인 2026-11-13T10:45:19 · 방향 B안 그대로 · status draft — G3 재승인 필요 · §0~§23 과 다르면 이 절이 우선)
근거: `screens.json` v8 · `design/06-planning-review/door-install-conditions.md`. 시안(`src/preview/`)은 다시 만들지 않는다(방향 확정, 기존 규칙 위에 추가). 새 Custom **1개**(`InstallConditionFigure`) · 기존 `SelectTile` 확장(그림 슬롯 · 배지 슬롯 · 회색 tone). 값은 모두 SEED 토큰. 문구 · 판정 값(가 · Q-09)은 정하지 않는다(ux-writer 몫 · 고객 화면에는 "참고용 · 실측 때 확정" 성격만, `prd`).

### 24.1 원슬라이딩 아이콘 · 도어 9종 (`doorIcons` 매핑 규칙)
- 도어 종류는 9종 + 모르겠어요. `one-sliding` → `doors/one-sliding.png`(가운데 정렬 자리: 홈 그리드 · 목록 · door-detail · 결과 카드) · `doors-tile/one-sliding.png`(왼쪽 정렬 타일: 도어 종류 고르기 타일). `src/lib/doorIcons.ts` 의 `DOOR_FILE` 에 `"one-sliding": "one-sliding"` 한 줄만 더한다(보정값 · transform 없음, §14). 크기 규칙은 기존 그대로(칸 72 · 56 · 24). 시안용 `src/preview/shared/data.ts` 의 `doorIcons` 는 버리는 코드라 고치지 않는다.
- 홈 도어 그리드는 3×3 = 9칸(모르겠어요 없음, 칸 모양 그대로). 도어 종류 고르기 타일은 choice 9칸 + 모르겠어요 wide = 10칸, 같은 짜임 · 같은 높이(§20.11).
- 제품 사진(`photo/door-types`)에는 원슬라이딩 · 폴딩이 없다. door-detail 은 종류 간 일관을 위해 사진 대신 3D 아이콘을 쓴다(uncataloged, 사용자 확인).

### 24.2 옆벽 · 천장 그림 선택지 (`step-sidewall` · `step-ceiling` · `step-wallwork`)
| 요소 | 규칙 | 토큰 · 부품 | 근거 |
|---|---|---|---|
| 짜임 | 질문 공통 짜임(앱 바 → 진행 막대 → 단계 글 t5 → 제목 t10 → 선택지 → [다음]). 진행 3/6(옆벽) · 4/6(천장 · 벽 공사는 꼬리 질문이라 4/6 유지) | `QuestionProgress` · `Text` | `usability:일관성` |
| 선택지 | `SelectTile layout="wide"` **한 줄에 하나**. 왼쪽 그림 칸 72×56 + 제목 t5 중간 굵기 + 기준 글 t4 보조색 1줄. 모르겠어요는 기존 wide(3D `unknown.png`). mm 로 묻지 않는다 | `SelectTile`(figure 슬롯) · `--seed-dimension-x16`+`--seed-dimension-x2` × `--seed-dimension-x14` | `prd` · `law:힉` |
| 그림 (§26.2 로 개정 — 3D 이미지, 아래 선 그림 설명은 폐기) `InstallConditionFigure` | 선 그림 SVG, **그림 안에 글자 없음**(ui-detail J). 문 폭 = 가운데 그린 양방향 화살표 `--seed-color-stroke-positive-solid` 2px, 벽 · 천장 면 = `--seed-color-bg-neutral-weak` + `--seed-color-stroke-neutral-muted`. 옆벽: 양쪽 · 한쪽 · 거의 없음(짧은 stub). 천장: 평평한 석고 · 빗금 면(콘크리트 · 목재) · 가운데 턱(우물천장 · 몰딩). 주황 없음(§20.21). `WidthGuideFigure`(§21.2)와 같은 방식 | `InstallConditionFigure`(Custom) | `ui-detail:J` |
| 높이 | 360×640 에서 타일 4개 + 단계 글 + 제목 + [다음]이 한 화면에 든다(타일 높이 `--seed-dimension-x14` 이상 · 간격 `--seed-dimension-x2`). 안 들면 기준 글을 빼지 말고 타일 높이를 56 으로 고정(구현 때 measure) | — | `ui-detail:M` |
| 벽 공사 `step-wallwork` | 그림 없는 wide 3개(가능해요 · 어려워요 · 모르겠어요), 폭 구간 타일과 같은 모양 | `SelectTile layout="wide"` | `prd` |
| 선택 표시 | 연그린 면 + 그린 2px(선택 = 그린 한 가지). 그림 색은 선택과 무관 | `--seed-color-bg-positive-weak` · `--seed-color-stroke-positive-solid` | `ui-detail:L` |

### 24.3 도어 종류 고르기 — 추천 · 회색 · 이유 (`door-recommended` · `door-picked`)
- 위 구성: 질문 제목 → **install-summary**(앞서 답한 옆벽 · 천장 한 줄, t4 보조색, 가운데, balance) → (door-picked 만) [이 문 사례 보기 ›] 가운데 → 카드 그리드(choice 2열 + 모르겠어요 wide).
- **추천 배지** `door-recommended-badge`: `Badge tone="positive" variant="weak" size="medium"`. 위치 = 아이콘 줄(아이콘 72)의 **오른쪽 아래**. 모든 타일에 같은 자리를 두어(배지 없는 타일은 비움) 타일 높이 · 시작선이 같다(§20.11). 정보 표시라 테두리 · 눌림 표현 없음.
- **회색(어려움) 타일**(면 · 테두리는 §24.8 이 우선 — 아래 `bg-neutral-weak` 면은 폐기): 면 ~~`--seed-color-bg-neutral-weak`~~, 설명 자리(t4 2줄 최소 높이)를 **이유 줄** `door-hard-reason`(t4 `--seed-color-fg-warning-contrast`)이 대신한다. 이름 · 별칭은 본문색 그대로(흐리게 해 대비를 낮추지 않는다). **고를 수 있다** — 비활성(disabled) 모양을 쓰지 않는다(ui-16). 선택되면 연그린 면이 회색 면보다 우선.
- 카드 순서: 추천 → 실측 확인(배지 없음) → 회색 → 모르겠어요. 같은 무리 안은 기존 순서(pc-85). 옆벽 모르겠어요 → 전부 배지 없이 보이고 이유 줄도 없다.
- **고른 문이 어려운 문**이면 [다음] 바로 위(하단 행동 영역 안)에 `door-check-notice` = `Callout tone="neutral"` 한 줄. 막지 않는 안내라 warning · critical 을 쓰지 않는다. [다음]은 하나 고를 때까지 비활성.
- 근거 `prd` · `ui-detail:F` · `usability:오류예방` · `law:힉`.

### 24.4 고른 문 칩 `selected-door-chip` (진입 B)
- 앱 바 · 진행 막대 아래 가운데 한 줄, 단계 글 위. 진입 B 의 모든 질문 · 결과 단계(door-preselected · step-width · step-sidewall · step-ceiling · step-wallwork · door-fit-* · step-existing)에 같은 자리. 진입 A 에는 없다.
- **조작과 정보의 구분(ui-detail H)**: door-detail 로 가는 길이 있으면 `Chip.Root variant="outlineWeak" size="small"`(SEED 에 `ActionChip` 이 없다 — 설치본 `Chip` 으로 정정, seed-inventory 확인) + 3D 문 아이콘 24 + 이름 + 끝 › 아이콘. 사례 시트에서 와서 눌리지 않으면 `Badge tone="neutral" variant="weak" size="large"` 에 같은 내용, › 없음. 두 모양을 섞지 않는다.
- 하단 주 버튼보다 작고 약하다(`ui-detail:F`). 작은 화면(높이 640 이하)에서도 같은 자리 · small 그대로.

### 24.5 door-detail (신설) — 위에서 아래로
| 순서 | 요소 | 규칙 | 토큰 · 부품 |
|---|---|---|---|
| 0 | app-bar · `door-detail-back` | 왼쪽 뒤로(iconOnly ghost), 제목 = 문 이름 | `Flex` · `ActionButton` |
| 1 | 문 카드 | 흰 카드(r6) 가운데: 3D 문 아이콘 128(`calc(--seed-dimension-x16 * 2)`) → 이름 t10 굵게 → 한 줄 설명 t6 보조색(balance · keep-all) | `Box` · `ImageFrame` · `Text` |
| 2 | 작동 방식 `door-mechanism` | 섹션 제목 t7 굵게 + 본문 t5, 2~3줄 | `Text` |
| 3 | 장점 · 단점 `door-pros-cons` | 소제목 t5 굵게(장점 `--seed-color-fg-positive-contrast` · 단점 `--seed-color-fg-neutral`) 아래 t5 줄, 각 최대 3개. 아이콘 · 칩 없음 | `List` |
| 4 | 필요한 구조 조건 `door-requirements` | 라벨(옆벽 · 천장 · 그 밖) 고정 폭 `--seed-dimension-x16` + 값 t5, `case-detail-facts` 와 같은 줄 모양. 아래 t4 보조색 한 줄(참고용 · 실측 때 확정) | `List` |
| 5 | 이 문 사례 `door-case-1…` | 홈 `case-card` 와 같은 모양 2~3장, **가로 넘김**(scroll-snap, 카드 폭 `calc(--seed-dimension-x16 * 2.5)`, 다음 카드가 `--seed-dimension-x4` 보임). 누르면 홈과 같은 `case-detail-sheet` — 닫기만, [이 문으로 가격 알아보기]는 그리지 않는다(주 행동과 겹침 방지) | `Box` · `ImageFrame` · `BottomSheet` |
| 6 | 대략 가격대 `door-price-range` | 가격대 t9 굵게 + 아래 t4 보조색 한 줄(질문에 답하면 정확해져요) | `Text` |
| 7 | 하단 `check-fit` | `ActionButton brandSolid large` 하단 고정 영역(§2). 화면 주 행동은 이것 하나 | `ActionButton` |
- 섹션은 연회색 바탕 위 흰 카드, 카드 사이 `--seed-dimension-x3`, 안쪽 위아래 x6 · 좌우 x5(§1). 1~4 · 6 은 정보라 누르는 모양(테두리 · › 화살표)을 두지 않는다. 눌리는 것은 사례 카드뿐(`ui-detail:H`). loading = 같은 자리 스켈레톤(하단 행동 없음), error = case-list error 와 같은 예외 머리글 + [다시 시도].
- 근거 `pyramid-4` · `usability:일관성` · `law:힉`.

### 24.6 설치 가능 결과 · 견적 안내 (`door-fit-ok` · `door-fit-hard` · `door-fit-unsure` · estimate)
- **결과 카드 한 장**(흰 r6, 가운데 정렬): 문 아이콘 72 → 문 이름 t7 굵게 → 상태 `Badge size="large"` → 한 줄 문장 t6 → 참고용 줄 t4 보조색. Badge tone: 가능 `positive` · 어려움 `warning` · 모름 `neutral`(모두 `variant="weak"`). 색만으로 말하지 않는다 — Badge 글자가 뜻을 직접 쓴다.
- door-fit-ok · door-fit-unsure: 주 행동 [다음] 하나(`brandSolid large`).
- door-fit-hard: 결과 카드 아래 **대안 문 카드 2~3개**(`door-alt-{id}`, `SelectTile wide` + 3D 아이콘 56 · 이름 t5 · 맞는 이유 t4 1줄, 한 줄에 하나, 첫 대안 미리 선택). 대안은 전부 '가능' 문이라 회색 · 배지 없음. 주 행동 [이 문으로 바꾸기](`brandSolid large`) 하나, 그 **아래** 보조 글자 [그대로 진행](`ghost medium` 보조색) — 주 버튼보다 작고 약하게(`ui-detail:F`).
- **estimate · estimate-unsure 높이**: 옆벽 · 천장은 답 요약 카드 안 **한 행**(`install-structure-row`)으로 합친다. `install-check-note` · `door-check-note` · `extra-work-note` 는 같은 카드 마지막에 t4 보조색, 해당하는 것을 합쳐 **최대 2줄**(문구는 ux-writer 가 한 문장으로 합침). 가격대 글자 크기 · 실측비 블록(§21.1)은 그대로. 가격이 넓어졌다고 말하지 않는다(pc-80). 구현 뒤 390×844 · 360×640 에서 [실측 예약하기]가 보이는지 measure(넘으면 실측비 블록이 접힌 아래로 밀리는 것까지 허용, §22.2).

### 24.7 Custom 사용 · 빌더 · ux-writer 인계
- 새 Custom `InstallConditionFigure`(`custom-registry.json`) · `SelectTile` 확장 3가지(figure · badge · tone=hard, 새 layout 없음). 그 밖은 SEED 조합(`Badge` · `Callout` · `Chip` · `Skeleton` · `BottomSheet` · `List`).
- seed-map: measure-request `door-preselected` · `step-sidewall` · `step-ceiling` · `step-wallwork` · `door-recommended` · `door-fit-ok` · `door-fit-hard` · `door-fit-unsure`(+ `door-picked` · `estimate` · `estimate-unsure` 보강, 진입 B 칩), door-detail `default` · `loading` · `error`. 모든 도어 아이콘 src 목록에 one-sliding 추가.
- ux-writer 에게: 표시명 정리(행거 → 히든(행거) · 퍼펙트 슬라이딩 3~6연동 → 3·4연동 · 스윙 → 여닫이(스윙)) · 옆벽 · 천장 · 벽 공사 선택지 제목 + 기준 글 · 추천 배지 · 이유 줄(종류별) · door-check-notice · install-summary · 결과 3종 문장 · 대안 이유 · door-detail 본문(작동 방식 · 장점 · 단점 · 필요한 구조 조건 · 가격대) · 참고용 문구. 'Q-09' · '가' 는 화면에 쓰지 않는다.
- 사용자 확인 필요(visual-spec uncataloged): ① 회색 타일이 비활성처럼 읽히는지(구현 캡처로 확인) ② estimate 높이 예산 ③ door-detail 에 제품 사진 대신 3D 아이콘 사용.

### 24.8 최종 검수 라운드 42 규칙 보정 (rv-155 · 159 · 161 · 162 · 164 · 2026-11-13 · §24.2~§24.6 과 다르면 이 절이 우선 · 시안 변경 없음)
근거: `design/04-build/evidence/rv-155~158*--audit.json` · `fix-list.md`. 문구는 정하지 않는다(content.json 은 ux-writer 몫 — 필요한 키 이름만 아래에 적는다).

| id | 규칙 | 토큰 · 부품 | 근거 |
|---|---|---|---|
| rv-155 회색 타일 면 | §24.3 의 `bg-neutral-weak` 면을 버린다 — 바탕(`bg-neutral-weak` rgb 243,244,245)과 같은 색이라 면↔바탕 대비 1:1 이고 비활성 [다음]과도 같은 색이었다. **면 = 흰색**(다른 타일과 같은 면). 어려움은 면색이 아니라 ① **옅은 점선 테두리** 1px dashed ② **이유 줄**(t4 `fg-warning-contrast`, 이름 · 별칭은 본문색 그대로)로만 말한다. 점선 = "고를 수는 있지만 권하지 않음", 채워진 회색 = 비활성이라는 읽기를 서로 겹치지 않게 한다. 눌림 · 포커스 · 선택(연그린 면 + 그린 2px)은 다른 타일과 같고 선택이 점선보다 우선. 아이콘 채도 · 불투명도는 바꾸지 않는다(직접 값 · 비활성 읽힘 위험). door-recommended · door-picked 모두 같다. 구현 뒤 measure: 타일 면 ≠ 바탕 · 타일 면 ≠ 비활성 버튼 면 | 면 `--seed-color-bg-layer-default` · 테두리 `--seed-color-stroke-neutral-muted`(점선 스타일만 CSS) · 이유 `--seed-color-fg-warning-contrast` | `ui-detail:L` · `ui-detail:H` · `usability:행동유도성` |
| rv-159 옆벽 그림 길이 | `InstallConditionFigure` 옆벽: **양쪽 있음** = 문 폭 화살표(가운데) 양옆 벽 선이 각각 **문 폭 이상**(문 폭 화살표 길이 ≥ 1배 · 그림 폭 안에 들어가는 한 최대). **한쪽만** = 한쪽 벽이 문 폭 이상 · 반대쪽 없음. **거의 없음** = 문 폭보다 확실히 짧은 stub(문 폭의 반 이하) — 세 그림이 길이로 구분된다. 열린 문짝이 머무는 자리 = 벽 선 옆 안쪽에 옅은 면(점선 윤곽 · 면 `bg-neutral-weak`) 한 칸을 더한다(양쪽 · 한쪽만에서 벽이 충분한 쪽만). 그림 안 글자 없음 유지(ui-detail J) | `--seed-color-bg-neutral-weak` · `--seed-color-stroke-neutral-muted` · `--seed-color-stroke-positive-solid` | `usability:이해가능성` |
| rv-161 도어 이름 표기 하나로 | 한 규칙: **같은 문은 어디서나 `{title}({alias})` 한 줄 문자열**(`common.format.door-type-with-alias`), 별칭이 없으면 괄호 없이 이름만. 적용: door-detail 문 카드 이름(앱 바 제목은 좁아 이름만) · door-fit-* 결과 카드 · 대안 카드 · 사례 시트 도어 종류 줄 · estimate 고른 내용 · 주문 상세. **좁은 칸은 이름만 쓴다**: 홈 도어 그리드 칸 · selected-door-chip(칸 폭 때문. 별칭은 누르면 가는 door-detail 문 카드에서 확인). **도어 종류 고르기 타일**은 §20.11 칸 짜임 그대로 이름 줄 + 별칭 줄(같은 글자를 두 줄에 펼친 것 — 줄로 이어 쓰지 않는다). 위 세 모양(이름만 · 두 줄 · 괄호)은 이 구분 외에 섞지 않는다. door-detail 에 별칭이 보이도록 `door-detail` 문 카드 이름 줄을 `{title}({alias})` 로 | `Text` t10 굵게(문 카드) · 기존 토큰 그대로 | `writing:원칙6` · `usability:예측가능성` |
| rv-162 estimate 라벨 행 | 옆벽 · 천장도 다른 행과 같은 **라벨 | 값 행**(라벨 고정 폭 `--seed-dimension-x16` + 값 t5)으로 그린다 — 한 행 문장 합치기(§24.6)를 폐기하고 `install-structure-row` 를 **옆벽 행 · 천장 행 2행**으로 나눈다(라벨 `estimate.summary-sidewall-label` · `estimate.summary-ceiling-label`, 값은 선택지 이름 그대로). '나중에 달라질 수 있다' 성격 안내(`install-check-note` · `door-check-note` · `extra-work-note` · 가격 아래 범위 안내)는 **한 화면에 한 번**: 가격 블록 바로 아래 `estimate-caveat` **t4 보조색 1줄**로 합친다(해당하는 것만 한 문장, 최대 2줄 — ux-writer). 카드 안에 따로 안내 줄을 더하지 않는다. 행 +1 · 안내 −2~3줄이라 순증은 거의 0 — 구현 뒤 390×844 · 360×640 에서 [실측 예약하기] 위치 measure(넘으면 §22.2 허용 범위) | `List` · `--seed-dimension-x16` · `--seed-color-fg-neutral-muted` 계열 보조색 t4 | `ui-detail:K` · `law:밀러의 법칙` · `usability:이해가능성` |
| rv-164 그대로 진행 안내 위치 | door-fit-hard 의 [그대로 진행] 결과 안내(`proceed-notice`)는 **본문 맨 아래가 아니라 하단 고정 영역 안**에 둔다. 순서: [이 문으로 바꾸기](주 행동) → 안내 t4 보조색 **1줄**(가운데 · balance) → [그대로 진행](`ghost medium`). 안내는 [그대로 진행]과 `--seed-dimension-x1` · 주 버튼과는 `--seed-dimension-x2` 로 눌러 근접시킨다. 모양은 door-picked 의 `door-check-notice` 와 같은 '하단 영역 안 안내' 자리 규칙(§24.3). 360×640 에서 하단 영역이 본문 대안 카드를 가리지 않도록 본문 하단 여백은 하단 영역 높이만큼(§2) | `Text` t4 · `--seed-dimension-x1` · `--seed-dimension-x2` | `law:근접의 법칙` · `usability:예측가능성` |

- **seed-map 정정**: `selected-door-chip` 의 `component` 를 `ActionChip`(SEED 에 없음) → `Chip`(= `Chip.Root` 로 구현, 검사기는 최상위 이름만 본다)(`variant: outlineWeak` · `size: small`)로 고쳤다(9곳). 빌더가 이미 `Chip.Root` 로 구현했다.
- **ux-writer 에게(키 이름 제안)**: `estimate.summary-sidewall-label` · `estimate.summary-ceiling-label`(고정) · `estimate-caveat`(합친 한 문장, 키 이름은 ux-writer 가 기존 `install-check-note` 계열에서 정함) · door-detail 문 카드 별칭(기존 `common.option.door-type.*.alias` 재사용 — 새 키 없음) · door-fit-hard `proceed-notice` 위치만 바뀜(문구 그대로). 문구는 이 에이전트가 정하지 않는다.
- **빌더 인계**: 회색 타일 면 흰색 + 점선(`SelectTile tone=hard`) · `InstallConditionFigure` 옆벽 길이 · 도어 이름 표기 · estimate 행 2개 + caveat · door-fit-hard 하단 영역 순서. 구현 뒤 measure 로 확인.

## 25. door-detail 문 상세 보강 — 열림 아이콘 전환 · 새 블록 (2026-11-13 · screens.json v10 · G2 승인 14:31 · 방향 B안 그대로 · 2안 시안 없음 · status draft — G3 재승인 필요 · §0~§24 와 다르면 이 절이 우선 · v9 의 2D 정면 도면 모션은 폐기)
근거: `design/02-structure/screens.json` door-detail purpose(v10) · 사용자 피드백('2D 정면 도면이 기존 3D 아이콘보다 투박') · `design/06-planning-review/door-catalog-site.md` 마지막 표 · `pyramid-4` · `usability:이해가능성` · `ui-detail:F · H · G · J · L`. Custom 없음(v11 에서 `DoorTopView` 제거 · v11 개정은 25.8 이 우선). 맨 위 아이콘 버튼과 그 밖은 SEED 조합(`Box` · `ImageFrame` · `Text` · `Badge` · `Grid` · `List` · `ActionButton`).

### 25.1 블록 순서 (screens.json purpose 의 최종 순서 하나만 따른다)
| 순서 | 블록 | 요소 | 부품 · 규칙 |
|---|---|---|---|
| 1 | 문 아이콘 | `door-icon-card` · `door-icon-toggle`(버튼) · `door-icon`(ImageFrame) · `door-icon-hint` | 아래 25.2~25.4. 카드 바탕 없이 화면 바탕 위에 가운데 놓는다(투명 배경 3D 그림이라 흰 카드가 오히려 무거움). 아이콘 아래 보조 안내 글자 한 줄 |
| 2 | 이름 · 한 줄 설명 | `door-card` · `door-name` · `door-oneline` | 이름 t10 굵게 · 한 줄 t6 보조색 balance · keep-all. 아이콘 안내 글자와 `--seed-dimension-x4` 이상 떼어 안내가 이름의 부제로 읽히지 않게 한다 |
| 3 | 어울리는 공간 | `door-spaces-card` · `door-spaces-title` · `door-space-chip` | 제목 t7 굵게 + `Badge tone="neutral" variant="weak" size="large"` 칩 줄(`door-info.{id}.spaces` 를 가운데점으로 나눔). 정보 요소 — 테두리 · › 없음 · 한 줄 유지, 넘치면 wrap gap `--seed-dimension-x2` |
| 4 | 움직임 3가지 | `door-mechanism` · `door-moves-title` · `door-move-title` · `door-move-body` | 제목 t7 굵게, 항목 3개 = 제목 t5 굵게 + 설명 t5 보조색(`--seed-color-fg-neutral-muted`), 제목↔설명 `--seed-dimension-x1` · 항목 사이 `--seed-dimension-x3`. 번호 · 아이콘 없음 |
| 5 | 설치 조건(한 블록) | `door-requirements` · 위에서 본 3D 그림 `door-requirements-top`(`ImageFrame`) · 이름표 `door-requirements-top-label` · 라벨 3종 · 확인 줄 · 참고용 줄 | 위 3줄 = 자리 · 바닥 · 공사(라벨 `door-requirements-space-label` · `-floor-label` · `-work-label` 고정 폭 `--seed-dimension-x16` + 값 t5: `need-space` · `need-floor` · `need-work`). 그 아래 **위에서 본 그림**(이름표 `door-requirements-top-label` t4 보조색이 그림 위 `--seed-dimension-x2`), 그 아래 가는 구분선(`--seed-color-stroke-neutral-subtle`) + **확인 1줄**(옆벽 · 천장, 값 `door-info.{id}.requirement`). 끝에 참고용 안내 t4 보조색 **한 번**(`door-requirements-note`). 같은 내용 두 번 쓰지 않음 · `door-install-needs` 만들지 않음. 위에서 본 그림은 정지 · 설명용이라 문 모양 그림으로 세지 않는다(문 모양 그림은 맨 위 아이콘 하나) |
| 6 | 장점 · 단점 | `door-pros-cons` | §24.5 그대로 |
| 7 | 대략 가격대 | `door-price-range` | §24.5 그대로(설치 조건 · 장단점 바로 뒤, 사례 · 옵션 · 특징보다 앞) |
| 8 | 이 문 사례 | `door-cases-scroll` · `door-case-1…` | §24.5 그대로(가로 넘김 · 시트 닫기만) + 25.5 스크롤 막대 숨김 |
| 9 | 맞춤 옵션 | `door-options-card` · `door-options-title` · `door-option-list` | 제목 t7 굵게 + `Grid columns=2` 일반 글자 t5 6개(`door-option.frame-color · glass · handle · grille · pattern · smart`). **누를 수 없다** — 칩 모양 · 테두리 · 화살표 없음. 어울리는 공간 칩(Badge)과 모양을 달리해 정보끼리도 섞이지 않게(`ui-detail:H`) |
| 10 | 특징 | `door-features-card` · `door-features-title` · `door-features` | 제목 t7 굵게 + `List` t5 최대 2줄(`feature-1` · `feature-2`, 없으면 줄 수를 줄임) |
| 11 | 하단 `check-fit` | | 주 행동 하나(§24.5). 아이콘 버튼은 보조 조작이라 주 행동이 아니다 |
- 카드 사이 `--seed-dimension-x3` · 안쪽 위아래 x6 · 좌우 x5(§1). 눌리는 것은 문 아이콘 · 사례 카드뿐, 그 밖 블록은 정보 요소. **`replay-motion`([다시 보기]) 은 없앤다**(아이콘을 다시 누르는 것이 다시 보기).
- 줄바꿈: 제목 · 움직임 제목 · 한 줄 설명 `text-wrap: balance` · `word-break: keep-all`, 칩 · 라벨은 한 줄(`ui-detail:G`).

### 25.2 문 아이콘 버튼 `door-icon-toggle` (닫힘 ↔ 열림)
- 모양: 가운데 정렬 큰 3D 문 아이콘 한 장. 크기 `calc(var(--seed-dimension-x16) * 2.5)` 정사각(홈 타일 아이콘보다 크게 · 목록 타일과 **같은 그림 `doorIconSrc`** 라 같은 문으로 읽힘), 투명 배경이라 바탕색 없음. 닫힌 그림 = 기존 `doorIconSrc(id)`, 열린 그림 = `public/assets/3d-icon-gpt/doors-open/{file}.png`(9종 · 파일 이름은 `doors/` 와 같음 · 256 정사각 투명 · 닫힌 아이콘과 같은 규격 · 원본 `assets-source/3d-icon-gpt/codex/v11-open/processed/`). 빌더: 열린 그림 경로는 `doorIconSrc` 와 같은 파일 이름 표(`DOOR_FILE`)를 쓰고 `doors-open` 폴더만 바꾼다.
- 두 그림을 **같은 자리에 겹쳐** 두고 투명도로 바꾼다(25.3). 터치 영역은 아이콘 전체 · 포커스 링은 SEED 기본.
- **접근성**: `button` 역할 · `aria-pressed`(열림 = true) · 대체 글 닫힘 `door-icon-alt-closed` · 열림 `door-icon-alt-open`(`{door}` = 문 이름). Enter · Space 로 같은 동작. 안내 글자는 버튼 바깥 일반 글.
- **눌림 반응**: 누르는 동안 `scale(var(--seed-scale-s98))` · 길이 `--seed-duration-pressed-scale`(`door-case-card` 와 같은 규칙, §24). 바탕색 변화 없음(투명 그림).
- **안내 글자** `door-icon-hint`(닫힘 '눌러서 열어 보기') · `door-icon-hint-open`(열림 '눌러서 닫기'): 아이콘 아래 `--seed-dimension-x2`, t4 `--seed-color-fg-neutral-muted`(보조색 · 굵기 없음 · 링크 색 · 밑줄 · 화살표 없음 — 눌리는 글자가 아니라 단서, `ui-detail:F · H`). 가운데 정렬 · 한 줄(`white-space: nowrap`). 상태에 맞춰 글자만 바뀐다.
- 상태 규칙: 화면에 들어올 때는 항상 닫힘. 사례 시트를 열었다 닫거나 스크롤해도 열림 · 닫힘은 유지. `?state=icon-open` 은 열린 그림이 이미 보이는 default(전환 없이 바로 열림 상태로 시작).

### 25.3 전환 모션 (자동 재생 없음 · 누를 때만 · pc-94 개정)
- **길이**: 한 번 전환 = `calc(var(--seed-duration-d6) * 3)`(0.9초 · 1초 안팎). 직접 ms 금지 — SEED 최대 길이 d6(0.3초) 곱으로만(visual-spec uncataloged ①). 이징 `--seed-timing-function-easing`. 반복 없음 · 되돌리기 = 같은 전환을 반대로(다시 누르면).
- **크로스페이드**: 나가는 그림 투명도 1→0, 들어오는 그림 0→1 을 같은 길이로 동시에. 두 그림 모두 같은 자리 · 같은 크기.
- **문 종류 방향 이동**: 크로스페이드 동안 들어오는 그림이 아래 시작값에서 `none` 으로 돌아오고, 나가는 그림은 `none` 에서 반대 방향 끝값으로 간다. 이동 거리는 `--seed-dimension-x3` 이하, 각도는 12도 이하(작게). 빌더가 문 id 로 고른다:

| id | 움직임 느낌 | 들어오는 그림 시작 transform |
|---|---|---|
| `one-sliding` · `hanger` | 옆으로 밀림 | `translateX(calc(var(--seed-dimension-x3) * -1))` |
| `two-sliding` · `perfect-sliding` | 옆으로 밀려 겹침 | `translateX(calc(var(--seed-dimension-x3) * -1))` |
| `double-sliding` | 가운데서 양옆으로 갈라짐 | `scaleX(0.94)` |
| `pocket` | 벽 속으로 들어감 | `translateX(var(--seed-dimension-x3))` |
| `folding` | 접힘 | `scaleX(0.9)` · `transform-origin: left center` |
| `pivot` | 가운데 축 회전 | `rotateY(12deg)` · 기준점 가운데 |
| `swing` | 경첩 축 여닫힘 | `rotateY(-12deg)` · 기준점 왼쪽 가장자리 |
- 방향은 크로스페이드를 살리는 보조 느낌일 뿐 의미를 전하지 않는다(그림이 열린 모습을 보여 줌). 각도 · scale 값은 SEED 토큰이 없어 visual-spec uncataloged ② 에 올렸다.
- `will-change: transform, opacity` 는 전환 중에만. 그림 자리 크기는 고정해 아래 글자가 밀리지 않게 한다.

### 25.4 모션 줄이기 (상태 아님 · 동작 규칙)
- OS `prefers-reduced-motion: reduce` 이면 아이콘을 눌렀을 때 **전환 모션 없이 즉시 교체**(투명도 · transform 즉시, 눌림 scale 도 생략). 화면 모습은 default · icon-open 과 같아 별도 상태 `motion-reduced` 는 만들지 않는다(screens.json `required: false` · seed-map 키 제거). 빌더: `matchMedia('(prefers-reduced-motion: reduce)')` 이면 길이 0.

### 25.5 시공 사례 가로 목록 `door-cases-scroll` — 스크롤 막대 숨김
- 좌우 넘김 목록은 막대를 숨긴다: `scrollbar-width: none` · `-ms-overflow-style: none` · `::-webkit-scrollbar { display: none; }`. 스크롤 · 스냅(scroll-snap)은 그대로 — 다음 카드가 일부 보여 넘길 수 있음을 알린다(별도 화살표 없음).

### 25.6 위에서 본 3D 그림 (v11 로 개정 — 2D `DoorTopView` 폐기 · 상세는 25.8)
- 2D SVG 도식(`DoorTopView`)은 폐기했다. 그림 · 색 · 5쌍 대비 규칙은 25.8 의 3D 일러스트 이미지로 대체되며 이 절의 옛 색 표는 쓰지 않는다. 360x640 첫 화면이 하단 [우리 집에 달 수 있는지 확인]에 가리지 않는지는 measure 로 확인(본문 하단 여백 = 하단 영역 높이, §2).
### 25.7 seed-map · visual-spec · ux-writer · 빌더 인계
- seed-map: door-detail `default` · `icon-open`(신설 · default 와 같은 요소, 열린 그림 · 안내 · 대체 글만 다름) · `loading` · `error`. **`motion-reduced` 키 제거**. 제거 요소: `door-motion-card` · `door-motion` · `door-motion-front-label` · `door-motion-top-label` · `replay-motion` · `motion-closed-label` · `motion-open-label`. 추가: `door-icon-card` · `door-icon-toggle`(Box · 눌림 반응) · `door-icon`(ImageFrame) · `door-icon-hint`(Text) · `door-requirements-top`(seed `ImageFrame`) · `door-requirements-top-label`(Text) · `door-cases-scroll`.
- 문구 키(ux-writer 와 고정): `screens/door-detail/default/` `door-icon-hint` · `door-icon-hint-open` · `door-icon-alt-closed` · `door-icon-alt-open` · `door-requirements-top-label` (+ 기존 `door-spaces-title` · `door-moves-title` · `door-requirements-space-label` · `-floor-label` · `-work-label` · `door-options-title` · `door-features-title`) / `screens/door-detail/icon-open/` `door-icon-hint-open` · `door-icon-alt-open` / `common` `door-info.{id}.` `spaces` · `move-{1..3}-title` · `move-{1..3}-body` · `need-space` · `need-floor` · `need-work` · `feature-1` · `feature-2` · `motion-alt`(위에서 본 그림 대체 글로 재사용) · `door-option.` `frame-color` · `glass` · `handle` · `grille` · `pattern` · `smart`. 폐기 키: `replay-motion` · `door-motion-front-label` · `door-motion-top-label` · `motion-closed-label` · `motion-open-label`.
- 사용자 확인 필요(visual-spec uncataloged): ① 1초 안팎 전환을 SEED duration 곱(d6 x3)으로 만든 것(lint-tokens) ② 방향 이동의 각도 · scale 값(SEED 토큰 없음) ③ 필요한 자리 색을 서브 그린 + 점선 + 빗금으로 한 것 ④ 맞춤 옵션을 칩이 아닌 2열 글자로 한 것.
- 빌더: 열림 상태는 화면 상태(마운트마다 닫힘 · 시트 · 스크롤로는 유지). 열린 아이콘 파일 `public/assets/3d-icon-gpt/doors-open/` 이 아직 없다 — 원본(`assets-source/.../v11-open/processed/`)을 복사해 넣는 것은 빌더 몫. 구현 뒤 `?state=icon-open` 캡처 · 아이콘 크기 · 안내 글자 한 줄 · 위에서 본 그림 5쌍 대비를 measure 로 확인한다.

### 25.8 v11 개정 — 위에서 본 3D 그림 · 왼쪽 정렬 · 선 아이콘 · rv-168 · 170 · 171 (2026-11-13 · screens.json v11 · G2 승인 15:03 · status draft — G3 재승인 필요 · §25.1~25.7 과 다르면 이 절이 우선)
근거: `design/02-structure/screens.json` door-detail purpose(v11) · `pyramid-4` · `usability:이해가능성` · `ui-detail:F · H · G · B` · rv-168 · rv-170 · rv-171.

**(1) 위에서 본 그림 = 3D 이미지** `door-requirements-top`
- 파일 `public/assets/3d-icon-gpt/doors-top/{file}.png`(9종 · `file` 이름은 `doors/` 와 같은 표 `DOOR_FILE` · 720x480 투명 · 원본 `assets-source/3d-icon-gpt/codex/v12-top/processed/` — 복사는 빌더 몫).
- 부품 `ImageFrame ratio="3:2"` · 카드 폭 가득(블록 안쪽 좌우 x5 안에서 100%) · 모서리 `--seed-radius-r3` · 바탕색 없음(투명). 이름표 `door-requirements-top-label` 은 그림 위 `--seed-dimension-x2`(t4 보조색) 그대로. 그림 아래는 가는 구분선 + 확인 1줄, 그대로.
- 정지 · 누를 수 없음 · 문 모양 그림으로 세지 않음(문 모양 그림은 맨 위 아이콘 하나). 눌림 반응 · 테두리 · 화살표 없음.
- 대체 글 키 `screens/door-detail/default/door-top-alt-{앱id}`(9종 · ux-writer). 이미지 실패 시 대체 글이 보이고 3줄 · 확인 줄은 그대로 읽힌다. 기존 `door-info.{id}.motion-alt` 재사용은 폐기.
- `custom-registry.json` 의 `DoorTopView` 제거. 25.6 의 옛 색 · 대비 5쌍 · 빗금 규칙 폐기(측정 대상 아님).

**(2) 이름 카드 왼쪽 정렬** — `door-name`(t10 굵게) · `door-oneline`(t6 보조색)을 왼쪽 정렬(`align left`). 카드 안 글자 정렬을 다른 카드와 같게 한다. `keep-all` · `balance` 그대로.

**(3) 선 아이콘 1개씩** — SEED `Icon` 에 선 아이콘(monochrome line · 선 굵기 하나)을 넘긴다. 크기 `--seed-dimension-x5` · 색 `--seed-color-fg-neutral-muted`(글자보다 약한 보조색) · 글자와 간격 `--seed-dimension-x2` · `aria-hidden="true"`(의미는 글자가 전함) · 눌리지 않음(배경 · 테두리 · 화살표 · 눌림 반응 없음 — 정보 줄). 설치 조건 3줄은 라벨 열(고정 폭 `--seed-dimension-x16`) 안에서 아이콘 → 라벨 순으로 두고 값 글자 시작 위치는 줄마다 같다.
- **확인 못 한 것**: `@seed-design/react-icon` 은 이 프로젝트에 설치돼 있지 않아 SEED 아이콘 실제 이름을 확인하지 못했다(추측 금지). 그래서 기존 `src/lib/icons.tsx` 관행(인라인 SVG)을 따르고 아래 9개는 모두 **근사**로 표시한다. 패키지를 설치하면 같은 의미의 SEED 선 아이콘으로 교체할지 사용자 확인(visual-spec uncataloged).

| 줄 | 요소 키 | 아이콘(인라인 이름) | 근사 · 비고 |
|---|---|---|---|
| 프레임 색 | `door-option.frame-color` | `IcPalette`(새로 그림) | 근사 · 물감 팔레트 |
| 유리 | `door-option.glass` | `IcWindow`(새로 그림) | 근사 · 네모 창 + 반사선 |
| 손잡이 | `door-option.handle` | `IcHandle`(새로 그림) | 근사 · 막대 손잡이 |
| 간살 | `door-option.grille` | `IcGrille`(새로 그림) | 근사 · 가로 살 여러 줄 |
| 패턴 | `door-option.pattern` | `IcPattern`(새로 그림) | 근사 · 격자 무늬 |
| 스마트 기능 | `door-option.smart` | `IcSpark`(기존) | 근사 · 반짝임 |
| 열릴 자리 | `door-requirements-space-label` | `IcRuler`(기존) | 근사 · 자리 크기를 재는 자 |
| 바닥 | `door-requirements-floor-label` | `IcFloor`(새로 그림) | 근사 · 바닥 면 + 레일 선 |
| 공사 | `door-requirements-work-label` | `IcTool`(기존) | 근사 · 공구 |
- seed-map: `door-option-icon` · `door-requirement-icon`(둘 다 `Icon`).

**(4) 라운드 44 Minor**
- rv-168: 아이콘 안내 글자(`door-icon-hint`)와 이름 카드(`door-card`) 사이 `--seed-dimension-x4` 이상(25.1 ② 규칙 재확인 · 카드 위쪽 여백이 아니라 안내 글자 아래 여백으로 맞춰 실제 간격이 x4 이상). 구현 뒤 measure.
- rv-170: 시공 사례 1장이면 가로 목록 `door-cases-scroll` 대신 `door-case-single`(`Box`) — 폭 가득(좌우 x4 안) · 다음 카드 일부 보이는 단서 없음 · 스크롤 없음 · 누르면 `case-detail-sheet`(그대로) · 눌림 반응은 `door-case-card` 와 같음(`--seed-scale-s98`). 2장 이상은 25.5 가로 넘김 그대로.
- rv-171: `loading` 맨 위 아이콘 자리 스켈레톤(`calc(--seed-dimension-x16 * 2.5)` 정사각)은 **카드 밖**(화면 바탕 위 가운데) · 그 아래 이름 카드 스켈레톤 · 섹션 카드 스켈레톤. default 의 아이콘이 카드 밖인 것과 같은 모양.

**ux-writer 에게**: 키 `screens/door-detail/default/door-top-alt-{앱id}` 9종(필요한 자리가 어디인지 한 문장). 폐기: 위에서 본 그림용 `door-info.{id}.motion-alt` 재사용. 아이콘은 장식이라 키 없음.
**빌더 인계**: `doors-top/` 복사 · `DOOR_FILE` 재사용 · 아이콘 9개 인라인 SVG 추가(`icons.tsx`) · 위 3·4 항목 measure 확인(아이콘 크기 · 간격 · rv-168 간격 · 360x640 첫 화면).

## 26. 질문 그림 3D 화 — 폭 재는 법 · 옆벽 · 천장 (2026-11-13 · 사용자 요청 '2D 그래픽이 단순해 직관성이 떨어짐' · 화면 구조 변화 없음 · status draft — G3 재승인 필요 · §21.2 · §24.2 · §24.8(rv-159)과 다르면 이 절이 우선)
근거: `prd` · `usability:이해가능성` · `ui-detail:D · G · J · M`. 값은 모두 SEED 토큰(`--seed-dimension-x16` 곱). **Custom 2개(`WidthGuideFigure` · `InstallConditionFigure`)를 폐기**하고 SEED `ImageFrame`(`ratio` · `src` · `alt`)으로 대체한다 — `custom-registry.json` 에서 뺐다. 이미지 안에 글자 없음(ui-detail J)은 그대로.

### 26.1 폭 재는 법 카드 `width-guide` (step-width)
- 파일 `public/assets/3d-icon-gpt/question/width-guide.png`(원본 `assets-source/3d-icon-gpt/codex/v13-question/processed/`, 720×480 **3:2**, 흰 바탕 불투명). `ImageFrame ratio={3/2}` 를 **흰 카드(r6) 폭 가득**(좌우 여백 없이, 위쪽 모서리는 카드 r6 를 따라 잘림) 채우고 그 아래에 캡션 `Text` t4 보조색(카드 안쪽 좌우 `--seed-dimension-x5` · 위 `--seed-dimension-x3` · 아래 `--seed-dimension-x4`). 카드 흰색과 이미지 바탕이 같아 경계가 보이지 않는다.
- 360 폭 기준 카드 폭 = 360 − 2×`x4` = 328 → 그림 높이 219. 첫 화면(390×844)에서 선택지 첫 칸이 남는지 구현 뒤 measure(안 남으면 그림은 그대로 두고 구간 타일 높이 · 간격을 먼저 줄이지 말고 사용자에게 보고).
- **높이 640 이하(§23.3 개정 · 라운드 46 rv-181 로 다시 개정)**: 그림 높이 최대 `calc(var(--seed-dimension-x16) * 1.5)`(96, 전에는 160) — 폭은 3:2 로 줄어 카드 가운데 놓인다(`margin-inline: auto`). 카드 안쪽 위아래 `x4`. 캡션 t4 한 줄 · 부제 · 문구 그대로. 이유: 360×640 에서 첫 선택지(1.2m 이하) 제목이 하단 고정 [다음] 바에 가렸다(사용자 선택 '작은 화면에서만 그림 축소'). 높이 641 이상은 위 그대로(폭 가득 3:2).
- `alt` = 캡션과 같은 뜻 한 줄(content.json 기존 키 그대로 — 문구 변경 없음).

### 26.2 옆벽 · 천장 그림 6종 (`step-sidewall` · `step-ceiling`)
- 파일 `…/question/{sidewall-both|sidewall-one|sidewall-none|ceiling-flat|ceiling-solid|ceiling-coffered}.png`(288×224 투명, **9:7**). `ImageFrame ratio={9/7}` 가 `SelectTile layout="wide"` 의 `figure` 칸(왼쪽)에 든다. 그림 안에 글자 없음 → 의미는 타일 제목 · 기준 글이 한다. `alt` = 타일 제목과 같은 뜻(기존 키).
- §24.8 rv-159 의 선 길이 규칙은 SVG 를 그릴 때의 규칙이라 폐기. 세 그림이 서로 구분되는지는 구현 캡처에서 확인(검수 대상).

### 26.3 `SelectTile` figure 칸 키움 (72×56 → 96×75)
| 항목 | 규칙 | 토큰 |
|---|---|---|
| 그림 칸(regular) | 가로 `calc(var(--seed-dimension-x16) * 1.5)`(96) · 세로는 9:7 로 ≈ 75 (`aspect-ratio: 9 / 7`, 세로를 따로 숫자로 적지 않는다) | `--seed-dimension-x16` |
| 타일 높이 | 그림 세로 + 위아래 `--seed-dimension-x2` 씩 이상(≈ 91). 높이를 그림에 맞춰 늘리고 글 영역은 세로 가운데 정렬(제목 t5 + 기준 글 t4 보조색 1줄은 그대로) | `--seed-dimension-x2` |
| 그림 ↔ 글 간격 | `--seed-dimension-x3` 이상 | `--seed-dimension-x3` |
| 높이 640 이하 | 그림 가로 `calc(var(--seed-dimension-x16) * 1.25)`(80) · 세로 ≈ 62, 타일 위아래 `x2` 유지. 타일 4개(+ 모르겠어요)가 단계 글 · 제목 · [다음]과 한 화면에 안 들면 그림을 80 으로 두고 §24.2 '높이' 행의 예외(타일 높이 56 고정)는 **쓰지 않는다**(3D 가 다시 묻힘) — 대신 사용자에게 보고 | `--seed-dimension-x16` |
| **옆벽 · 천장 질문의 「모르겠어요」 칸 (rv-180)** | 아이콘 56(`--seed-dimension-x14`, §20.11)은 그대로 두되 **그림 칸 폭 96(`calc(var(--seed-dimension-x16) * 1.5)`) 안 가운데**에 놓는다(`justify-content: center` 칸 폭 96). 그래서 제목 시작 x 가 그림 있는 칸들과 같다(타일 안쪽 `x4` + 96 + `x3`). 높이 640 이하에서도 그림 칸 폭이 80 이면 같은 방식으로 80 안 가운데(아이콘 56 은 그대로). 같은 질문 안에서만 적용 — 다른 질문의 모르겠어요(그림 칸 없음)는 영향 없음 | `--seed-dimension-x14` · `--seed-dimension-x16` | `ui-detail:D` |
| 그림 없는 wide(구간 · 벽 공사 · 모르겠어요) | 기존 높이 그대로(figure 없음) — 같은 질문 안 타일 높이가 달라지는 것은 허용(그림 유무 차이) | — |
| 도어 종류 choice 칸 · 다른 `SelectTile` | 영향 없음(`figure` 슬롯 전용 변경) | — |

### 26.4 빌더 인계 (구현 뒤 measure · 캡처로 확인)
1. 원본 PNG 7장을 `public/assets/3d-icon-gpt/question/{id}.png` 로 복사. `WidthGuideFigure` · `InstallConditionFigure` 컴포넌트와 그 SVG · CSS 삭제, `ImageFrame` 으로 교체(`lint-tokens` — 크기는 `calc(var(--seed-dimension-x16) * n)` 만).
2. **360 폭 줄바꿈 확인(필수)**: 타일 폭 328 − 안쪽 `x4`×2 − 그림 96 − 간격 `x3` = 약 **188** 이 글 영역이다. `step-sidewall` · `step-ceiling` 타일의 제목(t5) · 기준 글(t4 보조색)이 **각 한 줄**로 들어가는지 6개 모두 360×640 · 360×844 에서 확인. 한 줄에 안 들어가는 글이 있으면 그림 크기를 줄이지 말고 → 기준 글만 `text-wrap: balance` 두 줄 허용 후 타일 높이가 같은 질문 안에서 흔들리지 않게 자리 고정, 또는 ux-writer 에게 문구 단축 요청(§23.9 목록에 추가). 판정은 `measure` 증거로.
3. **(라운드 46 rv-181)** 360×640 `step-width`: 그림 높이 ≤ 96 로 줄었는지, **첫 선택지(1.2m 이하) 타일 bottom 이 하단 고정 [다음] 바 top 보다 위**인지 — 하단 바 위치(top)도 같이 measure 로 잰다(타일 bottom ≤ 바 top). 390×844 는 그림 변화 없음 확인.
   **(rv-180)** 360×640 · 360×844 `step-sidewall` · `step-ceiling`: 「모르겠어요」 제목 시작 x = 그림 있는 칸 제목 시작 x(오차 0), 아이콘 가로 가운데가 그림 칸 가운데와 같은지 measure.
4. 폭 재는 법 카드: 첫 화면(390×844 · 360×640)에서 선택지 첫 칸이 보이는지 measure. 카드 위쪽 모서리가 r6 로 잘리는지 캡처 확인.
4. 이미지 로딩 전 자리 확보(`ratio` 로 높이 유지 → 레이아웃 흔들림 없음). `loading="eager"`(질문 첫 화면).
5. seed-map `width-guide` · `install-figure` 는 `kind: seed · ImageFrame` 으로 바뀌었다. 그림 칸 크기 토큰은 `--seed-dimension-x16` 곱.

## 27. door-detail 사례 더 보기 · 뒤로가기 글자 · 설치 조건 라벨 폭 (2026-11-13 · screens.json v12 · G2 승인 16:32 · 방향 B안 그대로 · 2안 시안 없음 · status draft — G3 재승인 필요 · §25.1 8번 · §25.8 (3) · §20 case-list-back 과 다르면 이 절이 우선)
근거: `design/02-structure/screens.json` door-detail · case-list purpose(v12) · `pyramid-4` · `usability:이해가능성` · `usability:예측가능성` · `ui-detail:D · F · G · H` · rv-178. Custom 없음(SEED `Box` · `Text` · `Icon` · `Flex`).

### 27.1 사례 더 보기 카드 `door-cases-more` (상태 `cases-many` · 사례 4개 이상)
- 가로 목록 `door-cases-scroll`: 사례 카드 `door-case-1…3` 까지만 + **끝에 `door-cases-more` 한 장**. 3개 이하는 §24.5 · §25.8 그대로(더 보기 카드 없음 · 1개 = 한 장 카드 · 0개 = 숨김).
- 모양: 사례 카드와 **같은 폭** `calc(var(--seed-dimension-x16) * 2.5)` · 모서리 `--seed-radius-r4` · 높이는 사례 카드의 **사진 높이(사진 1:1 = 폭)에 맞춘** 글자 카드(사진 없음 · 캡션 칸 없음). 가운데 정렬 글자 `t5` Medium `--seed-color-fg-neutral` + 오른쪽 `›`(`Icon` `IcChevron` `--seed-dimension-x4` · 글자와 `--seed-dimension-x1`).
- 구분 + 누를 수 있어 보이기: 사진 카드는 흰 면(`--seed-color-bg-layer-default`), 이 카드는 연한 면 `--seed-color-bg-neutral-weak`(사진 · 흰 면과 눈으로 구분) + 글자 + `›`가 이동 단서(`ui-detail:F · H` — 주황 강조 없이 중립). 눌림 `scale(var(--seed-scale-s98))` · 길이 `--seed-duration-pressed-scale` · 면 `--seed-color-bg-neutral-weak-pressed`. 테두리 · 그림자 없음. 누르는 영역 카드 전체. scroll-snap 정렬은 사례 카드와 같다.
- 동작: **사례 시트를 열지 않고** `case-list` `from-door` 로 이동(보조 이동 · 주 행동은 `check-fit` 하나 그대로). 한 줄 `white-space: nowrap`(`ui-detail:G`).
- 문구 키(ux-writer 와 고정): `screens/door-detail/default/door-cases-more`.

### 27.2 case-list `from-door` 뒤로가기 글자
- 앱 바 왼쪽 `case-list-back` 은 `from-measure` 와 **같은 모양**(`ActionButton ghost medium` · 화살표 + 글자 · `t5` Medium · 아이콘 오른쪽 `--seed-dimension-x1` · 한 줄 · 누르는 영역 가로 · 세로 `--seed-dimension-x12` 이상). 글자만 `'{door} 상세로'`(`{door}` = 문 이름). loading · empty · error 에서도 같은 글자. 도착 = door-detail 그 문(닫힌 모습으로 다시 시작). 앱 바 3열(`1fr` · `auto` · `1fr`)로 제목이 가운데에 남는지 360 폭에서 measure(문 이름이 길어 왼쪽 열이 넘치면 글자 `text-overflow: ellipsis` 로 줄이고 제목은 밀리지 않게).
- 문구 키: `screens/case-list/from-door/case-list-back` (= `case-list-back(from-door)`). 시트 행동은 맥락 없음과 같은 `case-detail-start` 하나. seed-map 에 상태 `from-door` 신설.

### 27.3 설치 조건 라벨 열 폭 (rv-178 · '열릴 자리' 한 줄)
- 라벨 열 폭을 `--seed-dimension-x16`(64) → `calc(var(--seed-dimension-x16) * 1.5)`(96)로 넓힌다. 근거: 아이콘 `--seed-dimension-x5`(20) + 간격 `--seed-dimension-x2`(8) = 28 이 라벨 열을 먼저 차지해 글자 자리가 36 뿐이라 '열릴 자리'(4글자 · t5)가 꺾였다 → 글자 자리 68 이상 확보.
- 라벨은 `white-space: nowrap`(`ui-detail:G`). 세 줄(`열릴 자리` · `바닥` · `공사`) 모두 **같은 열 폭 · 같은 줄 높이**(라벨 칸 높이 = 아이콘 x5 와 t5 줄 높이 중 큰 값, 위아래 간격 같음) · 값 글자 시작 x 가 줄마다 같다. 값이 두 줄로 꺾이면 그 줄만 높아지고 라벨은 위 정렬 · 줄 사이 간격은 같다. §25.8 (3) 의 열 폭 `x16` 은 이 값으로 대체. measure: 360 · 390 에서 라벨 한 줄 · 세 줄 높이 같음 · 값 시작 x 같음.

### 27.4 예시 사례 사진 (피벗 · 양개 슬라이딩)
- 사례 0개이던 두 문의 예시 1장: 사진 `public/assets/photo/door-types/pivot.webp` · `bi-parting-sliding.webp`. 카드는 기존 예시 사례 카드 규칙 그대로(`case-example-badge` 사진 왼쪽 위 · 1장 = §25.8 `door-case-single` 폭 가득 · 실제 후기처럼 보이지 않게). 새 규칙 없음. 시트도 같은 규칙.

### 27.5 인계
- seed-map: door-detail `cases-many`(신설 · default 와 같은 요소 + `door-cases-more`) · case-list `from-door`(신설 · from-measure 와 같은 요소, `case-detail-pick` 대신 `case-detail-start`). visual-spec stateNotes 에 `cases-many` · `requirements-label-col` · `example-case-photos` · case-list `from-door`.
- 문구 키 고정: `door-cases-more` · `case-list-back(from-door)` · `door-requirements-top-label`('열 때 필요한 자리' — screens.json v12 (3)).
- 빌더: 라벨 열 폭 · 더 보기 카드 높이 = 사례 사진 높이 · 360 앱 바 확인은 measure.

## 28. 진행 표시 두 구간 · 나가기 ✕ · from-door 앱 바 (2026-11-13 · screens.json v13 · G2 승인 17:29 · 방향 B안 그대로 · 2안 시안 없음 · status draft — G3 재승인 필요 · §0~§27 · §20 `case-list-back` · §27.2 와 다르면 이 절이 우선)
근거: `design/02-structure/screens.json` measure-request · case-list purpose(v13) · `pyramid-4` · `usability:예측가능성` · `usability:사용자 통제와 자유` · `law:피츠의 법칙` · `ui-detail:F · G · H` · rv-182.

### 28.1 진행 표시 두 구간 (구간이 바뀐 것이 보이게)
| 구간 | 상태 | 막대 | 단계 글자 (`progress-label`) |
|---|---|---|---|
| 가격 알아보기 | default · door-* · step-width · step-sidewall · step-ceiling · step-wallwork · step-place · step-existing | `QuestionProgress` 6칸 (그대로) | `{total}단계 중 {current}단계` |
| 가격 결과 | loading · estimate · estimate-unsure | **없음** (나가기 ✕ 는 estimate · estimate-unsure 에 있음, loading 은 없음 — §28.2) | 없음 |
| 실측 예약 | step-address(1) · schedule(2) · step-extra(3) | `QuestionProgress` **3칸** (`total=3`, 칸 수만 다름 · 높이 `--seed-dimension-x1_5` · 칸 간격 `--seed-dimension-x1_5` · 좌우 `--seed-dimension-x4` · 색 `--seed-color-bg-positive-solid` / `--seed-color-stroke-neutral-muted` 같음) | `실측 예약 · {total}단계 중 {current}단계` (기존 단계 글자 스타일 그대로: `--seed-font-size-t5` 굵게 · `--seed-color-fg-brand-contrast` · 가운데) |
| 제출 전 · 예외 | confirm · out-of-area · out-of-area-applied · error | **없음** (나가기 ✕ 는 confirm 에만 있음 — §28.2) | 없음 |
- 앞 구간 → 뒤 구간은 막대 칸 수(6 → 없음 → 3)와 글자 앞의 `실측 예약 ·` 두 곳이 함께 바뀐다. 글자는 한 줄 `white-space: nowrap`(`ui-detail:G`) — 360 폭에서 한 줄 확인은 measure.
- 막대가 사라지는 상태에서는 막대 자리 높이를 비워 두지 않는다(본문이 위로 붙는다). 화면 간 점프는 기존 전환 규칙을 따른다.

### 28.2 나가기 ✕ `exit-flow` (진행 막대 유무와 무관 — screens.json measure-request purpose 「나가기 개정」)
- 대상: 질문 단계 전부(default · door-preselected · step-width · step-sidewall · step-ceiling · step-wallwork · door-recommended · door-picked · door-fit-ok · door-fit-hard · door-fit-unsure · step-existing) · estimate · estimate-unsure · 실측 예약 3단계(step-address · schedule · step-extra) · confirm. 막대가 없는 estimate · estimate-unsure · confirm 에도 둔다. **없는 상태**: loading · error · out-of-area · out-of-area-applied · measure-payment(별도 화면).
- 위치: 앱 바 **오른쪽**(왼쪽은 뒤로가기). 모양: `ActionButton ghost medium` 아이콘만 — 뒤로가기와 **같은 크기 · 같은 누르는 영역(가로 · 세로 `--seed-dimension-x12` 이상) · 같은 색 `--seed-color-fg-neutral`**. 아이콘은 `src/lib/icons.tsx` 의 `IcClose`(SEED 아이콘이 없어 근사 · 선 두께 · 크기는 뒤로 화살표와 같음). `aria-label` = 문구 키 `common/exit.close-aria`.
- 보조 행동이다(주 행동은 `다음` 하나, `ui-detail:F`) — 색이 뒤로가기보다 진해지거나 채워지지 않는다.
- 동작: 답이 하나도 없으면 확인 없이 홈. 답이 있으면 아래 다이얼로그(screens.json `exit-confirm-dialog`).
- 앱 바 3열(왼쪽 `1fr` · 가운데 `auto` · 오른쪽 `1fr`)에서 오른쪽 칸에 우측 정렬로 둔다. 가운데 제목이 없는 화면이라 앱 바 높이 `--seed-dimension-x14` 는 그대로.

### 28.3 나가기 확인 다이얼로그 `exit-confirm-dialog`
- SEED `Dialog`(§7 · mo-04 기본 유지, 장식 없음 · 프로젝트 기존 다이얼로그 규칙 그대로 — `AlertDialog` 를 새로 쓰지 않는다).
- 제목: 구간별 — 가격 알아보기 구간 `common/exit.dialog-title-price` · 실측 예약 구간 `common/exit.dialog-title-booking`. 본문 `common/exit.dialog-body`(3줄 이내).
- 버튼: 세로 쌓기(§7 rv-47 — 흐름 이탈 확인이라 폭이 상태마다 달라지지 않게) · 사이 `--seed-dimension-x2` · 터치 영역 `--seed-dimension-x10` 이상 · 한 줄. 위 **[홈으로]**(`exit.home` · `ActionButton brandSolid large` = 주) · 아래 **[계속하기]**(`exit.cancel` · `neutralWeak large` = 보조). **위험색(critical)을 쓰지 않는다** — 답이 저장되므로 되돌릴 수 없는 파괴 행동이 아니다. 바깥 눌림 · 뒤로 = 계속하기.
- 기본 초점은 [계속하기]가 아니라 SEED 기본 따름. 열림 · 닫힘 모션은 SEED 기본(§22 모션 줄이기 포함).

### 28.4 case-list `from-door` 앱 바 (rv-182)
- 앱 바 가운데 제목 `case-list-title` 을 **그리지 않는다**(loading · empty · error 포함 — 어디서 왔는지가 제목 역할). 3열 구조의 가운데 `auto` 칸도 없애고 뒤로가기가 왼쪽에서 앱 바 폭 안을 쓴다.
- 뒤로가기 `case-list-back` 글자 `{door} 상세로`(`t5` Medium · 아이콘 오른쪽 `--seed-dimension-x1`)는 **줄임표 없이 한 줄**(`white-space: nowrap` · `text-overflow` 지정 안 함). 앱 바 안쪽 좌우 여백 `--seed-dimension-x4`(앱 바 `x2` + 버튼 안쪽 여유 합계)를 뺀 폭이 글자보다 좁을 일이 없게 — 가장 긴 문 이름 + `상세로` 로 360 폭 측정(넘치면 글자를 줄이지 않고 빌더가 ux-writer 에 문 이름 줄임을 돌려보낸다).
- from-measure · 맥락 없음은 §20 그대로(제목 `시공 사례` 유지).

### 28.5 인계
- seed-map: measure-request 의 §28.2 대상 상태 전부(질문 단계 · estimate · estimate-unsure · 실측 예약 3단계 · confirm)에 `exit-flow` · `exit-confirm-dialog` 추가(loading · error · out-of-area 2종에는 없음), `question-progress` props `total`(6 | 3) · `current`; estimate · estimate-unsure · loading · confirm 에서 `question-progress` 제거. case-list `from-door` 의 `case-list-title` 은 그리지 않음 표시. custom-registry `QuestionProgress` 에 `total=3` 구간 · usedIn 추가(새 Custom 없음).
- visual-spec stateNotes: measure-request `exit-flow` · `progress-two-sections` · case-list `from-door`.
- 문구 키 고정(ux-writer): `progress-label`(구간별 값) · `common/exit.close-aria` · `exit.dialog-title-price` · `exit.dialog-title-booking` · `exit.dialog-body` · `exit.cancel` · `exit.home`.
- 빌더: 360 · 390 에서 ✕ 와 뒤로가기 크기 · 누르는 영역 · 색이 같음, 막대 칸 수(6 / 3 / 없음), from-door 뒤로가기 글자 한 줄 — measure 로 확인.


## 29. 시각 디테일 개정 — 앱 공통 원칙 (2026-11-16 · 사용자 요청 '엉성해 보임' · review.json 라운드 51 · fix-list P1~P8 · rv-167 · status draft — G3 재승인 필요 · §0~§28 과 다르면 이 절이 우선)
근거: `ui-detail:A · B · C · G · H` · `law:근접의 법칙` · `law:유사의 법칙` · `usability:이해가능성` · `usability:일반화 가능성` · rv-165 · 167 · 184~191. 방향(B안 · 연회색 바탕 + 흰 둥근 카드)과 화면 구조는 그대로다. **화면별 값이 아니라 앱 공통 규칙**이다 — 아래는 모든 화면에 적용하고 door-detail · home 은 예시 시안(`src/preview/visual-v2/` · `design/05-review/preview/v2--door-detail.png` · `v2--home.png`)으로 확인했다. 토큰은 모두 `seed-inventory.md` 의 SEED 이름. 새 Custom 없음 · seed-map 의 부품 이름 변경 없음(요소 값만 바뀜).

### 29.1 정보 등급과 카드 무게 (P1 · rv-184 · `ui-detail:A` · `ui-detail:C` · `law:근접의 법칙`)
| 등급 | 무엇 | 카드 무게 | 제목 |
|---|---|---|---|
| 1차 — 판단 근거 | 머리(무엇인지) · 설치 조건 · 가격 · 주 행동에 직결되는 돈 · 일정 | 흰 카드 r6(x6 · x5) 그대로, 화면에서 가장 먼저 | 카드 제목 `--seed-font-size-t8` 굵게 |
| 2차 — 이해를 돕는 정보 | 움직임 · 장점/단점 · 사례 | 흰 카드(내용이 둘 이상일 때) 또는 **카드 없는 목록**(사례처럼 항목 자체가 카드인 것은 바탕 위 제목 + 항목) | 카드 제목 `--seed-font-size-t6` 굵게 |
| 3차 — 참고 | 맞춤 옵션 · 특징 · 보증 이유 | **한 카드로 묶는다**(옵션 + 특징). 항목마다 카드를 만들지 않는다 | 카드 제목 `--seed-font-size-t6` 굵게, 카드 안 둘째 묶음 소제목 `--seed-font-size-t5` 굵게 |
- **섹션(카드) 제목 크기는 두 단계뿐**: 1차 `t8` · 2차/3차 `t6`. 같은 화면에서 `t7` 카드 제목을 쓰지 않는다(§3 의 `t7` 는 이 규칙이 닿지 않는 화면에 한함). 바탕 위 섹션 제목(홈 `도어 종류` · `시공 사례`)은 1차 = `t8`.
- **머리 = 한 덩어리**: 무엇인지 알리는 아이콘 · 이름 · 한 줄 설명(· 공간 칩)을 **한 카드(머리 카드)**에 둔다. 큰 3D 그림은 카드 안 `--seed-color-bg-layer-basement` 면(`--seed-radius-r4`)에 가운데 · 그 아래 이름(`t10` 굵게, 왼쪽 정렬) · 한 줄(`t6` 보조색) · 칩. 아이콘이 카드 밖에 따로 떠서 이름이 두 번째 카드로 읽히지 않게 한다. 카드 머리가 작은 3D 아이콘 + 제목이면(홈 주문 · 가격 · 보증) **아이콘 왼쪽 · 제목 오른쪽 같은 줄**, 아이콘이 제목 위에 따로 놓이지 않는다. 아이콘 `ico3d--48` 또는 `ico3d--56`. 제목 아래 설명 문장이 길면 아이콘 옆 좁은 칸에 두지 않고 머리 줄 아래 카드 폭 가득으로 둔다(29.3). **같은 화면 이웃 카드는 같은 방식**(pv-66) — 한 카드가 보조 글을 머리 줄 아래 카드 폭 가득으로 두면 이웃 카드도 같게 둔다(홈 주문 카드 · 가격 카드 모두 머리 줄 = 아이콘 + 제목만, 보조 글은 그 아래 카드 폭 가득 `--seed-dimension-x5` 기준선). 아이콘 열에 맞추는 카드와 카드 폭에 맞추는 카드를 섞지 않는다.
- **한 문장짜리 카드 금지**: 내용이 한 문장 · 한 줄이면 다른 카드의 소제목 아래로 합친다(예: `이 문의 특징` → 옵션 카드 아래 소제목). 같은 뜻의 제목 둘(`움직임의 특징` / `이 문의 특징`)을 한 화면에 따로 두지 않는다.
- **묶음 사이 간격 `--seed-dimension-x8`**: 1차 묶음 → 2차 묶음으로 넘어갈 때 카드 사이(`--seed-dimension-x3`)보다 크게 띄운다(`ui-detail:C`). 같은 등급 카드끼리는 `--seed-dimension-x3`. 묶음 제목 글이 필요하면 ux-writer 키가 필요하므로 키가 없으면 **간격만으로** 나눈다.
- door-detail 블록 순서(§25.1 · §24.5 를 이 절로 개정): ① 머리 카드(아이콘 · 이름+별칭 · 한 줄 · 공간 칩) → ② 설치 조건(1차) → ③ 대략 가격대(1차) → [x8] ④ 움직임의 특징(2차) → ⑤ 장점과 단점(2차) → ⑥ 이 문 시공 사례(2차 · 카드 없는 묶음, 바탕 위 제목) → ⑦ 맞춤으로 정할 수 있어요 + 이 문의 특징(3차 · 한 카드) → 하단 `check-fit`. `door-spaces-card` 는 머리 카드로 흡수(요소 `door-spaces-title` 은 칩 줄의 `aria-label`), `door-features-card` 는 옵션 카드로 흡수(제목 `door-features-title` 은 소제목).

### 29.2 글자 사다리 보강 (P2 · rv-186 · `ui-detail:A` · `usability:이해가능성` · `usability:정확성`)
- 글자 용도 세 가지로만 쓴다(§3 사다리에 얹는다):
  - **판단 문장**(가격 안내 · 설치 확인 줄 · 포함 범위 · 실측비 안내 · 참고용 단서): `--seed-font-size-t5` · 결론은 `--seed-color-fg-neutral`, 단서(참고용 · 달라질 수 있음)는 `--seed-color-fg-neutral-muted`. **`t4` 이하로 쓰지 않는다.**
  - **설명**(제목 아래 부연 · 움직임 설명 · 한 줄 설명): `t5`/`t6` + `--seed-color-fg-neutral-muted`.
  - **메타(3순위)**: `--seed-font-size-t4` + `--seed-color-fg-neutral-muted` — 지역 · 날짜 · 주문번호 · 사례 위치 · 누르기 안내(`눌러서 열어 보기`)만. **단독으로 의미를 전하는 문장에 쓰지 않는다. 한 카드 안 메타 줄은 1줄 이내.** `--seed-font-size-t3` · `t2` 는 부가 정보(주문번호 접두 등)에만, 판단 글에는 쓰지 않는다.
- **칩**(정보 칩 · 공간 칩): `Badge tone="neutral" variant="outline" size="large"` + 글자 `--seed-font-size-t4`(13 미만 금지) `--seed-color-fg-neutral` + 안쪽 선 `--seed-color-stroke-neutral-muted`(1px) — 흰 카드 위에서 면이 보인다(`variant="weak"` 는 카드 위에서 대비 1.1:1 이라 금지, §4 부가세 배지와 같은 이유). 누를 수 없음(정보)은 변하지 않는다.
- **이름표**(그림 위 한 줄 설명 · `door-requirements-top-label`): `t4` 중간 굵기 `--seed-color-fg-neutral`(보조색 쓰지 않음) — 그림이 무엇인지 알려 주는 글이라 그림 바로 위 `--seed-dimension-x3`. **라벨**(행의 왼쪽 이름): `t5` 중간 굵기 `--seed-color-fg-neutral-muted`, 한 줄(nowrap) · 값과 같은 글자 크기.
- **진행 단계 이름**(`StepProgress` · `StageProgress`): `t4`, 지나간 단계 `--seed-color-fg-neutral`, 지금 단계 `--seed-color-fg-positive-contrast` 굵게(§20.21.4 · 막대와 같은 그린 한 뜻 — LQ-064 사용자 결정 2026-11-24, 옛 「= 브랜드」 폐기), 아직 안 온 단계 `--seed-color-fg-neutral-muted`(전부 보조색으로 두지 않는다).

### 29.3 줄바꿈 (P3 · rv-187 · rv-165 · `ui-detail:G` · `writing:원칙5`)
- **글 블록은 칸 폭을 다 쓴다.** 안내 박스 · `Callout` 설명 · 카드 안 문장에 `max-width` · `text-wrap: balance` 를 걸지 않는다 — `balance` 는 폭을 줄여 한 문장이 짧은 두 줄로 쪼개진다(예: confirm 안내 박스 폭 290 중 179.9 만 씀). `balance` 는 **제목 · 짧은 한 줄 설명(두 줄 이하)**에만, 문장(본문 · 안내)은 `text-wrap: pretty` + `word-break: keep-all`.
- **한 줄에 한 문장.** 두 문장을 마침표로 이은 안내는 문장마다 자기 줄(`<p>` 둘 · 줄 사이 `--seed-dimension-x1`)로 나눈다. 문구를 짧게 줄이거나 나누는 것은 ux-writer(29.10). 문구가 이미 한 문장이어도 렌더는 문장 단위 `<p>` 로 한다(설치 조건 확인 줄 `door-info.*.requirement` 포함 — pv-63, 시안은 한 문장으로 줄어 한 줄 한 문장).
- 값 · 단위 묶음(금액 + `원` · 날짜 · 번호)은 한 줄(`white-space: nowrap`)로 두어 `30,000원` 이 앞 어절과 떨어지지 않게 한다.
- **단계 이름 칸**: 칸 폭 최소 `--seed-dimension-x14`(56) 이상, 이름은 한 어절 4자 이내를 원칙으로 한다(ux-writer, 예: `배정`). 두 어절 이름이 남으면 이름 영역 높이를 **두 줄로 고정**(`min-height: calc(--seed-line-height-t4 * 2)` · 위 정렬)해 한 칸만 두 줄이어서 어긋나 보이지 않게 한다. 360 · 390 모두 `measure`.

### 29.4 장점 / 단점 · 색의 뜻 (P4 · rv-188 · `law:유사의 법칙` · `ui-detail:A`)
- **초록(`--seed-color-fg-brand-contrast` · `--seed-color-fg-positive-contrast` · 브랜드 면)은 상태(진행 · 선택 · 완료)에만** 쓴다. 정보 구분(장점 · 보증 이유 · 안내 표시)에 쓰지 않는다 — §24.5 의 `door-pros-label` 초록은 폐기.
- 장점 · 단점은 **같은 체계**: 소제목 둘 다 `t5` 굵게 `--seed-color-fg-neutral`, 앞에 같은 모양의 기호(원형 `--seed-dimension-x5` 면 `--seed-color-bg-neutral-weak` + 글자 `+` / `−`, `aria-hidden`)로만 구분한다. 색을 다르게 두지 않는다. 항목 사이 `--seed-dimension-x3`.
- 같은 이유로 홈 안심 이유 목록의 체크 표시는 중립(면 `--seed-color-bg-neutral-weak` + 체크 `--seed-color-fg-neutral`, 원 `--seed-dimension-x5`)으로 바꾼다(§16.2 · §20 의 초록 체크 폐기).

### 29.5 아이콘 체계 (P5 · rv-189 · `law:유사의 법칙` · `usability:일반화 가능성`)
- **역할 분리**: 3D 그림 = **대표 그림**(화면 · 카드 하나를 대표하는 큰 그림 — 머리 아이콘 · 위에서 본 그림 · 카드 머리 그림 · 마이 메뉴). 선 아이콘 = **조작 · 상태 기호**(뒤로 · 닫기 · 화살표 · 체크 · 탭). **목록 줄 앞의 장식 선 아이콘은 쓰지 않는다** — door-detail 설치 조건 3줄(`IcRuler` · `IcFloor` · `IcTool`) · 맞춤 옵션 6칸(`IcPalette` · `IcWindow` · `IcHandle` · `IcGrille` · `IcPattern` · `IcSpark`)에서 뺀다(글자만으로 충분 · §25.8 (3) 개정, 근사 9개와 seed-map `door-option-icon` · `door-requirement-icon` 요소 폐기).
- 선 아이콘을 새로 그릴 때(조작 · 상태 기호)는 **한 세트 기준**: `viewBox 0 0 24 24` · 선 굵기 1.5 · `stroke-linecap` · `stroke-linejoin` = `round` · `fill: none` · `currentColor`, 크기 `--seed-dimension-x5`(작은 곳 `--seed-dimension-x3_5`). `src/lib/icons.tsx` 한 파일에서만 정의한다. 규격이 다른 근사 SVG 는 쓰지 않는다. SEED 아이콘 패키지(`@seed-design/react-icon`)는 여전히 설치돼 있지 않아 이름을 확인하지 못했다(추측 금지) — 설치되면 같은 의미의 SEED 아이콘으로 교체할지 사용자 확인(visual-spec uncataloged).

### 29.6 카드 안 간격 · 기준선 (P6 · rv-185 · `ui-detail:B` · `ui-detail:D`)
- **카드 안 간격은 두 단계뿐**: **요소 사이 `--seed-dimension-x3`** · **묶음 사이 `--seed-dimension-x5`**(카드 `gap` 으로 둔다). 같은 묶음 안 소제목 ↔ 설명, 이름 ↔ 보조 줄은 `--seed-dimension-x1`(§2 그대로 — 요소 사이 단계 안의 미세 값). 이 밖의 8 · 12 · 16 섞임을 만들지 않는다.
- **제목 ↔ 첫 내용**은 `--seed-dimension-x3`(묶음 간격 x5 에서 `--seed-dimension-x2` 를 당긴다).
- **구분선**은 묶음 간격 `x5` 의 가운데에 둔다(위 · 아래 각 `--seed-dimension-x2_5` · 선 `--seed-color-stroke-neutral-subtle` 1px) — 선이 있어도 간격이 `x5` 보다 커지지 않는다. 구분선은 §25.1 대로 설치 조건 그림 아래에서 실제로 보인다.
- **왼쪽 기준선**: 카드 안 모든 요소(제목 · 행 · 그림 · 목록)는 카드 안쪽 좌 `--seed-dimension-x5` 에서 시작한다. 카드 안 사례 단일 셀도 같은 기준선(셀 안쪽 여백이 기준선을 8 밀지 않게). 카드 없는 사례 묶음은 셀 자체가 카드라 바깥 `--seed-dimension-x4`, 제목만 `--seed-dimension-x5` 안쪽(다른 카드 글자와 같은 x). 한 화면 안에서 기준선이 어긋나는 요소가 없게 한다. 사례 셀을 카드 없는 묶음으로 쓸 때(door-detail) 사진 · 이름 · 캡션은 **같은 안쪽 여백 `--seed-dimension-x5`**(캡션 · 이름에 별도 좌우 여백을 더하지 않는다)로 다른 카드 글자와 같은 x 에서 시작하고, 셀 아래 여백도 `--seed-dimension-x5`(pv-64). 한 카드 안 둘째 묶음(소제목 + 본문, 예: `이 문의 특징`)은 **소제목 ↔ 본문 `--seed-dimension-x1`** 한 덩어리로 묶고, 앞 묶음과는 구분선을 낀 `--seed-dimension-x5` 로 띄운다 — 소제목 ↔ 본문 간격이 카드 제목 ↔ 첫 내용(`x3`)보다 넓어지지 않게(pv-65).

### 29.7 선택 타일 (P7 · rv-190 · `law:유사의 법칙` · `ui-detail:D`)
- **한 질문 안의 선택지는 모양이 하나**: 그림이 있는 질문은 `모르겠어요` 를 포함한 **모든 타일이 같은 그림 칸**(같은 폭 · 비율, `--seed-dimension-x16` 곱 · `ImageFrame`)을 쓴다. `모르겠어요` 그림은 도어 종류 질문이면 `doors/unknown.png`, 그 밖 질문은 같은 칸 크기의 물음표 3D(에셋이 없으면 빌더가 요청). 그림이 없는 질문은 모든 타일이 그림 없는 한 줄 모양. 질문이 달라도 `모르겠어요` 는 같은 그림 칸 크기(56 · 96 섞지 않음).
- **라디오는 제목 첫 줄과 세로 중심을 맞춘다**(타일 오른쪽 위 구석에 붙이지 않는다). 라디오 열은 제목 줄 높이(`--seed-line-height-t5`) 기준 위 정렬 + 위 여백 `(줄 높이 − 라디오 크기) / 2`. §14 · §20.11 · §26 의 라디오 위치 규칙은 이 줄이 우선.

### 29.8 요약 행 (P8 · rv-191 · `ui-detail:K` · `law:유사의 법칙`)
- 요약 카드(의뢰 내용 · 주문 내용)의 행 형식은 **하나**: 2열 `grid` — 왼쪽 라벨 열 고정 폭 `calc(var(--seed-dimension-x16) * 1.5)` · 오른쪽 값 열 `1fr`, 값은 **왼쪽 정렬이고 줄마다 같은 x 에서 시작**한다. 긴 값(주소 · 희망 일시 · 요청사항)은 값 열 안에서 줄바꿈(어절 단위 · `keep-all`)만 하고 **라벨 위 / 값 아래로 바꾸지 않는다**. 행 사이 `--seed-dimension-x3`, 라벨 `t5` 중간 굵기 `--seed-color-fg-neutral-muted`, 값 `t5` `--seed-color-fg-neutral`.
- **값 없음 표기(`현장 사진 없음` 등)도 다른 값과 같은 색**(`--seed-color-fg-neutral`) — 없음도 값이다. 보조색으로 낮추지 않는다. (§20.12 의 금액/배지 열이 있는 지갑 · 보증금 목록 줄은 별개 부품이라 그대로.)

### 29.9 문 이름 별칭 표기 (rv-167 · `writing:원칙6` · `usability:예측가능성`)
- 같은 문은 어디서나 `{이름}({별칭})`(§24.8 rv-161). **이름만 쓰는 좁은 칸은 홈 도어 그리드 칸 · `selected-door-chip` 둘뿐**이다. deposit 줄 · my-orders 줄(진행 중 · 끝난 주문)은 가로 줄이라 칸이 좁지 않아 **괄호 표기 대상**이다 — 빌더가 별칭 표기 부품(별칭이 없으면 이름만)으로 바꾼다.
- 줄바꿈: 별칭 `(…)` 은 한 덩어리(`display: inline-block` · `white-space: nowrap`) — 줄은 이름과 괄호 사이에서만 바뀐다. 이름 `--seed-color-fg-neutral`, 별칭 `--seed-color-fg-neutral-muted` 중간 굵기. 360 폭에서 `measure`.

### 29.10 시안 · 빌더 · ux-writer 인계
- 시안: `src/preview/visual-v2/` (`?screen=door-detail` · `?screen=home` · mobile 390) — before(지금) = `design/04-build/captures/door-detail--default.png` · `home--default.png`, after = `design/05-review/preview/v2--door-detail.png` · `v2--home.png`. 시안은 버리는 코드(`src/preview/` 규칙).
- **prototype-builder**: ① door-detail 블록 개정(29.1 순서 · 머리 카드 · 3차 한 카드 · 선 아이콘 제거) ② 홈 카드 머리 한 줄 · 보증 체크 중립 ③ 글자 용도 · 칩 outline(29.2) ④ `Callout` · 안내 `balance` · `max-width` 제거(29.3) ⑤ 장점/단점(29.4) ⑥ 카드 안 간격 x3 · x5(29.6) ⑦ 선택 타일 모르겠어요 · 라디오 정렬(29.7) ⑧ 요약 행 grid(29.8) ⑨ deposit · my-orders 별칭(29.9). 각 항목 `measure`(390 · 360).
- **ux-writer(요청 — 이 에이전트는 content.json 을 쓰지 않는다)**: (a) 두 문장을 이은 안내를 줄마다 한 문장으로 — `door-detail.default.door-price-note`(`집 구조에 따라 달라져요` / `질문에 답하면 우리 집 가격대를 알려 드려요`) · 확인 줄 `door-info.*.requirement` · estimate 둘째 줄(rv-165 · 예 `철거 · 전기 · 천장 보강은 실측 뒤 견적에 따로 표시해요`) · confirm 안내 박스 설명(rv-187). 시안은 문장 부호 `. ` 로 나눠 보여 줄 뿐이다. (b) 진행 단계 이름 한 어절화(`기사님 배정` → `배정` 등 검토). (c) 선택: 1~3차 묶음 제목 새 키 제안(없어도 간격만으로 나뉨).
- 시각 변화 없음(유지): 색 체계 · 주 행동 · 하단 버튼 · 3D 에셋 · 문구 키 이름(이 절은 새 키를 만들지 않는다).

## 30. 시각 QA 최신판 라운드 반영 (2026-11-24 · `design/05-review/visual-qa-2026-11-24-latest/findings.md` · 사용자 선택 「고침」 · status draft — G3 재승인 필요 · §0~§29 와 다르면 이 절이 우선)
화면 구조 · 상태 · 동작 변경 없음. 값은 SEED 토큰 이름만 쓴다. 근거 태그 `LQ-nnn` 은 findings.md 번호, 원문은 같은 폴더 `reports/{묶음}.md`.

### 30.1 값이 바뀐 것
| LQ | 대상 | 규칙 | 토큰 | 근거 |
|---|---|---|---|---|
| LQ-004 | order-detail `unpublish-case` [공개 그만하기] · completion-review `review-later` [나중에 쓸게요] | 누르는 글자 `fg-neutral-subtle`(흰 면 3.42:1) → `fg-neutral-muted`(6.62:1). ghost · 크기 그대로(주 행동보다 먼저 보이지 않게) | `--seed-color-fg-neutral-muted` | `usability:가독성` · `ui-detail:F` · C1 · C2 |
| LQ-012 | deposit `deposit-summary-card` | §20.5 ui-08 `WalletBalanceCard` 와 같은 배치(아이콘 40 → x3 → 라벨 t4 muted · 금액 t9 굵게 한 시작선). 금액 x36 → 지갑 카드와 같은 x88. 충전금/환불금 행 · `›` 는 없음 | `--seed-dimension-x10` · `--seed-dimension-x3` · `--seed-font-size-t9` | `usability:일관성` · `ui-08` · E2 |
| LQ-014 | completion-review `deposit-info-sheet` (default · no-photos) | 금액 · 날짜를 설명 문장에서 빼 **두 행**: 왼쪽 라벨 t5 `fg-neutral-muted` / 오른쪽 값 t5 bold `fg-neutral`(오른쪽 끝). 문구 키 나누기 = ux-writer | `--seed-color-fg-neutral-muted` · `--seed-color-fg-neutral` · `--seed-font-weight-bold` | `ui-detail:A` · C2 |
| LQ-017 | order-detail.cancelled `status-badge` "취소" | `Badge neutral weak large` → `outline large`(선 `stroke-neutral-muted` · 글자 `fg-neutral-muted`). 같은 회색 바탕 위 1.00:1 로 사라지던 것. `closed` 는 그대로 | `--seed-color-stroke-neutral-muted` · `--seed-color-fg-neutral-muted` | `ui-detail:H` · C1 |
| LQ-023 | profile-edit `address-input` | TextField outline 모양(흰 면 · 1px `stroke-neutral-weak` · r3 · 높이 x14). 값 있을 때 「주소 검색」 글자 없이 화살표만(`Icon` x5 · `fg-neutral-muted`), 값 없을 때만 placeholder 자리에 「주소 검색」(`fg-placeholder`). 360 에서 주소가 한 줄 | `--seed-color-stroke-neutral-weak` · `--seed-radius-r3` · `--seed-dimension-x14` · `--seed-dimension-x5` · `--seed-color-fg-placeholder` | `usability:일관성` · `ui-detail:G` · E1 |
| LQ-029 | 버튼 밖 단독 `ProgressCircle` 4곳: masked-call `connecting` · 결제 처리 중(`measure-payment.loading` · `quote-checkout.paying` 의 Processing) · `quote-checkout.recalculating` · `wallet.charging` 시트 | range `fg-positive`(흰 면 5.01:1) · track `bg-positive-weak`. **`tone="brand"` 금지**(주황 면 + SEED 당근 track — 예전판 VQ-061 사고, §20.21.3 「진행은 그린」). 버튼 안 ProgressCircle 은 `tone inherit` 그대로(§6 mo-09 개정) | `--seed-color-fg-positive` · `--seed-color-bg-positive-weak` | `ui-detail:E` · §20.21 · B · D · E2 |
| LQ-038 | order-detail `payment-list`(`AmountRows` 금액 행 + 상태 행 쌍) | 쌍 안 간격 그대로(행 위아래 x3_5), **쌍과 쌍 사이에만 묶음 간격 x4 를 더한다** — 상태 행이 어느 금액 행에 딸린 것인지 보이게 | `--seed-dimension-x4` · `--seed-dimension-x3_5` | `law:근접의 법칙` · C1 |
| LQ-039 | completion-review 문제 접수 시트 `issue-reasons` | 라디오 행 높이 40 · 행 사이 x1 (§2 「선택 행 x14」 예외에 기록) | `--seed-dimension-x10` · `--seed-dimension-x1` | `ui-detail:M` · C2 |
| LQ-056 | order-detail 머리글 6상태 | ui-41(제목 + 보조 + 셋째 줄 합쳐 3줄 이내, 360 · 390)을 `unassigned-24h` · `in-progress` · `measuring` · `production` · `payment-pending` · `confirm-pending` 에도. **「할 일 없음」류 보조 문장은 머리글에서 빼 첫 카드 안 `t4` `fg-neutral-muted` 한 줄**(default · measure-scheduled 의 `master-call-note` 방식). 문구 이동 · 단축 = ux-writer | `--seed-font-size-t4` · `--seed-color-fg-neutral-muted` | `law:선택적 주의` · `ui-41` · C1 |

### 30.2 사용자 결정 (2026-11-24)
| LQ | 결정 | 정리한 곳 |
|---|---|---|
| LQ-063 | 하단 탭 숫자 배지 = **주황 유지**(`bg-brand-solid` · 흰 숫자 4.55:1, §20.21.4). critical(빨강) 폐기 | §16.1 · seed-map `tab-badge` |
| LQ-064 | 진행 표시 「지금 단계」 이름 = **그린**(`fg-positive-contrast`). 「= 브랜드(주황)」 폐기 | §29.2 · 96행 · custom-registry `StageProgress` · `StepProgress` |
| LQ-065 | 카드 제목 등급(§29.1 t8/t6) 적용 범위(결제 · 견적 화면 카드 제목이 대상인지) — **이번 범위 밖, 기록만**. 화면 전체 위계 개편이라 별도 라운드. §3 「t7 은 이 규칙이 닿지 않는 화면」 문구는 그대로 둔다 | — |
| LQ-066 | 재방문 일정 타일 높이(§20.17 「사용자 확인 대기」) — **보류** | — |
| LQ-067 | 위험 확인창 버튼 순서 — **유지**(§7 세로 쌓기: 위 [취소] · 아래 위험 버튼) | — |

### 30.3 빌더 · ux-writer 인계
- **prototype-builder**: 위 30.1 의 LQ-004 · 012 · 017 · 023 · 029 · 038 · 039 · 056, 30.2 의 LQ-063(코드는 이미 주황 — 바뀔 것 없음, 확인만) · LQ-064(`StageProgress.css` · `StepProgress.css` 의 현재 단계 이름 `fg-brand-contrast` → `fg-positive-contrast`). `ProgressCircle` 은 `tone="brand"` 를 쓰지 않고 부품 범위 CSS 변수로 range · track 을 덮는다(§20.21.7-9 와 같은 방식, 버튼 안 `tone inherit` 은 건드리지 않음). 측정은 `measure` 로(수치 증거).
- **ux-writer**(이 에이전트는 content.json 을 쓰지 않는다): LQ-014 보증금 시트 금액 · 날짜 키 나누기(라벨 / 값) · LQ-056 order-detail 6상태 머리글 문구 단축 · 보조 문장의 첫 카드 안 이동(키 이동).
- G3 재승인 때 보이는 변경: design-rules(§2 · §6 mo-09 · §16.1 · §16.6 · §18 · §20.2 · §20.5 · §20.21.7 · §29.2 · 740 · 877 · §30) · seed-map · custom-registry · visual-spec.
