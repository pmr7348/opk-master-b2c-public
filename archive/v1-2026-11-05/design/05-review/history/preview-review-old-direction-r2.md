# 시안 검수 (preview)
- 대상: src/preview/a · b × order-detail(quote-ready · 견적 확인 대기) · quote-checkout(default · 동의 완료) · 검수일 2026-11-05 · 회차 2
- 캡처: design/05-review/preview/a--order-detail.png · a--quote-checkout.png · b--order-detail.png · b--quote-checkout.png 전부 (화면마다 mobile 390×844 · 전체 길이 캡처)
- 시안 해시: sha256:e481992326defaf31733343fee95af57e5afd1f0a48e4ce6499a6b15ac51d9b0

> 고정 점검: `design/rules/audit-checks.project.md` 없음 — 건너뜀.
> 문구는 판정하지 않음 (시안 임시 문구). completion-review 의 같은 크기 두 버튼은 design-rules.md §8 예외 — 이번 대상 아님, 지적하지 않음.
> preview 모드라 수치는 적지 않음 (measure 대상 아님). 크기는 SEED 토큰 이름 · 상대 표현으로만 적음.
> 회차 1 해시 sha256:58a1013e… → 회차 2 해시 sha256:e4819923… (code-hash --preview 결과와 index.json previewHash 일치 확인).

## 지적
| id | 안.화면 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 상태 |
|---|---|---|---|---|---|---|---|
| pv-01 | a.quote-checkout | Major | law:공통 영역의 법칙 · prd · pyramid-2 | 환불 안내 + [필수] 동의 체크 묶음만 카드 밖에 있고, 안내 박스 면(`bg.neutralWeak`)이 화면 바탕(`bg.layerBasement`)과 거의 구분되지 않아 경계가 보이지 않는다. 결제 직전 가장 중요한 신뢰 정보가 회색 바탕 위 맨 글자처럼 떠 있고, "섹션마다 흰 카드"라는 A 컨셉도 여기서만 깨진다. 제목 앞 아이콘이 시계라 "환불 주의"와 뜻이 어긋난다 — **회차 2: 4번 「환불 안내」 흰 카드 안에 옅은 면 박스 + 정보(i) 아이콘 + 카드 안 동의 체크 줄로 바뀜. 해결** | 환불 안내를 흰 카드 안에 넣고(카드 안 옅은 면 박스로), 아이콘은 주의 · 안내 뜻의 것으로 바꾸거나 뺀다 | rules-builder | resolved |
| pv-02 | a.order-detail | Minor | ui-detail:A · usability:이해가능성 | 진행 막대 라벨이 가장 작은 글자(t2)이고, 시공 단계 5칸 라벨은 가장 옅은 보조색이라 바탕과 거의 구분되지 않는다 — **회차 2: 단계 라벨이 한 단계 커지고 미래 단계도 읽히는 회색, 미래는 빈 원으로 구분, 지금 단계는 굵게. 해결** | 단계 라벨을 t3 이상 · 미래 단계도 `fg.neutralMuted` 수준으로 | rules-builder | resolved |
| pv-03 | a.order-detail | Minor | ui-detail:D · ui-detail:K | 의뢰 내용의 주소 값이 오른쪽 정렬로 두 줄로 꺾여 둘째 줄이 오른쪽 끝에 매달린다 — **회차 2: 값 칸이 왼쪽 시작선 고정(라벨 칸 · 값 칸 2열)으로 바뀌어 둘째 줄 "하이츠 101동 1204호"가 값 시작선에서 시작. 해결** | 긴 값은 왼쪽 정렬(값 칸 시작선 고정) | rules-builder | resolved |
| pv-04 | a.order-detail | Minor | prd · ui-detail:A | 상태 카드의 "7일 남음"이 회색 일반 글자 — **회차 2: 상태 배지 옆 경고색 굵은 글자. 해결** | 남은 기간을 `fg.warning` 굵게 | rules-builder | resolved |
| pv-05 | a.quote-checkout | Minor | ui-detail:F · law:피츠의 법칙 | 하단 고정 결제 바가 본문 끝에 붙어 캡처로 확인되지 않았다 — **회차 2: `.a-paybar` 가 `position: fixed; bottom: 0` 이고 첫 화면(844) 아래 끝에 전체 폭 진녹 결제 버튼이 보인다. 캡처에서 바가 2번 카드의 프레임 색상 칩 아래 · 유리 칩 줄을 덮는 것은 전체 길이 한 장 캡처가 고정 요소를 첫 화면 위치에 한 번 찍는 현상이다 — 실제 결함 아님 (근거: 바 아래로 흰 띠까지 덮인 자리 아래에 2번 카드 끝선이 정상으로 이어지고, `.a-page--pay` 에 바 높이만큼 아래 여백이 있어 캡처 맨 아래에도 빈 여백이 남는다 → 실기기에서 끝까지 스크롤하면 마지막 내용이 바에 가리지 않는다). 유리 칩 줄은 캡처로 직접 보이지 않으나 코드(QuoteCheckout.tsx 두 번째 칩 묶음)에 있음. 해결** | (반영됨) direction.md 「캡처 참고」에 적힘 | rules-builder | resolved |
| pv-06 | b.order-detail | Major | prd · usability:정확성 · usability:일반화 가능성 | 시공 단계 타임라인이 4단계뿐이었다 — **회차 2: 제품 준비 · 시공 일정 확정 · 시공 · 완료 확인 · 시공 완료 5단계. 해결** | PRD 진행 상태 그대로 5단계로 | rules-builder | resolved |
| pv-07 | b.order-detail | Major | ui-detail:L · usability:행동유도성 · law:피츠의 법칙 · prd | 기사님 줄 전화 · 채팅이 글자 없는 작은 아이콘 버튼이었다 — **회차 2: [전화] [채팅] 아이콘+글자 버튼, 회색 기사님 면 위 흰 면 버튼으로 경계가 보이고 크기도 A 와 같은 급. 해결** | 글자 라벨 버튼 · 면 위에서 구분되는 변형 | rules-builder | resolved |
| pv-08 | b.order-detail | Minor | prd · pyramid-2 | 안심번호 안내 · 기사 소속이 B 에 없었다 — **회차 2: 이름 아래 "한빛중문시공" · 버튼 아래 방패 아이콘 + 안심번호 한 줄. 해결** | 같은 데이터로 넣는다 | rules-builder | resolved |
| pv-09 | b.order-detail · b.quote-checkout | Minor | ui-detail:D · ui-detail:M | 사진 띠 두 장이 고정 폭이라 오른쪽에 빈자리가 남았다 — **회차 2: 두 화면 모두 사진 2장이 본문 폭 2칸으로 꽉 차 좌우 기준선에 맞음. 해결** | 2장 이하면 본문 폭 2칸 | rules-builder | resolved |
| pv-10 | b.quote-checkout | Major | prd · ui-detail:A · usability:사전방지성 | 견적 기한이 맨 위 작은 보조색 한 줄이었다 — **회차 2: 화면 맨 위에 경고색 세로 줄 + 경고색 굵은 기한 줄 + 본문색 결과 문장 한 덩어리, 큰 총액보다 위. 해결** | 큰 총액 위에 경고 블록 | rules-builder | resolved |
| pv-11 | b.quote-checkout | Minor | ui-detail:H | 총액이 세 곳에서 강조됐다 — **회차 2: 맨 위 큰 숫자만 크게, 장부 「합계」는 다른 행과 같은 크기에 굵기만. 결제 버튼 문구 속 금액은 버튼 라벨이라 강조 중복으로 보지 않음. 해결** | 장부 총액은 굵기만 | rules-builder | resolved |
| pv-12 | b.quote-checkout | Minor | ui-detail:F · law:피츠의 법칙 | 본문 끝 버튼이라 recalculating · 동의 전 버튼 잠금 상태가 보이지 않는 대가 — **회차 2: direction.md 「B 를 고를 때 규칙에 넣을 것」 · design-rules.md recalculating 행 [B안 값](총액 · 장부 Skeleton + 총액 아래 ProgressCircle 한 줄 · 본문 끝 버튼 잠금)으로 적힘. 해결** | 규칙에 적는다 | rules-builder | resolved |
| pv-13 | b.quote-checkout | Minor | ui-detail:I · llm-inferred | 실측 결과 줄에 제작 기간이 섞여 있었다 — **회차 2: 실측 결과는 가로 폭 · 세로 높이 두 값만, 제작 기간은 제품명 아래 메타로 이동. 해결** | 제작 기간을 제품 섹션으로 | rules-builder | resolved |
| pv-14 | a.quote-checkout · b.quote-checkout | Minor | law:피츠의 법칙 · ui-detail:L | 옵션 칩이 `size="medium"` 이었다 — **회차 2: 두 안 모두 `Chip.Root size="large"` (코드 확인) · 캡처에서도 칩이 눈에 띄게 높아짐. 해결** | 칩을 `size="large"` | rules-builder | resolved |
| pv-15 | a.quote-checkout · b.quote-checkout | Minor | ui-detail:G | 기한 결과 문장 꼬리 두 어절만 넘어갔다 — **회차 2: 두 안 모두 "기한이 지나면 실측이 종료되고, / 이 견적으로 결제할 수 없어요." 의미 단위로 끊김. 해결** | 의미 단위로 끊는다 | rules-builder | resolved |
| pv-16 | a.order-detail | Minor | ui-detail:B · law:근접의 법칙 | 진행 상황의 가로 5칸 라벨이 커지면서 이웃 라벨 사이가 거의 붙었다 — 실측 단계 "기사 배정 일정 확정", 시공 단계 "완료 확인 시공 완료"가 한 덩어리 말처럼 이어져 읽힌다. 다른 칸 사이 간격과도 고르지 않다 | 라벨을 두 줄 허용(어절 단위)하거나 칸 폭에 맞는 짧은 라벨로 · 이웃 라벨 사이 최소 간격 확보 | rules-builder | open |
| pv-17 | a.quote-checkout | Minor | ui-detail:G | 4번 환불 안내 본문 둘째 문장이 "제작이 시작되면 단순 / 변심으로는 환불이 안 돼요."로 "단순 변심" 한 낱말 묶음 가운데서 끊긴다 (B 는 같은 문장이 한 줄) | 줄 나눔을 "제작이 시작되면 / 단순 변심으로는 환불이 안 돼요." 처럼 의미 단위로 · 또는 B 처럼 번호 목록 한 줄씩 (문구는 ux-writer 확정 때 다시 봄) | rules-builder | open |
| pv-18 | b.order-detail | Minor | ui-detail:D · llm-inferred | 지금 단계 안 기사님 묶음에서 아바타는 묶음 세로 가운데에, 이름 · 소속 · 평점 · 배지 4줄은 위에서부터 시작해 아바타가 이름 줄과 맞지 않고 떠 보인다 (A 는 아바타와 이름 덩어리가 같은 높이) | 아바타를 이름 줄 위쪽 시작선에 맞추거나, 배지를 이름 옆으로 올려 텍스트 덩어리를 줄인다 | rules-builder | open |

## 방향 차이 · 디테일 완성도 (추가 지시 판정)
- **두 안이 서로 다른 컨셉인가 — order-detail: 그렇다 (회차 1 판정 유지).** A 는 회색 바탕 + 흰 카드 묶음 · 상태 카드 안 주 버튼 · 가로 5칸 진행 막대 2줄, B 는 맨 위 큰 현장 사진 · 큰 2줄 제목 · 세로 타임라인 안에 날짜 · 금액 · 기사님을 합친 카드 없는 문서.
- **quote-checkout: 이제 뚜렷하다 (회차 1 「중간」 → 회차 2 「뚜렷」).**
  - A = **"번호 단계 카드 + 늘 보이는 결제 바"**: 경고 면 배너 → ①실측 결과 → ②추천 제품 · 옵션 → ③금액 내역 → ④환불 안내, 번호 원이 붙은 흰 카드를 위에서 아래로 확인하는 점검표 흐름. 결제 버튼은 첫 화면부터 화면 아래 고정.
  - B = **"총액 먼저인 견적서 한 장"**: 경고 세로 줄 → 큰 총액 → 굵은 검정 가로줄 → 제품 · 옵션 → 점선 장부 → 실측 결과(인용 메모) → 번호 목록 유의사항 → 서명 줄 같은 동의 → 본문 끝 결제 버튼. 카드 · 면 없이 선과 글자로만 나눈다.
  - 차이가 섹션 순서(실측 먼저 ↔ 금액 먼저) · 묶는 방식(카드 · 번호 원 ↔ 선 · 점선 · 인용) · 결제 버튼(고정 ↔ 끝) · 기한 표시 모양(면 배너 ↔ 세로 줄) 네 축에서 보인다. 같은 것은 옵션 칩 모양 · 체크박스 · 기한 문장뿐이며, 이는 SEED 공통 요소라 방향 차이를 흐리지 않는다.
- **pv-05 판정 — 캡처 방식 현상이지 결함이 아니다.** A 캡처에서 결제 바가 세로 844 위치(첫 화면 아래 끝)에 찍혀 2번 카드의 유리 칩 줄을 덮는 것은 전체 길이 캡처가 `position: fixed` 요소를 첫 화면 위치에 한 번만 그리기 때문이다. 페이지에 바 높이만큼 아래 여백(`.a-page--pay`)이 있고 캡처 맨 아래에도 그 빈 여백이 보이므로, 실기기에서 끝까지 스크롤하면 마지막 「이번엔 진행하지 않을게요」까지 바에 가리지 않는다. 오히려 첫 화면 안에 결제 버튼이 보여 A 의 핵심 차이가 캡처로 확인됐다. 단, 이 캡처로는 A 의 유리 칩 줄 모양을 볼 수 없다 — 사용자에게 보일 때 이 점을 함께 알린다.
- **주 행동 우세(F):** 네 장 모두 주 행동이 유일한 진녹 채움 · 전체 폭 버튼이다. A quote-checkout 은 첫 화면 아래 고정 바로, B quote-checkout 은 본문 끝(동의 바로 아래)에 있어 첫 화면 안 가장 강한 조작 요소는 선택 칩이지만, 이는 B 방향의 의도된 대가로 규칙에 상태 처리까지 적혀 있다(pv-12 resolved) — 위반으로 보지 않음.
- **디테일 완성도:** 회차 1 지적 15건 모두 해결. 기준선 · 섹션 간격 · 숫자 정렬 · 차감 `−` + 진녹 · 칩 선택 채움 · 기한 강조 · 의미 단위 줄바꿈이 두 안 모두 지켜졌다. 남은 것은 Minor 3건 — A 진행 라벨 간격(pv-16) · A 환불 문장 줄 끊김(pv-17) · B 기사님 아바타 정렬(pv-18). 사용자 선택을 막지 않는다.

## 요약
- Critical 0 · Major 4 · Minor 14 (미해결 Critical 0 · Major 0 · Minor 3)
- 안별 미해결: A — Minor 2 (pv-16 · pv-17) / B — Minor 1 (pv-18)
- 판정: PASS — 미해결 Critical/Major 0
