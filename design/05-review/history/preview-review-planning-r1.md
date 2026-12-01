# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B 유지) × measure-request(estimate) · quote-checkout(default) · order-detail(schedule-confirmed) — 고객 관점 기획 검토 반영 라운드(design/06-planning-review/README.md 필수 25건 · policy-applied.md · design-rules §21.1~21.10) · 검수일 2026-11-11 · 회차 1
- 캡처: design/05-review/preview/{a,b}--{screen}.png 전부 22장 (화면마다 mobile 390×844) — 판정에 연 것은 b 3장(measure-request · quote-checkout · order-detail)
- 시안 해시: sha256:5e6499fe7f5e2c4b938a85749d62da2bf6bbf0dfead408ea8a4f506fd6dcd0f5

> 기획 검토 반영 라운드 회차 1. 앞 파일(브랜드 마무리 라운드 회차 1)은 design/05-review/history/preview-review-brandfinish-r1.md 로 남김. 앞 라운드 지적 id 는 그대로 이어받는다(모두 resolved).
> code-hash --preview 결과 = index.json previewHash 일치 (sha256:5e6499fe…cd0f5, 캡처 2026-11-11T02:57:09Z).
> 코디네이터 지시(속도 우선)대로 핵심 3화면만 봤다. a 11장 · b 나머지 8장은 이번 변경 범위 밖이라 열지 않았다.
> preview 모드라 수치(measure)는 적지 않는다 — 128 · 844 같은 값은 design-rules §21.1 의 값을 인용한 것이고 이번에 잰 값이 아니다. 시안 임시 문구는 판정하지 않는다(ux-writer 가 content.json 작업 중) — 문구 길이로 레이아웃이 깨지는지만 봤다.

## 관찰 — 요청받은 항목별
1. **b.measure-request (estimate)** — 위→아래: 뒤로 → 진행 막대(그린 5칸 + 회색 1칸) → 가격대 카드(「예상 가격대」 보조 → 가격대 굵고 가장 큰 숫자 → 포함 범위 2줄 보조색, 가격대보다 작고 옅다) → 「내가 고른 답」 카드 4행 → 실측비 흰 카드(굵은 제목 1줄 + 보조색 본문 2줄, 칩 · 아이콘 · 테두리 버튼 모양 없음) → 빈 바탕 → 하단 고정 주황 [실측 예약하기]. 실측비 블록과 [실측 예약하기]가 모두 스크롤 없이 첫 화면 안이고, 블록 아래 여백이 남아 본문 3줄이 돼도 들어갈 자리가 있다. 화면에서 가장 크고 대비가 강한 조작 요소는 주황 버튼 하나(ui-detail F 지켜짐). 실측비 블록은 제목이 굵지만 크기는 가격대 · 섹션 제목보다 작아 버튼과 다투지 않고 "읽는 정보"로 읽힌다(H 지켜짐). 포함 범위 줄은 두 줄이 가운데 정렬로 깔끔히 끊긴다(G 문제 없음).
2. **b.quote-checkout (default)** — 첫 화면: 총 결제 금액(가장 큰 숫자) → 견적 기한 노랑 알약 + 보조 2줄 → 실측 결과 카드. 하단 고정 주황 [3,020,000원 결제하기]는 늘 보인다. 아래로: 추천 제품 · 옵션(선택 칩 그린) → 금액 내역(맨 위 「처음 본 예상가 …」 보조색 + 오른쪽 그린 약한 배지 「범위 안이에요」 → 구분선 → 항목마다 라벨 아래 보조색 설명 1줄, 금액은 라벨 줄 기준선 → 「실측비 차감」 그린 음수 → 총 결제 금액 굵게 → 추가 작업 규칙 2줄 보조색) → 결제 전 확인 카드(시공 가능 시점 한 줄 중간 굵기 → 품질보증금 · A/S 보조색, 아이콘 없음) → 환불 확인 카드(맨 위 취소 기한 줄 굵게 = 카드 1순위 → 규칙 보통 → 필수 체크 그린) → 「이번엔 진행하지 않을게요」 밑줄 글자 → 하단 버튼. 돈 · 환불 블록은 §21.1 대로 버튼 바로 위 본문 끝에 있고, 모두 흰 카드 + 글자뿐이라 주 버튼과 다투지 않는다. 배지 「범위 안이에요」는 테두리 · 눌림 없이 작아 정보로 읽힌다(H). 금액 설명 줄은 라벨보다 한 단계 작고 옅어 금액 줄 위계가 흐려지지 않는다(A · I).
   - 밀도: 문서가 이전보다 길어졌지만(카드 6장) 카드마다 제목이 있어 청크가 분명하고, 한 카드 안 정보가 서로 섞이지 않는다. 첫 화면 위계(총액 → 기한 → 실측 결과)는 그대로라 무너지지 않았다.
3. **b.order-detail (schedule-confirmed)** — 위→아래: 그린 달력 3D → 그린 약한 배지 「시공 일정 확정」 → 큰 제목 → 일정 줄 → 준비 안내 요약(보조색) → [일정 바꾸기](ghost, 굵은 글자만) + 변경 마감 한 줄(보조색) → 「시공 날 준비할 것」 카드(6줄 세로 2단 — 라벨 보조색 위 · 값 아래, 도착 시간대 값만 더 굵다) → 진행 상황 → 담당 기사님 → 결제 내역(설명 줄 규칙 동일 적용) → 고객센터 · 주문 취소 → 주문번호. 이 상태는 primaryAction none 이라 하단 고정 버튼 · 주황 채움이 없다 — 첫 화면은 확정 일정과 준비 카드 위쪽이 차지해 "날짜가 정해졌고 무엇을 준비하나"가 먼저 읽힌다. 준비 카드는 6줄이 모두 한 줄 문장이라 줄 머리가 가운뎃점으로 시작하는 줄이 없다(§21.6 · G 지켜짐). 카드가 길어 마지막 줄 근처에서 첫 화면이 끝나지만, 주 행동이 없는 확인 화면이라 과업을 막지 않는다.
4. **1:2:7 색 회귀** — measure-request: 주황 = 버튼 하나, 그린 = 진행 막대. quote-checkout: 주황 = 버튼 하나, 그린 = 선택 칩 · 범위 배지 · 차감 금액 · 필수 체크, 노랑 = 기한 알약 하나. order-detail: 주황 없음(주 행동 none), 그린 = 3D · 상태 배지 · 진행 막대 · 교육 이수 배지, 금색 = 별. 새 요소가 주황을 하나도 늘리지 않았다. 회귀 없음.
5. **카탈로그 밖 결정 2개 (visual-spec uncataloged · 사용자 확인 필요)**
   - **실측비 블록 높이 상한 128** — 타당하다고 본다. 캡처에서 본문 2줄일 때 블록이 답 요약 카드보다 훨씬 낮고, 블록 아래에 바탕 여백이 남아 [실측 예약하기]와 함께 첫 화면 안에 든다. 상한이 없으면 문구가 늘 때 블록이 버튼 위 자리를 밀어 360×640 에서 블록이 접힘 아래로 사라지는 폭이 커진다 — 본문 3줄 상한과 같이 묶는 지금 결정이 ui-detail F · H 를 지키는 쪽이다. 360×640 실제 높이는 P5 measure 로.
   - **일정 후보 타일 한 줄에 하나(1열)** — 타당하다고 본다. 날짜 + 요일 + 시간대가 한 덩어리라 2열이면 390 폭 시트에서 줄바꿈이 생기기 쉽다(룰 G). issue-result `revisit-slot-sheet` 와 같은 모양이라 일관성(일반화 가능성)도 맞고 후보가 3개뿐이라 1열이 시트 높이를 크게 늘리지 않는다. 다만 시트는 시안에 없어 화면으로는 보지 못했다 — P5 캡처로 확인.

## 지적
| id | 안.화면 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 상태 |
|---|---|---|---|---|---|---|---|
| pv-54 | b.quote-checkout · a.measure-request (+ b.measure-request door-picked · login-sms 동의 체크) | Major | prd · ui-detail:L · usability:일반화 가능성 · law:유사의 법칙 | [브랜드 회차 1] SEED Checkbox · RadioGroup 부품이 안에서 bg-brand-solid 를 써 주황으로 켜졌다. [브랜드 회차 2] mark 요소 한정 덮어쓰기로 그린. [정리 회차 1] b/a quote-checkout 동의 체크 · a.measure-request 라디오 점 그린 유지 | (해결) P5 에서 Switch 켜짐 · 결제수단 · 일정 라디오까지 확인 | rules-builder | resolved |
| pv-55 | (계약) custom-registry MasterCard · order-detail | Minor | prd · usability:일반화 가능성 | [브랜드 회차 2] `spec.structure` 만 그린 폴백이고 `avatar.fallback` · `tokens` · `colorRound` 는 기본값/주황이었다. [정리 회차 1] `avatar.fallback`(fg-positive 면 + fg-neutral-inverted 이니셜) · `tokens`(--seed-color-fg-positive · --seed-color-fg-neutral-inverted) · `colorRound`(그린 폴백) 가 structure 와 한 값이 됐다 | (해결) | rules-builder | resolved |
| pv-56 | (규칙) §20.21.1 fg-brand 링크 글자 | Minor | prd · usability:이해가능성 | [브랜드 회차 2] 흰 면 위만 · 회색 위는 fg-brand-contrast 로 정리됨 | (해결) | rules-builder | resolved |
| pv-57 | (계약) custom-registry PageDots · b.onboarding | Minor | prd · usability:일반화 가능성 | [브랜드 회차 2] `spec.structure` 에 "그린(bg-brand-solid)"이 남았었다. [정리 회차 1] "그린(bg-positive-solid)"로 tokens 와 한 값. b.onboarding 현재 점도 그린 알약 | (해결) | rules-builder | resolved |
| pv-58 | (계약) custom-registry StarRating · b.order-detail · case-list 사례 시트 | Minor | prd · usability:일반화 가능성 | StarRating `tokens`(--seed-color-fg-warning) · `spec.structure`("채움 = 금색(fg-warning) … 별점은 앱 전체 한 색")는 rv-124 대로 바뀌었는데, 같은 항목 `colorRound` 는 "2026-11-10 — 주황 유지(bg-brand-solid = 진한 주황 #C8501A, 흰 글자 4.55:1)" 그대로다. pv-55 · pv-57 과 같은 종류 — 빌더가 colorRound 를 따르면 별이 다시 주황이 된다 | StarRating `colorRound` 를 "별 = 금색 fg-warning(§20.21.4 · rv-124), 주황 아님"으로 | rules-builder | resolved |
| pv-59 | (규칙) §20.21.5-1 · §20.2 — 별 금색 vs 경고 노랑 · b.order-detail | Minor | law:유사의 법칙 · usability:일반화 가능성 | 화면에서는 부딪치지 않는다 — b/a.order-detail 에 금색 별(평점 숫자 앞 글리프)과 경고 노랑(「견적 확인 대기」 배지 · 「견적 기한」 칸, 옅은 노랑 면 + 진한 갈색 글자)이 함께 있지만 모양 · 자리가 달라 별은 평점으로 읽힌다. 다만 별이 쓰는 `fg-warning`(#9B7821)은 §20.21.5-1 이 경고 팔레트 "선 #9B7821"로 적은 것과 같은 hex 이고, 규칙에 둘을 무엇으로 구분하는지가 없다. §20.2 "fg-warning 은 별 · 아이콘 그림에만"의 "아이콘 그림"도 경고 아이콘을 포함하는지 모호해, 나중에 경고 아이콘 · 선을 fg-warning 으로 그리면 별과 같은 색 단서가 된다 | §20.21.5 에 5번 「별(금색) vs 경고(노랑)」을 더한다 — `fg-warning` 은 **평점 별 글리프 전용**(숫자 옆에만). 경고는 `bg-warning-weak` 면 + `fg-warning-contrast` 글자(+ 아이콘도 contrast)로만 말하고 fg-warning 단독 글리프 · 선으로 경고를 나타내지 않는다. §20.2 문장도 "별 그림에만"으로 좁힌다 | rules-builder | resolved |
| pv-60 | (규칙) §20.21.5-4 ② — 위험 빨강 vs 주황 공존 금지 | Minor | law:유사의 법칙 · usability:일반화 가능성 | "같은 화면에 주황 채움 버튼과 빨강 채움 버튼이 함께 있지 않다"에 확인 Dialog 예외가 없다. P5 라운드 26 order-detail.unassigned-24h--refund-confirm-dialog 에서 빨강 [환불 요청하기] 와 딤에 어두워진 주황 하단 버튼이 위아래로 함께 보였다(review.json usability 근거). 글자 그대로면 이 화면 · withdraw 확인 Dialog 가 위반으로 읽히고, 빌더 · 감사자가 다르게 판단할 수 있다. 시안에는 빨강 화면이 없어 화면은 보지 못했다(P5) | ② 에 한 줄 — "확인 Dialog 가 떠 있을 때 딤 아래 화면의 주황은 셈하지 않는다. Dialog 안 선택지는 회색 [취소] + 빨강 확정 둘뿐이고 Dialog 안에 주황을 두지 않는다" | rules-builder | resolved |
| pv-44 | b.measure-request | Minor | ui-detail:A · prd | 「모르겠어요」 wide 칸 아이콘이 다른 칸 아이콘과 같은 크기로 보였다(§20.11 은 56). [브랜드 마무리 회차 1] 시안을 규칙에 맞춤 — wide 칸 아이콘이 위 8칸보다 작아지고 글자와 세로 가운데가 맞는다 | (해결) 앱도 wide 칸 아이콘 56(§20.22.5) — P5 에서 확인 | rules-builder | resolved |
| pv-45 | b.onboarding | Minor | ui-detail:B · llm-inferred | 1장은 제목이 한 줄인데 글 칸이 두 줄 높이로 고정돼 보조 글과 점 사이가 벌어졌다. [브랜드 마무리 회차 1] 글 칸 아래 정렬 — 보조 글 바로 아래 점, 남는 높이는 그래픽–제목 사이로 가 구분으로 읽힌다. 시안 캡처는 1장뿐이라 2 · 3장은 보지 못함 | (해결) P5 에서 onboarding 2 · 3장 점 · 그래픽 위치가 1장과 같은지 확인 | rules-builder | resolved |
| pv-52 | b.case-list (사례 상세 시트 · 예시 사례) | Minor | prd · usability:사전방지성 | 예시 사례 시트의 큰 사진 위에 「예시」 배지가 없다 — §20.13 은 "시트 안 사진에도 같은 자리 · 같은 배지". 시안 코드(CaseList.tsx 시트 사진 칸)에 배지가 없고 시트 캡처도 없어 이번에도 화면으로 보지 못함. P5 라운드 26 notes 는 실제 앱 겹침 캡처에서 배지가 보인다고 적음 | 시안 시트 사진 왼쪽 위에도 카드와 같은 배지 · 안내 줄을 사진 바로 아래로. 실제 시트는 P5 겹침 화면 캡처로 확인 | rules-builder | resolved |
| pv-61 | b.order-detail (schedule-confirmed) | Minor | ui-detail:H · usability:이해가능성 | [기획 반영 회차 1] [일정 바꾸기]가 ghost 라 면 · 테두리 없이 굵은 검정 글자만 보인다. 바로 위 일정 · 안내 줄과 아래 마감 줄 사이에 끼어 있어 누르는 버튼이라기보다 작은 소제목처럼 읽힐 수 있다. 주 행동이 아니라 약해야 하는 것은 맞고 과업을 막지는 않는다 | 굵기 · 크기는 두고 조작으로 읽힐 단서를 하나 더한다 — 글자색을 링크 계열(§20.21.1 흰 면 위 규칙)로 하거나 `neutralWeak small` 처럼 얕은 면을 준다. ghost 를 유지하면 P5 에서 눌림 영역 크기를 measure | rules-builder | open |

## 이번 시안으로 판정하지 못한 것 (지적 아님 — P5 확인 예정)
- **WidthGuideFigure · step-place · step-width · step-existing · step-address · step-extra**: 시안에 없다.
- **install-slot-sheet(후보 1열) · install-change-sheet · decline-reason-sheet · warranty-sheet · 상담 ContentDialog**: 시안에 없다.
- **estimate-unsure · 결제 실패 보조 버튼 · schedule-pick · schedule-change-requested · 변경 결과 노트 3종 · done · as-requested**: 시안에 없다.
- **360×640 에서 실측비 블록 · 버튼 위치**: 390×844 만 봤다 — §21.1 추정값, 구현 뒤 measure.
- **문구 전부**: 시안 임시 문구 — ux-writer 가 content.json 작업 중.

## 요약
- Critical 0 · Major 1 · Minor 10 (미해결 Critical 0 · Major 0 · Minor 1)
- 이번 회차 새 지적 1건(pv-61 Minor). 돈 이야기 블록은 주 행동과 다투지 않고, 정보가 늘어도 첫 화면 위계 · 1:2:7 색은 유지됐다. 카탈로그 밖 결정 2개는 타당(일정 후보 1열은 P5 화면 확인 필요).
- 판정: PASS — 미해결 Critical/Major 0
