# 전체 서비스 UI · GUI 디테일 정밀 검수 (별도 점검 · 승인 게이트용 아님)

- 대상: 소비자 앱 20화면 · 상태 120 · 겹침 78 — 캡처 `design/04-build/captures/` 198장 (코드 해시 `sha256:21d0568690bebbe1b219e15e3c83ea4620dedff036a17d0230dcf4ad8b0db4d3`, 검수 시점 `code-hash` 결과와 같음)
- 검수일: 2026-11-06 · 검수자: ux-auditor (사용자 요청 별도 점검)
- 기준: `guides/ui-detail.md` §3 (A~M) · `design-rules.md` (B안 소프트 카드 · 진녹 #2B8024 단색 · 3D 그래픽 중점) · "평범하면 실패" 최상급 기준 — 통과선이 아니라 "최고 수준이 되려면 무엇이 부족한가"
- 본 방법: 캡처를 Read 로 직접 열어 봄 (화면별 기본 상태 · 주요 상태 · 대표 겹침 화면 위주 약 110장, 같은 바탕 위 같은 시트가 반복되는 겹침 캡처는 대표 1장으로 대조) + 개발 서버 5412 를 Playwright 로 360 폭에서 직접 열어 봄 (홈 · 의뢰 1단계 · 예상 가격 · 의뢰 확인 · 실측비 결제 · 견적 결제 · 주문 상세 견적 도착 · 마이 · 온보딩 2 · 채팅) + 360 · 390 · 430 · 520 넘침은 같은 해시의 `design/04-build/evidence/responsive-check.json`(792건 · 문제 0) 확인
- 수치는 모두 `measure` 측정값이다 (측정: 경로 표기). 측정이 없는 관찰은 상대 표현으로만 적었다.
- 승인 대상 파일(`review.json` · `fix-list.md` · `captures/index.json`)은 건드리지 않았다.
- 심각도: Critical(과업을 막음) · Major(목표 단계 미달 · 확정 규칙 위반이 보임 · 여러 사용자가 헤맴) · Minor(다듬기) · Polish(최상급으로 가기 위한 결)

---

## 요약

### 총평
뼈대는 탄탄하다. 연회색 바탕 + 선 없는 흰 r6 카드 + 아래 고정 흰 행동 영역 + 진녹 단색이라는 B안 문법이 20화면 내내 흔들리지 않고, 견적 결제 · 보상 결과처럼 돈이 걸린 화면은 숫자 위계가 토스 급으로 정리돼 있다. 넘침 0 · 측정한 누르는 영역 모두 40 이상으로 기능 품질도 좋다.
그러나 "최상급" 기준에서 보면 **3D 그래픽이 한 세트로 보이지 않는 것**이 가장 크다 — 3D 중점 방향인데 아이콘마다 색 계열(파랑 금고 · 민트 클립보드 · 주황 상자 · 라벤더 수화기 · 무지개 폭죽 · 하늘색 구름)과 그림 문법(이모지풍 vs 커스텀 플라스틱)이 섞여 "모아 온 아이콘"처럼 읽힌다. 두 번째는 **경고(기한) 글자색과 보조 탭 글자의 대비 부족**(AA 미달), 세 번째는 **예외 · 빈 · 로딩 상태가 화면마다 다른 모양**이라 같은 앱의 같은 순간처럼 느껴지지 않는 점이다. 기본 화면은 완성도가 높고, "상태의 가장자리"에서 결이 흐트러진다.

### 강점 3
1. **시스템 일관성** — 바탕 · 카드 · 모서리 · 하단 행동 영역 · 시트(위 r6 · 손잡이 · 원형 닫기)가 20화면 · 78 겹침에서 같은 부품으로 반복된다. 비활성 주 버튼(회색 면 + 1px 선)도 화면 · 시트를 가리지 않고 같다.
2. **돈 화면의 숫자 위계** — quote-checkout 은 라벨 + 부가세 배지 → 큰 총액 → 기한 알약 → 안내 한 줄이 가운데 한 블록으로 묶이고, 실측 수치 칸 + 줄자 사진 + 기사님 메모가 근거를 보여 준다. issue-result.compensation 의 "OPK 판단 · 보상 금액 · 지급 방법"도 같은 수준.
3. **상태 · 폭 견고성** — 120상태 + 78겹침이 모두 그려지고, 360~520 폭에서 가로 넘침 0(`responsive-check.json`), 측정한 보조 조작(약관 보기 · 자세히 보기 · 건너뛰기 · 둘러보기 · 취소)의 누르는 영역 모두 높이 40 이상.

### 가장 큰 개선 5
1. **3D 아이콘 세트 통일** (ui-01 · ui-02 · ui-03) — 색 계열을 진녹 · 크림 · 노랑 셋으로 묶고, 이모지풍(폭죽 · 손 · 구름)과 회색 위주 아이콘(취소 문틀 · 지역 밖 · 반려 문서)을 같은 플라스틱 문법으로 다시 만든다.
2. **경고 글자 · 보조 탭 대비** (ui-04 · ui-05 · ui-21) — 기한 경고 글자 3.74~4.12:1, 내 주문 비선택 탭 3.11:1, 달력 요일 3.42:1. 경고 글자색을 한 단계 진하게, 비선택 탭은 보조색(6:1대)으로.
3. **예외 · 빈 · 로딩 상태 한 패턴으로** (ui-06 · ui-07 · ui-12 · ui-13) — 스플래시 · 로그인 시작 · 탭 화면 · 일반 화면의 오류가 버튼 크기 · 자리 · 아이콘 유무가 모두 다르다. 빈 상태는 위 1/3 에 몰리고 아래가 비며, 홈 로딩 뼈대는 실제 배치와 다르다.
4. **주 행동 위계가 흔들리는 곳** (ui-06 · ui-14 · ui-15 · ui-16) — 로그인 오류에서 [다시 시도](높이 40)가 카카오(52)보다 작고, 채팅 번호 경고의 잠긴 [보내기] · 안심번호 연결 중 [취소] · 지역 밖 [알림 신청 완료]가 "누를 수 있는지"가 모호하다.
5. **같은 부품, 다른 모양** (ui-08 · ui-09 · ui-10 · ui-11) — 지갑 잔액 카드가 마이와 지갑에서 배치가 다르고, 상태 머리글 셋째 줄이 세 가지 글자 모양, 같은 라벨 배지가 상태에 따라 다른 색, [인증번호 다시 받기]가 화면마다 다른 폭.

---

## 지적

| id | 화면.상태 | 심각도 | 무엇이 문제 | 왜 (근거 태그) | 고칠 방향 | 담당 | 측정 근거 |
|---|---|---|---|---|---|---|---|
| ui-01 | 전 화면 3D 아이콘 (my 메뉴 · deposit 합계 · masked-call · wallet.empty · deposit.empty · my-orders.empty · 모든 error · done · as-request.submitted · withdraw) | Major | 3D 아이콘 색 계열이 섞였다: 품질보증금(금고 · 방패)은 파랑-은색, 안심번호 수화기는 라벤더 흰색, 빈 내역 클립보드는 민트, 빈 주문 상자는 주황, 오류 구름은 하늘색, 폭죽은 빨강 · 파랑 · 분홍 무지개. 진녹 · 크림 · 노랑 계열로 만든 나머지(지갑 · 도어 · 가격표 · 신뢰 메달)와 한 세트로 읽히지 않는다 | `design-rules` §16.8 "아이콘 세트는 진녹 · 노랑 계열 한 가지, 파랑 등 다른 색 계열을 섞지 않는다" · §0 오렌지 금지 · `ui-detail:M` · `usability:일관성` | 색 기준표(진녹 #2B8024 · 크림 · 노랑 + 유리만 옅은 하늘)를 정하고 my-deposit · masked-call · empty-history · empty-orders · network-error · celebrate 를 다시 생성. 금속 · 파랑 재질 금지 | 소스 (3D 그래픽) · rules-builder (색 기준표 §14 에 명문화) | — (시각 관찰) |
| ui-02 | order-detail.done · completion-review.review · as-request.submitted (celebrate) · withdraw.default (손) · 모든 error (구름) | Minor | 폭죽 · 흔드는 손 · 구름+플러그는 이모지풍 그림이라, 통통한 플라스틱 3D 로 만든 도어 · 지갑 · 가격표와 그림 문법이 다르다. 완료 · 축하처럼 감정이 큰 순간일수록 앱 고유 그래픽이 아닌 "흔한 이모지"로 보인다 | `ui-detail:M` · `ref:toss` (고유 3D 세트) · "평범하면 실패" 기준 · `llm-inferred` | 완료 = 진녹 체크가 달린 문틀 · 축하 리본, 탈퇴 = 문 닫히는 그림, 오류 = 끊어진 문 손잡이 등 **도어 모티프**로 같은 질감 다시 생성 | 소스 | — |
| ui-03 | order-detail.closed · measure-request.out-of-area · issue-result.rejected · issue-result.default · withdraw.blocked | Minor | 아이콘 뜻 · 톤 어긋남: 취소(closed-x)는 회색 문틀에 **진녹** 엑스(진녹 = 완료 · 선택의 색), 지역 밖 · 반려는 회색 위주라 다른 아이콘보다 흐리고 무게가 가볍다. "문제를 접수했어요"(정상 접수)에 노란 경고 삼각형을 써서 실제보다 경보처럼 읽힌다 | `design-rules` §4 (진녹 = 완료 · 선택) · §16.8 rv-72 (뜻이 상태와 맞는 것만) · `usability:일치` | 취소 엑스는 회색 · 위험 계열, 지역 밖 · 반려도 같은 채도 · 무게로. issue-result.default 는 "접수 완료" 뜻(서류 + 진녹 체크)으로 바꾸고 경고 삼각형은 withdraw.blocked 에만 | 소스 · rules-builder (§16.8 배치표) | — |
| ui-04 | order-detail.quote-ready · payment-pending · home.default/multiple 주문 카드 · my-orders.default 주문 줄 | Major | 기한 경고 글자(진한 황토색)가 바탕 대비 AA 기준(4.5:1)에 못 미친다 — 주문 상세 머리글 경고 줄 16px · 대비 3.74:1, 홈 주문 카드 · 내 주문 줄 기한 14px · 대비 4.12:1. 이 앱에서 가장 중요한 "놓치면 생기는 일" 글이 가장 읽기 어렵다 | `usability:접근성` · `ui-detail:A` · `design-rules` §7 "기한 남은 기간 글자는 3순위 보조색으로 두지 않는다" · `pyramid-2` | `--seed-color-fg-warning-contrast` 계열 중 바탕 대비 4.5 이상인 값으로 한 단계 진하게 (토큰 덮기는 brand.css 한 곳) | rules-builder (토큰 결정) · prototype-builder | 측정: design/04-build/evidence/ui-hdr--order-detail--quote-ready--audit.json · ui-warn--home--default--audit.json · ui-warn--my-orders--default--audit.json |
| ui-05 | my-orders.default · finished (상단 탭) | Major | 비선택 탭 "끝난 주문" 글자 14px 굵게 · 대비 3.11:1 — 비활성처럼 흐려 보여 누를 수 있는 탭으로 덜 읽힌다 (하단 탭 바 비선택 라벨은 6.62:1 로 충분) | `ui-detail:L` (누를 수 있는 요소가 비활성처럼 보이면 위반) · `usability:접근성` | 비선택 탭 글자를 `--seed-color-fg-neutral-muted`(하단 탭과 같은 값)로 | prototype-builder | 측정: design/04-build/evidence/ui-warn--my-orders--default--audit.json |
| ui-06 | login-start.error | Major | 오류 회복 주 버튼 [다시 시도]가 높이 40 · 글자 14px 인데 바로 아래 [카카오로 계속하기]는 높이 52 · 글자 18px · 노랑 채움. 주 행동이 아래 보조보다 작고 약해서 눈이 카카오로 먼저 간다. 같은 화면에 진한 채움 버튼이 둘 | `ui-detail:F` · `design-rules` §8 (주 행동이 가장 크고 대비 강함 · brandSolid 하나) · `law:피츠의 법칙` | 오류 상자 안에 [다시 시도]를 텍스트 버튼으로 넣거나, 주 버튼이면 `large`(52)로. 카카오 버튼과 둘 중 하나만 채움 | prototype-builder · rules-builder (§19.3 오류 배치) | 측정: design/04-build/evidence/ui-login-err--login-start--error--audit.json |
| ui-07 | splash.error · login-start.error · home/my-orders/my.error · order-detail.error 등 예외 | Minor | 예외 화면 모양이 네 갈래다: 스플래시 = 로고 + 문장 + 가운데 작은 버튼(83.6×40 · 14px) · 아이콘 없음 / 로그인 시작 = 시트 안 빨간 상자 + 40 버튼 / 탭 화면 = 구름 아이콘 + 제목 + 상자 + 본문 안 52 버튼 / 일반 화면 = 같은 머리글 + 아래 고정 버튼. 같은 "연결 실패"가 진입점마다 다르게 보인다 | `usability:일관성` · `design-rules` §7 error · §16.7 · `ui-detail:E` | 스플래시 오류도 network-error 64 + t10 제목 + 아래 고정 [다시 시도] large 로 통일(§19.1 수정). 규칙에 "예외는 진입점 관계없이 한 모양" 한 줄 추가 | rules-builder · prototype-builder | 측정: design/04-build/evidence/ui-splash--splash--error--audit.json · ui-icon--home--error--audit.json · ui-icon--order-detail--error--audit.json |
| ui-08 | wallet.default · empty · my.default (지갑 요약) | Minor | 같은 "지갑 잔액" 카드가 두 화면에서 배치가 다르다 — 마이: 아이콘 오른쪽에 라벨(x 92)과 금액(x 92)이 한 시작선, 지갑: 라벨은 아이콘 오른쪽(x 88)인데 금액은 카드 왼쪽(x 36)으로 내려와 시작선이 둘 | `ui-detail:D` (정렬 기준선 하나) · `usability:일관성` | 한 부품으로 묶어 같은 배치(마이 방식 — 아이콘 칸 오른쪽에 라벨 · 금액 한 시작선)로 | prototype-builder | 측정: design/04-build/evidence/ui-wal--wallet--default--audit.json · ui-wal--my--default--audit.json |
| ui-09 | order-detail 상태 머리글 (default · quote-ready · measure-scheduled · unassigned-24h …) | Minor | 머리글 셋째 줄이 세 가지 모양이다 — 경고 줄(16px 황토), 보조 줄(16px 회색), 결과 줄(16px 본문 검정). 둘째 줄(18px 회색)이 셋째 줄(16px 검정)보다 크면서 더 흐려, 상태마다 무엇이 더 중요한지 순서가 바뀐다 | `ui-detail:A` (한 단위 1순위 하나) · `design-rules` §1 정보 순서(주문 상세) | 셋째 줄은 "기한 · 결과" 한 역할 = 한 모양(경고 계열 또는 본문 굵게 중 하나)으로. 보조 정보면 둘째 줄과 같은 회색 | rules-builder · prototype-builder | 측정: design/04-build/evidence/ui-hdr--order-detail--default--audit.json · ui-hdr--order-detail--quote-ready--audit.json · ui-hdr--order-detail--measure-scheduled--audit.json · ui-hdr--order-detail--unassigned-24h--audit.json |
| ui-10 | order-detail 상태 머리글 배지 (전 상태) · quote-checkout 부가세 배지 · completion-review "7일 남음" | Minor | 상태 배지 글자 11px · 높이 20 — 26px 제목 · 64 아이콘 사이에서 거의 안 보이는 쪽지가 된다. 같은 "기사 찾는 중" 배지가 default 에선 진녹, unassigned-24h 에선 노랑. 자동 완료 안내의 "7일 남음" 배지(11px)는 노랑 상자 안 노랑 배지라 면이 구분되지 않는다 | `ui-detail:A` · `ui-detail:H` · `usability:일관성` | 배지 `size="large"`(13px 이상)로 한 단계 키우고, 같은 라벨 = 같은 톤(지연이면 라벨 자체를 "배정 지연"으로 바꿔 ux-writer 요청). 노랑 상자 안 배지는 흰 면 또는 진한 경고 글자로 | prototype-builder · rules-builder · (라벨) ux-writer | 측정: design/04-build/evidence/ui-hdr--order-detail--default--audit.json · ui-hdr--order-detail--unassigned-24h--audit.json · ui-tap--quote-checkout--default--audit.json · ui-tap--completion-review--default--audit.json |
| ui-11 | profile-edit.reauth · login-start sms-code 시트 · measure-payment sms-code 시트 | Minor | 같은 [인증번호 다시 받기]가 시트에서는 전체 폭 회색 버튼, 내 정보 재인증에서는 글자 폭만큼의 짧은 버튼 + 오른쪽 떠 있는 [인증문자가 안 와요] 글자 버튼. 같은 조작이 화면마다 모양 · 폭이 다르다 | `usability:일관성` · `ui-detail:D` | 재인증 화면도 시트와 같은 전체 폭 버튼 + 그 아래 가운데 글자 버튼으로 | prototype-builder | — |
| ui-12 | my-orders.empty · wallet.empty · deposit.empty · chat.empty · 모든 error · home/my/my-orders.logged-out | Minor | 빈 · 오류 상태가 화면 위 1/3 에 몰리고 아래 절반 이상이 그냥 빈 연회색이다. 64 아이콘이 화면 폭에 비해 작아 "그래픽 중점" 방향에서 가장 비어 보이는 화면들 | `ui-detail:M` (큰 영역이 이유 없이 비면 비주얼 · 배치 재검토) · `ref:toss` | 머리글을 세로 가운데 쪽으로 내리고(위 여백 비율 고정), 빈 상태 그래픽은 96~120 큰 단계 하나를 §14 에 추가해 키운다. 빈 주문엔 "시공 사례 보기" 같은 둘째 길을 한 줄 | rules-builder · prototype-builder · 소스 | — |
| ui-13 | home.loading | Minor | 뼈대가 실제 배치와 다르다 — 실제는 주문 카드 → 가격 카드 → 바탕 위 제목 + 낱개 도어 칸 9개 → 사례 2열인데, 뼈대는 도어 9칸과 사례 4칸을 큰 흰 카드 하나씩에 담고 주문 · 가격 카드는 하나로 합쳤다. 데이터가 오면 배치가 크게 튄다 | `ui-detail:E` · `design-rules` §7 loading "자리를 지키는 Skeleton" · §16.2 | 뼈대를 실제 부품 크기 · 순서 그대로(카드 둘 · 섹션 제목 줄 · 낱개 칸)로 | prototype-builder | — |
| ui-14 | chat.number-warning | Minor | 잠긴 [보내기]가 비활성 모양(회색 면 + 선 + 흐린 글자)이 아니라 검정 글자 · 회색 면(면↔바탕 1.1:1)이라 눌러도 될 것처럼 보인다. 같은 버튼이 빈 입력일 땐 글자 대비 1.36:1 의 비활성 모양 — 같은 "못 보냄"이 두 모양 | `ui-detail:L` · `design-rules` §16.5 (number-warning 보내기 잠금 = §4 비활성 모양) | 잠금은 빈 입력과 같은 §4 비활성 모양으로 | prototype-builder | 측정: design/04-build/evidence/ui-chat--chat--number-warning--audit.json · ui-chat--chat--default--audit.json |
| ui-15 | masked-call.connecting | Minor | 보조 [취소] 버튼 면이 바탕과 같은 색(면↔바탕 1:1)이라 버튼 모양이 사라지고 글자만 떠 있다 | `ui-detail:H` · `design-rules` §4 (연한 회색 면은 연회색 바탕 위에서 안 보인다) | 연회색 바탕 위 보조 버튼은 `neutralOutline` 또는 흰 면 | prototype-builder | 측정: design/04-build/evidence/ui-tap--masked-call--connecting--audit.json |
| ui-16 | measure-request.out-of-area.open-alert-toast | Minor | 알림 신청을 마치면 주 버튼이 회색 비활성 [알림 신청 완료]로 바뀐다. 성공이 "막힌 버튼"처럼 보인다 | `ui-detail:L` · `usability:피드백` | 완료는 진녹 체크 + 한 줄 안내(정보)로 바꾸고, 주 버튼 자리는 [주소 다시 입력] 또는 [홈으로]로 | prototype-builder · rules-builder | — |
| ui-17 | onboarding.default · page-2 · page-3 | Minor | 비선택 쪽 점이 바탕과 거의 같다(면↔바탕 1.15:1) — 3장 중 어디인지 진녹 막대 하나로만 알 수 있다 | `usability:접근성` (비텍스트 대비 3:1) · `ui-detail:L` | 비선택 점을 `--seed-color-stroke-neutral-muted` 보다 한 단계 진한 값으로 | prototype-builder | 측정: design/04-build/evidence/ui-dots--onboarding--default--audit.json |
| ui-18 | measure-payment.default · wallet-insufficient (의뢰 요약 한 줄) | Minor | 요약 "2연동 슬라이딩(미서기) · 거실-주방 · / 1.2~2m · …"이 첫 줄 끝 가운뎃점에서 꺾인다 (390 · 360 모두). 규칙상 가운뎃점에서 줄이 나면 안 된다 | `design-rules` §13 "줄바꿈이 구분 기호에서 나지 않게" · `ui-detail:G` | 값 묶음마다 `white-space: nowrap` 덩어리로 감싸고 가운뎃점은 앞 덩어리 끝에 붙여 줄 머리로 내려가게 | prototype-builder | 측정: design/04-build/evidence/ui-mp--measure-payment--default--audit.json |
| ui-19 | order-detail 전 상태 진행 막대 (360 폭) | Minor | 360 에서 단계 이름 "기사 배정 · 일정 확정 · 견적 확인 · 제품 준비 · 완료 확인 · 시공 완료"가 두 줄로 꺾이고 "결제 · 실측 · 시공"은 한 줄이라, 이름 줄 높이가 칸마다 달라 막대 아래가 들쭉날쭉하다 | `ui-detail:G` · `design-rules` §2 진행 막대 (두 줄 허용이지만 이웃이 한 덩어리로 읽히지 않을 것) | 이름 칸을 두 줄 높이로 고정하고 위 정렬(홈 도어 칸과 같은 방식), 또는 360 에선 현재 단계 이름만 보이게 | prototype-builder · rules-builder | — (360 직접 확인) |
| ui-20 | measure-payment.default (360×780 대 화면) | Minor | 390×844 에선 취소 규칙이 결제 바 위에 들어오지만, 360 폭 · 짧은 화면에선 취소 규칙 카드 대부분이 결제 바 뒤로 들어가 이 화면의 목적(취소 규칙)이 첫 화면에서 빠진다 | `design-rules` §1 정보 순서(measure-payment — 첫 화면 안) · `law:선택적 주의` | "실측비에 포함된 것" 세 줄을 접거나 아이콘 줄 높이를 줄여 짧은 화면에서도 취소 규칙이 보이게 | prototype-builder · rules-builder | — (360 직접 확인) |
| ui-21 | measure-request.schedule · order-detail change-date-sheet · as-request as-slot-sheet (달력) | Minor | 요일 글자 14px · 대비 3.42:1(AA 미달). 오늘(6일)은 지난 날짜와 같은 흐린 글자(1.5:1)에 회색 원을 둘러 "선택됨"처럼 보인다. 고를 수 있는 날짜도 본문색이 아니라 보조색 | `usability:접근성` · `ui-detail:L` · `ui-detail:A` | 요일은 보조색, 고를 수 있는 날짜는 본문색, 오늘은 원 대신 아래 점 또는 "오늘" 작은 글자. 지난 날짜 취소선은 흐린 글자만으로 충분 | prototype-builder | 측정: design/04-build/evidence/ui-cal--measure-request--schedule--audit.json |
| ui-22 | wallet.default.charge-sheet | Minor | 충전 금액 입력칸이 "10000"(쉼표 없음)인데 바로 아래 버튼은 "10,000원 충전하기". 같은 숫자가 두 형식 | `ui-detail:I` · `design-rules` §3 "통화는 3,020,000원 형식" | 입력값을 천 단위 쉼표 + "원" 접미로 표시 | prototype-builder | 측정: design/04-build/evidence/ui-chip--wallet--default--charge-sheet--audit.json |
| ui-23 | quote-checkout.pay-error | Minor | 큰 제목 "결제하지 못했어요" + 3D 아이콘이 위에 있고 그 아래 큰 총액(t13)까지 있어 1순위가 둘이다. 규칙은 pay-error 에 큰 제목을 더하지 않고 Callout 을 맨 위에 두라고 정했다 | `design-rules` §1 예외 화면 구성 "pay-error 는 큰 제목을 더하지 않는다(이중 강조 방지)" · `ui-detail:H` | 규칙대로 제목 · 아이콘을 빼거나, 지금 모양이 낫다고 보면 규칙을 고친다(사용자 결정) | rules-builder (규칙과 코드 중 하나로 맞춤) · prototype-builder | — |
| ui-24 | order-detail.done | Minor | 시공 완료 뒤 핵심 다음 행동인 [A/S 요청]이 머리글 아래 회색 14px 글자 버튼 하나로만 있어 링크인지 문장인지 애매하다 | `ui-detail:F` · `usability:가시성` | 머리글 아래 글자 버튼 대신 도움 행 카드에 "A/S 요청 ›" 행을 두거나 `neutralWeak medium` 버튼으로 | prototype-builder · rules-builder | 측정: design/04-build/evidence/ui-tap--order-detail--done--audit.json |
| ui-25 | my-orders.default (여닫이 줄 썸네일) | Minor | 세 번째 줄 썸네일이 세로로 긴 사진을 칸에 맞춰 넣어 좌우에 회색 여백이 생긴다(다른 썸네일은 칸을 꽉 채움) | `design-rules` §17 (정사각 `object-fit: cover`) · `usability:일관성` | `cover` 적용 또는 정사각 사진으로 교체 | prototype-builder · 소스 | — |
| ui-26 | completion-review.review · issue-report 시트 · as-request.default (사진 추가 칸) | Minor | 빈 사진 칸이 실선 테두리 흰 칸이다. 규칙은 점선 + `+` 타일 | `design-rules` §7 empty "사진 칸이 비면 점선 + `+` 타일" | 테두리를 점선으로 | prototype-builder | — |
| ui-27 | home.logged-out | Minor | 소개 카드("중문 실측부터 시공까지 한 앱에서")에 신분증(my-profile) 아이콘. 내용은 서비스 소개인데 그림은 "내 정보"라 뜻이 어긋난다 | `design-rules` §16.8 (뜻이 맞는 것만) · `usability:일치` | 로그인 시작 화면의 집 + 열쇠 그래픽 또는 home-price 를 재사용 | prototype-builder · rules-builder (배치표) | — |
| ui-28 | home.multiple | Minor | 가로로 넘기는 주문 카드에 위치 표시(1/3 · 점)가 없어 몇 건인지 오른쪽 끝 조각으로만 짐작한다 | `usability:변화제시성` · `law:작업 기억` | 카드 아래 PageDots(온보딩과 같은 부품) 또는 "1/3" | prototype-builder · rules-builder | — |
| ui-29 | measure-request.default (도어 타일) | Minor | 타일 안 보충 줄("3~6연동" · "미서기" · "중앙" · "스윙")과 설명 두 줄이 같은 크기 · 같은 보조색이라 세 줄이 한 문단으로 읽힌다 | `ui-detail:A` · `ui-detail:B` | 보충 줄을 제목 옆 같은 줄의 작은 배지 또는 한 단계 진한 보조색으로 떼어 낸다 | rules-builder · prototype-builder | — |
| ui-30 | withdraw.default | Minor | 첫 카드(잃는 것 목록)엔 카드 제목이 없고 둘째 카드엔 "남는 것" 제목이 있어 대칭이 깨진다. 잃는 항목도 글머리 · 아이콘 없이 문장만 | `ui-detail:A` · `design-rules` §16.6 (사라지는 것 · 남는 것 문장 목록) | 첫 카드에 "사라지는 것" 제목, 두 카드 모두 같은 글머리(엑스 · 체크)로 | prototype-builder · (제목 문구) ux-writer | — |
| ui-31 | withdraw.refund-account | Minor | 은행 선택은 회색 채움 칸, 계좌번호는 흰 바탕 선 칸 — 나란한 두 입력이 다른 모양 | `usability:일관성` · `ui-detail:H` | 둘 다 같은 outline large 입력 모양 | prototype-builder | — |
| ui-32 | quote-checkout.recalculating | Polish | 잠긴 결제 바 버튼 라벨이 행동("결제하기")이 아니라 이유 문장("계산이 끝나면 결제할 수 있어요"). 다른 화면은 이유를 버튼 위 한 줄에 두고 라벨은 그대로 | `usability:일관성` · `ui-detail:L` | 라벨은 "3,020,000원 결제하기" 잠금 모양 유지 + 이유는 버튼 위 줄 | prototype-builder | — |
| ui-33 | quote-checkout.default | Polish | [이번엔 진행하지 않을게요]만 밑줄 글자 버튼이다(둘러보기 · 로그인 · A/S 요청 · 주문 상세 등 다른 글자 버튼은 밑줄 없음) | `usability:일관성` | 밑줄을 빼고 다른 글자 버튼과 같은 모양 | prototype-builder | 측정: design/04-build/evidence/ui-tap--quote-checkout--default--audit.json |
| ui-34 | login-start 가입 시트 공통 (약관 · 인증 · 이름 확인) · existing-member 인증 시트 | Polish | 단계 막대 길이가 오른쪽 라벨("약관 1/3" · "이름 확인 3/3") 길이에 따라 줄어 단계가 바뀔 때 막대가 흔들린다. 기존 회원 인증은 "인증 1/1" 막대 한 칸 — 단계가 하나면 막대가 필요 없다 | `ui-detail:D` · `law:근접의 법칙` | 라벨 칸 폭 고정(또는 라벨을 막대 위 줄로), 단계 1개인 시트는 막대를 숨긴다 | prototype-builder | 측정: design/04-build/evidence/ui-tap--login-start--default--signup-terms-sheet--audit.json |
| ui-35 | home 전 상태 (신뢰 카드) | Polish | 사실 세 줄 중 둘째 · 셋째가 카드 폭의 반쯤에서 일찍 꺾여 오른쪽이 비고, 체크 동그라미가 두 줄 덩어리의 세로 가운데에 와 첫 줄과 어긋난다 | `ui-detail:G` · `ui-detail:D` | 사실 줄은 `balance` 대신 기본 줄바꿈, 체크는 첫 줄 높이에 맞춤 | prototype-builder | — |
| ui-36 | my.default (프로필 카드) | Polish | 56 원 안에 "홍" 한 글자(16px)만 있는 흰 원 — 3D 중점 앱에서 가장 성의 없어 보이는 자리 | `ui-detail:M` · `design-rules` §17 (마이 프로필 56) | 사진이 없으면 진녹 면 + 흰 이니셜(크게), 또는 my-profile 3D 를 기본 아바타로 | prototype-builder · 소스 | 측정: design/04-build/evidence/ui-tab--my--default--audit.json |
| ui-37 | order-detail.done · as-requested (내가 남긴 후기) | Polish | "별점 5점" 이 글자만 있다. 후기 작성 화면엔 별이 있는데 결과 화면엔 별 그림이 없다 | `usability:일관성` · `ui-detail:I` | StarRating 읽기 전용(작게) + 고른 장점 태그 | prototype-builder | — |
| ui-38 | as-request.default | Polish | 사진 카드 머리 오른쪽 "0/5장"과 추가 칸 안 "0/5"가 같은 숫자를 두 번 보인다 | `ui-detail:H` (같은 정보 두 번 강조 금지) | 하나만 남긴다(칸 안) | prototype-builder | — |
| ui-39 | onboarding.default · page-2 · page-3 | Polish | 그림 아래 → 제목 사이가 넓고(카드 높이를 고정해 생긴 빈칸), 장마다 제목 줄 수가 달라 제목 위치가 바뀐다. 온보딩 그림의 검정 문틀 · 하늘 유리는 앱 안 도어 아이콘(크림 문틀)과 재질이 달라 첫인상과 본 화면이 이어지지 않는다 | `ui-detail:M` · `ui-detail:D` · `usability:일관성` | 제목 시작선을 장마다 같은 높이로 고정(위 정렬), 그림은 도어 아이콘과 같은 크림 문틀 재질로 다시 | prototype-builder · 소스 | — |
| ui-40 | splash.default · 모든 앱 바 로고 | Polish | 로고 오른쪽 점이 규칙의 진녹보다 밝은 녹색으로 보인다(로고 원본 그대로). 앱 전체가 진녹 단색이라 로고만 다른 녹색 | `design-rules` §0 (밝은 녹색 미사용 — 단, 로고 원본 예외 여부 미정) | 로고 예외로 둘지 진녹판 로고를 쓸지 사용자 결정 → §0 에 한 줄 | rules-builder · 소스 | — |
| ui-41 | order-detail.measure-scheduled · default (상태 머리글) | Polish | 머리글이 제목 두 줄 + 보조 한두 줄 + 셋째 줄 두 줄까지 최대 6줄이라 첫 화면의 1/3 을 글이 차지한다. 기사님 카드 · 진행 상황이 첫 화면 아래로 밀린다 | `law:선택적 주의` · `ui-detail:A` | 셋째 줄(전화 안내)을 기사님 카드 안 안내 줄로 옮기는 등 머리글은 3줄 이내 | rules-builder · ux-writer | 측정: design/04-build/evidence/ui-hdr--order-detail--measure-scheduled--audit.json |

---

## 화면별로 본 것 (요약)

| 화면 | 본 상태 · 겹침 | 인상 | 관련 지적 |
|---|---|---|---|
| splash | default · error | 기본은 깔끔. 오류만 다른 앱 같은 작은 버튼 | ui-07 · ui-40 |
| onboarding | 3장 | 3D 그림 품질 좋음. 점 대비 · 제목 위치 흔들림 | ui-17 · ui-39 |
| login-start | 8상태 · 가입 시트 10종 | 시트 시스템 일관, 오류 위계 약함 | ui-06 · ui-34 |
| home | 6상태 · 로그인 시트 | 가장 풍성. 로딩 뼈대 · 캐러셀 위치 · 소개 아이콘 | ui-13 · ui-27 · ui-28 · ui-35 |
| my-orders | 6상태 | 줄 카드 정돈. 탭 대비 · 썸네일 · 빈 상태 아이콘 색 | ui-01 · ui-05 · ui-25 · ui-12 |
| my | 4상태 · 다이얼로그 · 토스트 | 메뉴 줄 정돈. 아이콘 색 섞임 · 아바타 | ui-01 · ui-36 |
| order-detail | 15상태 · 취소 확인창 7 · 날짜 변경 시트 · 토스트 | 정보 구조 충실. 머리글 3줄째 · 배지 · 360 단계 이름 | ui-04 · ui-09 · ui-10 · ui-19 · ui-24 · ui-41 |
| measure-request | 7상태 · 토스트 | 질문형 화면 완성도 높음. 타일 보충 줄 · 달력 · 지역 밖 완료 | ui-16 · ui-21 · ui-29 |
| measure-payment | 3+α 상태 · 시트 9종 | 요약 줄 꺾임 · 짧은 화면 취소 규칙 | ui-18 · ui-20 |
| quote-checkout | 10상태 · 시트 2 | 앱에서 가장 완성도 높은 화면. pay-error 이중 강조 | ui-23 · ui-32 · ui-33 |
| completion-review | 6상태 · 시트 · 토스트 | 전후 사진 비교 좋음. 사진 칸 점선 · 배지 | ui-10 · ui-26 |
| issue-result | 8상태 · 시트 · 토스트 | 보상 카드 좋음. 접수 아이콘 뜻 | ui-03 |
| as-request | 6상태 · 시트 2 | 정돈. 숫자 중복 · 폭죽 | ui-02 · ui-38 |
| chat | 6상태 · 시트 · 토스트 | 말풍선 깔끔. 잠긴 보내기 모양 | ui-14 |
| masked-call | 4상태 | 단순 · 정돈. 수화기 색 · 취소 버튼 면 | ui-01 · ui-15 |
| profile-edit | 4상태 · 시트 · 다이얼로그 · 토스트 | 정돈. 재인증 버튼 폭 | ui-11 |
| notification-settings | 4상태 · 토스트 2 | 잠긴 스위치 표현 좋음 | — |
| wallet | 6상태 · 시트 · 토스트 | 내역 숫자 정돈. 잔액 카드 배치 · 입력 쉼표 | ui-08 · ui-22 |
| deposit | 6상태 · 시트 | 단순. 금고 아이콘 파랑 | ui-01 |
| withdraw | 5상태 · 다이얼로그 · 시트 | 정돈. 첫 카드 제목 · 입력 모양 | ui-30 · ui-31 |

## 참고 (지적 아님)

- 캡처 도구: 전체 페이지 캡처라 아래 고정 행동 영역 · 탭 바 · 시트 · 토스트가 페이지 중간이나 맨 아래에 찍힌다(예: home 탭 바가 도어 칸 위, issue-report 시트 뒤 앱 바가 중간에). 실제 화면 문제는 아니지만 검수자 · 사용자가 오해하기 쉽다 — 고정 요소 · 겹침 화면은 첫 화면(390×844) 캡처를 함께 남기는 것을 하네스에 제안.
- 측정 증거는 `design/04-build/evidence/ui-*--audit.json` 25개(이번 점검이 `measure` 로 남김).
- 360 화면 확인용 임시 스크린샷은 세션 임시 폴더에만 두었고 프로젝트에 남기지 않았다.

## 판정 요약
- Critical 0 · Major 4 (ui-01 · ui-04 · ui-05 · ui-06) · Minor 27 · Polish 10 — 총 41건
- 승인 게이트 판정이 아니다 (G5 승인 · review.json 은 그대로).
