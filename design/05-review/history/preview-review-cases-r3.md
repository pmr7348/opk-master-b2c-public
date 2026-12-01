# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B · 2안 새로 고르지 않음) × measure-request(door-picked · default 회귀) · 나머지 시공 사례 범위(case-list · home)는 소스 변경 없음 확인 · 검수일 2026-11-10 · 회차 3
- 캡처: design/05-review/preview/b--measure-request.png (mobile 390×844) + 같은 시안 주소 `?screen=measure-request&state=door-picked` · 기본 주소를 390×844 로 직접 연 화면(첫 화면 + 전체 높이). a--* 는 범위 밖
- 시안 해시: sha256:333442082902d8ed4d081ec7fdf171965451e7b03c54cd6c9d395ab53a2e7c99

> 라운드 23 회차 3 (재검수 · 짧게). 회차 2 파일은 design/05-review/history/preview-review-cases-r2.md 로 남김.
> code-hash --preview 결과 = index.json previewHash 일치 (sha256:333442082902…7c99).
> 바뀐 파일: MeasureRequest.tsx(15:36) 하나 — [이 문 사례 보기] 끝에 › 아이콘(x4) 추가. 다른 b 화면 소스 · new.css 는 회차 2 뒤 바뀌지 않았다. rv-118 은 visual-spec · seed-map 문서만이라 시안 판정 대상 아님.
> 직접 연 화면은 판정 근거로만 썼고 프로젝트에 저장하지 않았다(검수자 임시 폴더). 문서 폭 = 화면 폭(가로 넘침 없음) · 페이지 오류 0.
> 수치: preview 모드라 수치를 적지 않는다(§1). 크기 · 간격은 상대 표현이다. 문구 판정은 하지 않는다.

## 앞 회차 지적 재확인
- **pv-53 (누름 단서 없음 · rv-120)** — 고쳐짐. door-picked 첫 화면에서 「이 문 사례 보기 ›」가 질문 제목 아래 · 그리드 위 가운데 한 줄. › 는 글자와 같은 회색 · 글자 높이 정도의 작은 크기로 글자 바로 뒤에 붙어, 부제가 아니라 다른 곳으로 넘어가는 링크로 읽힌다(앱 안 다른 › 줄 — 주문 상세 [고객센터 문의 ›] · 채팅 [주문 상세 ›]와 같은 신호). 제목과의 사이도 제목 줄 간격보다 넓어 별개 요소로 보인다.
  - 보조 강도 유지: 면 · 선 없음 · 회색 · 제목보다 작고 덜 굵다. 화면에서 가장 강한 조작 요소는 맨 아래 전체 폭 진녹 채운 [다음] 그대로, 그 다음이 진녹 선의 골라진 2연동 타일 — [이 문 사례 보기 ›]는 그 둘보다 확실히 약하다(F 맞음).
  - 홈 [전체 보기]는 › 없이 글자뿐이다. 그쪽은 구간 제목 줄 오른쪽 자리(관례상 링크 자리)라 단서가 자리로 주어지고, 이쪽은 가운데 단독 줄이라 › 가 필요하다 — 자리가 달라 처리가 다른 것으로 보고 지적하지 않는다.
- **회귀 확인 — measure-request**: default 는 9칸 빈 라디오 · [이 문 사례 보기] 없음 · [다음] 비활성 모양 그대로(캡처 b--measure-request.png 와 직접 연 화면 같음). door-picked 는 2연동 진녹 선 + 옅은 면 + 채운 라디오 · [다음] 진녹 활성 · 진행 막대 · 단계 · 질문 · 모르겠어요 넓은 칸 모두 회차 2 와 같다. › 가 붙어도 줄이 한 줄 그대로(줄바꿈 없음 · G 맞음).
- **나머지(case-list · home · 다른 b 화면)**: 소스 변경 없음 — 회차 2 판정 그대로.
- **pv-44 · pv-45 · pv-52** — 이어받은 Minor. 소스 변화 없음 — open 그대로.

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
| pv-53 | b.measure-request (door-picked) | Minor | ui-detail:H · llm-inferred | [이 문 사례 보기]가 질문 제목 아래 가운데 회색 한 줄이라 질문의 보조 설명(부제)처럼 읽힐 수 있었다. 회차 3: 글자 끝에 작은 › 화살표가 붙어 글자와 같은 회색 · 같은 줄에서 "눌러서 넘어가는 곳"으로 읽힌다. 면 · 선 없는 보조 강도 그대로이고 [다음]과 다투지 않는다 | — | rules-builder | resolved |

## 이번 시안으로 판정하지 못한 것 (지적 아님 — 확인 요청)
- **[이 문으로 고르기] 를 누른 뒤의 도착**(measure-request 로 돌아가 그 종류가 골라진 상태) · **뒤로 '실측 의뢰로' 동작** · **칩 · [전체 사례 보기] · [다시 시도] 뒤 맥락 유지**: 시안은 정적이라 이동을 볼 수 없다. 모양만 판정했다.
- **`filtered&kind=pivot`**: 결과 0건이 빈 카드 자리로만 나온다(안내 없음). 확인용 진입의 목업 조합이라 판정하지 않았다 — 실제로는 0건이면 empty 상태가 된다(screens.json). P4 에서 filtered → empty 전환이 맞는지 확인.
- **loading 중 선택 칩**: `loading&ctx=measure` 에서도 [전체]가 선택돼 있다. from-measure 직후 loading 이면 고른 종류가 선택돼 있어야 자연스럽다 — 회차 1 과 같이 시안 목업 값으로 보며 P4 에서 확인.
- **360 · 430 폭 · 칩 높이(medium vs 다른 화면 large)**: 390 만 보았다. P4 measure 몫(회차 1 과 같음).

## 요약
- Critical 0 · Major 2 · Minor 9 (미해결 Critical 0 · Major 0 · Minor 3 — pv-44 · pv-45 · pv-52 이어받음)
- 판정: PASS — 미해결 Critical/Major 0 (라운드 3/3). 남은 Minor 3 은 막지 않는다
