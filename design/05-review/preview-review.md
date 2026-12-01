# 시안 검수 (preview)
- 대상: src/preview/visual-v2 (V2 · 시각 디테일 개정 before/after 예시, 방향 B 유지) × door-detail · home (default) · 검수일 2026-11-16 · 회차 2
- 캡처: design/05-review/preview/v2--door-detail.png · v2--home.png (화면마다 mobile 390×844) — before 비교: design/04-build/captures/door-detail--default.png · home--default.png. 나머지 v2--* 10장은 V2 진입 파일이 다른 화면 id 를 door-detail 로 돌려 생긴 중복이라 열지 않음(direction.md 메모). a · b 22장은 앞 회차 판정 승계
- 시안 해시: sha256:aa8aba789bc21ba03d92471d68405234ae4c5abc221f3a79eccf364816c0ec88

> 시각 디테일 개정 라운드(design-rules §29 「시각 디테일 개정」 · review.json 라운드 51 · fix-list P1~P8) 회차 2. 회차 1 파일은 design/05-review/history/preview-review-visualv2-r1.md 로 남김. 범위: 회차 1 Minor pv-63~pv-67 해결 여부와 새 회귀만.
> code-hash --preview 결과 = index.json previewHash 일치 (sha256:aa8aba78…ec88, 캡처 2026-11-16T00:43:34Z).
> preview 모드라 수치(measure)는 적지 않는다. 시안 임시 문구는 판정하지 않는다(줄바꿈이 레이아웃을 깨는 것만 본다).

## 회차 2 관찰 — pv-63~pv-67 · 회귀
- **pv-63** 해결 — 설치 조건 그림 아래 확인 줄이 「문이 밀려 열릴 옆벽이 문 폭만큼 필요해요」 한 문장 · 한 줄이 됐고, 단서 「참고용이에요. …」는 다음 줄 옅은 글자로 따로 선다. 문장 중간 꺾임 없음.
- **pv-64** 해결 — 사례가 흰 카드 안으로 들어가 사진 · 이름 · 지역 캡션이 같은 안쪽 여백에서 시작한다. 캡션 왼쪽 끝이 사진 왼쪽 끝 · 위아래 카드 글자 왼쪽 줄과 한 줄로 보이고, 셀 아래 여백도 다른 카드와 비슷하다.
- **pv-65** 해결 — 3차 카드에서 옵션 목록과 「이 문의 특징」 사이에 구분선이 생겼고, 소제목 바로 아래 본문이 붙어 묶음 경계가 분명하다.
- **pv-66** 해결 — 홈 견적 카드의 기한 줄 · 기사님 줄과 가격 카드 보조 글이 모두 카드 왼쪽 끝(아이콘과 같은 줄)에서 시작해, 이웃 두 카드가 같은 방식이다.
- **pv-67** 해결 — design-rules.md 에서 시각 디테일 개정 절이 「## 29.」(29.1~29.10)로 옮겨져 「## 27.」은 하나뿐이다. direction.md V2 메모도 §29 를 가리킨다. design-rules · direction · visual-spec 에 시각 개정을 뜻하는 §27.6~§27.10 참조가 남지 않았다.
- **회귀 점검** — door-detail: 하단 고정 주황 [우리 집에 달 수 있는지 확인]이 유일한 주황 · 가장 큰 조작 요소(F 유지). 1차(머리 · 설치 조건 · 가격대) → 2차(움직임) 사이가 다른 카드 사이보다 넓게 유지. 가격 안내 · 특징 본문의 둘째 줄 꺾임은 말 단위 경계(「가격대를 / 알려 드려요」 · 「면이 / 반듯하게」)라 G 위반 아님. 장점/단점 회색 원 기호 대칭 유지. 홈: 주 행동 주황 [견적 확인하기] 하나 · 가격 알아보기 회색 면 버튼, 세 카드 머리(3D 아이콘 + 제목 같은 줄) 통일 유지, 안심 이유 중립 체크 유지. 새 회귀 없음.

## (회차 1) 관찰 — 패턴 P1~P8 해결 여부 (before → V2)
- **P1 같은 무게 카드 나열 (rv-184)** — 해결. before 는 바탕 위 떠 있는 3D 아이콘 → 이름 카드 → 어울리는 공간 카드로 머리가 셋으로 갈렸고, 카드 9장이 같은 제목 크기로 쌓였다. V2 는 회색 면 안 3D 그림 + 「눌러서 열어 보기」 · 이름(별칭은 옅게) · 한 줄 · 공간 칩이 한 흰 카드에 묶였다. 설치 조건 · 대략 가격대 제목이 움직임 · 장단점 · 옵션 제목보다 크고, 가격대 카드와 움직임 카드 사이가 다른 카드 사이보다 눈에 띄게 넓어 1차/2차 묶음이 갈려 읽힌다. 「이 문의 특징」 한 문장 카드는 옵션 카드 아래 소제목으로 흡수돼 「움직임의 특징」과 제목이 따로 서지 않는다. 블록 순서는 §27.1 ①~⑦과 같다.
- **P2 작은 회색 글자 남용 (rv-186)** — 대부분 해결. 공간 칩이 테두리 있는 칩으로 흰 카드 위에서 모양이 보인다(before 는 칩 면이 거의 안 보였다). 설치 조건 이름표 「열 때 필요한 자리」가 검정 굵은 글자, 확인 줄 · 가격 안내가 검정 본문 크기로 올라왔다. 「참고용이에요 …」 단서만 옅은 색 — §27.2 단서 규칙대로. 홈 카드 보조 글도 before 보다 덜 흐리다.
- **P3 의미 중간 줄바꿈 (rv-187 · rv-165)** — 일부. 가격 안내는 두 문장이 줄마다 하나씩 나뉘어 해결. 설치 조건 확인 줄은 여전히 두 문장을 한 덩어리로 이어 「문이 들어갈 / 폭만큼은 있어야 해요」로 둘째 문장 중간에서 꺾인다(pv-63). confirm · estimate · 단계 이름은 시안에 없어 못 봄.
- **P4 장점/단점 색 비대칭 (rv-188)** — 해결. 장점 · 단점 소제목 둘 다 검정 굵게 + 같은 모양 회색 원 기호(+ / −). 초록이 장점에 쓰이지 않는다. 홈 안심 이유 체크도 초록 원 → 회색 원 + 검정 체크로 중립.
- **P5 3D/선 아이콘 혼용 (rv-189)** — door-detail 해결: 설치 조건 3줄 · 맞춤 옵션 6칸 앞 장식 선 아이콘이 모두 빠졌다. 홈 보증 카드의 체크는 상태 기호라 §27.5 역할 분리에 맞다.
- **P6 카드 안 간격 · 기준선 (rv-185)** — 대부분 해결. 설치 조건 카드에 그림 아래 구분선이 보이고, 카드마다 제목 · 행 · 그림 왼쪽 끝이 한 줄에 맞는다. 다만 사례 셀 캡션(pv-64)과 3차 카드 소제목 간격(pv-65)이 남는다.
- **P7 선택 타일 (rv-190) · P8 요약 행 (rv-191)** — 이 두 화면에 해당 요소가 없어 판정 못 함(P5 에서 measure-request 로 확인).
- **새 시각 문제 점검** — 위계: 하단 고정 주황 [우리 집에 달 수 있는지 확인]이 door-detail 의 유일한 주황 · 가장 큰 조작 요소로 그대로(ui-detail F 지켜짐). 홈은 견적 카드 주황 [견적 확인하기]가 주 행동, 가격 알아보기는 회색 면 버튼으로 다투지 않는다. 대비: 옅은 글자 단계가 before 보다 줄었고 바탕–카드 구분은 그대로. 홈 카드 머리가 「3D 아이콘 왼쪽 · 제목 오른쪽 같은 줄」로 세 카드(주문 · 가격 · 보증) 모두 통일됐다 — before 의 가격 카드 아이콘이 제목 위에 따로 떠 있던 것 해소. 정렬 · 리듬에서 아래 Minor 4건.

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
| pv-63 | v2.door-detail | Minor | ui-detail:G · writing:원칙5 | [V2 회차 1] 설치 조건 카드 그림 아래 확인 줄이 「문이 밀려 열릴 옆벽이 필요해요. 문이 들어갈 / 폭만큼은 있어야 해요」로 두 문장을 한 덩어리로 이어, 둘째 문장이 「들어갈 / 폭만큼은」 사이에서 꺾인다. 같은 화면 가격 안내는 문장마다 줄이 나뉘었는데 이 줄만 §27.3 「한 줄에 한 문장」이 시안에 적용되지 않았다 — P3(rv-187) 의 door-detail 몫이 after 예시에서 아직 안 보인다 | (해결) [V2 회차 2] 확인 줄이 한 문장 · 한 줄로 해결 | rules-builder (+ ux-writer) | resolved |
| pv-64 | v2.door-detail | Minor | ui-detail:D · law:근접의 법칙 | [V2 회차 1] 사례 묶음(바탕 위 제목 + 흰 셀): 섹션 제목 「이 문 시공 사례」는 다른 카드 글자와 같은 왼쪽 줄인데, 셀 아래 캡션 「원슬라이딩 / 강동구 · 현관-거실」은 그보다 왼쪽에서 시작하고 사진 가장자리와도 줄이 다르다. 위아래 카드의 글자 기준선 사이에서 이 캡션만 튀어나와 보인다. 셀 아래쪽 여백도 다른 카드보다 얇다 | (해결) [V2 회차 2] 사례를 흰 카드 안 같은 안쪽 여백으로 — 캡션 기준선 맞음 | rules-builder | resolved |
| pv-65 | v2.door-detail | Minor | ui-detail:B · law:근접의 법칙 | [V2 회차 1] 3차 카드(맞춤 옵션 + 이 문의 특징): 소제목 「이 문의 특징」과 그 본문 사이가, 카드 제목 「맞춤으로 정할 수 있어요」와 옵션 목록 사이보다 눈에 띄게 넓다. 그래서 본문이 소제목에 붙지 않고 떠 보이며, 옵션 목록 → 소제목 간격과 소제목 → 본문 간격이 비슷해 묶음 경계가 흐리다. 두 묶음 사이 구분선도 없다 | (해결) [V2 회차 2] 묶음 사이 구분선 · 소제목 아래 본문 붙음 | rules-builder | resolved |
| pv-66 | v2.home | Minor | ui-detail:D · law:유사의 법칙 | [V2 회차 1] 위아래로 붙은 두 카드의 머리 아래 글 시작 위치가 다르다 — 견적 카드는 기한 줄 · 기사님 줄이 아이콘 오른쪽 열(제목과 같은 x)에서 시작하고, 바로 아래 가격 카드는 보조 글 「로그인 없이 …」이 카드 왼쪽 끝(아이콘과 같은 x)에서 시작한다. §27.1 「설명이 길면 머리 줄 아래 카드 폭 가득」을 따른 결과지만, 짧은 두 줄도 한쪽은 아이콘 열 · 다른 쪽은 카드 폭이라 같은 모양 카드가 다르게 읽힌다. 과업 영향 없음 | (해결) [V2 회차 2] 두 카드 모두 보조 글을 카드 왼쪽 끝에서 시작 | rules-builder | resolved |
| pv-67 | (규칙) design-rules.md 절 번호 | Minor | usability:이해가능성 · llm-inferred | [V2 회차 1] design-rules.md 에 「## 27.」이 두 번 있다 — 「27. door-detail 사례 더 보기 · 뒤로가기 글자 · 설치 조건 라벨 폭」(27.1~27.5)과 이번 「27. 시각 디테일 개정」(27.1~27.10). 27.1~27.5 번호가 겹쳐, fix-list · 인계 · 지적에서 「§27.1」 「§27.5」가 어느 쪽인지 갈린다(예: 27.5 인계 vs 27.5 아이콘 체계). 빌더 · 감사자가 다른 절을 따를 수 있다 | (해결) [V2 회차 2] 시각 개정 절이 §29 로 옮겨짐 · 참조도 §29 | rules-builder | resolved |

## 이번 시안으로 판정하지 못한 것 (지적 아님 — P5 확인 예정)
- **P7 선택 타일 · P8 요약 행 · P3 의 confirm · estimate · 단계 이름**: 시안 두 화면에 없다.
- **door-detail 다른 상태(icon-open · cases-many 의 사례 더 보기 카드)**: V2 는 default 만 그린다.
- **360×640 높이 · 줄바꿈**: 390×844 만 봤다 — 구현 뒤 measure.
- **수치(글자 크기 t5 · 간격 x3/x5 · 칩 대비)**: preview 모드라 재지 않음 — P5 measure.
- **문구 전부**: 시안 임시 문구.

## 요약
- Critical 0 · Major 1 · Minor 16 (미해결 Critical 0 · Major 0 · Minor 2)
- 회차 2: pv-63~pv-67 5건 모두 resolved, 새 지적 0 · 회귀 0. 남은 open 은 앞 라운드 pv-61 · pv-62(이 두 화면 밖 — P5 확인).
- 판정: PASS — 미해결 Critical/Major 0
