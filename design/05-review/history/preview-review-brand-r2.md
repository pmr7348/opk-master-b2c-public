# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B) · a(참고) × home · measure-request · login-start · case-list(대표) + b 나머지 order-detail · quote-checkout · my-orders · my · chat · splash · onboarding(회귀) · 브랜드 색 변경 라운드(§20.21) · 검수일 2026-11-10 · 회차 2
- 캡처: design/05-review/preview/{a,b}--{screen}.png 전부 22장 (화면마다 mobile 390×844) + 보강 design/05-review/preview-extra/ 4장(b--measure-request--door-picked · b--login-start--error · b--quote-checkout · a--measure-request, mobile 390)
- 시안 해시: sha256:2ec884b1fdf1527bd050794d0caffa19084c75d5647c431d56deee8eb663dc8c

> 브랜드 색 라운드 회차 2. 회차 1 파일은 design/05-review/history/preview-review-brand-r1.md 로 남김.
> code-hash --preview 결과 = index.json previewHash 일치 (sha256:2ec884b1…dc8c).
> 보강 4장은 index.json 밖 캡처라 해시에 묶이지 않는다. 파일 시각이 brand-v2.css 수정(17:13:54)과 공식 캡처(17:14:17) 뒤(17:14:46~50)라 현재 시안을 찍은 것으로 보고 판정에 썼다.
> a 시안에는 home · my-orders · my · chat · splash · onboarding · login-start · case-list 가 없어 8장 모두 a--order-detail 과 같은 화면이 찍혔다(회차 1 과 같음). a 로 판정한 것은 order-detail · quote-checkout · measure-request 뿐이다.
> preview 모드라 수치(measure)는 적지 않는다. 문구는 판정하지 않는다.

## 관찰 — 요청받은 항목별
1. **pv-54 반영(SEED 부품 안쪽 색)** — 고쳐졌다. brand-v2.css 끝에 mark 요소 한정 덮어쓰기(checkmark square · radiomark · switchmark 의 bg-brand-solid → fg-positive, 고스트 체크 fg-brand → fg-positive)가 있고 hex 는 없다. 화면에서:
   - b.quote-checkout(공식 · 보강 둘 다): [필수] 환불 동의 체크가 진한 그린 면 + 흰 체크. 위 옵션 칩(블랙 · 투명 — 옅은 그린 면 + 그린 선 + 체크)과 선택 색이 같아졌고, 화면의 주황 면은 하단 [결제하기] 하나다.
   - a.quote-checkout: 동의 체크도 그린. 주황은 하단 [결제하기] 하나.
   - a.measure-request(공식 · 보강): 고른 2연동의 라디오 점이 진한 그린, 하단 [다음]만 주황.
   - b.measure-request door-picked(보강): 2연동 타일이 그린 선 + 옅은 그린 면 + 오른쪽 위 진한 그린 라디오 점. 고른 표시 전체가 한 색(그린)이고 하단 [다음]만 주황이다. [이 문 사례 보기]는 제목 바로 아래 · 그리드 위 회색 글자 + › 로 §20.20 자리 그대로.
   - Switch 켜짐은 이번 시안에 없어 보지 못했다(아래).
2. **회귀 — 주 버튼 · 링크 주황 유지 · 1:2:7** — 유지된다. 덮어쓰기가 부품 안으로만 걸려 주 버튼에 번지지 않았다: b home 첫 카드 [견적 확인하기] · order-detail · quote-checkout 하단 · onboarding [다음] · login-start.error [다시 시도] 는 여전히 진한 주황 채움 + 흰 글자. 화면마다 주황은 주 행동 하나 + 하단 탭 숫자 배지(home · my-orders · my)뿐이고, measure-request default([다음] 비활성 회색) · login-start · case-list · chat · splash 는 주황 0. 그린은 진행 막대 · 단계 라벨 · 선택 칩/타일 · 체크 · 탭 현재 칸/밑줄 · 내 말풍선 · PageDots · 차감 금액 · 「결제 완료」. 나머지는 흰 카드 + 회색 바탕. 회색 바탕 위 주황 글자는 화면에 없다(「전체 보기」 · 「이번엔 진행하지 않을게요」 · 「주문 상세 ›」 모두 회색 글자).
3. **login-start.error — 주황 [다시 시도] ↔ 카카오 노랑 인접** — 문제없다고 본다.
   - 위→아래: 3D 집(기본보다 작게) · 로고 · 한 줄 소개 → 옅은 빨강 안내 상자(진한 빨강 글자 두 줄) → 주황 채움 [다시 시도](흰 글자) → 카카오 노랑 [카카오로 계속하기](검정 글자) → 흰 면 + 선 네이버 · Apple · 휴대폰 → 회색 [둘러보기].
   - 주황과 노랑은 색상도 다르고 밝기 차이가 커서(진한 주황 면 + 흰 글자 vs 아주 밝은 노랑 면 + 검정 글자) 적록 색각에서도 두 버튼이 섞이지 않는다. 노랑 위 주황 글자 · 소셜 버튼 안 주황/그린은 없다(§20.21.5-2 맞음).
   - 주 행동 우세(F): 노랑이 면은 밝지만 흰 바탕과 대비가 약하고, 진한 주황 면이 바탕과 가장 강하게 갈려 [다시 시도]가 먼저 눈에 든다. [다시 시도]는 카카오와 같은 높이 · 같은 폭이고, 안내 상자 쪽에 조금 더 붙어 있어 "오류 안내 + 다시 시도" 한 묶음, 그 아래 소셜 4개가 다른 묶음으로 읽힌다(근접 — §20.21.5-2 의도대로).
   - 빨강 안내 상자와 주황 버튼도 붙어 있지만, 하나는 옅은 면 + 글자, 하나는 채움 버튼 모양이라 뜻이 섞이지 않는다.
4. **pv-56 반영(규칙)** — 고쳐졌다. §20.21.1 주 버튼 면 줄 · §20.21.4 링크 줄 · §20.21.7-10 에 "fg-brand 는 흰 면 위만, 회색 #F2F3F5 위 주황 글자는 fg-brand-contrast #A8430F(5.44:1)" 가 들어갔다. 시안에 회색 바탕 위 주황 글자가 없어 화면 확인 대상은 없다.
5. **pv-55 반영(registry)** — 일부만. MasterCard `spec.structure` 문장은 "아바타 폴백 = fg-positive 면 + fg-neutral-inverted 이니셜" 로 맞췄지만, 같은 항목의 `avatar.fallback` 은 "면 · 글자는 SEED Avatar 기본값", `tokens` 에는 `--seed-color-bg-brand-solid` 가 남았고(`fg-positive` 없음), `colorRound` 는 "주황 유지(bg-brand-solid …)" 다. 한 항목 안에서 폴백 색이 세 가지로 읽힌다(pv-55 유지). 화면(b.order-detail 기사님 카드 · b.my 프로필)의 이니셜 원은 흰 면 + 회색 선 + 진한 글자라 주황은 안 보인다.
6. **같은 종류의 남은 글** — PageDots `spec.structure` 에 "현재 점 … 그린(bg-brand-solid)" 이 남아 있다(tokens 는 bg-positive-solid 로 맞음). 화면(b.onboarding)의 현재 점은 그린 알약으로 맞게 보인다(pv-57).
7. **이어받은 Minor** — pv-44(b.measure-request 「모르겠어요」 아이콘이 다른 칸과 같은 크기) · pv-45(b.onboarding 보조 글–점 사이 벌어짐) 그대로 보인다. pv-52(사례 시트 예시 배지)는 시트 캡처가 없어 이번에도 보지 못했다.

## 지적
| id | 안.화면 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 상태 |
|---|---|---|---|---|---|---|---|
| pv-54 | b.quote-checkout · a.measure-request (+ b.measure-request door-picked · login-sms 동의 체크) | Major | prd · ui-detail:L · usability:일반화 가능성 · law:유사의 법칙 | [회차 1] SEED Checkbox · RadioGroup 부품이 안에서 bg-brand-solid 를 써 주황으로 켜졌다. [회차 2] brand-v2.css 에 mark 요소 한정 덮어쓰기가 들어가 b.quote-checkout · a.quote-checkout 동의 체크, a.measure-request · b door-picked 라디오 점이 모두 진한 그린으로 보이고, 같은 화면 주황은 하단 주 버튼 하나다. §20.21.7-9 에 앱 반영 방법 · 적용 대상이 적혔다 | (해결) 앱 반영 때 brand.css 뒤에 같은 블록 — P5 에서 Switch 켜짐 · 결제수단 · 일정 라디오까지 확인 | rules-builder | resolved |
| pv-55 | (계약) custom-registry MasterCard · order-detail | Minor | prd · usability:일반화 가능성 | [회차 2] `spec.structure` 문장만 fg-positive 면 + fg-neutral-inverted 이니셜로 바뀌었다. 같은 항목의 `avatar.fallback` 은 "면 · 글자는 SEED Avatar 기본값", `tokens` 에는 `--seed-color-bg-brand-solid` 가 남고 `--seed-color-fg-positive` 가 없으며, `colorRound` 는 "주황 유지(bg-brand-solid = 진한 주황 #C8501A …)" 다. 빌더가 tokens · colorRound 를 따르면 기사님 카드 폴백이 주황 원이 된다(지금 시안 이니셜 원은 흰 면이라 화면에선 안 보임) | MasterCard 의 `avatar.fallback` 문장 · `tokens`(bg-brand-solid → fg-positive) · `colorRound`(그린 폴백으로)를 structure 와 같은 값으로 맞춘다 | rules-builder | open |
| pv-56 | (규칙) §20.21.1 fg-brand 링크 글자 | Minor | prd · usability:이해가능성 | [회차 1] fg-brand 4.55:1 은 흰 바탕 기준이고 회색 바탕 위는 모자랐다. [회차 2] §20.21.1 · §20.21.4 · §20.21.7-10 에 "흰 면 위만 · 회색 위는 fg-brand-contrast #A8430F" 가 들어갔다. 시안에 회색 위 주황 글자 없음 | (해결) | rules-builder | resolved |
| pv-57 | (계약) custom-registry PageDots · b.onboarding | Minor | prd · usability:일반화 가능성 | PageDots `spec.structure` 문장에 "현재 점만 … 그린(bg-brand-solid)" 이 남았다. 같은 항목 `tokens` 는 `--seed-color-bg-positive-solid` 로 맞고, 화면 현재 점도 그린 알약이다. 문장대로 짜면 현재 점이 주황이 된다 | structure 문장의 `bg-brand-solid` 를 `bg-positive-solid` 로 고쳐 tokens 와 한 값으로 | rules-builder | open |
| pv-44 | b.measure-request | Minor | ui-detail:A · prd | 「모르겠어요」 wide 칸 아이콘이 다른 칸 아이콘과 같은 크기로 보인다. §20.11 은 이 칸 아이콘을 더 작게(56) 정함 — 이번 default · door-picked 캡처에서도 그대로 (사용자가 두기로 함) | wide 칸 아이콘을 56 으로 줄이거나 §20.11 을 72 로 고친다 (둘 중 하나로 일치) | rules-builder | open |
| pv-45 | b.onboarding | Minor | ui-detail:B · llm-inferred | 1장은 제목이 한 줄인데 글 칸이 두 줄 높이로 고정돼, 보조 글과 진행 점 사이가 그래픽–제목 사이만큼 벌어진다 (이번에도 그대로 · 사용자가 두기로 함) | 그대로 둬도 된다. 줄이려면 한 줄일 때 제목을 칸 아래쪽에 붙여 보조–점 간격을 x4 에 가깝게 | rules-builder | open |
| pv-52 | b.case-list (사례 상세 시트 · 예시 사례) | Minor | prd · usability:사전방지성 | 예시 사례 시트의 큰 사진 위에 「예시」 배지가 없다 — §20.13 은 "시트 안 사진에도 같은 자리 · 같은 배지". (앞 라운드에서 이어받음 · 이번에도 시트 캡처가 없어 보지 못함) | 시안 시트 사진 왼쪽 위에도 카드와 같은 배지 · 안내 줄을 사진 바로 아래로. 실제 시트는 P5 겹침 화면 캡처로 확인 | rules-builder | open |

## 이번 시안으로 판정하지 못한 것 (지적 아님 — P5 확인 예정)
- **Switch 켜짐 · DatePicker 선택된 날 · 별점 StarRating · 색종이(mo-confetti) · critical 빨강(error 화면)과 주황 구분**: 시안에 해당 화면 · 부품이 없다. P5 겹침/상태 캡처로 확인. (login-start.error 의 빨강 안내 상자와 주황 [다시 시도]는 이번에 봤다 — 관찰 3.)
- **a 의 home · login-start · case-list 등 8화면**: a 시안에 없어 order-detail 로 대체 캡처됨. 방향 B 확정이라 b 로 판정.
- **360 · 430 폭 · lint-tokens**: 390 만 봤다 — P4 measure · 게이트 몫.
- **3D 그래픽 · 로고**: 범위 밖(splash · login-start 첫인상이 그린인 점은 회차 1 관찰 5 그대로).

## 요약
- Critical 0 · Major 1 · Minor 6 (미해결 Critical 0 · Major 0 · Minor 5)
- 판정: PASS — 미해결 Critical/Major 0 (pv-54 · pv-56 해결, Minor pv-55 · pv-57 · pv-44 · pv-45 · pv-52 는 막지 않음)
