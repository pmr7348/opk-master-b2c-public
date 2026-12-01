<!-- ui-visual-reviewer after 재검수 원문 · 최신판 묶음 B · 배정 2026-11-24T16:43:10+09:00 · 코디네이터가 그대로 옮김 -->
## 묶음 B after 재검수
픽셀 비교: before↔after 114쌍(390·360 각 57) 중 바뀐 것 88쌍 (범위 안 88 · 범위 밖 0). 크기가 바뀐 것 3쌍: quote-checkout--loading 390·360, measure-request--door-picked·door-recommended 360.
요약: 해결 14 / 부분 해결 1 / 미해결 0 / 악화 0 · 새 문제 2

측정: 개발 서버 localhost:5412, DPR 1에서 읽기만 함. 스크립트는 세션 작업 폴더 lqa-B\ (diff.py · sbs.py · m.cjs · *.js). 대비는 contrast.py로 계산함. 프로젝트 파일은 수정하지 않음.

### LQ 판정
| LQ | 판정 | 근거 (before → after, 파일명 · 측정값) |
|---|---|---|
| LQ-001 | 해결 | measure-request--out-of-area--open-alert-toast (390·360): 토스트 글꼴이 Times New Roman에서 -apple-system 계열로 바뀜. 캡처에서도 글자 모양이 본문과 같음 |
| LQ-002 | 해결 | step-address·step-existing의 [다음], measure-payment·quote-checkout의 결제 버튼, sms·이름 시트 버튼, 거절 시트 「진행하지 않고 종료」: 글자 rgb(209,211,216)(1.36:1) → rgb(134,139,148), 면 #F3F4F5 위 3.11:1. 묶음 안 바뀐 쌍 중 다수(x361~420 띠)가 이 변화임 |
| LQ-003 | 해결 | payment-method-sheet 3종(measure-payment default·error, quote-checkout default·pay-error)과 door-fit-hard의 SelectTile: 고른 라디오가 점 없는 채운 원에서 면과 흰 점으로 바뀜(`.seed-radiomark__root` 하위 요소 0 → 2). 거절 사유 시트 라디오는 고른 것이 없는 상태라 점이 없는 것이 맞음 |
| LQ-015 | 부분 해결 | measure-request--loading: 카드 1장(248)이 2장으로 바뀜. 고른 내용 카드는 뼈대 y197·h349, 실제 estimate는 y201·h354로 맞음. 폭 0 뼈대 0개, 줄 붙음 없음. quote-checkout--loading: 2장에서 4장으로 바뀜(뼈대 y320 h396/453/647/245, 실제 y302 h437/432/638/304/359). 첫 화면 배치는 비슷하지만 ① 실제 5번째 카드 「환불 전에 꼭 확인해 주세요」가 없음 ② 실제 첫 화면 아래 고정 결제 영역(`.pb`, y710 h134) 자리가 없음. 안내 문장 위치 문제는 새 문제 B-N02로 따로 적음 |
| LQ-017 | 해결 | quote-checkout default·recalculating의 동의 행 「필수」 배지: weak(배지 면 = 행 면 1.00:1, 글자만 보임)에서 outline(면 투명, 안쪽 1px 선, 글자 rgb(85,93,109))으로 바뀜. 글자는 6.01:1. 선은 행 면 위 1.15:1로 옅지만 SEED outline 기본값이고 「옅은 선」 해당 없음 계열이라 다시 올리지 않음. 캡처에서 배지 테두리가 알아볼 수 있게 생김 |
| LQ-018 | 해결 | existing-kakao-sms-verify-sheet 390: 시트 높이 352 → 294, 본문 98/98로 빈 띠 58 → 0. account-linked-sheet, signup-name-sheet-saving·error, sms 시트 모두 내용 높이로 바뀜(390·360 캡처). 다른 화면에 352가 걸린 곳은 없음 |
| LQ-026 | 해결 | measure-payment·quote-checkout wallet-insufficient (390·360): 직접 그린 고리가 SEED radiomark 24×24로 바뀜(면 rgb(42,127,58), 흰 점, 하위 요소 2). 같은 화면 결제 수단 시트 라디오와 같은 모양 |
| LQ-029 | 해결 | measure-payment--loading, quote-checkout--paying, quote-checkout--recalculating: range #D1D3D8(1.36:1) → #2A7F3A(바탕 위 4.55:1). track은 #EAF7EC(bg-positive-weak). `--range-color`·`--track-color`를 덮었고 tone은 neutral 그대로임. 당근 주황 track은 0건이라 악화 없음. 버튼 안 「저장하는 중」 원은 그대로 둔 것이 의도대로임 |
| LQ-046 | 해결 | measure-request--door-fit-hard: 묶음 제목 글자 x16 → x36. 박스 x16에 안쪽 x5를 더해 카드 안 글자 x36과 같은 선임(390·360) |
| LQ-047 | 해결 | step-address 「주거 형태」: 16/500 rgb(85,93,109) → rgb(26,28,32). 「상세 주소」와 같음 |
| LQ-048 | 해결 | step-address: 라벨 「도로명 주소」 y243이 추가됨. 라벨에서 칸까지 8(y273)이고 상세 주소 라벨→칸(y345→375)과 같음. 아래 내용은 24씩 내려감 |
| LQ-049 | 해결 (부작용 있음 → B-N01) | door-picked·door-recommended 360: 2연동 줄만 h221(나머지 200)이던 것이 9칸 모두 h221로 같아짐. 390은 200 그대로 |
| LQ-050 | 해결 | step-existing 「철거가 필요해요」: 14/500 fg-neutral → `.stile__desc` 14/400 rgb(85,93,109) |
| LQ-051 | 해결 | quote-checkout--default--decline-reason-sheet 360: 제목 padding-right 56 → 64. 제목이 「진행하지 않는 이유를 / 알려 주세요」 두 줄이 되고 첫 줄 오른쪽 끝 197, 닫기 버튼은 x304라 1.5px이던 간격이 넉넉해짐. 390은 버튼 글자색만 바뀜 |
| LQ-062 | 해결 | measure-payment default·wallet-insufficient·existing-member 등과 quote-checkout default의 「결제 수단」·「희망 일시」·「예상 가격대」 라벨: 14/400 → 16/500 rgb(85,93,109) |

### 범위 밖 변화
없음. 바뀐 88쌍은 모두 이 라운드 LQ로 설명된다. 다만 이 묶음 화면의 로그인 시트 중 일부는 다른 묶음 LQ 때문에 바뀌었다. 모두 의도대로이고 새 문제는 아니다.
- LQ-020: login-method-sheet (390·360) 흰 소셜 버튼 테두리가 stroke-neutral-weak로 조금 옅어짐
- LQ-044, 문장마다 줄을 나눔:
  - account-linked-sheet 360: 설명이 2줄에서 3줄로. 「이 번호로 가입한 계정에 카카오 / 로그인을 연결했어요. / 이름과 주문 내역은 그대로예요」
  - sms-verify-error 360: 「숫자를 다시 확인하거나 / 인증번호를 다시 받아 주세요」
  - signup-name-sheet-error: 오류 Callout이 문장마다 줄을 나눔

### 새로 생긴 문제

#### B-N01 [수정 권장] [근접성 2-1 · 일관성 7-5] measure-request--door-recommended · door-picked (360)
- 위치: 도어 종류 2열 타일 9칸 전부. 이름 줄(`.stile__title`) 바로 아래, 별칭 줄(「외미닫이」·「퍼펙트 슬라이딩」 등) 사이. `SelectTile` choice의 `max-width: 375px` 규칙.
- 문제: 2연동 칸 하나를 맞추려고 이름 줄 2줄 자리를 모든 칸에 고정했다. 그래서 이름이 한 줄인 8칸에 이름과 별칭 사이로 빈 줄이 생겼다. 별칭이 이름에서 떨어져 보여 다른 정보 덩어리처럼 읽힌다. 타일 4줄이 모두 21씩 커져 페이지도 84px 길어졌다(door-picked 3384 → 3552px@2x).
- 현재: 이름 → 별칭 간격 24(8칸) / 2(2연동 칸). 390에서는 3 → 제안 중 하나:
  - ① 2줄 자리 고정을 빼고 표시 이름을 360에서 한 줄에 들어가게 줄인다(ux-writer, B-06의 대안).
  - ② 자리 고정을 유지하되 이름을 2줄 칸 아래쪽에 붙인다(이름 칸 `display:flex; flex-direction:column; justify-content:flex-end`). 이렇게 하면 이름 → 별칭 간격이 390과 같은 x1(4) 안쪽이 되고, 빈 자리는 그림·라디오 줄 쪽으로 간다.
- 근거: Playwright 360×800, door-picked. 이름 박스 h22, 별칭 시작까지 24. 2연동 칸만 h44에 간격 2. 캡처 after/360/measure-request--door-picked.png
- 적용 범위: 공통 부품 SelectTile choice. 실제로 쓰는 곳은 measure-request 도어 종류 질문(door-recommended · door-picked)뿐임
- SEED 부수 효과: 없음(프로젝트 CSS만)
- 원인 LQ: LQ-049

#### B-N02 [수정 권장] [상태 안내 6-x · 위계] quote-checkout--loading (390·360)
- 위치: 로딩 화면 맨 아래 「견적을 불러오고 있어요」 문장(`p[role=status]`)
- 문제: 뼈대를 카드 4장 전체 높이로 늘리면서 안내 문장이 첫 화면 밖으로 밀렸다. 처음 보이는 화면에는 회색 막대만 있고, 지금 무엇을 하는 중인지 알려 주는 글자가 없다. before에서는 약 y590으로 첫 화면 안에 있었다. 같은 묶음의 measure-request--loading은 y730으로 첫 화면 안에 있다. 문서 높이도 844 → 2152(390)로 늘어 로딩 중에 스크롤이 생긴다.
- 현재: 문장 y2109(390) / y2098(360). 화면 높이는 844 / 800 → 제안 중 하나:
  - ① 안내 문장을 머리 뼈대 바로 아래나 첫 카드 위로 옮긴다.
  - ② 뼈대를 첫 화면 높이까지만 그리고(B-02 원안 「첫 화면 높이까지만 그려도 됩니다」), 실제 고정 결제 영역(`.pb` h134) 자리에 하단 뼈대를 두고 그 위에 문장을 놓는다. ②를 고르면 LQ-015의 부분 해결 항목 ②도 함께 풀린다.
- 근거: Playwright 측정. 문장 rect y2109 h19, docH 2152, innerHeight 844. after/390/quote-checkout--loading.png 높이 4304@2x
- 적용 범위: 이 화면만
- SEED 부수 효과: 없음
- 원인 LQ: LQ-015

### 참고 (판정 아님)
- 로딩 뼈대에는 지난 라운드 부작용 유형 ②(폭 0 · 바탕과 같은 색 · 줄 붙음)가 없다. 두 화면 뼈대 21개와 54개 모두 폭이 있고, 흰 카드 위 #F3F4F5는 SEED 기본값이다.
- 360에서 한 글자 꺾임은 없다(유형 ③). 새로 생긴 두 줄 제목(거절 사유 시트)은 「진행하지 않는 이유를 / 알려 주세요」로 어절 단위로 나뉜다.
- 진행 원은 세 곳 모두 그린이다(유형 ⑤ 악화 없음). 최소 높이 352가 번진 시트도 없다(유형 ①).
- 공통 부품 SheetHeader · SelectTile · AmountRows 수정이 이 묶음에 미친 변화는 위 LQ-051 · B-N01과 금액 행 라벨 외에는 없다(유형 ④). ChargeSheet는 이 묶음 화면에 나오지 않는다.
