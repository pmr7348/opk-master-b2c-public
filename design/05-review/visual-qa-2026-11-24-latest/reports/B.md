<!-- ui-visual-reviewer 원문 보고 · 최신판(ac6a4d8) 묶음 B · 배정 2026-11-24T15:07:40+09:00 · 수신 약 15:23 · 코디네이터가 그대로 옮김 -->
## 묶음 B 최신판 시각 검수
전체 인상: 흐리게 봐도 세 화면 모두 목적은 바로 보입니다. measure-request는 큰 질문과 3D 선택 타일, measure-payment는 기한 Callout과 실측비 카드, quote-checkout은 큰 총액이 먼저 보이고, 주황 주 버튼은 하단에 하나뿐입니다. 걸리는 것은 다섯 가지입니다. 비활성 주 버튼 글자가 거의 보이지 않습니다. 고른 라디오에 안쪽 점이 없어 채운 원으로만 보입니다. 처리 중 원과 로딩 뼈대가 회색 바탕에 묻힙니다. 로딩 뼈대가 실제 배치와 다릅니다. 토스트만 다른 글꼴로 그려집니다.
연 파일 수: 390 57장 / 360 17장
판정: 수정 필수 0 / 수정 권장 9 / 해당 없음 1 / 확인 필요 1 · 예전 지적 점검 11건(그대로 8 · 해결 3 · 해당 없음 0)
(새 지적 기준 건수입니다. 예전 지적 중 그대로 남은 수정 필수 3건(VQ-001·003·004)은 점검표에 있습니다.)

### 예전 지적 점검
| VQ | 예전 요지 | 최신판 | 근거(파일 · 측정) |
|---|---|---|---|
| VQ-001 | 토스트만 Times New Roman | 그대로 있음 | measure-request--out-of-area--open-alert-toast(390·360). `open-alert-toast`(seed-snackbar__root·message)의 font-family는 "Times New Roman"입니다. 포털 쪽에 글꼴이 상속되지 않습니다. |
| VQ-002 | 「부족 −금액」 빨강 3.76:1 | 이미 해결됨 | `.ar__row--shortfall`은 rgb(190,18,60)=#be123c입니다(brand.css §20.21.2가 fg-critical 값을 바꿈). 흰 바탕 6.29:1(contrast.py)로 통과합니다. measure-payment·quote-checkout wallet-insufficient 둘 다 확인했습니다. |
| VQ-003 | 비활성 주 버튼 글자가 SEED에 덮임 | 그대로 있음 | `next-step`·`pay-disabled`·sms/약관/이름 시트·「진행하지 않고 종료」의 글자가 rgb(209,211,216)=`fg-disabled`이고 bg-disabled 위 1.36:1입니다. `src/styles/app.css:576` 규칙과 SEED `recipes/action-button.css:93`의 선택자 우선순위가 같아 뒤에 오는 SEED가 이깁니다. 1px 선은 적용됩니다. measure-request 모든 질문 단계, measure-payment 시트 4종, quote-checkout default·recalculating·wallet-insufficient·decline 시트에서 같습니다. |
| VQ-004 | 라디오 ItemIndicator 누락 | 그대로 있음 | `.seed-radiomark__root` 자식 0개, 고른 상태 = 점 없는 채운 원(#2a7f3a). 결제 수단 시트(`src/screens/_common/pay.tsx:71`) · SelectTile 전부(`src/components/custom/SelectTile/SelectTile.tsx:43` — door-picked 양개 · door-fit-hard 대안) · 거절 사유 시트(`quote-checkout/index.tsx:576`) |
| VQ-019 | 동의 행 「필수」 weak 배지가 사라짐 | 그대로 있음 | 배지 루트 bg rgb(243,244,245)와 `.consent` bg rgb(243,244,245)가 같아 1.00:1입니다. quote-checkout default·recalculating에서 같습니다. |
| VQ-020 | 기한이 Callout·알약·안내 세 곳에 반복 | 이미 해결됨 | Callout 설명이 「충전하면 바로 결제할 수 있어요」로 바뀌어 기한이 빠졌습니다(390·360 캡처). |
| VQ-021 | 기존 회원 휴대폰 시트에 빈 띠 | 그대로 있음 | 본문 끝 y690, 푸터 y748, 버튼 y760으로 빈 띠 58·입력칸→버튼 70입니다(390). 원인은 `src/styles/auth.css:222` `.sheet-opk--auth { min-height: calc(x16*5.5) }`입니다. design-rules 549행 pv-37은 이 최소 높이를 **login-start 위 시트**에만 정했는데 measure-payment 시트에도 걸립니다. account-linked-sheet도 윗변이 y492로 같고 본문 아래가 약 85px 빕니다. 제안은 최소 높이를 login-start 화면 범위로 한정하는 것입니다(설계 변경 없음, 규칙 문면대로). |
| VQ-047 | placeholder 옅음 (해당 없음) | 그대로 있음 | `fg-placeholder` #b0b3ba는 흰 바탕 2.10:1입니다. 사용자 결정(안 고침)을 유지합니다. |
| VQ-048 | 입력칸·체크박스·라디오 테두리 옅음 (해당 없음) | 그대로 있음 | #dcdee3은 흰 바탕 1.35:1입니다. 사용자 결정(안 고침)을 유지합니다. |
| VQ-052 | 결제 카드에서 「결제 수단」 라벨만 t4 (해당 없음) | 그대로 있음 | `.pmrow__label` 14px입니다. 같은 카드의 「희망 일시」·「예상 가격대」도 14px/400이고 「실측비」 `.ar__label`만 16px입니다. 그 사이 §29.2(2026-11-16, §18보다 우선)가 「라벨 = t5 중간 굵기 보조색」으로 정했으므로 이제 규칙 위반으로 볼 수 있습니다. 「해당 없음」 판정을 다시 볼지 결정이 필요합니다. |
| (B-07 캡처) | 겹침 화면이 애니메이션 도중에 찍힘 | 이미 해결됨 | 이번 before 겹침 화면은 화면 크기이고 애니메이션이 끝난 뒤 찍혀 시트가 잘리지 않습니다(로그인·인증 오류·계정 연결 시트 확인). |

### B-01 [수정 권장] [6-2 · 3-2] measure-payment--loading · quote-checkout--paying · quote-checkout--recalculating (폭: 둘 다)
- 위치: 「결제를 처리하고 있어요」 위의 회색 원과 재계산 중 총액 옆의 작은 원입니다. `src/screens/_common/Loading.tsx:41` `Processing`의 `ProgressCircle.Root`(tone 지정 없음, 기본 neutral)와 `src/screens/quote-checkout/index.tsx:242`입니다.
- 문제: 진행 원이 연회색 바탕에 묻혀 돌고 있는지 잘 보이지 않습니다. 트랙은 바탕과 같은 색이라 보이지 않습니다.
- 현재: range `--seed-color-palette-gray-500` #d1d3d8, track gray-200 #f3f4f5(바탕 #f3f4f5) → 제안: `tone="brand"`
- 근거: contrast.py로 range/바탕 1.36:1, 트랙/바탕 1.00:1이고 UI 기준 3:1에 못 미칩니다. brand로 바꾸면 range #c8501a/바탕 4.13:1입니다. VQ-033(masked-call)과 같은 원인입니다.
- 같은 문제 화면: quote-checkout--recalculating(24 크기)
- 적용 범위: 공통입니다. `Processing`은 measure-payment·quote-checkout 두 곳에서 쓰고, `quote-checkout/index.tsx:242`도 고쳐야 합니다.
- SEED 부수 효과: `recipes/progress-circle.css` 29행 기준으로 brand tone은 `--track-color: --seed-color-palette-carrot-200`(#ffe8db, brand.css가 덮지 않는 SEED 기본 당근 팔레트)과 `--range-color: --seed-color-bg-brand-solid`(#c8501a) 두 값만 바꿉니다. 트랙이 SEED 기본 옅은 주황으로 나오는데, §20.21 브랜드 옅은 면 #feefe7과 비슷하지만 같은 값은 아닙니다.
- ⚠ 설계 변경: 아니오

### B-02 [수정 권장] [7-1 · 9-4] measure-request--loading · quote-checkout--loading (폭: 둘 다)
- 위치: 가격대 계산 중·견적 불러오는 중 화면의 뼈대입니다. `src/screens/measure-request/index.tsx:670-679`와 quote-checkout loading 분기의 `Skeleton`입니다.
- 문제: 뼈대가 실제 배치와 달라 불러온 뒤 화면이 크게 튑니다(§20.3 「뼈대 = 실제 배치」).
- 현재:
  - measure-request: 위쪽은 막대 3개로 안내 줄이 1개입니다(실제는 2줄). 카드는 1장, 제목+막대 2개, 높이 248입니다. 실제 estimate는 고른 내용 카드(제목+6행+안내 상자, 높이 354)와 실측비 카드(158) 2장입니다.
  - quote-checkout: 카드 2장(막대 4·3)입니다. 실제는 실측 결과 카드(수치 칸 2개+사진 2장)·제품 옵션·금액 내역·안내·환불 카드 5장입니다.
- 제안: 카드 수·행 수·칸 모양을 실제와 맞춥니다. 수치 칸은 `Skeleton radius="16"`(r4) 2열, 사진은 같은 비율 블록, 금액 행은 `--seed-dimension-x3_5` 간격으로 둡니다. 첫 화면 높이까지만 그려도 됩니다.
- 근거: 측정 결과 measure-request 뼈대 카드는 y200~448, 실제 estimate 카드는 y201~555이고 그 아래 y567~725 카드가 하나 더 있습니다. 뼈대 색은 SEED 기본 그대로입니다. 바탕 위 `rgba(0,0,0,.063)`은 1.15:1, 흰 카드 위 #f3f4f5는 1.10:1로 폭 0이나 바탕과 같은 색은 아닙니다.
- 같은 문제 화면: 없음(VQ-017 대상 목록에 없던 화면)
- 적용 범위: 이 두 화면만
- ⚠ 설계 변경: 아니오

### B-03 [수정 권장] [2-1] measure-request--door-fit-hard (폭: 둘 다)
- 위치: 결과 카드 아래 「비슷한 문은 달 수 있어 보여요」 줄입니다. `src/screens/measure-request/index.tsx:896` `.optlabel.optlabel--first`입니다.
- 문제: 바탕 위 섹션 제목이 카드 바깥 가장자리 x16에서 시작해 위 결과 카드 글자·아래 대안 카드 글자 시작선과 어긋납니다.
- 현재: x=16 → 제안: 좌우 안쪽 `--seed-dimension-x5`(x=36. 카드 바깥 x4 + 안쪽 x5와 같은 선, §29.6 「카드 없는 묶음 제목만 x5 안쪽」)
- 근거: Playwright 측정(390)으로 optlabel x16, `fit-card__note`·대안 카드 테두리 x16, 카드 안 글자 x36입니다.
- 같은 문제 화면: 없음
- 적용 범위: 이 화면만입니다. `.optlabel`은 step-address·quote-checkout 옵션·order-detail 시트·as-request·issue-result에서 카드 안 라벨로 쓰므로 공통 선택자는 고치지 말고 이 줄에만 수정자를 붙입니다.
- ⚠ 설계 변경: 아니오

### B-04 [수정 권장] [7-1 · 4-8] measure-request--step-address (폭: 둘 다)
- 위치: 주소 카드 안 「상세 주소」 라벨과 「주거 형태」 라벨입니다. SEED `Field` 라벨과 `measure-request/index.tsx:536` `.optlabel`입니다.
- 문제: 한 카드 안 같은 역할의 입력 라벨 둘의 글자색이 다릅니다.
- 현재: 상세 주소는 `--seed-color-fg-neutral`, 주거 형태는 `--seed-color-fg-neutral-muted`(둘 다 16px 500) → 제안: 주거 형태도 `--seed-color-fg-neutral`(step-extra의 「현장 사진 추가」·「요청사항」과도 같아짐)
- 근거: Playwright 측정 결과 rgb(26,28,32)와 rgb(85,93,109)입니다.
- 같은 문제 화면: 없음
- 적용 범위: 이 화면만(이 줄에 수정자)
- ⚠ 설계 변경: 아니오

### B-05 [수정 권장] [7-1] measure-request--step-address (폭: 둘 다)
- 위치: 주소 카드 첫 입력칸 「도로명 주소 검색」입니다. `address-search`입니다.
- 문제: 아래 「상세 주소」 칸에는 라벨이 있는데 첫 칸만 라벨 없이 placeholder만 있어 카드 안 칸 모양이 다르고, 위 여백도 다릅니다.
- 현재: 라벨 없음(placeholder #b0b3ba 2.10:1뿐) → 제안: SEED `Field` 라벨(t5 medium `--seed-color-fg-neutral`)을 붙이고, 라벨과 칸 사이 간격은 상세 주소와 같게 합니다.
- 근거: 측정 결과 입력칸 y243이 카드 윗변 y219 바로 아래에 붙습니다. 상세 주소는 라벨 y315 다음 칸 y345입니다.
- 같은 문제 화면: 없음
- 적용 범위: 이 화면만
- ⚠ 설계 변경: 예. content.json에 `measure-request.step-address.address-search-label` 키를 추가해야 합니다(키 추가만, ux-writer).

### B-06 [수정 권장] [2-4 · 7-5] measure-request--door-recommended · door-picked (폭: 360)
- 위치: 도어 종류 2열 타일 둘째 줄 「2연동 슬라이딩」 칸입니다. `SelectTile` `.stile__title`입니다.
- 문제: 360에서 이름이 「2연동 / 슬라이딩」 두 줄이 되어 같은 줄 옆 칸(히든)보다 별칭·설명이 21px 아래로 밀립니다. 이 줄만 타일 높이가 다릅니다(§20.11 「8칸 같은 높이·같은 위치」).
- 현재: 2연동 칸 이름 높이 44 · 별칭 y639, 옆 칸 이름 22 · 별칭 y618이고, 이 줄 타일만 높이 221(다른 줄 200)입니다 → 제안: 폭 360 이하에서 이름 줄 자리를 `min-height: calc(var(--seed-line-height-t5) * 2)`로 모든 칸에 고정합니다(§29.3 단계 이름 칸과 같은 방식). 아니면 ux-writer에게 표시명 단축을 요청합니다.
- 근거: Playwright 측정(360×800)
- 같은 문제 화면: 같은 타일 묶음을 쓰는 default·door-preselected는 이름이 짧아 해당 없음
- 적용 범위: 공통 부품 `SelectTile` choice 레이아웃이지만 실제로 쓰는 곳은 measure-request 도어 종류 질문(door-recommended · door-picked)뿐입니다.
- ⚠ 설계 변경: 아니오(단축이면 content.json 기존 값 변경)

### B-07 [수정 권장] [7-1 · 4-8] measure-request--step-existing (폭: 둘 다)
- 위치: 「있어요」 타일 아래 「철거가 필요해요」 줄입니다. `measure-request/index.tsx:473` `splitAlias` → `.stile__alias`입니다.
- 문제: 보충 설명이 별칭 모양(진한 본문색·중간 굵기)으로 그려집니다. 다른 질문 타일의 설명 줄(보조색·보통 굵기)과 달라 이름의 일부처럼 읽힙니다.
- 현재: 14px 500 `--seed-color-fg-neutral` → 제안: 설명 줄 `.stile__desc`(t4 400 `--seed-color-fg-neutral-muted`)
- 근거: Playwright 측정 결과 rgb(26,28,32)/500입니다. sidewall·width 타일 설명은 rgb(85,93,109)/400입니다.
- 같은 문제 화면: 없음
- 적용 범위: 이 화면만(이 질문에서는 괄호를 별칭으로 나누지 않음)
- ⚠ 설계 변경: 아니오

### B-08 [수정 권장] [1-5 · 2-3] quote-checkout--default--decline-reason-sheet (폭: 360)
- 위치: 시트 제목 「진행하지 않는 이유를 알려 주세요」 오른쪽 끝과 닫기(✕) 버튼 사이입니다. `src/styles/app.css:1180` `.sheet-header [data-testid="sheet-close"]`입니다.
- 문제: 닫기 버튼만 40으로 키우고 제목의 오른쪽 여백(SEED 56px, 28px 버튼 기준)은 그대로라 제목 끝이 버튼에 1.5px 차이로 붙습니다.
- 현재: 제목 오른쪽 끝 302.5, 버튼 왼쪽 304, padding-right 56px → 제안: `.sheet-header .seed-bottom-sheet__title[data-show-close-button]`의 padding-right를 `--seed-dimension-x16`(64 = 버튼 x10 + 오른쪽 x4 + 간격 x2)으로 둡니다. 이 제목은 두 줄이 되고 전역 balance가 고르게 나눕니다.
- 근거: Playwright Range 측정(360×800). 390에서는 간격이 생겨 문제가 없습니다.
- 같은 문제 화면: 지금은 이 시트만 제목이 길어 닿습니다(같은 폭에서 sms 시트 제목 끝은 259).
- 적용 범위: 공통입니다. `SheetHeader`를 쓰는 모든 시트(LoginSheets · kit · quote-checkout · order-detail · completion-review · wallet)에 적용됩니다.
- ⚠ 설계 변경: 아니오

### B-09 [수정 권장] [7-1] measure-payment--wallet-insufficient · quote-checkout--wallet-insufficient (폭: 둘 다)
- 위치: 결제 수단 카드 「지갑」 앞의 초록 고리입니다. `measure-payment/index.tsx:251` · `quote-checkout/index.tsx:318` `.paymethod__radio`(`src/styles/screens.css:994`)입니다.
- 문제: 누를 수 없는 직접 그린 라디오 고리(x1_5 두께 초록 선)라 같은 화면 [변경] 시트 안 SEED 라디오(고른 상태 = 점 없는 채운 원, VQ-004)와 「골랐음」 모양이 서로 다릅니다.
- 현재: 직접 그린 `span`(border x1_5 `--seed-color-stroke-positive-solid`) → 제안: VQ-030과 같이 처리합니다(SEED radiomark 모양 재사용 또는 원 없는 줄). VQ-004를 고친 뒤 SEED 고른 라디오(면 + 흰 점)와 같은 모양으로 맞춥니다.
- 근거: 코드와 캡처. custom-registry에 이 고리는 등록돼 있지 않습니다.
- 같은 문제 화면: as-request.wallet-insufficient(다른 묶음, VQ-030 원래 대상)
- 적용 범위: 공통입니다. `.paymethod__radio`는 as-request · measure-payment · quote-checkout에서 씁니다.
- ⚠ 설계 변경: 아니오(원을 없애기로 하면 VQ-030과 같이 예)

### B-10 [해당 없음] [6-2] measure-request--door-recommended · door-picked (폭: 둘 다)
- 위치: 「양개 슬라이딩」·「포켓」 회색(어려움) 타일의 점선 테두리입니다. `SelectTile.css:208`입니다.
- 관찰: 점선이 흰 바탕에서 거의 보이지 않습니다. 다만 design-rules §24.8 rv-155가 `--seed-color-stroke-neutral-muted` 점선을 정해 두었습니다. 두 번째 신호인 이유 줄(`fg-warning-contrast` #4f3e1f, 흰 바탕 10.29:1)이 뜻을 전하므로 읽기 문제는 없습니다.
- 현재: #00000010 → 흰 바탕 1.15:1 → 제안(규칙을 바꾸기로 하면): `--seed-color-stroke-neutral-weak`(1.35:1, 그래도 3:1 미달)
- 근거: contrast.py
- 적용 범위: 공통 부품 `SelectTile tone=hard`(도어 종류 질문만)
- ⚠ 설계 변경: 바꾼다면 예(design-rules §24.8)

### B-11 [확인 필요] [4-3] 세 화면 전체 카드 제목 (폭: 둘 다)
- 위치: estimate·confirm 「고른 내용」, measure-payment 「취소 규칙」·「결제 수단」, quote-checkout 「실측 결과」·「추천 제품 · 옵션」·「금액 내역」·「환불 전에 꼭 확인해 주세요」입니다. `src/styles/app.css:99` `.card__title`입니다.
- 관찰: 모두 t7(20px)입니다. §29.1(2026-11-16)은 「섹션 제목은 1차 t8 · 2·3차 t6 두 단계뿐, 같은 화면에서 t7 카드 제목을 쓰지 않는다」고 하면서 「§3의 t7은 이 규칙이 닿지 않는 화면에 한함」이라고도 적어 이 묶음 화면이 대상인지 문면이 갈립니다. 대상이라면 돈·일정 카드(금액 내역·환불·취소 규칙·결제 수단)는 t8, 추천 제품·옵션은 t6 같은 식으로 등급 지정이 필요합니다. 지금은 round51.css가 home·door-detail에만(`.hd-row__title--1/2`) 적용됐습니다.
- 근거: Playwright 측정 결과 모든 `.card__title`이 20px/700입니다.
- 적용 범위: 공통입니다. `.card__title`은 as-request·chat·completion-review·deposit·issue-result·measure-payment·measure-request·notification-settings·order-detail·profile-edit·quote-checkout·wallet·withdraw에서 쓰므로 공통 선택자를 바꾸지 말고 등급 수정자로 처리하는 것을 권합니다.
- ⚠ 설계 변경: 대상 화면과 카드별 등급을 정하려면 예(design-rules §29.1에 화면별 등급표 추가)

### 잘 된 점
- 360 한 글자 꺾임이 없습니다. 26개 상태를 360×800에서 줄 단위로 재 봤고, 견적 기한 알약·동의 문구·하단 버튼 라벨이 모두 한 줄입니다. sidewall·ceiling 「모르겠어요」 제목 시작 x가 그림 칸 타일과 같습니다(390 둘 다 x140).
- 브랜드 색 개정 뒤에도 대비가 안전합니다. 부족 금액 #be123c 6.29:1, 단계 글자 #1f6a2e가 바탕 위 6.04:1, 추천 배지가 6.02:1, Callout 글자가 8.05:1(critical)과 9.61:1(warning)입니다. 차감·부족 금액에는 색 외에 `−`와 라벨이라는 두 번째 신호가 그대로 있습니다.

측정 스크립트(읽기 전용): 세션 작업 폴더 lq-B\ (m.cjs · dump.js · radio.js · sk.js · spin.js · wrap.js · gap.js · tt.js 등). 프로젝트 파일 수정 없음.
