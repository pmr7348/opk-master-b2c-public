# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B · 2안 새로 고르지 않음) × case-list(상태 6 + 맥락 measure + 확인용 `&kind=` · 사례 상세 시트 `&sheet=`) · home(시공 사례 구간) · measure-request(default · door-picked) · 검수일 2026-11-10 · 회차 2
- 캡처: design/05-review/preview/b--case-list.png · b--home.png · b--measure-request.png (mobile 390×844) + 같은 시안 주소를 390×844 로 직접 연 화면 — case-list `state=default · filtered · from-measure · loading · empty · error`(loading · empty · error 는 `&ctx=measure` 도) · `filtered&kind=folding` · `filtered&kind=pivot` · `from-measure&kind=swing` · `empty&kind=pivot` · 시트 `default&sheet=1 · 2` · `from-measure&sheet=1 · 2` · `from-measure&kind=swing&sheet=1` · home(전체 높이) · measure-request 기본 · door-picked(첫 화면 + 전체 높이). a--* 는 범위 밖
- 시안 해시: sha256:e9e1765e50a4dd417ace82981b946082ea001dc812b1bb8d0865049adf792d34

> 라운드 23 회차 2 (재검수). 회차 1 파일은 design/05-review/history/preview-review-cases-r1.md 로 남김.
> code-hash --preview 결과 = index.json previewHash 일치 (sha256:e9e1765e…2d34).
> 바뀐 파일(15:01~15:12): CaseCard.tsx(새) · CaseList.tsx · Home.tsx · MeasureRequest.tsx · main.tsx · new.css. 나머지 b 화면 소스는 바뀌지 않았다.
> 직접 연 화면은 판정 근거로만 썼고 프로젝트에 저장하지 않았다(검수자 임시 폴더). 모든 화면 문서 폭 = 화면 폭(가로 넘침 없음) · 페이지 오류 0.
> 수치: preview 모드라 수치를 적지 않는다(§1). 크기 · 간격은 상대 표현이다.
> 문구: 시안 문구는 임시 — 문구 판정은 하지 않는다.

## 앞 회차 지적 재확인
- **pv-46 (선택 칩 화면 밖)** — 고쳐짐. `empty`(맥락 있음 · 없음) · `empty&kind=pivot` · `filtered&kind=folding` · `from-measure&kind=swing` 모두 첫 화면에서 선택 칩([✓ 피벗] · [✓ 폴딩] · [✓ 여닫이])이 칩 줄 안에 보인다. 피벗 · 폴딩은 가운데 가까이, 여닫이(마지막 칩)는 줄 끝까지 넘겨진 채 오른쪽에 붙어 보인다. 앞쪽 칩(전체 · 퍼펙트 · 2연동)을 고른 상태는 넘기지 않은 처음 모습 그대로 — 어색한 넘김 없음. 왼쪽 끝에 잘린 칩(「…이딩」)이 앞에 더 있음을 알린다.
- **pv-47 (홈/목록 예시 표시 불일치)** — 고쳐짐. 홈 시공 사례 4장이 case-list default 와 같은 순서(퍼펙트 실제 → 2연동 · 여닫이 · 폴딩 예시)이고, 같은 자리 같은 짙은 회색 「예시」 배지. 실제 먼저 · 예시 뒤.
- **pv-48 (empty 행동이 글자뿐)** — 고쳐짐. [전체 사례 보기]가 선 있는 흰 버튼(중간 크기)으로 바뀌어 위 회색 안내 문장과 분명히 다른 조작 요소로 읽힌다. 화면에서 칩 다음으로 유일한 행동이고 주 행동과 다툴 것이 없다.
- **pv-49 (보조 링크 글자색)** — 고쳐짐. 홈 [전체 보기]가 구간 제목 「시공 사례」보다 옅은 회색 · 덜 굵은 글자로 보여 제목 줄 안 위계가 선다. measure-request [이 문 사례 보기]도 같은 회색.
- **pv-50 ([이 문 사례 보기] 첫 화면 밖)** — 고쳐짐. door-picked 에서 질문 제목 아래 · 타일 그리드 위 가운데 한 줄로 첫 화면 안에 있다. 다만 회색 가운데 한 줄이라 누를 곳보다는 질문의 보조 설명처럼도 읽힌다 → 새 지적 pv-53(Minor).
- **pv-51 (default 에 이미 골라진 2연동)** — 고쳐짐. 기본 화면은 9칸 모두 빈 라디오 · [이 문 사례 보기] 없음 · 맨 아래 [다음]이 회색 면 + 옅은 선 + 옅은 글자로 비활성 모양. door-picked 는 2연동 타일이 진녹 선 + 옅은 면 + 채운 라디오로 골라짐 — 두 상태가 분명히 다르다.
- **pv-44 · pv-45** — 사용자가 두기로 한 이어받은 Minor. 소스 변화 없음(measure-request 타일 · onboarding) — open 그대로 둔다.

## b.case-list 사례 상세 시트 (회차 1 에서 판정 못 한 것)
- **맥락 있음(from-measure) · 실제 사례(`sheet=1`)**: 뒤 화면(머리 「‹ 실측 의뢰로」 · 칩 · 카드)이 딤으로 덮이고 아래에서 흰 시트. 위→아래: 손잡이 → 왼쪽 굵은 「시공 사례」 + 오른쪽 위 회색 원 X 닫기 → 정사각 사진 → 정보 3줄(회색 라벨 왼쪽 · 검정 값 오른쪽) → 별 5개 + 후기 한 줄 → 진녹 채운 전체 폭 **[이 문으로 고르기]**. 시트 안에서 가장 크고 강한 조작 요소이고 유일한 큰 버튼(F 맞음) · 닫기는 아이콘만이라 주 행동과 다투지 않는다. [이 문으로 가격 알아보기]는 그려지지 않는다 — §20.20 "맥락 안 시트 행동 = [이 문으로 고르기] 하나" 그대로.
- **맥락 있음 · 예시 사례(`sheet=2` · `kind=swing&sheet=1`)**: 별점 · 후기 대신 회색 안내 한 줄 「실제 후기가 아닌 예시 사례예요」, 버튼은 같은 [이 문으로 고르기]. 별점이 없어 실제 후기처럼 보이지 않는다. 다만 시트 사진 위에 「예시」 배지가 없다 → pv-52(Minor).
- **맥락 없음(`default&sheet=1 · 2`)**: 같은 시트 · 같은 자리 · 같은 모양에 글자만 [이 문으로 가격 알아보기]. 두 맥락의 차이가 버튼 글자 하나뿐이라 §20.20 "같은 자리 · 같은 모양, 글자와 도착만 다름" 과 맞다.
- 시트가 첫 화면 높이 안에 버튼까지 다 들어오고 버튼 아래 여백이 남는다. 가로 넘침 없음.

## b.case-list 나머지 상태 (회귀 확인)
- **default · filtered · from-measure**: 앞 회차와 같은 구성(칩 한 줄 → 2열 카드). 카드가 CaseCard 부품으로 바뀌었어도 사진 · 굵은 도어 종류 · 회색 지역 · 공간 · 예시 배지 모양이 그대로. from-measure 머리 「‹ 실측 의뢰로」와 가운데 제목이 붙지 않고 제목이 가운데를 지킨다.
- **loading(맥락 있음 · 없음)**: 칩 줄 + 카드 4장 뼈대, 앞 회차와 같다.
- **error(맥락 있음 · 없음)**: 칩 없음 → 3D 문 아이콘 → 굵은 제목 → 빨간 옅은 Callout → 진녹 [다시 시도] — 앞 회차와 같다(F 맞음).
- **empty**: pv-46 · pv-48 위 그대로. 이유(제목) · 할 일(보조) · 행동(버튼) · 선택된 칩이 모두 첫 화면에 있다.

## b.home · b.measure-request (회귀 확인)
- **home 전체 높이**: 바뀐 곳은 시공 사례 구간(제목 줄 · 카드)뿐. 주문 카드 [견적 확인하기]가 첫 화면의 가장 강한 조작 요소 그대로, [전체 보기]는 둘째 화면 구간 제목 줄 오른쪽 회색 작은 글자 — F 위반 없음. 시안 홈 카드는 눌러도 시트가 열리지 않는다(실제 홈은 이미 만든 시트가 있음 — 지적 아님).
- **measure-request**: 진행 막대 · 단계 · 질문 · 타일 그리드 · 모르겠어요 넓은 칸 · [다음]이 앞 회차와 같다. [다음] 막대는 시안 공통 스타일(toss.css "실제 화면은 sticky — 캡처에서는 본문 끝")로 본문 끝에 놓인다 — 이번 변경 탓이 아니고 앞 회차와 같다. 비활성 [다음]의 새 모양(new.css `.tb .t-bar [disabled]`)은 b 시안에서 measure-request 에만 걸린다(다른 disabled 버튼은 t-bar 밖) — 다른 화면 회귀 없음.
- 나머지 b 화면(order-detail · quote-checkout · my-orders · my · chat · splash · onboarding · login-start)은 소스가 바뀌지 않아 앞 판정 그대로.

## 지적
| id | 안.화면 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 상태 |
|---|---|---|---|---|---|---|---|
| pv-43 | b.measure-request | Minor | ui-detail:B · prd | 별칭 → 설명 간격이 8칸 모두 규칙 §20.11 의 x1 보다 좁다 (앞 라운드 회차 2 관찰). 앞 라운드 회차 3 에서 고쳐짐 | — | rules-builder | resolved |
| pv-44 | b.measure-request | Minor | ui-detail:A · prd | 「모르겠어요」 wide 칸 아이콘이 다른 칸 아이콘과 같은 크기로 보인다. §20.11 은 이 칸 아이콘을 더 작게(56) 정함 — 이번 default · door-picked 에서도 그대로 (사용자가 두기로 함) | wide 칸 아이콘을 56 으로 줄이거나 §20.11 을 72 로 고친다 (둘 중 하나로 일치) | rules-builder | open |
| pv-45 | b.onboarding | Minor | ui-detail:B · llm-inferred | 1장은 제목이 한 줄인데 글 칸이 두 줄 높이로 고정돼, 보조 글과 진행 점 사이가 그래픽–제목 사이만큼 벌어진다 (소스 변경 없음 — 그대로 · 사용자가 두기로 함) | 그대로 둬도 된다. 줄이려면 한 줄일 때 제목을 칸 아래쪽에 붙여 보조–점 간격을 x4 에 가깝게 | rules-builder | open |
| pv-46 | b.case-list (empty · empty&ctx=measure) | Major | prd · usability:변화제시성 · ui-detail:L | 고른 칩(피벗)이 칩 줄 오른쪽 화면 밖에 있어 첫 화면에 선택된 칩이 하나도 안 보였다. 회차 2: 진입 시 고른 칩을 가운데로 넘겨 empty · filtered(폴딩) · from-measure(여닫이) 모두 선택 칩이 첫 화면에 보인다 | — | rules-builder | resolved |
| pv-47 | b.home ↔ b.case-list | Major | prd · usability:일관성 · usability:사전방지성 | 같은 사례가 case-list 에서는 「예시」 배지, 홈에서는 배지 없이 실제 후기처럼 보였고 홈 순서도 예시가 첫 자리였다. 회차 2: 같은 카드 부품 · 같은 데이터로 배지 · 순서(실제 먼저) 일치 | — | rules-builder | resolved |
| pv-48 | b.case-list (empty) | Minor | ui-detail:H · ui-detail:F · llm-inferred | [전체 사례 보기]가 면 · 선 없는 굵은 검정 글자라 안내 문장의 끝줄처럼 읽혔다. 회차 2: 선 있는 중간 버튼으로 바뀌어 조작 요소로 분명히 읽힌다 | — | rules-builder | resolved |
| pv-49 | b.home · b.measure-request (door-picked) · b.case-list (empty) | Minor | ui-detail:A · prd | [전체 보기] · [이 문 사례 보기]가 보조색 대신 검정 굵은 글자로 보였다. 회차 2: 둘 다 보조 회색 · 덜 굵은 글자로 보이고 홈 제목 줄 위계가 선다 | — | rules-builder | resolved |
| pv-50 | b.measure-request (door-picked) | Minor | law:근접의 법칙 · usability:행동유도성 | [이 문 사례 보기]가 타일 9칸 아래 맨 끝이라 첫 화면에 안 보였다. 회차 2: 질문 제목 아래 · 그리드 위 가운데로 옮겨 첫 화면 안에 있다 | — | rules-builder | resolved |
| pv-51 | b.measure-request (default) | Minor | prd | 기본 화면에서 2연동이 이미 골라져 door-picked 와 구분되지 않았다. 회차 2: 기본은 아무것도 안 고름 · [이 문 사례 보기] 없음 · [다음] 비활성 모양 | — | rules-builder | resolved |
| pv-52 | b.case-list (사례 상세 시트 · 예시 사례, 맥락 있음 · 없음) | Minor | prd · usability:사전방지성 | 예시 사례 시트의 큰 사진 위에 「예시」 배지가 없다 — §20.13 은 "시트 안 사진에도 같은 자리 · 같은 배지"로 정했다. 예시라는 표시는 정보 3줄 아래 회색 안내 한 줄뿐이라, 큰 사진을 먼저 보는 사람에게는 카드에서 본 배지가 시트에서 사라진 것처럼 보인다. 별점 · 후기가 없어 실제 후기로 오인될 정도는 아니므로 Minor. 시안 시트는 안내 줄 위치(정보 아래 · 규칙은 사진 바로 아래)와 사진 비율(정사각 · 규칙은 4:3)도 §20.13 과 다르다 — 빌드는 실제 홈 시트(src/screens/home/CaseDetailSheet.tsx)를 재사용하므로 시안만의 차이로 본다 | 시안 시트 사진 왼쪽 위에도 카드와 같은 배지를 얹고 안내 줄을 사진 바로 아래로 옮겨 §20.13 과 맞춘다. 실제 시트가 규칙대로인지는 P5 에서 겹침 화면 캡처로 확인 | rules-builder | open |
| pv-53 | b.measure-request (door-picked) | Minor | ui-detail:H · llm-inferred | [이 문 사례 보기]가 질문 제목 바로 아래 가운데 회색 한 줄이라, 버튼보다는 질문의 보조 설명(부제)처럼 읽힐 수 있다. 면 · 선 · 화살표 같은 누름 단서가 없고 위 「6단계 중 1단계」 · 제목과 같은 가운데 정렬 글 묶음에 붙어 있다. 주 행동 [다음]과 다투지 않는 위치 · 강도는 맞다(F) | 보조 강도는 유지하고 누름 단서만 더한다 — 끝에 작은 › 화살표(홈 [전체 보기]와 같은 처리로 맞추면 일관), 또는 제목과의 사이를 조금 더 벌려 별개 요소로 보이게. §20.20 결정이므로 rules-builder 판단 | rules-builder | open |

## 이번 시안으로 판정하지 못한 것 (지적 아님 — 확인 요청)
- **[이 문으로 고르기] 를 누른 뒤의 도착**(measure-request 로 돌아가 그 종류가 골라진 상태) · **뒤로 '실측 의뢰로' 동작** · **칩 · [전체 사례 보기] · [다시 시도] 뒤 맥락 유지**: 시안은 정적이라 이동을 볼 수 없다. 모양만 판정했다.
- **`filtered&kind=pivot`**: 결과 0건이 빈 카드 자리로만 나온다(안내 없음). 확인용 진입의 목업 조합이라 판정하지 않았다 — 실제로는 0건이면 empty 상태가 된다(screens.json). P4 에서 filtered → empty 전환이 맞는지 확인.
- **loading 중 선택 칩**: `loading&ctx=measure` 에서도 [전체]가 선택돼 있다. from-measure 직후 loading 이면 고른 종류가 선택돼 있어야 자연스럽다 — 회차 1 과 같이 시안 목업 값으로 보며 P4 에서 확인.
- **360 · 430 폭 · 칩 높이(medium vs 다른 화면 large)**: 390 만 보았다. P4 measure 몫(회차 1 과 같음).

## 요약
- Critical 0 · Major 2 · Minor 9 (미해결 Critical 0 · Major 0 · Minor 4 — pv-44 · pv-45 이어받음 · pv-52 · pv-53 새로)
- 판정: PASS — 미해결 Critical/Major 0 (라운드 2/3). 남은 Minor 4 는 막지 않는다
