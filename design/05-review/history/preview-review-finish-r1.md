# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B 유지) × quote-checkout(default) — 고객 테스트 전 마무리 라운드(design-rules §22 · B-18 ask-master · B-20 option-price-delta) · 검수일 2026-11-11 · 회차 1
- 캡처: design/05-review/preview/{a,b}--{screen}.png 전부 22장 (화면마다 mobile 390×844) — 판정에 연 것은 b--quote-checkout.png 1장
- 시안 해시: sha256:7a35cff1e7952d3df9d26ccfaa462392f99e7ae30e7d0eb5d878bdf42c765dca

> 마무리 라운드 회차 1. 앞 파일(기획 검토 반영 라운드 회차 1)은 design/05-review/history/preview-review-planning-r1.md 로 남김. 앞 지적 id 는 그대로 이어받는다.
> code-hash --preview 결과 = index.json previewHash 일치 (sha256:7a35cff1…65dca, 캡처 2026-11-11T05:20:04Z).
> 코디네이터 지시대로 바뀐 시안(quote-checkout default)만 봤다. §22 는 시안을 src/preview/b/QuoteCheckout.tsx 만 갱신했다고 적고 있어, 나머지 b 화면 · a 11장은 앞 회차 판정을 그대로 둔다.
> preview 모드라 수치(measure)는 적지 않는다 — 360×640 · 390×844 는 규칙의 화면 크기를 인용한 것. 시안 임시 문구는 판정하지 않는다.

## 관찰 — 요청받은 항목별
1. **ask-master (B-18)** — 실측 결과 카드 맨 아래, 기사님 메모 두 줄 바로 아래 왼쪽에 「기사님께 물어보기 ›」. 회색 보조색 글자 + 작은 ›, 면 · 테두리 · 밑줄 없음. 메모 본문(검정)보다 옅고, 크기는 메모와 비슷해 카드 제목 · 실측 숫자보다 약하다. 하단 고정 주황 [3,020,000원 결제하기]와는 카드 4장만큼 세로로 떨어져 있어 두 행동이 한눈에 함께 보이지 않는다 — 주 행동과 다투지 않는다(ui-detail F 지켜짐). › 단서가 있어 눌러지는 것으로 읽히고(H), 메모 바로 아래라 "이 메모에 대해 묻는다"는 맥락이 붙는다. 아래 「이번엔 진행하지 않을게요」(밑줄 회색)와 같은 보조 단계로 보인다.
2. **option-price-delta (B-20)** — 프레임 색상: 「샴페인 골드」 칩 바로 아래 가운데 「+50,000원」. 유리: 「브론즈」 아래 「+30,000원」 · 「반투명」 아래 「+80,000원」. 선택된 「블랙」 · 「투명」 · 차이 없는 「화이트」 아래는 비어 있다(0원 · - 표시 없음). 차액은 칩 가운데 정렬 · 칩과 거의 붙어 있고 다음 그룹 라벨(「유리」 · 안내 줄)과는 더 벌어져 있어, 근접으로 칩에 묶여 읽힌다(ui-detail B). 보조색 작은 글자라 칩 이름보다 약하고 맨 위 총액과 크기 경쟁이 없다(I). 칩 행 높이 · 열은 어긋나지 않고 각 줄이 한 줄로 끝난다(G).
3. **1:2:7 회귀** — 주황 = 하단 결제 버튼 하나. 그린 = 선택 칩 2개(테두리 · 체크) · 「범위 안이에요」 배지 · 실측비 차감 금액 · 필수 체크. 노랑 = 견적 기한 알약 하나. 새 요소 2개는 모두 회색이라 주황 · 그린을 늘리지 않았다. 회귀 없음. 첫 화면 위계(총액 → 기한 → 실측 결과)도 그대로.
4. **카탈로그 밖 결정 3건 (§22.8-4 · 사용자 확인 필요) — 의견**
   - **[일정 바꾸기]만 주황 글자 링크(§22.1)** — 타당하다고 본다. schedule-confirmed 는 주 행동이 none 이라 주황 글자가 다툴 주 버튼이 없고, pv-61(소제목처럼 읽힘)을 색 + › 두 단서로 푼다. 같은 글자 행동이 화면마다 색이 다른 것은 일관성 비용이지만, 예외 조건("하단 brandSolid 가 없는 화면")이 규칙에 분명히 적혀 있어 감당할 만하다. 다만 이 상태에 나중에 주 버튼이 생기면 회색으로 되돌린다는 조건이 지켜져야 한다. 시안은 갱신되지 않아 화면으로는 못 봤다(P5).
   - **칩 아래 차액 줄(§22.6)** — 타당하다. 캡처에서 칩과 묶여 읽히고 열이 어긋나지 않는다. 칩 안에 넣었다면 「샴페인 골드」 칩이 두 줄이 되거나 글자가 잘렸을 것이다. 차액이 "지금 고른 것 대비"인지 "기본 대비"인지는 시안에서 기본=선택 상태라 구분되지 않는다 — 다른 칩을 골랐을 때 차액 기준이 바뀌는지 P5 에서 확인(지적 아님).
   - **360×640 에서 실측비 블록 첫 화면 밖 허용(§22.2)** — 조건부로 타당. 버튼 sticky · 가격대 · 답 요약 윗부분 보장 · 끝까지 스크롤하면 블록이 버튼 위에 온다는 세 조건이 있어 과업은 막지 않는다. 다만 작은 화면 사용자는 실측비 안내를 보지 않고 [실측 예약하기]를 누를 수 있다 — 돈 이야기라 신뢰(피라미드 2) 쪽 위험이 남는다. 아래 pv-62 로 남긴다.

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
| pv-62 | (규칙) §22.2 · b.measure-request (estimate · estimate-unsure, 360×640) | Minor | usability:사전방지성 · pyramid-2 · prd | [마무리 회차 1] 360×640 에서 measure-fee-note 블록이 첫 화면 밖이어도 되도록 정했다. sticky [실측 예약하기]는 늘 보이므로, 작은 화면 사용자는 실측비 안내를 한 번도 보지 않고 예약 단계로 넘어갈 수 있다. 규칙에 "그 다음 단계에서 실측비를 다시 보여 준다"는 보완이 없다. 시안은 390×844 만이라 화면으로는 못 봄 | 예약 확인 단계(일정 · 결제 시트 등) 첫 화면 안에 실측비 한 줄을 다시 두거나, 블록이 접힘 아래일 때도 실측비를 보지 않고는 결제가 끝나지 않는다는 점을 §22.2 에 한 줄로 적는다. P5 에서 360×640 측정 · 흐름 확인 | rules-builder | open |

## 이번 시안으로 판정하지 못한 것 (지적 아님 — P5 확인 예정)
- **order-detail.schedule-confirmed [일정 바꾸기] 새 모양(§22.1)**: 시안 미갱신.
- **service-area-note(§22.4) · arrival-window · as-original-master-badge(§22.7)**: 시안에 없다.
- **360×640 높이 예산 · 끝 여백(§22.2)**: 390×844 만 봤다 — 구현 뒤 measure.
- **ask-master 채팅에서 돌아올 때 옵션 · 동의 유지**: 동작이라 캡처로 볼 수 없다.
- **문구 전부**: 시안 임시 문구.

## 요약
- Critical 0 · Major 1 · Minor 11 (미해결 Critical 0 · Major 0 · Minor 2)
- 이번 회차 새 지적 1건(pv-62 Minor · 규칙). ask-master 는 결제 버튼과 다투지 않고, 차액 줄은 칩에 묶여 읽히며, 1:2:7 회귀 없음. 카탈로그 밖 결정 3건 중 2건 타당, 360×640 허용은 pv-62 보완 조건부 타당.
- 판정: PASS — 미해결 Critical/Major 0
