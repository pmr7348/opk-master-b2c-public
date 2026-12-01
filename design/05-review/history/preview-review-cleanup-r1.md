# 시안 검수 (preview)resolved |resolved |resolved |resolved |
- 대상: src/preview/b(확정 방향 B) · a(참고) × home · measure-request · login-start · case-list(대표) + b 나머지 order-detail · quote-checkout · my-orders · my · chat · splash · onboarding(회귀) · 정리 라운드(rv-123 위험 빨강 · rv-124 별 한 색 · rv-125 · rv-118 문서) · 검수일 2026-11-10 · 회차 1
- 캡처: design/05-review/preview/{a,b}--{screen}.png 전부 22장 (화면마다 mobile 390×844)
- 시안 해시: sha256:ad229f8ff46ec7990a2184ad7ed4c105edef90de88926838979a8c0809c72ac3

> 정리 라운드 회차 1. 앞 파일(브랜드 색 라운드 회차 2)은 design/05-review/history/preview-review-brand-r2.md 로 남김. 앞 라운드 지적 id 는 그대로 이어받는다.
> code-hash --preview 결과 = index.json previewHash 일치 (sha256:ad229f8f…72ac3, 캡처 2026-11-10T08:44:17Z — brand-v2.css 17:40:44 · new.css 17:40:39 수정 뒤).
> a 시안의 home · my-orders · my · chat · splash · onboarding · login-start · case-list 8장은 a--order-detail 과 파일 내용이 같다(md5 동일 — a 시안에 그 화면이 없음). a 로 판정한 것은 order-detail · quote-checkout · measure-request 뿐이다. preview-extra 4장은 이번 변경(17:40) 전 캡처라 쓰지 않았다.
> preview 모드라 수치(measure)는 적지 않는다. 대비 값은 규칙 문서(design-rules §20.21)에 적힌 값을 인용한 것이고 이번에 잰 값이 아니다. 문구는 판정하지 않는다.

## 관찰 — 요청받은 항목별
1. **rv-124 금색 별 — 주황 주 버튼 · 경고 노랑과 어떻게 읽히나**
   - 이번 캡처에 별이 보이는 곳은 b.order-detail · a.order-detail 「담당 기사님」 카드의 평점 별 하나뿐이다(이름 아래 「★ 4.9 · 후기 38개 · 한빛중문시공」). home · case-list 카드에는 별이 없고, 사례 시트(`?screen=case-list&sheet=n`)는 시안 캡처에 없어 보지 못했다 — 이 감사자는 캡처 명령을 돌리지 않는다. 코드로는 `src/preview/b/CaseList.tsx` 실제 후기 사례의 `.cl-stars` 가 `new.css` 145행에서 `fg-warning` 이고, 예시 사례는 별을 그리지 않는다(§20.13 그대로).
   - **주황과**: 별은 작고 어두운 겨자빛 금색 글리프이고, 같은 화면 주황은 맨 아래 [견적 확인하기] 넓은 채움 면 하나다. 색 계열(노랑 쪽 금색 vs 붉은 쪽 번트 오렌지) · 크기 · 모양(글리프 vs 버튼)이 모두 달라 같은 것으로 읽히지 않는다. 별에서 주황을 뺀 덕에 화면의 주황은 주 버튼 하나 + 하단 탭 숫자 배지로 남아 1:2:7 비율이 지켜진다.
   - **경고 노랑과**: order-detail 한 화면에 경고 노랑이 두 군데 함께 있다 — 맨 위 「견적 확인 대기」 옅은 노랑 배지(진한 갈색 글자)와 「일정」의 「견적 기한 11월 12일(목)」 옅은 노랑 칸. 경고는 둘 다 **옅은 노랑 면 + 진한 갈색 글자**이고, 별은 **흰 카드 위 금색 글리프 하나 + 숫자**라 모양이 다르다. 별은 평점 숫자 바로 앞에 붙어 있어 "평점"으로 읽히고, 경고로 읽히지 않는다. 화면에서 의미가 부딪치는 곳은 못 봤다.
   - **토큰 뜻 겹침**: 다만 별이 쓰는 `fg-warning`(#9B7821)은 §20.21.5-1 이 경고 팔레트의 "선 #9B7821"로 적은 것과 같은 hex 이고, 경고와 별을 무엇으로 구분하는지(경고는 면 + 진한 글자, 별은 글리프만)를 적은 줄이 규칙에 없다 → pv-59(Minor, 문서). §20.2 의 "fg-warning 은 별 · 아이콘 그림에만"이 이 몫을 일부 하지만, "아이콘 그림"이 경고 아이콘인지 별인지 모호하다.
   - 같은 종류의 남은 글: custom-registry StarRating `colorRound` 가 아직 "주황 유지(bg-brand-solid = 진한 주황 #C8501A …)" 다(같은 항목 `tokens` · `spec.structure` 는 fg-warning 금색) → pv-58.
2. **rv-123 critical 빨강 규칙 — 충분한가** (빨강 화면은 시안에 없어 규칙 타당성만 판단, 화면은 P5)
   - 맞다고 보는 것: ① 값을 SEED 기본 #FA342C(주황 쪽 색상)에서 차가운 장미 빨강 #BE123C 로 옮겨 주황과 색상 차를 벌리고 흰 글자 대비를 4.5 이상으로 올린 방향(문서 값 6.29:1 · 눌림 8.13:1). ② "색만으로 구분하지 않는다" — 되돌릴 수 없는 동사 문구 · 확인 Dialog · 같은 화면에 주황/빨강 채움 버튼을 함께 두지 않음 · wallet-insufficient 는 빨강 **글자** vs 주황 **면**으로 모양이 다름. 문서상 명도 대비 1.38:1 이라 색각 차이가 있는 사람에게 두 면이 비슷해 보일 수 있다는 점을, 공존 금지와 모양 · 문구 단서로 덮는 구성이라 충분하다. ③ 하단 고정 [탈퇴하기] criticalSolid 유지 판단도 Dialog 확인이 한 번 더 있어 받아들일 만하다. brand-v2.css 21~25행에 critical 4줄이 §20.21.2 와 같은 값으로 들어갔다.
   - 빈 곳 하나: ② "같은 화면에 주황 채움 버튼과 빨강 채움 버튼이 함께 있지 않다"에 **확인 Dialog 예외**가 없다. P5 라운드 26 에서 order-detail.unassigned-24h--refund-confirm-dialog 는 빨강 [환불 요청하기] 아래로 딤에 어두워진 주황 버튼이 함께 보였다(review.json scores 근거). 글자 그대로 읽으면 이 화면이 규칙 위반이 되고, 반대로 "딤 아래는 셈하지 않는다"가 없어 빌더 · 감사자가 다르게 판단할 수 있다 → pv-60(Minor, 문서).
   - 참고(지적 아님): ④ 대로 Callout critical 글자는 SEED 기본 `fg-critical-contrast` #921708(따뜻한 벽돌빛 빨강)로 남아, 채움 버튼(차가운 장미 빨강)과 위험 계열 안에서 색상이 조금 갈린다. 둘 다 "빨강"으로 읽히고 쓰임(안내 상자 글자 vs 버튼 면)이 달라 막지 않는다. P5 에서 withdraw · login-start.error 를 볼 때 확인.
3. **회귀 — 주황 · 그린 배분 · 1:2:7** — 앞 회차와 같다.
   - 주황 채움: b home 첫 카드 [견적 확인하기] · b/a order-detail 하단 [견적 확인하기] · b/a quote-checkout 하단 [결제하기] · a measure-request 하단 [다음] · b onboarding [다음] 하나씩 + home · my-orders · my 하단 탭 숫자 배지. b measure-request([다음] 비활성 회색) · login-start · case-list · chat · splash 는 주황 0.
   - 그린: 진행 막대 · 「6단계 중 1단계」 · 선택 칩(옅은 그린 면 + 그린 선 + 체크) · 동의 체크(진한 그린 면 + 흰 체크) · a 라디오 점 · 탭 현재 칸/밑줄 · 내 말풍선 · PageDots · 차감 금액 · 「결제 완료」. 회색 바탕 위 주황 글자 없음. 빨강은 22장 어디에도 없다.
   - 경고 노랑은 b quote-checkout 기한 알약 · a quote-checkout 위 Callout · order-detail 배지 · 기한 칸 — 모두 옅은 노랑 면 + 진한 갈색 글자, 주황과 섞이지 않는다.
4. **rv-125 · rv-118 (문서)** — 확인했다. §20.21.1 그린 표에 "스위치 켜짐은 진한 그린 #2A7F3A", §20.21.4 표 Switch = `fg-positive`, §20.2 쪽 점 행 = `bg-positive-solid`. visual-spec.json case-list empty 결정 = "neutralOutline medium(선 있는 버튼) 하나", seed-map show-all-cases note = "선 있는 버튼(neutralOutline medium)". 화면 영향 없음.
5. **앞 회차 Minor** — pv-55 · pv-57 은 이번에 고쳐졌다: MasterCard `avatar.fallback` · `tokens`(fg-positive · fg-neutral-inverted) · `colorRound` 가 모두 그린 폴백으로 한 값, PageDots `spec.structure` 도 `bg-positive-solid`. pv-44 · pv-45 는 그대로(사용자가 두기로 함). pv-52 는 시안 시트 코드(CaseList.tsx 64~75행)에 아직 사진 위 「예시」 배지가 없다 — 실제 앱 겹침 캡처에서는 보였다고 P5 라운드 26 notes 에 적혀 있으나 이번 시안에서 직접 보지 못해 open 유지.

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
| pv-44 | b.measure-request | Minor | ui-detail:A · prd | 「모르겠어요」 wide 칸 아이콘이 다른 칸 아이콘과 같은 크기로 보인다. §20.11 은 이 칸 아이콘을 더 작게(56) 정함 — 이번 캡처에서도 그대로 (사용자가 두기로 함) | wide 칸 아이콘을 56 으로 줄이거나 §20.11 을 72 로 고친다 (둘 중 하나로 일치) | rules-builder | open |
| pv-45 | b.onboarding | Minor | ui-detail:B · llm-inferred | 1장은 제목이 한 줄인데 글 칸이 두 줄 높이로 고정돼, 보조 글과 진행 점 사이가 그래픽–제목 사이만큼 벌어진다 (이번에도 그대로 · 사용자가 두기로 함) | 그대로 둬도 된다. 줄이려면 한 줄일 때 제목을 칸 아래쪽에 붙여 보조–점 간격을 x4 에 가깝게 | rules-builder | open |
| pv-52 | b.case-list (사례 상세 시트 · 예시 사례) | Minor | prd · usability:사전방지성 | 예시 사례 시트의 큰 사진 위에 「예시」 배지가 없다 — §20.13 은 "시트 안 사진에도 같은 자리 · 같은 배지". 시안 코드(CaseList.tsx 시트 사진 칸)에 배지가 없고 시트 캡처도 없어 이번에도 화면으로 보지 못함. P5 라운드 26 notes 는 실제 앱 겹침 캡처에서 배지가 보인다고 적음 | 시안 시트 사진 왼쪽 위에도 카드와 같은 배지 · 안내 줄을 사진 바로 아래로. 실제 시트는 P5 겹침 화면 캡처로 확인 | rules-builder | resolved |

## 이번 시안으로 판정하지 못한 것 (지적 아님 — P5 확인 예정)
- **critical 빨강 화면**(withdraw · 확인 Dialog · wallet-insufficient 「부족」 글자): 시안에 없다. 새 값 #BE123C 의 화면 모양 · 주황과 나란할 때 · Callout critical 과의 색 차는 P5 캡처로.
- **사례 시트 금색 별**: 시안 캡처에 시트가 없다. 코드상 `.cl-stars` = fg-warning. 앱 StarRating.css 채움은 아직 `bg-brand-solid`(주황) — §20.21.7-12 빌더 반영 대상이고 P5 에서 "한 화면 별 한 색"으로 확인.
- **Switch 켜짐 · DatePicker 선택된 날 · 색종이**: 시안에 없다.
- **a 의 8화면**: a--order-detail 과 같은 파일. 방향 B 확정이라 b 로 판정.
- **360 · 430 폭 · lint-tokens**: 390 만 봤다 — P4 measure · 게이트 몫.

## 요약
- Critical 0 · Major 1 · Minor 9 (미해결 Critical 0 · Major 0 · Minor 2)
- 판정: PASS — 미해결 Critical/Major 0 (pv-55 · pv-57 해결, 새 Minor pv-58 · pv-59 · pv-60 은 문서만 · 막지 않음, pv-44 · pv-45 · pv-52 이어받음)
- P5 라운드 27(2026-11-11) 확인으로 상태만 갱신: pv-58 · pv-59 · pv-60 문서 반영 확인(custom-registry StarRating colorRound 금색 · design-rules §20.21.5-5 · §20.21.5-4 ② Dialog 딤 예외) · pv-52 실제 앱 겹침 캡처 case-list--filtered--case-detail-sheet 에서 시트 사진 왼쪽 위 「예시」 배지 확인 → resolved. 남은 open: pv-44 · pv-45(사용자가 두기로 함)
