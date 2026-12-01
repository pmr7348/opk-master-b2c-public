---
status: draft
seedVersion: 2.6.1
---
# 디자인 규칙 (SSOT)

> **B안(토스 소프트 카드) 기준 정리본 (status: draft)** — 사용자가 B안을 선택했다(`direction.md` 선택: B). 이 문서는 B 기준이고, A안(토스 플랫) 전용 값(굵은 연회색 구분 띠 · 세로 체크 타임라인 · 구분선 행 · 알약 칩 · 56 행 썸네일 · 화면 전체 흰 바탕)은 모두 뺐다. 시안 검수 회차 3 미해결 Minor 5건(pv-13~17)은 시안 코드가 아니라 이 규칙(§3 · §14)과 visual-spec 에 반영했다 — P4 에서 지킨다. 화면 구조(screens.json) · 문구 · 동작은 그대로다. 토스 브랜드(파랑 · 로고 · 아이콘)는 쓰지 않고 색은 진녹만 쓴다.
> 근거 태그: `prd` · `ref:앱명` · `pyramid-N` · `ui-detail:룰ID` · `ds-spec` · `custom-spec` · `llm-inferred`. 토큰은 `seed-inventory.md` 에 있는 이름만 쓴다.
> 확정(`status: confirmed`)은 사용자가 `/approve G3` 로만 한다.
> **최종 검수 4라운드 뒤 이월 Minor 반영본 (status: draft — G3 재승인 필요)**: 예외 화면 큰 제목(§1 · §7, rv-37) · 안내 톤 정리(§4 · §7, rv-44) · 다이얼로그 버튼 배치(§7, rv-47) · 부가세 배지 outline · 가격 안내 위치 · 견적 옵션 미리보기 없음(§1 · §4) · 기사님 아바타 사진(§9 · §15). 화면 구조 · 문구 · 동작은 그대로다.

## 0. 브랜드 테마

| 규칙 | 값 | 근거 |
|---|---|---|
| SEED 브랜드 토큰을 OPK 진녹으로 덮는다. 이름은 그대로, 값만 프로젝트 CSS 한 곳에서 덮는다 | `--seed-color-bg-brand-solid` · `--seed-color-fg-brand` · `--seed-color-bg-brand-weak` · `--seed-color-stroke-brand-weak` (값 표는 seed-inventory.md) | `prd` §9 |
| 오렌지(SEED 기본 브랜드)는 화면 어디에도 쓰지 않는다 | — | `prd` §9 |
| 브랜드 색은 진녹 #2B8024 하나만 쓴다. 밝은 녹색 #53B548 은 쓰지 않고 Custom 토큰으로도 등록하지 않는다 (사용자 결정) | — | `prd` §9 · 사용자 결정 |

## 1. 레이아웃

| 규칙 | 값 | 근거 |
|---|---|---|
| 기준 화면은 mobile 390×844 하나뿐이다. 지원 폭 범위와 폭별 값은 §13 「반응형 범위」가 정한다 (360~430 유동 · 430 초과는 콘텐츠 최대 폭 480 가운데) | — (`config` 의 `layout` 고정 치수 없음) | `prd` §2 · screens.json `viewport` |
| **화면 바탕 = 연회색, 섹션 = 흰 둥근 카드(선 없음)**. 바탕 `--seed-color-bg-layer-basement`, 카드 면 `--seed-color-bg-layer-default`, 카드 모서리 `--seed-radius-r6` | `--seed-color-bg-layer-basement` · `--seed-color-bg-layer-default` · `--seed-radius-r6` | `ref:toss` 052 034 · 사용자 결정(B) |
| 좌우 여백은 세 가지뿐이고 화면 최상위 컨테이너와 카드가 각자 한 번만 선언한다: 카드 바깥 `--seed-dimension-x4` · 카드 안쪽 좌우 `--seed-dimension-x5` · 상단 가운데 블록 · 질문 머리글 좌우 `--seed-dimension-x6`. 카드 안의 모든 요소는 같은 왼쪽 시작선에서 시작한다 | `--seed-dimension-x4` · `--seed-dimension-x5` · `--seed-dimension-x6` | `ui-detail:C` · `ui-detail:D` · visual-spec uncataloged |
| 화면 폭을 채우는 요소는 하단 행동 영역뿐이다 (콘텐츠 폭 안에서 전체 폭, 480 초과에서는 콘텐츠와 같은 폭) | — | `ui-detail:D` |
| 화면 뼈대 = 앱 바(높이 `--seed-dimension-x14` · **뒤로 가기만, 가운데 제목 없음** · 바탕과 같은 연회색) → 상단 블록(가운데 정렬) → 카드 묶음 → 하단 행동 영역(주 버튼이 있는 화면) | `--seed-dimension-x14` · `--seed-color-bg-layer-basement` | `ref:toss` 052 · 사용자 결정(B) |
| 하단 고정 요소는 안전 영역을 포함하고 본문 끝이 가려지지 않게 본문 아래 여백을 둔다 | `--seed-dimension-spacing-y-screen-bottom` | `ds-spec` |
| **정보 순서(주문 상세)**: **상태 머리글**(가운데 — 아이콘 타일 → 배지 → 큰 제목 → 보조 한 줄 → 기한 · 결과 한 줄) → 예외 배너(해당 시) → 카드[진행 상황] → 카드[담당 기사님] → 카드[일정 2×2 칸] → 카드[의뢰 내용] → 카드[결제 내역] → 카드[고객센터 문의 · 주문 취소 두 행] → 주문번호(가운데) → 하단 행동 영역(주 버튼). 상태 머리글은 항상 가장 위, 주 버튼은 머리글 안이 아니라 화면 아래. 상태에 없는 카드는 빼고 순서는 유지한다 | — | `prd` §4 · `ref:toss` 052 · 041 |
| **정보 순서(견적 결제)**: 상단 가운데 한 블록(`총 결제 금액` 라벨 + Badge(부가세 포함) → **큰 총액** → 견적 기한 알약 → 견적 도착일 · 기한 후 결과 한 줄) → 카드[실측 결과] → 카드[추천 제품 · 옵션] → 카드[금액 내역] → 카드[환불 안내 + 동의] → [이번엔 진행하지 않을게요] 텍스트 버튼 → 하단 고정 결제 바. 돈 · 환불 이야기는 결제 버튼 바로 위 | — | `prd` §4 §9 · ux-04 · 사용자 결정 |
| 견적 맨 위 큰 총액은 카드 없이 연회색 바탕 위 가운데에 둔다. 라벨 `총 결제 금액` + `Badge`(부가세 포함) 한 줄 → 아래 금액 `t13` 굵게. 이 숫자가 화면에서 유일하게 큰 숫자다. 만료(`expired`) 상태에서는 표시하지 않는다 | `--seed-font-size-t13` · `--seed-font-weight-bold` | `ui-detail:I` · `ref:toss` 052 · 사용자 결정 |
| 견적 기한 안내는 큰 총액 바로 아래 같은 가운데 블록에 둔다: SEED `Badge`(tone warning · variant weak · size large + 시계 아이콘) 하나 + 아래 안내 한 줄(견적 도착일 · 기한이 지나면 생기는 일, `t4` 보조색, 가운데). 상단 정렬을 가운데 하나로 통일하고 카드는 그 아래에서 시작한다 (pv-07) | `--seed-color-bg-warning-weak` · `--seed-color-fg-warning-contrast` · `--seed-font-size-t4` | `ui-detail:D` · `ui-detail:I` · pv-07 |
| **질문형 화면(실측 의뢰)**: 앱 바 → 6칸 진행 막대(`QuestionProgress`, 좌우 `--seed-dimension-x4`) → **가운데 정렬 머리글**(`6단계 중 1단계` `t5` 굵게 진녹 → **굵은 큰 질문 `t10`, 한 화면 한 질문**) → 선택지 → 하단 행동 영역. 선택지는 카드로 한 번 더 감싸지 않고 바탕 위에 흰 타일로 직접 둔다 | `--seed-font-size-t10` · `--seed-font-size-t5` · `--seed-color-fg-brand-contrast` | `ref:toss` 037 042 · `ref:imbank` ux-07 · 사용자 결정(B) |
| **정보 순서(실측비 결제 `measure-payment`)**: 앱 바 → 결제 제한 시간 경고(`auto-cancel-timer`, Callout warning, 카드 바깥 여백) → 카드[의뢰 요약 **한 줄**(`request-summary`) · 실측비(`fee-amount`) · 실측비에 포함된 것(`fee-included`)] → 취소 규칙 카드(`cancel-rule`, 흰 카드 안 본문 글자) → 하단 고정 결제 바. 이 화면의 목적(취소 규칙 · 제한 시간)이 첫 화면 안에 보여야 한다 — 390×844 에서 취소 규칙 카드 아래 끝이 결제 바 윗선보다 위(측정은 빌더 `measure`, 안 들어오면 값을 더 넣지 않고 보고). 돈 · 환불 이야기(실측비 · 취소 규칙)는 결제 바 바로 위. 의뢰 요약은 값만 가운데점(·)으로 이은 한 줄(`Text` `--seed-font-size-t4` · `--seed-color-fg-neutral-muted`, 최대 2줄). 새 라벨 문구는 ux-writer 에 요청 | `--seed-font-size-t4` | `prd` §9 · `law:선택적 주의` · `pyramid-4` · 수정 rv-06 |
| **정보 순서(완료 확인 `completion-review`)**: 앱 바 → 자동 완료 안내(Callout) → 카드[시공 전 · 후 사진 비교] → 카드[체크리스트 + 같은 크기 두 버튼] (§8 예외, 두 버튼은 체크리스트 바로 아래 같은 카드 안에 세로로 쌓는다 — 흰 면 위라 `neutralOutline` 모양이 보인다). 후기 작성(`review`): 카드[별점 + 단계 라벨] → 카드[혜택 태그 3열 타일] → 카드[후기 글 · 사진] → 동의 행(회색 면 안 `Checkbox`) → 하단 행동 영역([후기 등록] · 보조 [나중에 쓸게요]) | — | `prd` §4 §6 · screens.json |
| **하단 행동 영역** — 화면 아래 고정(`position: sticky; bottom: 0`) 묶음. 면 `--seed-color-bg-layer-default` + **위 모서리만 `--seed-radius-r6`** · 위 구분선 없음 · 안쪽 좌우 `--seed-dimension-x5` · 위 `--seed-dimension-x4` · 아래 `--seed-dimension-x4` + 안전 영역(`--seed-dimension-spacing-y-screen-bottom`). 안에 주 버튼 1개(전체 폭) + 필요하면 아래 보조 버튼 1개. 담는 화면: 질문형 화면 전 상태 · `completion-review.review` · 모든 오류 · 만료 화면 · `measure-payment.error` · order-detail 의 모든 주 버튼(`view-quote` · `pay-measure-fee` · `call-master` · `start-completion-check` · `change-date`, 보조 `request-refund` 는 `neutralWeak`). 결제 바(PayBar)가 있는 화면은 PayBar 가 이 역할을 한다. 비활성 주 버튼이 연회색 바탕 위에 직접 놓이지 않게 하는 규칙이다(§4). 새 Custom 이 아니라 SEED `Box` 조합이다 | `--seed-color-bg-layer-default` · `--seed-radius-r6` · `--seed-dimension-x5` · `--seed-dimension-x4` | `ui-detail:L` · `law:피츠의 법칙` · `ref:toss` · 수정 rv-02 · rv-08 · rv-23 |
| **예외 화면 구성 (rv-37)** — 대상 7상태: `measure-request.error` · `measure-request.out-of-area` · `measure-payment.error` · `order-detail.error` · `quote-checkout.error` · `quote-checkout.expired` · `completion-review.error`. 순서: 앱 바 → **예외 머리글**(`exception-header`, 가운데 `VStack` — 3D 아이콘 타일(order-detail 상태 머리글과 같은 `--seed-dimension-x16` · `--seed-radius-r5`, 크기 · 모양 변경 없음) → **큰 제목 `t10` 굵게**(`exception-title`, 무슨 일 한 문장, `text-wrap: balance` · 두 줄까지)) → **카드 바깥 `Callout`**(오류 `critical` · 만료 · 지역 밖 `warning`, **할 일 안내만** 담는다 — 무슨 일은 제목이 말하므로 Callout 안에 되풀이하지 않는다) → 하단 행동 영역(주 버튼). 머리글 요소 사이 `--seed-dimension-x3`, 머리글 아래 Callout 까지 `--seed-dimension-x5`. 배지 · 기한 한 줄은 두지 않는다(상태 머리글과 달리 예외라 단순). 예외: `quote-checkout.pay-error` 는 큰 총액 `t13` 이 1순위인 본문 화면이라 큰 제목을 더하지 않고 `Callout critical` 을 맨 위에 둔다(이중 강조 방지, `ui-detail:H`). 새 Custom 아님 — SEED `VStack` + `Box` + `Text` | `--seed-font-size-t10` · `--seed-font-weight-bold` · `--seed-dimension-x16` · `--seed-radius-r5` · `--seed-dimension-x3` · `--seed-dimension-x5` | `ui-detail:A` · `ui-detail:M` · `ref:toss` · 수정 rv-37 |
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
| 터치 영역: 누르는 모든 요소 높이는 `--seed-dimension-x10` 이상. 주 버튼은 `ActionButton size="large"`, 보조 버튼은 `medium` 이상(글자 라벨 필수 — 아이콘만 있는 연락 버튼 금지), 선택 행 · 타일(옵션) 높이 `--seed-dimension-x14` | `--seed-dimension-x10` · `--seed-dimension-x14` | `ds-spec` · `ui-detail:F` |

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
| 상태 · 날짜에만 강조 색을 쓴다. 현재 단계 · 완료 = 브랜드, 기한 임박 = 경고(면 `--seed-color-bg-warning-weak` + 글자 `--seed-color-fg-warning-contrast`), 실패 = 위험 | `--seed-color-fg-brand-contrast` · `--seed-color-bg-warning-weak` · `--seed-color-fg-warning-contrast` · `--seed-color-fg-critical` | vis-04 |
| 차감 금액은 진녹 + `−` + 라벨을 함께 (색만으로 구분하지 않는다) | `--seed-color-fg-brand-contrast` | vis-03 · `ref:baemin` |
| 환불 · 취소 규칙 같은 돈 안내는 **흰 카드 안 본문 글자**(`t5`, 본문색: 제목 + 한두 줄)로 쓴다. 안내 박스(Callout)는 기한 · 오류 · 자동 완료 안내처럼 카드 바깥 알림에만 쓴다 | `--seed-color-fg-neutral` · `--seed-color-bg-neutral-weak` | `prd` §9 · `ref:toss` 052 |
| **안내 톤 (rv-44)**: 앱의 강조 색은 진녹 · 경고 · 위험뿐이다. `Callout`/`Badge` 의 `informative`(파랑) · `positive` · `magic` 톤은 쓰지 않는다. 카드 바깥 알림 `Callout` = 오류 `critical` · 기한 · 자동 완료 · 지역 밖 `warning`. 결과 안내(예: 시공 사진이 없어요)처럼 경고도 오류도 아닌 알림은 Callout 이 아니라 **흰 카드 안 본문**(제목 `t7` 굵게 + 본문 `t5` 보조색)으로 쓴다. 연한 회색 `neutral` 면(`bg-neutral-weak`)은 연회색 바탕과 같은 값이라 카드 바깥에서는 보이지 않으므로, 중립 Callout 은 흰 카드 안에서만 쓴다 | `--seed-color-fg-neutral-muted` · `--seed-color-bg-layer-default` · `--seed-font-size-t7` · `--seed-font-size-t5` | `ui-detail:H` · `usability:일반화 가능성` · 수정 rv-44 |
| **부가세 배지**(견적 큰 총액 옆, `total-hero-vat-badge`): SEED `Badge` `tone="neutral"` · **`variant="outline"`** · `size="medium"` — `weak` 는 면이 바탕과 같은 값이라 보이지 않는다. 정보 표시라 눌림 표현 없음 | `--seed-color-stroke-neutral-weak` · `--seed-color-fg-neutral-muted` | `ui-detail:H` · 수정 rv-07 |
| **비활성 주 버튼 (모든 바탕 공통)**: 면 `--seed-color-bg-disabled` + **1px 안쪽 선 `--seed-color-stroke-neutral-weak`**(크기는 늘리지 않는다) + 글자 `--seed-color-fg-neutral-subtle`. 위치 · 크기는 활성과 같음. 이유: `bg-disabled` 와 `bg-layer-basement` 는 같은 값(gray-200)이라 면만으로는 연회색 바탕 위에서 모양이 사라진다. 그래서 (1) 선으로 버튼 모양을 보이고 (2) 글자를 한 단계 진하게 하고 (3) 바탕 위에 직접 놓지 않고 §1 `하단 행동 영역`(흰 면)에 담는다. 같은 행동 · 같은 비활성 상태는 시트 안이든 화면 아래든 같은 모양이다 | `--seed-color-bg-disabled` · `--seed-color-stroke-neutral-weak` · `--seed-color-fg-neutral-subtle` | `ui-detail:L` · vis-06 · 수정 rv-02 · rv-22 |
| 비활성 주 버튼과 같은 자리의 고스트 보조 버튼(후기 [나중에 쓸게요])은 글자 `--seed-color-fg-neutral-subtle`(비활성 글자와 같은 값) · 크기 `medium` 으로 둬 주 행동보다 먼저 보이지 않게 한다 | `--seed-color-fg-neutral-subtle` | `ui-detail:F` · 수정 rv-02 |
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

## 6. 모션

| 규칙 | 토큰 | 근거 |
|---|---|---|
| 눌림 · 색 전환은 SEED 기본 모션을 쓰고 따로 만들지 않는다 | `--seed-duration-pressed-scale` · `--seed-duration-color-transition` | `ds-spec` |
| 시트 · 다이얼로그 열림은 SEED `BottomSheet` · `Dialog` 기본값 | `--seed-duration-d3` | `ds-spec` |
| 사용자가 모션 줄이기를 켜면 전환을 줄이는 SEED 기본 동작을 따른다 | — | `ds-spec` |

## 7. 상태 표현

| 상태 | 표현 | 근거 |
|---|---|---|
| loading | 자리를 지키는 `Skeleton`(카드 모양 `--seed-radius-r6` · 금액 줄 모양) + 한 줄 설명. 누를 행동이 없으면 버튼을 두지 않는다. 결제 처리 중은 `ProgressCircle` + 문구, 버튼 잠금 | screens.json · `ui-detail:E` |
| error | **예외 머리글**(§1 `예외 화면 구성`: 3D 아이콘 → 큰 제목 `t10` = 무슨 일) + `Callout tone="critical"` 안 **할 일 한 줄**(무슨 일을 되풀이하지 않는다). 주 버튼 `다시 시도` 1개는 **화면 아래 `하단 행동 영역`**(§1)에 둔다 — 오류 · 만료 · 지역 밖 · 결제 실패 화면의 주 버튼 자리는 모두 같다. 입력값은 유지. 결제 실패(`pay-error`)는 큰 총액 화면 맨 위 `Callout critical`(예외: 큰 제목 없음) | `prd` §9 · ux-13 · 수정 rv-23 · rv-37 |
| empty | 이번 범위에서 빈 상태를 만들지 않는다 (screens.json 에서 `required: false`). 사진 칸이 비면 점선 + `+` 타일. 시공 사진이 없는 결과(`completion-review.no-photos`)는 흰 카드 안 제목 + 본문(§4 안내 톤) | vis-07 · 수정 rv-44 |
| 기한 · 남은 기간 · 놓치면 생기는 일 | order-detail: 상태 머리글의 기한 한 줄(`fg-warning`) + 2×2 일정 칸의 기한 칸(경고 면). quote-checkout: 큰 총액 아래 기한 알약 + 안내 한 줄. completion-review: 맨 위 `Callout tone="warning"` 에 세 가지를 함께. 기한 남은 기간 글자는 3순위 보조색으로 두지 않는다 | ux-04 · `ui-detail:A` |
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

- SEED 조합으로 되는 것은 SEED 로 만든다. 아래 **8개**만 Custom 이고 `custom-registry.json` 에 명세가 있다: `StepProgress` · `MasterCard` · `AmountRows` · `PayBar` · `QuestionProgress` · `PhotoCompare` · `StarRating` · `SelectTile`. 등록되지 않은 Custom 은 구현하지 않는다. `StatusCard` 는 폐기 — 상태 머리글(`status-header`)은 SEED `VStack` + `Box`(아이콘 타일) + `Badge` + `Text` 조합이다.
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
| 도어 종류 아이콘 | 88(큰 타일) · 56(모르겠어요 칸) 고정 크기 — 줄지 않는다 | 같음 | 같음 | 같음 |

| 규칙 | 근거 |
|---|---|
| 레이아웃은 360~430px 폭에서 **넘침 · 가로 스크롤 · 한 글자 꺾임 · 찌그러짐 없이** 유지한다. 폭은 고정값이 아니라 유동(`100%` · `1fr`)으로 두고, 큰 숫자 · 큰 제목은 SEED 유동 글자 크기와 `max-width: 100%` · `text-wrap: balance` 로 폭에 맞춰 줄인다. 한국어는 `word-break: keep-all` | `ui-detail:G` · `prd` §2 · 사용자 결정 |
| 줄바꿈이 구분 기호(› · 가운뎃점 · 괄호)에서 나지 않게 한다 — 묶음 단위로 끊거나 보조 줄로 뗀다 | `ui-detail:G` (pv-09 · pv-10 · pv-11) |
| 확인 방법: 구현 시 360 · 390 · 430 · (480 초과 한 폭)에서 `scrollWidth ≤ 창 폭`, 화면 밖으로 나간 요소 0 | `usability:견고성` |

## 14. 시각 요소 — 3D 아이콘 (measure-request 도어 종류)

| 규칙 | 값 | 근거 |
|---|---|---|
| 도어 종류 선택지(8종 + 모르겠어요)에 3D 도어 아이콘 9종을 쓴다. 출처 `public/assets/3d-blender/door-types/` (256px 투명 PNG, Blender 제작, 사용자 3D 레퍼런스 스타일). 시안 사본 `src/preview/assets/door/` 는 쓰지 않는다 | — | 사용자 요청 |
| 선택지 순서 = content.json `option.door-type.*` 키 순서: perfect-sliding · two-sliding(=`double-sliding.png`) · double-sliding(=`bi-parting-sliding.png`) · pocket · hanger(=`hanger-hidden.png`) · folding · pivot(=`center-pivot.png`) · swing, 마지막 `모르겠어요` = **`public/assets/3d-blender/door-types/unknown.png`** | — | content.json · 사용자 요청 |
| **`모르겠어요` 아이콘 (pv-13)**: `unknown.png` 는 코디네이터가 다시 렌더링해 교체한 최종 파일이다(도어 프레임 + 진녹 물음표, 다른 8종과 같은 프레이밍 · 같은 재질). 구현은 이 파일을 그대로 쓰고, 카드 면 · 테두리 · 그림자를 덧대거나 다른 아이콘으로 바꾸지 않는다. 몸체 아래 끝(바닥)은 다른 8종과 같은 선(여백 3.9%)이고, 프레임이 낮은 비율이라 위 여백이 더 큰 것은 정상이다 | `public/assets/3d-blender/door-types/unknown.png` | `ui-detail:L` · pv-13 |
| 투명 배경 PNG 만 쓴다. 아이콘에 면 · 테두리 · 그림자를 덧대지 않는다 (선택 상태는 타일의 면 색으로) | — | `ui-detail:H` |
| 크기 단계는 둘: **88**(2열 큰 타일 위쪽) · **56**(`모르겠어요` 전체 폭 칸). 정사각 · `object-fit: contain` · 장식이므로 `alt=""`. 라디오는 모든 칸에서 오른쪽 위 같은 자리 | `--seed-dimension-x14`(56 근사) | `ui-detail:D` |
| **아이콘 왼쪽 맞춤 (pv-16)**: 아이콘 상자가 아니라 **그림 몸체(불투명 픽셀)의 왼쪽 끝**을 제목 왼쪽 선(= 타일 안쪽 좌 `--seed-dimension-x4`)에 맞춘다. PNG 마다 몸체 왼쪽 투명 여백이 달라(8.2%~18.8%) 한 값(`-x1`)으로는 맞지 않으므로 파일별로 `margin-left: -{여백 px}` 를 준다. 값은 PNG 알파(투명도>16)를 측정한 값이며 PNG 를 바꾸면 다시 측정한다(눈대중 금지). 타일은 `overflow: visible` 로 두고 아이콘 상자 왼쪽이 타일 왼쪽보다 1px 이상 나가지 않게 한다. 보정은 2px 이내 오차까지 허용 | — (측정값, visual-spec uncataloged) | `ui-detail:D` · pv-16 |
| 위 보정값 (256 원본 몸체 왼쪽 여백 → 88 크기 환산 px): `bi-parting-sliding` 48 → 16.5 · `center-pivot` 39 → 13.4 · `double-sliding` 47 → 16.2 · `folding` 47 → 16.2 · `hanger-hidden` 21 → 7.2 · `perfect-sliding` 47 → 16.2 · `pocket` 29 → 9.9 · `swing` 45 → 15.5 · `unknown` 47 → 16.2 (56 크기 칸에서는 47 → 10.3). 측정 2026-11-05, `unknown.png` 교체본 포함 | — | pv-16 |
| **설명이 없는 칸의 세로 정렬 (pv-14)**: 제목 아래 설명이 없는 칸(`모르겠어요` 전체 폭 칸 등 가로 배치 칸)은 제목을 아이콘 · 라디오와 같은 세로 가운데에 둔다. 제목이 위쪽에 붙어 아이콘과 따로 뜨지 않게 한다 (A안 행은 폐기됐지만 가로 배치 칸에 일반 규칙으로 남긴다) | — | `ui-detail:D` · `law:근접의 법칙` · pv-14 |
| **보충 줄이 없는 타일 (pv-15)**: 제목의 괄호 보충(예 `(3~6연동)`)은 제목 아래 보조 줄 `t4` 보조색으로 뗀다(pv-11). 보충이 없는 타일(양개 슬라이딩 · 포켓 · 폴딩)은 **빈 줄을 두지 않고** 설명을 제목 바로 아래 붙이며, 타일 내용은 위쪽 정렬이다. 같은 줄 두 칸의 설명 시작선을 맞추려고 빈 자리를 만들지 않는다 — 제목 · 설명 묶음이 먼저다 | `--seed-font-size-t4` · `--seed-color-fg-neutral-muted` · `--seed-dimension-x0_5` | `ui-detail:B` · `ui-detail:G` · `law:근접의 법칙` · pv-11 · pv-15 |
| SEED 매핑: `ImageFrame`(ratio 1:1, src 위 파일) 안에 `SelectTile` 이 담는다 (seed-map `door-type-icon` · `option-tiles` · `dont-know`). `SelectTile` 만 Custom(등록부) | — | SEED 우선 |
| 동의 체크박스는 SEED `Checkbox` + `Checkbox.Indicator checked={<svg>}` — 상자 안 가운데에 놓이는 아이콘으로 | — | pv-12 |

## 15. 사진 — 기사님 프로필 (MasterCard 아바타, 사용자 결정)

| 규칙 | 값 | 근거 |
|---|---|---|
| 기사님 카드(`MasterCard`)의 아바타는 이니셜 원이 아니라 **프로필 사진**이다. 지금 사진은 가안(Unsplash 사진)이고 실제 기사님 프로필이 생기면 사진 주소만 바꾼다(규칙 변경 없음). 가안 사진의 출처는 빌더가 `asset-manifest.md` 에 적는다 | — | 사용자 결정 |
| 부품: SEED `Avatar`(`Avatar.Root` · `Avatar.Image` · `Avatar.Fallback`). 크기 **48**(`Avatar size=48`) 한 가지, 모든 상태 같은 크기. 모양 **원**(SEED Avatar 기본 · `--seed-radius-full`). 사진은 정사각 · `object-fit: cover`, 얼굴이 가운데에 오게 잘라 쓴다. 이름 줄과 간격 `--seed-dimension-x4` | `--seed-radius-full` · `--seed-dimension-x4` | `ds-spec` · `custom-spec` |
| 대체 텍스트: 의미 있는 사진이라 `alt` 를 둔다 — 문구 키 `common.order.master.avatar-alt`(예: `{name} 기사님 프로필 사진`). 이름이 바로 옆에 있어도 `alt=""` 로 두지 않는다(코드 속 한글 직접 쓰기 금지, content 키 사용) | — | `usability:접근성` · `writing:원칙8` |
| 사진이 없거나 못 불러올 때: `Avatar.Fallback` 으로 **이니셜 원**(이름 첫 글자)으로 돌아간다. 같은 48 원이라 줄 높이 · 이름 위치가 변하지 않는다. 면 · 글자는 SEED Avatar 기본값 | — | `custom-spec` |
