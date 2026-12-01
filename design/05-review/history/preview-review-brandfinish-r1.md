# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B) × splash · login-start · onboarding · home(앱 바) · measure-request(「모르겠어요」 칸) — 바뀐 화면 + b order-detail · case-list · my-orders(회귀 짧게) · 브랜드 마무리 라운드(design-rules §20.22 — 로고 opk Master 교체 · 3D 새 그린 변환 · pv-44 · pv-45 · rv-118) · 검수일 2026-11-11 · 회차 1
- 캡처: design/05-review/preview/{a,b}--{screen}.png 전부 22장 (화면마다 mobile 390×844) — 판정에 연 것은 b 8장(splash · login-start · onboarding · home · measure-request · order-detail · case-list · my-orders)
- 시안 해시: sha256:285bb2fd758adb846314ed7b7ead78fa5a7bb70efa6559ccc822c30261113717

> 브랜드 마무리 라운드 회차 1. 앞 파일(정리 라운드 회차 1 + P5 라운드 27 상태 갱신)은 design/05-review/history/preview-review-cleanup-r1.md 로 남김. 앞 라운드 지적 id 는 그대로 이어받는다.
> code-hash --preview 결과 = index.json previewHash 일치 (sha256:285bb2fd…13717, 캡처 2026-11-11T00:03:35Z).
> 코디네이터 지시(속도 우선)대로 바뀐 화면만 자세히 보고, 나머지는 b order-detail · case-list · my-orders 3장으로 회귀를 짧게 봤다. b quote-checkout · my · chat 과 a 11장은 이번에 열지 않았다(이번 변경 범위 밖).
> preview 모드라 수치(measure)는 적지 않는다. 로고 크기(160 · 128 · 높이 32)는 design-rules §20.22.2 의 값을 인용한 것이고 이번에 잰 값이 아니다. 문구는 판정하지 않는다 — 로고 alt 3개는 ux-writer 가 동시에 고치는 중(담당 ux-writer, 이 검수 지적 아님).

## 관찰 — 요청받은 항목별
1. **로고 계단 (스플래시 · 로그인 · 홈 앱 바)** — 세 캡처의 로고 자리를 잘라 4배 확대(이웃 픽셀 그대로)해서 봤다. 2배 캡처 해상도에서 「opk」 곡선 · 「k」 줄기 끝 · 주황 알약의 둥근 오른쪽 끝 · 그린 반원 모두 부드러운 가장자리(안티에일리어싱)로 보이고 계단 모양 꺾임은 보이지 않는다. 세 자리 중 가장 큰 스플래시도 매끈하다. 참고(지적 아님): 확대했을 때 주황 알약 아랫변 「t」 아래쪽에 아주 작은 턱이 보인다 — 실제 크기에서는 보이지 않고, 원본 아트워크 모양이라(파일 수정 금지 §20.22.1) 막지 않는다.
2. **홈 앱 바 로고 높이 32 — 위계 · 밀도** — 로고는 화면 맨 위 가운데, 첫 카드 「견적이 도착했어요」 위에 있다. 「opk」 글자 높이가 카드 제목 글자와 비슷하고 알약 「Master」 는 읽힌다. 첫 화면에서 가장 눈에 띄는 것은 여전히 첫 카드의 넓은 주황 [견적 확인하기]이고, 로고가 카드 제목 · 주 버튼보다 먼저 잡아끌지 않는다(ui-detail F 지켜짐). 앱 바가 따로 두꺼워 보이지 않고 로고 위아래 여백도 좁지 않아, 첫 카드가 이전보다 눈에 띄게 아래로 밀린 느낌이 없다. 위계 · 밀도 문제 없음.
3. **로고 주황(#F4511E) vs UI 주 버튼(#C8501A) — 한 화면** — 두 주황이 같이 보이는 화면은 home 하나다(splash · login-start 에는 UI 주황이 없고, onboarding 에는 로고가 없다). 홈에서 로고 알약은 더 밝고 붉은 쪽 주황, 바로 아래 [견적 확인하기]는 더 깊은 번트 오렌지로, 나란히 놓고 보면 값이 다르다는 것은 알 수 있다. 그러나 같은 계열로 읽히고, 크기(작은 알약 vs 넓은 버튼) · 역할(글자 박힌 로고 vs 조작 면) · 자리(앱 바 vs 카드 안)가 달라 "버튼이 하나 더 있다"거나 "색이 틀렸다"로 읽히지 않는다. 화면의 주황 강조는 여전히 주 버튼 하나 + 하단 탭 숫자 배지. 막지 않는다(§20.22.1 색 줄과 같은 판단).
4. **3D 자동 색 변환(3d-v3)** — login-start 집 지붕 · 열쇠, onboarding 1장 코인 · 체크 원 · 가격표 고리, home 도어 타일 화살표 · 「모르겠어요」 물음표 · 신뢰 배지 리본, measure-request 도어 화살표 · 물음표, order-detail 문서 체크가 모두 밝은 그린 한 톤으로 바뀌었다. 입체 음영(코인 옆면 · 지붕 아래 어두운 면)과 윗면 하이라이트가 남아 평평해지지 않았다. 크림(집 벽 · 가격표 · 문틀) · 금색(home 견적 아이콘 태그 · 신뢰 메달) · 하늘 유리 · 검정 문틀은 그대로다. 그림 가장자리에 흰 띠 · 색 번짐(헤일로)은 흰 면(onboarding) · 옅은 그린 원(login-start) · 흰 카드(home · measure-request) 어디에서도 보이지 않는다. 주황 3D 는 이번 캡처에 없다(첫인상 4장은 재생성 예정 — 지금은 변환본이라 주황 포인트 없음, 예정대로).
   - **진녹 3D ↔ PageDots 두 톤** — onboarding 1장에서 코인 · 체크 원의 그린과 아래 현재 점(그린 알약)이 같은 계열로 읽힌다. 앞 회차들의 "진한 3D 녹색 + 밝은 점" 두 톤은 해소됐다. login-start 의 옅은 그린 원 위 지붕 · 열쇠도 윤곽이 분명하다.
5. **pv-45 온보딩 글 칸 아래 정렬** — 1장(제목 한 줄): 보조 글 두 줄 바로 아래 점이 붙고, 남는 높이는 그래픽 그림자 아래 ~ 제목 사이로 갔다. 그래픽–제목 사이가 보조–점 사이보다 넓지만 그래픽과 글 덩어리를 나누는 구분으로 읽혀 어색하지 않다 — 글 · 점 · [다음]이 한 덩어리로 아래에 모였다. 판정: 해결. 단 시안 캡처는 1장만 있어(?screen=onboarding 기본) 2 · 3장에서 점 · 그래픽 위치가 1장과 같은지는 화면으로 보지 못했다 — P5 캡처로 확인.
6. **pv-44 「모르겠어요」 아이콘 56** — b.measure-request 맨 아래 wide 칸의 아이콘이 위 8칸 아이콘보다 눈에 띄게 작아졌고, 한 줄 칸 높이 안에서 글자 「모르겠어요」와 세로 가운데가 맞는다. §20.11 과 일치. 해결.
7. **rv-118 (문서)** — visual-spec.json `stateNotes.door-picked.value` 가 「질문 제목 아래 · 도어 종류 그리드(+ 모르겠어요) 위 가운데 …」로 바뀌어 같은 파일 결정 · §20.20 과 한 값. 화면 영향 없음(door-picked 는 시안 캡처에 없음).
8. **회귀(짧게)** — order-detail · case-list · my-orders: 주황 채움은 order-detail 하단 [견적 확인하기] 하나 + my-orders 탭 숫자 배지, 그린은 진행 막대 · 선택 칩 · 탭 밑줄 · 「결제 완료」, 금색 별 · 옅은 노랑 경고(배지 · 기한 칸) 그대로, 「예시」 배지 그대로. 앞 회차와 달라진 결함 없음. login-start 는 카카오 노랑 버튼이 그대로이고 로고 · 제목 · 그래픽 묶음이 위 칸 가운데에 있다.

## 지적
| id | 안.화면 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 상태 |
|---|---|---|---|---|---|---|---|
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

## 이번 시안으로 판정하지 못한 것 (지적 아님 — P5 확인 예정)
- **onboarding 2 · 3장**: 시안 캡처는 1장만. 아래 정렬 · 변환 3D 는 P5 캡처로.
- **첫인상 4장 재생성본(주황 #F57231 포인트)**: 아직 없다. 들어오면 주황 3D 물체가 주 버튼 주황 · 로고 주황과 한 화면에서 어떻게 읽히는지 다시 본다(onboarding [다음] 과 같은 화면).
- **로고 360 · 430 폭 넘침 · 3배 확대 계단**: 390(2배)만 봤다 — §20.22.4-5 빌더 확인 · P5 몫.
- **로고 alt 3개**: 문구라 판정하지 않는다 — ux-writer 가 고치는 중.
- **변환 3D 나머지(status 20장 등)**: 이번 캡처에 나오지 않은 것은 보지 못했다 — P5 상태 캡처로.

## 요약
- Critical 0 · Major 1 · Minor 9 (미해결 Critical 0 · Major 0 · Minor 0)
- 이번 회차 새 지적 없음. pv-44 · pv-45 해결, rv-118 문서 확인.
- 판정: PASS — 미해결 Critical/Major 0
