<!-- ui-visual-reviewer after 재검수 원문 · 최신판 묶음 A · 배정 2026-11-24T16:43:10+09:00 · 코디네이터가 그대로 옮김 -->
## 묶음 A after 재검수
픽셀 비교: before↔after 112쌍(390 56 · 360 56) 중 바뀐 것 83쌍(390 40 · 360 43). 범위 안 82 · 범위 밖 1. 범위 안 변화와 범위 밖 변화가 한 장에 같이 있는 것이 3쌍 더 있어 아래 「범위 밖 변화」에 따로 적었습니다.
- 그대로인 화면: splash · onboarding 전부, case-list 기본 화면 7상태 전부, home default · error · multiple · no-order(390), home error(360)
요약: 해결 11 / 부분 해결 1 / 미해결 0 / 악화 0 · 새 문제 0
- 결정 항목: LQ-063은 결정대로 반영됐습니다. LQ-064는 이 묶음 화면에 그 요소가 없습니다.
- 이 묶음에 해당 요소가 없는 공통 항목: LQ-001(토스트) · LQ-003(라디오). 이 묶음의 화면 상태와 겹침 화면에 토스트와 RadioGroup이 없습니다.

측정 근거: before/after 캡처 픽셀 비교, 개발 서버 5412 Playwright 측정(390 · 360, 화면 상태 27개 + 겹침 화면 29개 × 폭 2), `contrast.py` 계산.

### LQ 판정
| LQ | 판정 | 근거 (before → after, 파일명 · 측정값) |
|---|---|---|
| LQ-002 비활성 주 버튼 글자 | 해결 | `login-start--default--sms-verify-sheet` · `phone-terms-sheet` · `sms-code-sheet` · `phone-signup-name-sheet` · `existing-*`(390 · 360). 글자 rgb(209,211,216) 1.36:1 → rgb(134,139,148). 면 rgb(243,244,245) 위 3.11:1(contrast.py). 1px 선 rgb(220,222,227)은 그대로입니다. 픽셀 차이는 버튼 글자 칸(y≈1555~1619 @2x)에만 있습니다. |
| LQ-015 로딩 뼈대 — home · door-detail | **부분 해결** | **home은 해결.** `home--loading` 390 기준 실제 → 뼈대 높이: 주문 225→222 · 가격 210→210 · 도어 394→394 · 사례 472→478 · 안심 198→198. 아이콘 칸과 제목이 같은 줄에 오는 배치도 실제와 같습니다. 360 안심 카드는 242 vs 198인데, 실제 글이 두 줄로 꺾이는 차이라 작습니다. 뼈대 49개 모두 폭 0 없음 · 바탕과 같은 색 0 · 맞붙은 막대 0 · 가로 넘침 0입니다.<br>**door-detail은 부분 해결.** 카드 순서와 모양은 이제 실제와 같습니다. 다만 높이가 아직 모자라 불러온 뒤 화면이 튑니다.<br>· 390, 실제(cases-many) → 뼈대: 머리 363→339(−24) · 설치 조건 512→481(−31) · 옵션 265→174(**−91**)<br>· 사례 칸: cases-many 281→293은 맞습니다. default(사례 1장, 넓은 카드)는 447→293(**−154**)입니다.<br>· 문서 높이: 뼈대 2236 vs default 2501 / cases-many 2335<br>· 360: 가격 카드가 실제 218(금액이 두 줄로 꺾임) vs 뼈대 190 · 움직임 274 vs 252<br>· 원인 1: 옵션 뼈대에 「이 문의 특징」 묶음(구분선 + 제목 + 두 줄) 자리가 없습니다.<br>· 원인 2: 머리 카드 그림 면 안 「눌러서 열어 보기」 줄, 설치 조건 「열 때 필요한 자리」 라벨 줄과 그림 아래 설명 두 줄 자리가 빠졌습니다(`after/390/door-detail--loading.png` ↔ `door-detail--default.png`).<br>뼈대 이상 점검 결과: 폭 0 · 같은 색 · 맞붙음은 0입니다. 오른쪽으로 넘치는 것은 사례 가로 스크롤 칸 안뿐이라 실제 화면과 같습니다.<br>**남은 일 제안**(이 화면만 — `src/screens/door-detail/index.tsx` `door-skeleton`):<br>· 옵션 뼈대 끝에 구분선 + `Bar lh="t6"` 1개 + `Bar lh="t5"` 2개를 더합니다. 간격은 실제와 같은 `--seed-dimension-x4`입니다.<br>· 머리 그림 면 안에 캡션 막대 `lh="t4"`를 넣습니다.<br>· 설치 조건 그림 위에 라벨 막대, 그림 아래에 막대 두 줄을 넣습니다.<br>· SEED 부수 효과: 없음(Skeleton을 더하기만 합니다). |
| LQ-016 home 섹션 제목 뼈대 | 해결 | `home--loading`. 막대 rgb(243,244,245)가 바탕 rgb(243,244,245) 위에 있어 1.00:1 → 흰 막대 rgb(255,255,255)가 바탕 위 1.10:1로 보입니다. 카드 안 회색 뼈대(흰 면 위 1.10:1)와 같은 수준입니다. |
| LQ-019 login-start 인증 오류 시트(390) | 해결 | `login-start--default--sms-verify-error`. 390 시트 top 556 · h288이라 카카오 노랑 띠가 보였음 → top 492 · h352, `min-height: 352px`. 노랑 띠와 잘린 글자가 사라졌습니다. 360도 h352입니다. 설명 끝 → 버튼 사이가 약 85 비는데, pv-37 「단계마다 같은 높이」 설계대로 생긴 빈자리라 지적하지 않습니다. |
| LQ-020 흰 소셜 버튼 테두리 | 해결 | `login-start--default` · `existing-member` · `error` · `name-*` · `home--logged-out--login-method-sheet`. 테두리 rgba(0,0,0,0.063) → 1px rgb(220,222,227)(= `stroke-neutral-weak`, 흰 면 위 1.35:1, §19.3 지정값)로 네이버 · Apple · 휴대폰 3개 모두 바뀌었습니다. 카카오는 그대로입니다. |
| LQ-021 home 신뢰 목록(360) | 해결 | `360/home--default` · `no-order` · `multiple` · `logged-out` y≈3304~3376. 「…품질보증금으로 먼저 / 보상해요」 → 「문제가 생기면 품질보증금으로 / 먼저 보상해요」, 「…무료로 / 받을 수 있어요」. `text-wrap: pretty`, 390은 한 줄 그대로입니다. |
| LQ-040 home 가격 카드 제목(360) | 해결 | `360/home--default` y≈662~765. 「우리 집 / 중문, 얼마일까요?」 → 「우리 집 중문, / 얼마일까요?」(w216 · pretty). 다른 카드 제목 한 곳이 함께 바뀌었습니다 → 아래 「범위 밖 변화」. |
| LQ-041 home.multiple 둘째 주문 카드(360) | 해결 | `360/home--multiple`의 변화는 오른쪽에 걸친 둘째 카드(x≥344)에만 있습니다. DOM 측정 결과 「결제를 기다려요」 1줄 · w138(390 · 360)입니다. |
| LQ-042 door-detail.error [다시 시도] | 해결 | `door-detail--error` 390. 하단 고정 y776 → Callout 바로 아래 본문 안. `case-list--error`와 같은 배치이고, 360도 같습니다. Callout↔버튼 사이 290 벌어지던 것이 사라졌습니다. |
| LQ-043 시공 사례 시트 정보 행 | 해결 | case-detail-sheet 13종(390 · 360) 전부. dt 14px/400 · 열 64 → 16px/500 · rgb(85,93,109) · 열 96, dd 시작 x124(door-detail 설치 조건과 같음). 라벨은 흰 면 위 6.62:1입니다. |
| LQ-044 login 오류 Callout · 이름 시트 · 계정 연결 시트 | 해결 | `login-start--error`: 「로그인하지 못했어요. / 연결 상태를 확인하고 다시 시도하거나 / 다른 방법을 골라 주세요」(390 · 360 같음). Callout 폭 전체를 씁니다.<br>`signup-name-sheet` · `name-save-error--signup-name-sheet-error` · `account-linked-sheet`: 문장마다 줄이 나뉩니다. 오류 Callout도 「저장하지 못했어요. / 이름은 그대로 있으니 다시 시도해 주세요」입니다. |
| LQ-045 door-detail 대략 가격대(360) | 해결 | `360/door-detail--default` · `icon-open` · `cases-many`. 「2,630,000원 / ~3,380,000원」 → 「2,630,000원~ / 3,380,000원」. 390의 픽셀 차이(y≈2067~2114 @2x)는 `<wbr/>`로 생긴 글자 위치 1px 미만 차이이고, 눈에 띄는 변화는 없습니다. |
| LQ-063 탭 배지 주황(결정) | 결정대로 | 화면 배지는 `bg-brand-solid` rgb(200,80,26) + 흰 숫자 4.55:1(contrast.py)로 before와 같습니다. seed-map `tab-badge` tokens가 `--seed-color-bg-brand-solid`로 정리됐고(18907행 부근), design-rules §16.1 · §30.2에도 「주황 유지 · critical 폐기」가 기록됐습니다. |
| LQ-064 지금 단계 그린(결정) | 이 묶음 해당 없음 | StageProgress · StepProgress는 as-request · issue-result · order-detail에서만 씁니다(grep). 이 묶음 화면에는 없습니다. |
| LQ-001 · LQ-003 | 이 묶음 해당 없음 | 토스트 · RadioGroup 요소가 없습니다. |

### 범위 밖 변화
1. **home 비로그인 환영 카드 제목 줄바꿈이 바뀜** — LQ-040의 `.hd-row__title { text-wrap: pretty }`가 함께 걸렸습니다(공통 부품 수정이 다른 칸을 바꾼 ④ 유형).
   - 바뀐 장: `home--logged-out`(390 · 360), `home--logged-out--login-method-sheet`(390 · 360, 뒤 화면)
   - 줄바꿈: 「중문 실측부터 / 시공까지 한 앱에서」(balance) → 「중문 실측부터 시공까지 / 한 앱에서」(390 w246 · 360 w216)
   - 원문 A-01은 「다른 홈 카드 제목은 줄이 같다」고 했지만 이 카드는 바뀌었습니다.
   - 판정: **통과.** 한 글자 꺾임이 없고, 「실측부터 시공까지」 말 덩어리가 한 줄에 모여 §3 기준으로도 문제가 없습니다. 둘째 줄이 두 어절로 짧아졌지만 문제로 올리지 않았습니다. 기록만 남깁니다.
2. 그 밖에 지난 라운드 부작용 유형 점검:
   - ① **최소 높이 352 번짐: 없음.** `min-height: 352px`는 login-start의 로그인 시트에만 걸립니다. home 로그인 방법 시트(h354), case-detail-sheet 13종은 모두 `min-height: auto` · 내용 높이입니다.
   - ② 로딩 뼈대(home · door-detail · case-list, 390 · 360): 폭 0 · 바탕과 같은 색 · 줄 붙음 모두 0건입니다.
   - ③ 한 글자 꺾임: 이 묶음 27상태 × 2폭 DOM 전수 검사에서 0건이고, 가로 넘침도 0입니다. 마지막 줄이 한 어절인 곳은 LQ-040이 의도한 「얼마일까요?」 하나뿐입니다.
   - ④ 공통 부품: CaseDetailSheet 변경은 home · case-list · door-detail 13종에 똑같이 들어갔고(의도대로), LoginSheets 변경은 위와 같이 login-start에만 영향이 있습니다.
   - `login-start--signing-in`의 진행 원 픽셀 차이는 캡처 때 애니메이션 프레임이 달라서 생긴 것입니다.

### 새로 생긴 문제
없음

참고(파일 수정 없음): 측정 스크립트와 결과는 세션 작업 폴더 lqa-A\ (diff.py 픽셀 비교 · m1.cjs → wrap.json 줄바꿈·넘침 전수 검사 · m2.cjs → m2.json 겹침 화면 시트 높이·비활성 글자·정보 행 · m3.cjs 로딩 뼈대 블록 높이 · m4.cjs 제목 줄 측정).
