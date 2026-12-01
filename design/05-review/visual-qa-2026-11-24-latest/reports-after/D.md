<!-- ui-visual-reviewer after 재검수 원문 · 최신판 묶음 D · 배정 2026-11-24T16:43:10+09:00 · 코디네이터가 그대로 옮김 -->
## 묶음 D after 재검수
픽셀 비교: before↔after 86쌍(390 43 · 360 43) 중 바뀐 것 66쌍. 모두 이번 LQ 수정 범위 안이고, 범위 밖 변화는 0쌍이에요. 다만 한 쌍 안에서 범위 밖 요소가 하나 바뀌었어요(아래 「범위 밖 변화」).
바뀌지 않은 20쌍(두 폭 같음): as-request error · pay-error · submitted, chat closed · closed 고객센터 시트 · error, issue-result error, masked-call default · error · out-of-hours.
요약: 해결 12 / 부분 해결 3 / 미해결 0 / 악화 0 · 새 문제 2

측정은 개발 서버(5412)를 읽기만 했고 파일은 고치지 않았어요. 측정 스크립트는 세션 작업 폴더 lqa-D\ (diff.py 픽셀 비교 · m1~m3 · m5.cjs DOM 측정 · m4.cjs 30상태 × 390 · 360 줄 끝 한두 글자 꺾임 검사 — 걸린 것 0건).

### LQ 판정
| LQ | 판정 | 근거 (before → after, 파일명 · 측정값) |
|---|---|---|
| LQ-001 | 해결 | 토스트 글꼴이 Times New Roman → `-apple-system, BlinkMacSystemFont…` 로 바뀌었어요(재방문 확정 토스트 · 390 · 360 측정). 캡처 issue-result--compensation--compensation-received-toast · revisit-confirmed-toast · chat--number-warning--number-warning-toast 에서 글자가 더 이상 성기지 않아요 |
| LQ-002 | 해결 | 비활성 버튼 글자 #D1D3D8(1.36:1) → #868B94 / 면 #F3F4F5 = 3.11:1. 측정한 곳은 chat [보내기]예요. 캡처 [A/S 요청하기] · [이 일정 담기] · [이 일정으로 확정] · [이의 신청하기] · [방문비 50,000원 내고 A/S 요청하기]도 모두 같은 회색으로 읽혀요 |
| LQ-003 | 부분 해결 | 결제 수단 시트(as-request--out-of-warranty--payment-method-sheet)는 초록 원판 안에 흰 점이 생겨 해결이에요. 재방문 시트는 고른 칸 bg #1F6A2E + 흰 점 10px(자식 1개)로 해결이에요(라이브에서 첫 칸을 눌러 측정). **as-request--paying 잠긴 라디오는 그대로 거꾸로 보여요.** 고른 「소음」은 투명 면 + 테두리 #EEEFF1 + 점 #EEEFF1(흰 면 위 1.15:1)이고, 안 고른 4개는 #EEEFF1 로 채운 원판 + #DCDEE3 테두리예요. 점은 생겼지만 고른 칸이 여전히 가장 흐려요. 원인은 SEED recipe `radiomark.css` 38·54행(비활성 + 선택 = 면 투명 · 선과 점 gray-300)이에요. → 제안: 잠긴 상태에서만 고른 칸의 선과 점을 `--seed-color-fg-neutral-subtle`(#868B94, 흰 면 위 3.42:1)로 덮기. 적용 범위는 as-request 잠금 상태 한정이고, 다른 비활성 라디오는 그대로 둬요. SEED 부수 효과: 선택자를 `[data-disabled][data-checked]` 로 좁히면 면 · 선 굵기는 그대로이고 바뀌는 것은 색뿐이에요 |
| LQ-015 | 부분 해결 | issue-result.loading: 머리 배지 알약이 없어지고 카드 1개 → 단계 · 접수 · 안내 3개가 되어 실제와 같은 순서 · 폭이에요(390 x16 w358 · 360 w328). 폭 0 인 뼈대 0, 바탕과 같은 색 0이에요(흰 카드 위 #F3F4F5, 바탕 위 흰색 · rgba(0,0,0,.063)). as-request.loading: 카드 2개 → 4개 + 하단 버튼 자리로 실제와 같아요. chat.loading: 앱 바 제목 · 안심번호 자리 · 말풍선 3개 · 입력 바가 생겼어요. **다만 chat 상태 카드 안이 남았어요.** 글줄 막대가 2px 간격으로 거의 붙어 있고(D-N01), 「주문 상세」 자리가 아이콘 열의 40×40 네모로 그려져 있어요(D-N02) |
| LQ-024 | 해결 | 「문제가 보이는 사진」 제목 → 첫 내용 0 → 12(x3)(as-request.default 390 · 360) |
| LQ-025 | 해결 | 카드 제목 4개 20/700 · 16/500 · 16/700 · 20/700 → 모두 20/700 · 줄 높이 27이고, 제목 → 첫 내용은 모두 12예요. 「자세한 내용」 라벨 끝 693 → 입력칸 705 = 12라 이중 간격 20 이 생기지 않았어요(악화 아님, 390 · 360) |
| LQ-026 | 해결 | as-request--wallet-insufficient 지갑 줄의 직접 그린 6px 고리 → SEED 선택 라디오 모양(초록 원판 + 흰 점)이에요. 같은 흐름의 결제 수단 시트 라디오와 모양이 같아요 |
| LQ-027 | 해결 | issue-result.appeal(360): 단계 카드 제목 h54(두 줄) → y306~333 한 줄(w186.7)이고, 배지는 y341~361로 제목 아래 줄이에요. 막대 y373 이라 배지 → 막대 12예요 |
| LQ-028 | 해결 | chat--default--photo-attach-sheet: [앨범에서 고르기]에도 사진 아이콘이 생겼어요(390 · 360 캡처) |
| LQ-029 | 해결 (악화 아님) | masked-call--connecting 진행 원: range #D1D3D8 → #2A7F3A(바탕 #F3F4F5 위 4.55:1), track #F3F4F5 → #EAF7EC. 당근 오렌지 track 이 아니에요. `--range-color` · `--track-color` 측정값은 #2a7f3a · #eaf7ec 이에요(390 · 360) |
| LQ-037 | 부분 해결 | 제목 없이 AmountRows 로 시작하는 카드는 위 38 → 24로 해결이에요(out-of-warranty · paying · submitted-paid 위/아래 24/24, wallet-insufficient 방문비 카드 h98 → 70). **wallet-insufficient 「결제 수단」 카드 아래는 그대로예요.** 「부족 −38,000원」 줄 끝 → 카드 아래 38(위는 24)이에요. AmountRows 가 `.paymethod` 안에 들어 있어 `.card > .ar:last-child` 선택자가 닿지 않아요(`.ar__row` padding 14px 0 남음, 390 측정). 같은 모양이 measure-payment · quote-checkout wallet-insufficient(묶음 B)에도 있어요(각 38). → 제안: 카드 마지막 자식 안 AmountRows 의 마지막 줄 padding-bottom 0. 그러면 카드 안쪽 여백 `--seed-dimension-x6` 하나만 남아요 |
| LQ-057 | 해결 | as-request--status `.as-visit`: 일시 끝 → 「담당 기사님」 4 → 12(322 → 334). 묶음 안 간격은 제목 → 일시 8, 라벨 → 이름 0이에요 |
| LQ-058 | 해결 | chat--number-warning [내용 고치기]: 회색 ghost #555D6D → `seed-callout__link--tone_critical` #921708 / #FDF0F0 = 8.05:1 · 밑줄 · 14px · 누르는 영역 h40 w64(390 · 360) |
| LQ-059 | 해결 | issue-result--revisit(360): 「기사님이 / 다시 방문하기로 했어요」 → 「기사님이 다시 / 방문하기로 했어요」. 390은 그대로 한 줄이에요 |
| LQ-064 | 해결 | 지금 단계 이름 #A8430F(주황) → #1F6A2E 700(흰 면 위 6.65:1). 막대 초록과 같은 계열이에요. 지난 단계 이름은 fg-neutral 400, 남은 단계는 fg-neutral-muted 400이에요. issue-result 8상태 · as-request.status 캡처 모두 같아요 |

### 범위 밖 변화
- issue-result--appeal **390**(그리고 rejected--appeal-submitted-toast 390 배경): LQ-027은 360만 대상이었는데, 390 에서도 「이의 신청 1회 사용」 배지가 제목 오른쪽에서 제목 아래 줄로 내려갔어요. 페이지가 28px 길어졌어요. 두 폭이 같은 모양이 되어 해가 없으니 보고만 해요.
- 그 밖에는 공통 부품 수정이 다른 곳으로 번진 흔적이 없어요.
  - StageProgress: 색만 바뀌었고 크기 · 줄 수는 같아요.
  - AmountRows: 제목 있는 카드는 그대로예요.
  - `.as-visit`: status 한 곳만 바뀌었어요.
  - Callout 링크: chat 한 곳만 바뀌었어요.
- 360 한 글자 꺾임은 0건이에요(m4 검사).

### 새로 생긴 문제
#### D-N01 [수정 권장] [1-2 · 로딩 뼈대 줄 붙음] chat--loading (390 · 360)
- 위치: 맨 위 상태 카드 뼈대. 아이콘 오른쪽 글줄 막대 3개예요(`.seed-skeleton` 3개, 390 기준 y72 h22 · y96 h19 · y117 h19).
- 문제: 막대 사이가 2px라 세 줄이 한 덩어리 회색 판처럼 붙어 보여요. 지난 라운드 교훈(old VQ-065 「줄 붙음」)과 LQ-015가 금지한 모양이에요. before 뼈대는 줄 사이가 떨어져 있었어요.
- 현재: 막대 높이 = 글줄 높이(22/19/19), 간격 2 → 제안: 막대 높이를 글자 크기에 맞추고 줄 높이 안에서 가운데에 두기(예: 16/14/14). 아니면 막대 사이를 `--seed-dimension-x1_5`(6) 이상으로 벌리기. 전체 카드 높이(148)는 그대로 두기.
- 근거: m2.cjs 측정(390 · 360 같음), 캡처 after/360/chat--loading.png.
- 적용 범위: 이 화면만(chat 상태 카드 뼈대). issue-result · as-request 뼈대는 줄 사이 12로 문제 없어요.
- 원인 LQ: LQ-015

#### D-N02 [수정 권장] [로딩 뼈대 배치 다름] chat--loading (390 · 360)
- 위치: 같은 상태 카드 뼈대. 아이콘 아래 두 번째 네모(390 x36 y148 · 40×40, radius 16).
- 문제: 실제로 그 자리에 오는 것은 글 열의 「주문 상세」 링크예요. 링크 버튼은 x72 y149 · 83.6×40이고 글자는 x88부터예요. 그런데 뼈대는 아이콘 열에 아이콘과 같은 크기의 네모라, 불러오는 동안 아이콘이 두 개 있는 카드로 보이고 불러온 뒤 모양이 튀어요.
- 현재: 40×40 네모 · x36 → 제안: 글 열 시작선(x88)에 맞춘 글줄 막대(약 64×19, `seed-skeleton--radius_8`). 세로 자리는 지금처럼 y149 근처예요.
- 근거: m2.cjs · m3.cjs 측정(실제 「주문 상세」 72,149.2,83.6,40 · 아이콘 36,84.6,40,40), 캡처 after/390/chat--loading.png ↔ after/390/chat--default.png.
- 적용 범위: 이 화면만.
- 원인 LQ: LQ-015

### 잘 된 점
- 이번 라운드에서 가장 걱정했던 두 가지가 악화되지 않았어요. 진행 원은 당근 오렌지가 아니라 그린 range(4.55:1)로 들어갔고, as-request 「자세한 내용」은 라벨 → 칸 12로 이중 간격 없이 카드 제목 4개가 같은 등급(20/700 · 제목 → 내용 12)이 됐어요.
- 진행 표시가 한 색 계열로 정리됐어요(막대 · 지금 단계 이름 모두 그린). 그래서 화면마다 주황 면은 주 버튼 하나만 남았어요.

참고 파일: reports/D.md(원문) · design/04-build/build-log.md 925행~ · after/{390,360}/
