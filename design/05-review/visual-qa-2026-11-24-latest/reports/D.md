<!-- ui-visual-reviewer 원문 보고 · 최신판(ac6a4d8) 묶음 D · 배정 2026-11-24T15:07:40+09:00 · 수신 약 15:15 · 코디네이터가 그대로 옮김 -->
## 묶음 D 최신판 시각 검수
전체 인상: 흐리게 봐도 네 화면 모두 3D 아이콘 → 큰 제목 → 흰 카드 → 아래 주황 주 버튼 하나 순서가 또렷하고 초점이 하나입니다. 다만 예전에 지적한 문제(토스트 글꼴, 비활성 버튼 글자, 라디오 점 빠짐, as-request 카드 제목 크기, 로딩 뼈대)가 최신판에서도 그대로 보입니다. 단계 막대는 초록인데 현재 단계 이름만 주황이라 색이 섞여 보입니다.
연 파일 수: 390 43장(전부) / 360 23장(기본 상태 · 긴 글자 상태 · 시트 · 로딩 3장 · connecting)
판정: 수정 필수 0 / 수정 권장 4 / 해당 없음 0 / 확인 필요 1 · 예전 지적 점검 17건(그대로 16 · 해결 1 · 해당 없음 0)

측정 스크립트는 세션 작업 폴더 lq-D\ 의 m1.cjs · m2.cjs · m3.cjs 입니다. 화면을 읽기만 했고 프로젝트 파일은 고치지 않았습니다. 예전 지적의 고친 내용은 브랜치 `visual-qa-2026-11-24` 에만 있고 main(ac6a4d8)에는 들어오지 않은 것으로 보입니다.

### 예전 지적 점검
| VQ | 예전 요지 | 최신판 | 근거(파일 · 측정) |
|---|---|---|---|
| VQ-001 | 토스트가 브라우저 기본 글꼴로 그려짐 | 그대로 있음 | revisit-confirmed-toast 측정: `.seed-snackbar__root/__message` fontFamily `"Times New Roman"`, body 도 Times New Roman. 글꼴은 `src/styles/app.css:35` `.page` 에만 지정돼 있습니다. 캡처(issue-result 토스트 2장 · chat 토스트)에서 글자가 성기게 보입니다. 쓰는 곳: 앱 전체 Snackbar(`src/App.tsx` · `_common/kit.tsx`) |
| VQ-002 | 「부족 −금액」 빨간 글자 3.76:1 | 이미 해결됨 | as-request.wallet-insufficient `.ar__row--shortfall` 색 rgb(190,18,60)=#BE123C(`brand.css` 가 `--seed-color-fg-critical` 값을 바꿈, §20.21.5-4). contrast.py #BE123C/#FFF 16px = 6.29:1 통과 |
| VQ-003 | 비활성 주 버튼 글자가 SEED CSS 에 덮여 거의 안 보임 | 그대로 있음 | [A/S 요청하기] · [이 일정으로 확정] · [이의 신청하기] · [이 일정 담기] · [방문비 50,000원 내고 A/S 요청하기] · chat [보내기]의 글자가 모두 rgb(209,211,216)(`fg-disabled`)이고 면은 #F3F4F5. contrast.py = 1.36:1. 규칙(§4 · ui-14)은 `--seed-color-fg-neutral-subtle` 입니다 |
| VQ-004 | 라디오 안쪽 점(`ItemIndicator`)이 빠짐 | 그대로 있음 | as-request.paying: 고른 「소음」은 투명 면 + 옅은 선(빈 원)이고 안 고른 4개는 rgb(238,239,241)로 채워져 선택이 거꾸로 보입니다(자식 요소 0개). 결제 수단 시트 · 재방문 일정 시트에서는 고른 칸이 점 없는 초록 원판 rgb(42,127,58) · rgb(31,106,46)으로만 보입니다(자식 0). 쓰는 곳: `as-request/index.tsx:268` · `_common/pay.tsx:71` · `SelectTile.tsx:43` · `completion-review:270` · `order-detail/InstallSheets.tsx:100` · `quote-checkout:576` · `withdraw:119` |
| VQ-017 | 로딩 뼈대가 실제 배치와 다름 | 그대로 있음 | issue-result.loading: 머리글 배지 알약 자리가 있고 카드는 1개(실제는 판단 · 단계 · 접수 내용 카드). as-request.loading: 배지 알약 자리가 있고 카드 2개(실제는 4~5개). chat.loading: 시스템 카드 뼈대 1개뿐이고 말풍선 · 앱 바 제목 · 입력 바가 없으며 안내 글이 화면 가운데에 따로 떠 있습니다. 390 · 360 같음. 폭이 0이거나 바탕과 같은 색인 뼈대는 없습니다(흰 카드 위 #F3F4F5 막대 · 바탕 위 #E1E2E4 막대) |
| VQ-028 | 「문제가 보이는 사진」 제목과 첫 내용 간격 0 | 그대로 있음 | as-request.default: 제목 아래 끝 872 = 추가 칸 위 872(간격 0). paying: `.photos3` 도 0. 다른 카드는 12 |
| VQ-029 | as-request 카드 제목 크기가 들쭉날쭉 | 그대로 있음 | 측정: 20/700 · 16/500(`seed-field-label`) · 16/700(`.card__title--sm`) · 20/700 |
| VQ-030 | 지갑 줄에 누를 수 없는 직접 그린 라디오 원 | 그대로 있음 | `.paymethod__radio` 24px · 테두리 6px rgb(59,154,74). 같은 흐름의 결제 수단 시트 SEED 라디오(채운 원판)와 모양이 다릅니다. 쓰는 곳: as-request:152 · measure-payment:251 · quote-checkout:318 |
| VQ-031 | appeal(360) 배지 때문에 제목이 두 줄 | 그대로 있음 | 360 측정: h2 폭 184.7 · 높이 54(두 줄). 「이의 신청 1회 사용」 배지가 두 줄 사이 가운데에 떠 있습니다(`.card__head`) |
| VQ-032 | 사진 보내기 시트에서 한 버튼에만 아이콘 | 그대로 있음 | 390 · 360 캡처: [사진 찍기]에만 카메라 아이콘, [앨범에서 고르기]에는 없음 |
| VQ-033 | 연결 중 원이 회색 바탕에서 안 보임 | 그대로 있음 | `ProgressCircle` tone_neutral: 움직이는 부분 #D1D3D8, 깔린 원 #F3F4F5, 바탕 #F3F4F5. contrast.py ui 1.36:1. ⚠ 예전 제안 `tone="brand"` 의 부수 효과(SEED recipe 확인): range = `--seed-color-bg-brand-solid`(#C8501A 주황, 바탕 위 4.13:1) · track = `--seed-color-palette-carrot-200`(#FFE8DB, brand.css 가 덮지 않는 당근 팔레트, 바탕 위 1.07:1). 주황 면이 진행 표시에 쓰이게 되어 §20.21.3(주황은 주 행동과 링크만 · 진행은 그린)과 어긋납니다. range 색만 `--seed-color-fg-positive`(바탕 위 4.55:1)로 덮는 쪽이 규칙에 맞습니다(masked-call 화면만) |
| VQ-043 | 위험 확인창의 세로 순서 | 그대로 있음(유지 결정) | as-leave-dialog: [계속 작성하기] 위 · 빨강 [나가기] 아래로 앱 전체 같은 순서. 이전 결정 「유지」 그대로 |
| VQ-046 | 재방문 일정 타일 높이 | 그대로 있음(보류) | 타일 175×95, 글이 위쪽에 몰리고 아래가 빕니다. 라디오 선 #DCDEE3 / 면 #F3F4F5 = 1.22:1. design-rules §20.17 「적용 보류 · 사용자 확인 필요」가 아직 남아 있습니다 |
| VQ-047 | 입력칸 placeholder 가 옅음(해당 없음) | 그대로 있음 | as-request 자세한 내용 · 이의 내용 칸. SEED 값이고 사용자 결정은 안 고침 |
| VQ-048 | 라디오 · 입력칸 테두리가 옅음(해당 없음) | 그대로 있음 | as-request 사유 라디오 테두리 #DCDEE3 / #FFF = 1.35:1. SEED 값이고 안 고침 결정 |
| VQ-049 | 빈 사진 칸 점선(해당 없음) | 그대로 있음 | `[data-testid=as-photo-upload]` 1px dashed rgba(0,0,0,.063) (§20.6 ui-26) |
| VQ-056 | StageProgress 이름 칸이 두 줄 고정이라 카드 아래가 빔(해당 없음) | 그대로 있음 | `.stg__name` min-height 38 · 이름은 한 줄(19)이라 카드 아래가 약 19 더 빕니다. §20.6 ui-19 · §29.3 규칙값 |

(참고 · VQ 번호 없음: 예전 D-12 캡처 문제는 해결됐습니다. 최신 before 캡처에는 보상 받을 곳 시트 안 「보상 금액 150,000원」 회색 면이 찍혀 있습니다.)

### D-01 [확인 필요] [5-3] issue-result · as-request.status 단계 카드 (폭: 둘 다)
- 위치: 「지금은 ○○ 단계예요」 카드 막대 아래, 지금 단계 이름(예: 「결과」 · 「배정」). `src/components/custom/StageProgress/StageProgress.css` `.stg__col[data-state="current"] .stg__name`
- 문제: 막대는 서브 그린(`bg-positive-solid`)으로 채우는데 바로 밑 현재 단계 이름은 주황(rgb(168,67,15))입니다. 누를 수 없는 글자에 주 버튼 색이 쓰여 한 부품 안에서 색 뜻이 갈립니다.
- 현재: `--seed-color-fg-brand-contrast`(#A8430F, 흰 면 위 6.04:1로 대비는 통과) → 제안: `--seed-color-fg-positive-contrast`(#1F6A2E)
- 근거: design-rules 안에서 두 규칙이 서로 다릅니다. §20.21.4 표는 「현재 단계 … 글자 → **그린** `fg-positive-contrast`」, §29.2(최신 시각 디테일 개정)는 「지금 단계 `--seed-color-fg-brand-contrast` 굵게」입니다. 어느 쪽이 맞는지 rules-builder · 사용자가 정해야 해서 확인 필요로 둡니다.
- 같은 문제 화면: issue-result 전 상태(default · reviewing · revisit · compensation · compensation-received · rejected · appeal · appeal-rejected) · as-request.status · 묶음 밖 order-detail.as-requested. StepProgress(`StepProgress.css:54`)도 같은 토큰을 씁니다
- 적용 범위: 공통 — StageProgress(as-request:525 · issue-result:230 · order-detail:534), 같이 정하면 StepProgress
- ⚠ 설계 변경: 예 (design-rules §29.2 또는 §20.21.4 중 하나를 고쳐 맞춤 · custom-registry StageProgress)

### D-02 [수정 권장] [1-1 · 2-3] as-request--out-of-warranty (폭: 둘 다)
- 위치: 맨 아래 결제 카드(방문비 · 결제 수단 · 환불 안내). 카드 윗변에서 첫 줄 「방문비」까지가 다른 카드보다 넓습니다. `src/components/custom/AmountRows/AmountRows.css` `.ar__row { padding: x3_5 0 }`
- 문제: 제목 없이 AmountRows 로 시작하는 카드는 카드 안쪽 여백 24에 첫 줄 위쪽 여백 14가 더해져 위 여백이 38입니다. 같은 화면 다른 카드는 24라 이 카드만 위가 떠 보입니다.
- 현재: 카드 윗변 → 첫 글자 38px(측정 leafTop 38, 다른 카드 24) → 제안: 카드 첫 자식인 `.ar` 의 첫 줄만 `padding-top: 0`(나머지 줄 간격 `--seed-dimension-x3_5` 유지). 그러면 카드 안쪽 여백 `--seed-dimension-x6` 하나로 맞습니다
- 근거: Playwright 측정(oowCards · spCards leafTop 38 / 24)
- 같은 문제 화면: as-request--paying(같은 카드) · as-request--wallet-insufficient(「방문비」 한 줄 카드 높이 98, 위아래 38) · as-request--submitted-paid(「결제 수단」 줄)
- 적용 범위: 공통 부품 AmountRows — 쓰는 곳 as-request · measure-payment · quote-checkout · order-detail · `_common/RefundInfo.tsx`. 선택자를 「카드의 첫 자식인 .ar」로 좁히면 제목이 위에 있는 카드에는 영향이 없습니다(적용 전 다른 묶음 화면 확인 필요)
- ⚠ 설계 변경: 아니오

### D-03 [수정 권장] [1-2] as-request--status (폭: 둘 다)
- 위치: 첫 카드 「A/S 방문 일정 / 12월 16일(수) 오전 / 담당 기사님 / 김도현」. `src/styles/round31.css` `.as-visit { gap: x1 }` · `.as-visit__datetime` · `.as-visit__master`
- 문제: 일시 묶음과 기사님 묶음 사이(일시 아래 끝 322 → 「담당 기사님」 326 = 4px)가 묶음 안 간격(제목 → 일시 8px, 라벨 → 이름 0px)보다 좁거나 같아서, 네 줄이 한 덩어리로 붙어 보입니다.
- 현재: 묶음 사이 4px → 제안: 일시 묶음과 기사님 묶음 사이 `--seed-dimension-x3`(묶음 안 x1 유지)
- 근거: Playwright 측정(as-visit__datetime b 322 · as-visit__k y 326 · as-visit__name y 345)
- 같은 문제 화면: 묶음 밖 order-detail.as-requested(같은 `.as-visit`)
- 적용 범위: 공통 — `.as-visit`(as-request/index.tsx:498 · order-detail/index.tsx)
- ⚠ 설계 변경: 아니오

### D-04 [수정 권장] [5-6 · 7-1] chat--number-warning (폭: 둘 다)
- 위치: 입력창 바로 위 빨간 띠(「직접 연락·송금은 보호받을 수 없어요」) 안의 [내용 고치기]. `src/screens/chat/index.tsx:212` `ActionButton variant="ghost" color="fg.neutralMuted" className="callout__edit"`
- 문제: 옅은 빨강 면 위에 회색 굵은 글자 버튼이 올라 있어 탁하게 보이고, 띠 글자(진한 빨강)와 색 계열이 달라 띠에 딸린 행동으로 읽히지 않습니다. 대비는 5.96:1로 통과입니다.
- 현재: 글자 rgb(85,93,109) 14px bold / 면 #FDF0F0 → 제안: SEED Callout 의 링크 슬롯(`seed-callout__link--tone_critical` = 글자 `--seed-color-fg-critical-contrast` · 밑줄 · `t4`)
- 근거: 규칙집 5-6. SEED recipe `callout.css` 에 tone별 link 가 정의돼 있습니다. contrast.py #921708/#FDF0F0 = 8.05:1
- 같은 문제 화면: 없음
- 적용 범위: 이 화면만
- SEED 부수 효과: 링크 슬롯은 글자 굵기 regular · 크기 t4 · 밑줄 · 배경 투명 · 패딩 0입니다. 지금 ghost 버튼의 높이 40이 사라지므로 누르는 영역(§2 · x10)을 따로 확보해야 합니다
- ⚠ 설계 변경: 아니오 (seed-map `number-warning-band` 에 이 버튼 항목이 없습니다. 요소를 적어 넣으려면 seed-map 추가)

### D-05 [수정 권장] [2-2 · 줄바꿈] issue-result--revisit (폭: 360)
- 위치: 머리 제목 「기사님이 다시 방문하기로 했어요」
- 문제: 360에서 「기사님이 / 다시 방문하기로 했어요」로 첫 줄이 한 어절만 남고 둘째 줄이 길어 균형이 깨집니다. 문구 안 「다시」와 「방문하기로」 사이가 줄바꿈 없는 공백(U+00A0)이라, `text-wrap: balance` 가 그 자리에서 나누지 못합니다.
- 현재: content.json 1504행 `state-title` = 「기사님이 다시{U+00A0}방문하기로 했어요」, h1 폭 312 · 높이 70(두 줄) → 제안: U+00A0 를 일반 공백으로 바꿔 「기사님이 다시 / 방문하기로 했어요」로 나뉘게 함(390은 지금처럼 한 줄)
- 근거: 360 측정(m3: h1 innerHTML `다시&nbsp;방문하기로` · textWrap balance), 360 캡처
- 같은 문제 화면: 없음(revisit-confirmed-toast 뒤 화면은 다른 문구)
- 적용 범위: 이 화면만
- ⚠ 설계 변경: 예 (content.json 기존 값 변경 — ux-writer)

### 잘 된 점
- 예외 화면 다섯 개(issue-result · as-request · chat · masked-call error, as-request pay-error)가 「96 3D 아이콘 → t10 제목 → Callout critical → 하단 주황 [다시 시도] 하나」로 같은 틀입니다. 360에서도 줄바꿈이 깨지지 않습니다.
- 브랜드 개정이 잘 들어왔습니다. 부족 금액 빨강(#BE123C, 6.29:1)과 내 말풍선(옅은 그린 면 + 진한 그린 글자, 6.02:1)이 대비를 통과하고, 화면마다 주황 채움은 주 버튼 하나뿐입니다(D-01의 단계 이름은 예외).
