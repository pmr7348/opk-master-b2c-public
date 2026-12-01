# 시안 검수 (preview)
- 대상: src/preview/a(토스 플랫 · 세로 영수증형) · b(토스 소프트 카드 · 가운데 카드 대시보드형) × order-detail(quote-ready) · quote-checkout(default) · measure-request(default · 1번째 질문) · 검수일 2026-11-05 · 회차 2
- 캡처: design/05-review/preview/a--order-detail.png · a--quote-checkout.png · a--measure-request.png · b--order-detail.png · b--quote-checkout.png · b--measure-request.png 전부 (화면마다 mobile 390×844 · 전체 길이 캡처)
- 시안 해시: sha256:c89461bebf7451702ab478e48e3d76e0c60d91c9f7ae2d51c76c369af5e50620

> 토스 스타일 방향 회차 2 (재검수). 회차 1 원본은 design/05-review/history/preview-review-toss-r1.md 에 남김. 지적 id 는 회차 1 에서 이어 씀.
> code-hash --preview 결과 = index.json previewHash 일치 확인.
> 고정 점검: `design/rules/audit-checks.project.md` 없음 — 건너뜀.
> 문구는 판정하지 않음 (시안 임시 문구). 줄바꿈처럼 레이아웃에 보이는 것만 G 로 본다. completion-review 의 같은 크기 두 버튼(design-rules §8 F 예외)과 하단 CTA 가 본문 끝에 놓인 것(전체 길이 캡처 현상)은 지적하지 않음.
> preview 모드라 수치는 적지 않음. 크기는 SEED 토큰 이름(코드 확인)과 상대 표현으로만 적음.

## 지적
| id | 안.화면 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 상태 |
|---|---|---|---|---|---|---|---|
| pv-01 | a.order-detail | Major | prd · usability:이해가능성 · usability:예측가능성 · ui-detail:A | (회차 1) 시공 단계가 이름 없는 작은 점 5개로만 보여 PRD 시공 5단계가 사라졌다. → 회차 2: 점이 빠지고 "시공 단계 · 견적 결제 후 시작해요" 아래에 "제품 준비 › 일정 확정 › 시공 › 완료 확인 › 시공 완료" 글자 흐름이 보인다. 결제 뒤 무엇이 일어나는지 읽힌다. 꺾임 문제는 pv-09 로 따로 둠 | - | rules-builder | resolved |
| pv-02 | a.quote-checkout | Major | usability:일관성 · law:유사의 법칙 · prd | (회차 1) 프레임 색상 · 유리 칩 선택이 검정 면이라 진녹 선택과 두 색으로 갈렸다. → 회차 2: 선택된 "블랙" · "투명" 칩이 진녹 면 + 흰 글자 + 체크 아이콘이다. 아래 동의 체크박스 · 라디오 · CTA 와 같은 진녹이고, 체크 아이콘이 있어 "블랙 색 견본"으로 헷갈리지 않는다. B 는 옅은 녹색 면 + 진녹 테두리 · 글자 + 체크로, 안 안에서 일관된다 | - | rules-builder | resolved |
| pv-03 | a.* · b.* (6장 전부) | Major | ref:toss · ui-detail:A · pyramid-4 · usability:이해가능성 | (회차 1) 행 라벨 · 값이 작아 "여백만 크고 글은 작은" 인상. → 회차 2: 일정 · 의뢰 내용 · 금액 내역 · 결제 내역 행의 라벨과 값이 한 단계 커져 행마다 또렷하고, measure-request 선택지 제목이 커지고 설명도 회색 보조 급으로 읽힌다. 기사님 평점 · 안심번호 안내 · 메모 머리도 보조 급으로 올라왔고, 가장 작은 급은 주문번호 줄에만 남았다. 제목 → 섹션 제목 → 행 → 보조로 단계가 고르게 내려간다 (ref:toss 043 · 052 결과 비슷한 밀도) | - | rules-builder | resolved |
| pv-04 | a.quote-checkout · b.quote-checkout | Minor | ui-detail:H | (회차 1) 금액 내역 합계 행이 크고 굵어 큰 총액과 두 번 강조. → 회차 2: 「총 결제 금액」 행이 다른 행과 비슷한 크기에 굵기 + 구분선으로만 구분된다 | - | rules-builder | resolved |
| pv-05 | a.order-detail | Minor | law:점진적 공개 · ui-detail:M | (회차 1) 끝난 실측 4단계가 넓게 서 있었다. → 회차 2: "결제 · 기사 배정 · 일정 확정 · 실측 / 4단계가 끝났어요" 한 줄 + 펼치기 화살표로 접히고, 현재 단계 "견적 확인"만 크게 남았다. 첫 화면 안에 담당 기사님 섹션 머리 · 기사님 줄까지 들어온다 | - | rules-builder | resolved |
| pv-06 | a.quote-checkout · b.quote-checkout | Minor | ui-detail:G | (회차 1) 환불 안내 둘째 문장이 강제 줄바꿈으로 끊겼다. → 회차 2: "제작이 시작되면 단순 변심으로는 환불이 안 돼요"가 한 줄로 이어진다. 기한 안내도 폭에 맡겨 자연스럽게 꺾인다 | - | rules-builder | resolved |
| pv-07 | b.quote-checkout | Minor | ui-detail:D · law:공통 영역의 법칙 | (회차 1) 상단 정렬이 왼쪽 → 가운데 → 왼쪽으로 바뀌었다. → 회차 2: 「총 결제 금액」 → 큰 총액 → 기한 알약 → 안내 두 줄이 모두 가운데 한 블록이고, 그 아래부터 카드가 시작된다. B order-detail 상단과 같은 방식이다 | - | rules-builder | resolved |
| pv-08 | a.quote-checkout · b.quote-checkout · a.order-detail · b.order-detail | Minor | prd · ui-detail:I | (회차 1) 견적 도착일이 없어 기한 11월 12일과 하루가 어긋나 보였다. → 회차 2: quote-checkout 안내에 "11월 5일(목)에 도착한 견적이에요", order-detail 일정에 「견적 도착 11월 5일(목)」 · 「견적 기한 11월 12일(목) · 도착 후 7일」이 보여 화면 안에서 셈이 맞는다 (요일도 2026년 달력과 맞음) | - | rules-builder | resolved |
| pv-09 | a.order-detail | Minor | ui-detail:G · usability:이해가능성 | 진행 상황 섹션 아래 시공 흐름이 두 줄로 꺾이면서 첫 줄 끝이 "완료 확인 ›"로 끝나고, 둘째 줄에 "시공 완료" 한 단어만 매달린다. 줄 끝에 남은 › 가 "다음 줄로 이어짐"인지 "더 보기"인지 애매하고, 오른쪽이 비어 덜 다듬어진 인상이다 (rules-builder 의심점과 같음 — 화살표를 항목 뒤 `::after` 로 붙여서 생김) | 화살표를 다음 항목 앞에 붙여 꺾일 때 줄 머리로 가게 하거나, 흐름이 폭 안 한 줄에 들어가도록 항목 간격 · 글자 급을 조정. 꺾임을 피할 수 없으면 두 묶음(제품 준비 › 일정 확정 › 시공 / 완료 확인 › 시공 완료)으로 의도해 끊는다 | rules-builder | open |
| pv-10 | b.order-detail | Minor | ui-detail:G · ui-detail:D | 일정 2×2 칸 중 「견적 기한」 칸 값이 "11월 12일(목)" / "· 도착 후 7일"로 꺾여 둘째 줄이 가운뎃점으로 시작한다. 옆 「실측」 칸은 "11월 4일(수)" / "오전 · 방문 완료"로 둘째 줄이 글자로 시작해 두 칸의 줄 짜임이 다르다. 「시공」 칸 값은 굵기 없이 두 줄로 꺾여 다른 칸 값과 모양이 또 다르다 | 칸 값은 날짜 한 줄(굵게) + 보조 한 줄(가운뎃점 없이, 예: "도착 후 7일")로 칸마다 같은 짜임을 쓴다. 정해지지 않은 값(시공)은 보조 급 한 줄로 | rules-builder | open |
| pv-11 | b.measure-request | Minor | ui-detail:D · usability:일관성 · ui-detail:G | 2열 선택 타일 8칸은 라디오가 왼쪽 위 + 그 아래 제목 · 설명인데, 맨 아래 전체 폭 「모르겠어요」만 라디오가 제목 왼쪽 한 줄이라 라디오 자리가 한 화면 안에서 둘로 갈린다. 또 긴 이름이 괄호 앞에서 꺾여 "퍼펙트 슬라이딩 / (3~6연동)" · "2연동 슬라이딩 / (미서기)"처럼 괄호만 둘째 줄로 내려간다 | 「모르겠어요」도 라디오 위치를 다른 타일과 맞추거나(왼쪽 위), 전체 폭 칸이면 라디오를 제목과 같은 세로선 · 같은 위쪽 여백에 둔다. 괄호 보충은 설명 줄로 옮기거나 제목 급에서 떼어 꺾임이 괄호 단위로 나지 않게 | rules-builder | open |
| pv-12 | a.quote-checkout · b.quote-checkout | Minor | ui-detail:D · llm-inferred | 「[필수] 환불 제한 안내를 확인했어요」 체크박스 안의 체크 표시가 진녹 상자 가운데보다 위 · 왼쪽으로 치우쳐 보인다 (두 안 모두). 시안 Consent 가 SEED Checkbox.Indicator 안에 자체 체크 아이콘(IcCheck)을 넣은 구조다 — 코드 확인. 결제 직전 동의라 작은 어긋남도 눈에 띈다 | SEED Checkbox 기본 표시를 쓰거나, 자체 아이콘이면 상자 가운데로 맞춘다. P4 에서 SEED 기본으로 가면 자연히 사라진다 | rules-builder | open |

## 판정 메모 — 두 안의 차이와 토스 대비
- **두 안은 이제 면 처리 이상으로 뚜렷이 다르다.** 회차 1 은 "판 위에 바로 쓰기 vs 카드에 담기" 한 가지였는데, 회차 2 는 정보를 읽는 방식 자체가 갈린다.
  - 상단: A 앱바 제목 + 왼쪽 정렬 큰 문장 · 기한은 맨 위 Callout / B 앱바 제목 없이 가운데 아이콘 · 큰 상태 또는 큰 총액 · 기한은 총액 아래 알약.
  - 진행: A 세로 타임라인(끝난 단계 한 줄로 접힘 + 현재 단계 + 다음 단계 글자 흐름) / B 가로 5칸 막대 두 묶음 + 단계 이름.
  - 일정: A 행 목록 / B 2×2 칸 + 기한 칸만 노란 면 강조.
  - 선택: A 구분선 행 + 오른쪽 라디오(한 줄 하나, 훑기) · 진녹 알약 칩 / B 2열 큰 타일(제목 + 설명을 칸 안에, 견주며 고르기) · 3열 타일. measure-request 는 첫눈에 다른 화면이다.
  - 같은 것: 섹션 순서 · 의뢰 내용 / 금액 내역 / 결제 내역 행 구조 · 진녹 선택색 · 하단 전체 폭 CTA — 의도된 공통(direction.md 「두 안이 같은 것」).
- **토스 대비:** 회차 1 핵심 3개(본문 글자 작음 · 선택색 두 가지 · 정보 숨긴 장식)가 모두 풀렸다. 행 글자가 커져 토스 043 · 052 처럼 여백이 "시원한" 쪽으로 읽히고, 큰 숫자 한 곳 집중 · 숫자 크게 단위 작게 · 한 화면 한 질문이 유지된다. 남은 것은 줄 꺾임 · 칸 짜임 · 체크 표시 위치 같은 마감 디테일(pv-09~12, 모두 Minor)이다 — 사용자에게 보이기 전 고치면 좋지만 안 선택을 막지는 않는다.
- **rules-builder 의심점 판정:** A 시공 흐름 줄 끝 › → pv-09(Minor). 기한 알약 · 가운데 정렬 안내 · 선택 타일이 시안 전용 CSS(SEED 조합 아님)인 것은 화면 결함이 아니라 판정하지 않음 — 그 안이 골라지면 P3 규칙 확정 때 seed-map 매핑 또는 custom-registry 등록이 필요하다는 점만 남긴다.
- 잘 된 점: 끝난 단계 접기로 첫 화면에 지금 할 일이 먼저 보임(A) · 기한 칸 강조로 일정 중 마감이 바로 보임(B) · 선택 = 진녹 통일 · 견적 도착일 + 7일 셈이 화면 안에서 닫힘.

## 요약
- Critical 0 · Major 3 · Minor 9 (미해결 Critical 0 · Major 0 · Minor 4 — pv-09 · pv-10 · pv-11 · pv-12)
- 판정: PASS — 미해결 Critical/Major 0 (미해결 Minor 4 는 막지 않음 · 라운드 2/3)
