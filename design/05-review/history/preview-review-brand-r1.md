# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B) · a(참고) × home · measure-request · login-start · case-list(대표) + b 나머지 order-detail · quote-checkout · my-orders · my · chat · splash · onboarding(회귀) · 브랜드 색 변경 라운드(§20.21) · 검수일 2026-11-10 · 회차 1
- 캡처: design/05-review/preview/{a,b}--{screen}.png 전부 22장 (화면마다 mobile 390×844)
- 시안 해시: sha256:abdf525ed2fd71ac0ccc20fc428e5715c8a2e5315784b3647db0371a7e287d26

> 브랜드 색 라운드 회차 1. 앞 파일(시공 사례 라운드 회차 3)은 design/05-review/history/preview-review-cases-r3.md 로 남김.
> code-hash --preview 결과 = index.json previewHash 일치 (sha256:abdf525e…7d26).
> 색은 시안 공통 src/preview/shared/brand-v2.css(§20.21.2 값 16개)가 brand.css(진녹) 뒤에 덮는다 — a · b 모두 import 확인.
> 수치: preview 모드라 measure 값을 적지 않는다(§1). 아래 대비값은 화면을 잰 값이 아니라 §20.21.1 hex 를 WCAG 상대 휘도 식으로 검산한 계산값이다. 문구는 판정하지 않는다.

## 대비 검산 (계산값 · §20.21.1 과 대조)
- §20.21.1 표의 값은 모두 맞다: #F57231/흰 2.86 · #C8501A/흰 4.55 · #A8410F/흰 6.13 · #A8430F/흰 6.04 · /#F2F3F5 5.44 · /#FEEFE7 5.39 · #51B95E/흰 2.48 · /#F2F3F5 2.24 · #3B9A4A/흰 3.56 · #2A7F3A/흰 5.01 · #1F6A2E/흰 6.65 · /#EAF7EC 6.02 · #C8501A/#FFF7DE 4.25 · #C8501A/#FEE500 3.56.
- 표에 없는 조합: #C8501A 글자/회색 바탕 #F2F3F5 = **4.10** (본문 글자 4.5 미달 → pv-56) · #1F6A2E/#F2F3F5 5.99 · #3B9A4A 선/#EAF7EC 면 3.22(비텍스트 3:1 통과) · **#C8501A 대 #2A7F3A 휘도 대비 1.10** — 주황 면과 진한 그린 면은 밝기가 거의 같아 색각 차이(적록)가 있으면 색만으로는 구분되지 않는다(아래 관찰 4).

## 관찰 — 요청받은 항목별
1. **1:2:7 비율(주황 아껴 쓰기)** — 지켜졌다(아래 pv-54 예외). b 화면마다 주황은 주 행동 채움 버튼 하나 + 하단 탭 안 읽음 숫자 배지뿐: home(첫 카드 [견적 확인하기] · 탭 배지) · order-detail · quote-checkout · onboarding(하단 [다음]) · my-orders · my(탭 배지만). measure-request default · login-start · case-list · chat · splash 는 주황이 0. 그린은 진행 막대 · 단계 라벨 · 선택 칩/타일 · 체크 글머리 · 탭 현재 칸 · 탭 밑줄 · 내 말풍선 · PageDots · 차감 금액 · 「결제 완료」 글자에 쓰였고, 나머지는 흰 카드 + 회색 바탕이다. 면적으로는 바탕이 압도적이고 그린 UI 는 가는 선 · 옅은 면 위주라, 그린 면적 대부분은 3D 그래픽이 채운다.
2. **주 행동 우세(F)** — 모든 b 화면에서 주황 채움 버튼이 가장 강한 조작 요소다. home 은 첫 카드 [견적 확인하기]가 둘째 카드 회색 [우리 집 중문 가격 알아보기]보다 확실히 세다(두 번째 행동이 회색 면이라 다투지 않는다). chat 은 카드 안 [견적 확인하기]가 회색 면, [보내기]는 비활성 회색 — 주황 없음이 맞다(입력 전).
3. **주황 주 버튼 vs 그린 선택** — 모양으로는 분명히 갈린다: 주황은 전체 폭 채움 · 가운데 흰 글자, 그린은 옅은 면 + 선 + 진한 글자(칩 · 타일). 단 **SEED Checkbox · RadioGroup 의 켜짐 표시가 주황으로 남아** 선택 표시에 주황이 섞인다(pv-54).
4. **적록 색각** — 주 버튼 #C8501A 와 진한 그린 #2A7F3A(체크 원 · 아바타 폴백 면)는 밝기가 거의 같다(1.10). 지금 화면에서는 모양(버튼 vs 작은 원 · 선)과 글자가 뜻을 말하므로 지적하지 않는다. 다만 pv-54 를 고치지 않으면 "주황 동그라미 = 선택" 과 "그린 동그라미 = 선택" 이 한 앱에 섞이므로 같이 고친다.
5. **진녹 3D 그래픽과 새 UI 색(범위 밖 · 의견)** — 심하게 어긋나지 않는다. 3D 의 진녹(지붕 · 열쇠 · 동전 · 체크 배지 · 아이콘)이 서브 그린 계열이라 체크 글머리 · 옅은 그린 원과 한 가족으로 읽힌다. 눈에 걸리는 곳은 둘: ① onboarding — 3D 동전 · 체크 배지의 깊은 진녹 바로 아래 PageDots 현재 점이 밝은 #51B95E 라 같은 화면에 그린이 두 톤으로 보인다 ② login-start · splash — 화면에 주황이 하나도 없고 큰 3D 집(진녹 지붕 · 열쇠) + 로고 점(그린)만 있어, 첫인상은 여전히 "그린 브랜드"다. "메인 = 주황" 이라는 결정이 첫 화면에서는 안 보인다. 3D 재렌더 · 로고 라운드에서 다룰 일이라 지적으로 올리지 않는다.
6. **warning · critical 과 주황** — 구분된다. order-detail 의 「견적 확인 대기」 배지 · 「견적 기한」 칸 · quote-checkout 의 기한 알약은 연노랑 면 + 진한 갈색 글자로, 주황 버튼과 색상(hue) · 모양이 다르고 노랑 면 위 주황 글자는 없다(§20.21.5-1 맞음). critical(빨강)은 이번 캡처에 없다 — error 화면 캡처가 없어 판정 못 함(아래).
7. **카카오 노랑 인접** — login-start(기본)에는 주황이 없어 인접 문제 없음. 노랑은 카카오 버튼 하나, 나머지 소셜은 흰 면 + 선. 주황 [다시 시도]가 함께 나오는 login-start.error 는 캡처가 없어 판정 못 함(소스상 brandSolid large — §20.21.5-2 와 맞는 구성).
8. **당근처럼 보이는가** — 아니다. 주황이 더 어두운 번트 계열(#C8501A)이고 화면당 한 번만 나오며, 탭 현재 · 칩 · 체크 · 진행이 모두 그린이라 앱 전체 인상은 "흰 · 회색 + 그린, 행동만 주황"이다. 남은 당근 신호는 하단 탭의 주황 숫자 배지 정도로, 약하다.
9. **회귀(b 나머지)** — 레이아웃 · 위계 · 줄바꿈 변화 없음. 색만 바뀌었고 진녹이 남은 UI 조각은 보이지 않는다(3D · 로고 제외). 이어받은 Minor pv-44 · pv-45 · pv-52 는 그대로 보인다(색 라운드 대상 아님).

## 지적
| id | 안.화면 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 상태 |
|---|---|---|---|---|---|---|---|
| pv-54 | b.quote-checkout · a.measure-request (+ 같은 부품: b.measure-request door-picked · login-sms 동의 체크) | Major | prd · ui-detail:L · usability:일반화 가능성 · law:유사의 법칙 | §20.21.4 는 Checkbox 켜짐 · RadioGroup 선택을 그린으로 정했는데, SEED Checkbox · RadioGroup 부품은 내부에서 `bg-brand-solid` 를 써서 **주황으로 켜진다**. b.quote-checkout: [필수] 환불 동의 체크가 주황 채움 + 흰 체크로, 바로 아래 주황 [결제하기]와 한 화면에 주황 면 둘 — 체크가 행동 색처럼 읽히고 바로 위 옵션 칩(그린 선택)과 선택 색이 다르다. a.measure-request: 고른 2연동의 라디오 점이 주황 — [다음] 주황과 같은 색. b.measure-request door-picked 도 같은 SEED RadioGroup(shared/toss.tsx)이라 그린 선 · 옅은 그린 면 타일 안에 주황 라디오 점이 들어간다(이번 캡처는 default 뿐이라 소스로 확인). 시안 CSS(toss.css · b.css · auth.css)에 radiomark · checkbox 를 그린으로 바꾸는 덮어쓰기가 없고, §20.21.7 빌더 목록도 프로젝트 CSS 의 brand 클래스만 다뤄 SEED 부품 내부 색을 어떻게 바꿀지 빠져 있다 | §20.21.7 에 SEED Checkbox(켜짐 면) · RadioGroup(선택 점 · 선) · Switch(켜짐) 의 내부 색을 positive 로 돌리는 방법(부품 범위 덮어쓰기 선택자 또는 래퍼)을 적고, 시안 brand-v2.css 에도 같은 덮어쓰기를 넣어 다시 캡처 — door-picked 와 quote-checkout 동의 체크가 그린으로 보이는지 확인 | rules-builder | open |
| pv-55 | (계약) MasterCard 아바타 폴백 · order-detail | Minor | prd · usability:일반화 가능성 | §20.21.4 · §20.21.7-5 는 아바타 폴백을 그린 `fg-positive` 면으로 정했는데 custom-registry.json MasterCard 는 아직 "아바타 폴백 = bg-brand-solid" 다(§20.21.6 이 스스로 "registry 에는 현행 토큰이 남아 있음"이라 적음). 시안 아바타는 흰 원 + 회색 이니셜이라 화면에선 안 보이지만, 빌더가 registry 를 따르면 order-detail 담당 기사님 카드에 주황 원이 생겨 주 버튼과 주황 면 둘이 된다 | custom-registry MasterCard structure 문구의 폴백 토큰을 `fg-positive` 면 + `fg-neutral-inverted` 이니셜로 고쳐 규칙과 한 값으로 | rules-builder | open |
| pv-56 | (규칙) §20.21.1 fg-brand 링크 글자 | Minor | prd · usability:이해가능성 | `fg-brand`(#C8501A) 를 "주황 글자 · 링크 4.55:1" 로 정했지만 이 값은 흰 바탕 기준이다. B안 화면 바탕은 회색(#F2F3F5) 이고 그 위 주황 글자는 4.10 으로 본문 글자 4.5 에 못 미친다(계산값). 이번 시안에는 주황 글자 링크가 없어 화면에서 보이진 않는다 | §20.21.1 · 20.21.4 에 "fg-brand 글자는 흰 면 위에서만, 회색 바탕 위 주황 글자는 fg-brand-contrast(#A8430F, 5.44)" 를 덧붙인다 | rules-builder | open |
| pv-44 | b.measure-request | Minor | ui-detail:A · prd | 「모르겠어요」 wide 칸 아이콘이 다른 칸 아이콘과 같은 크기로 보인다. §20.11 은 이 칸 아이콘을 더 작게(56) 정함 — 이번 default 캡처에서도 그대로 (사용자가 두기로 함) | wide 칸 아이콘을 56 으로 줄이거나 §20.11 을 72 로 고친다 (둘 중 하나로 일치) | rules-builder | open |
| pv-45 | b.onboarding | Minor | ui-detail:B · llm-inferred | 1장은 제목이 한 줄인데 글 칸이 두 줄 높이로 고정돼, 보조 글과 진행 점 사이가 그래픽–제목 사이만큼 벌어진다 (이번에도 그대로 · 사용자가 두기로 함) | 그대로 둬도 된다. 줄이려면 한 줄일 때 제목을 칸 아래쪽에 붙여 보조–점 간격을 x4 에 가깝게 | rules-builder | open |
| pv-52 | b.case-list (사례 상세 시트 · 예시 사례) | Minor | prd · usability:사전방지성 | 예시 사례 시트의 큰 사진 위에 「예시」 배지가 없다 — §20.13 은 "시트 안 사진에도 같은 자리 · 같은 배지". (앞 라운드에서 이어받음 · 이번 캡처는 기본 목록이라 시트를 보지 못함) | 시안 시트 사진 왼쪽 위에도 카드와 같은 배지 · 안내 줄을 사진 바로 아래로. 실제 시트는 P5 겹침 화면 캡처로 확인 | rules-builder | open |

## 이번 시안으로 판정하지 못한 것 (지적 아님 — 확인 요청)
- **a 의 home · login-start · case-list**: a 시안에는 이 세 화면이 없어 세 캡처 모두 order-detail 로 대체돼 찍혔다(a--home · a--login-start · a--case-list = a--order-detail 과 같은 화면). §20.21 시안 줄의 "a · b 양쪽" 은 실제로는 a 에서 order-detail · quote-checkout · measure-request 만 해당한다. 방향은 B 확정이라 판정은 b 로 했다.
- **선택 상태 캡처 없음**: measure-request door-picked · case-list 시트 · login-start.error(주황 [다시 시도] + 카카오 노랑) · error 화면(critical 빨강과 주황) · Switch 켜짐 · DatePicker 선택된 날 · 별점 · 색종이(motion 시안은 아직 brand 토큰 그대로 — 앱 반영은 §20.21.7-4) — 캡처 목록에 없다. pv-54 수정 뒤 다시 캡처할 때 door-picked 와 login-start.error 를 함께 넣어 달라.
- **360 · 430 폭 · lint-tokens**: rules-builder 보고대로 미확인 · 미실행. 390 만 보았다 — P4 measure · 게이트 몫.

## 요약
- Critical 0 · Major 1 · Minor 5 (미해결 Critical 0 · Major 1 · Minor 5)
- 판정: FAIL — 미해결 Major 1 (pv-54 · 담당 rules-builder · 라운드 1/3)
