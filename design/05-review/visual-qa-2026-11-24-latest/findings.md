# 시각 QA 지적 목록 — 최신판(ac6a4d8) · 2026-11-24

- 검수: `ui-visual-reviewer` 7개 (A · B · C1 · C2 · D · E1 · E2), 배정 15:07 → 끝 15:27
- 기준: SEED > `design-rules.md`(최신판 — 주황 #F57231 · 서브 그린 · §20.21 · §29) > 규칙집. 판정 규칙은 README 「지난 라운드에서 가져온 개선」
- 원문: `reports/{묶음}.md` — 아래 「출처」가 원문 번호. 예전판 번호는 `VQ-` (reference/old-findings.md)
- before: `before/390/` · `before/360/` (커밋 ac6a4d8, 580장)

## 요약

**예전판에서 낸 지적 대부분이 최신판에도 그대로 있다.** 예전판 수정은 브랜치에만 있고 main 에 들어오지 않았기 때문이다.

| 구분 | 건수 | 비고 |
|---|---|---|
| 예전 지적 점검 (59건 중 최신판에 해당하는 것) | 그대로 ≈ 40 · 이미 해결 7 · 요소 없음 2 | 해결: VQ-002 · 007 · 013 · 020 · 024(색 구분은 됨) · 050 · 054 |
| **지적 목록 (아래)** | **67건** | 필수 6 · 권장 56 · 확인 필요 5 |
| ⚠ 설계 변경이 필요한 것 | 13건 | design-rules · seed-map · content.json — 라운드 끝 G3 재승인 한 번 |
| 해당 없음(관찰만) | 별도 표 | 사용자 결정(11-24)대로 안 고침 |

**담당**: 🛠 prototype-builder · ✍ ux-writer · 📐 rules-builder
**수정 참고**: 예전판에서 같은 문제를 이미 고쳐 본 VQ 항목은 브랜치 `visual-qa-2026-11-24`(68e54bc)의 변경과 `reference/old-compare.md`(2차 소수정에서 생긴 부작용 VQ-060~065 포함)를 참고하게 한다 — 최신판 코드에 맞춰 다시 짜야 하므로 그대로 옮기지 않는다.

---

## 수정 필수 (6)

| LQ | (= VQ) | 화면 | 문제 → 제안 | 적용 범위 | 설계 | 담당 | 출처 | 추천 | 선택 |
|---|---|---|---|---|---|---|---|---|---|
| LQ-001 | VQ-001 | 앱 전체 토스트 | 토스트만 Times New Roman (글꼴이 `.page` 에만) → `body` 에 `--seed-font-family` · `keep-all` | 공통 — 모든 Snackbar | 아니오 | 🛠 | B · C1 · C2 · D · E1 · E2 | 고침 | 고침 |
| LQ-002 | VQ-003 | 비활성 주 버튼 전부 (로그인 시트 · 결제 · 저장 · 신청 등 38곳+) | §4 글자색이 SEED CSS 에 덮여 `fg-disabled` 1.36:1 → 우선순위 올려 `fg-neutral-subtle`(3.11:1). wallet [계좌로 받기](neutralWeak) 비활성도 같은 모양으로 (750행) | 공통 | 아니오 | 🛠 | 전 묶음 · E2 | 고침 | 고침 |
| LQ-003 | VQ-004 | 라디오 쓰는 곳 전부 (as-request · 결제 수단 시트 · SelectTile · completion-review · InstallSheets · quote-checkout · withdraw) | `RadioGroup.ItemIndicator` 누락 — 잠긴 상태는 선택이 거꾸로 보임 | 공통 — 7곳 | 아니오 | 🛠 | B · C1 · C2 · D | 고침 | 고침 |
| LQ-004 | VQ-005 | order-detail [공개 그만하기] · completion-review [나중에 쓸게요] | 누르는 글자 `fg-neutral-subtle` 3.42:1 → `fg-neutral-muted` 6.62:1 | 두 화면 | ⚠ design-rules 102·877행 · seed-map | 📐🛠 | C1 · C2 | 고침 | 고침 |
| LQ-005 | VQ-006 | profile-edit 칸 아래 안내 2곳 | 판단 글자 3.42:1 → `fg-neutral-muted` | 이 화면만 | 아니오 | 🛠 | E1 | 고침 | 고침 |
| LQ-006 | (예전 rv-118) | wallet 환불 실패 시트 (390 · 360) | [다시 시도] 가 화면 아래로 밀려 8px 만 보임 — 오류에서 다시 시도할 길이 없음 (`.sheet-opk--fit` 본문 줄지 않음) → **이 시트만** `--fit` 빼거나 본문 스크롤 + 푸터 고정 | 이 화면만 (공통 `--fit` 은 건드리지 않음) | 아니오 | 🛠 | E2 | 고침 | 고침 |

## 수정 권장 — 예전 지적이 그대로 있는 것 (33)

| LQ | (= VQ) | 화면 | 문제 → 제안 | 설계 | 담당 | 출처 | 추천 | 선택 |
|---|---|---|---|---|---|---|---|---|
| LQ-007 | VQ-008 | wallet · withdraw 환불 계좌 | 칸 높이 56/52/52 → 셋 다 x14 | 아니오 | 🛠 | E2 | 고침 | 고침 |
| LQ-008 | VQ-009 | 〃 | 빈 은행 칸 글자가 값처럼 진함 → `fg-placeholder` | 아니오 | 🛠 | E2 | 고침 | 고침 |
| LQ-009 | VQ-010 | wallet.refund-requesting | 잠긴 은행 칸만 테두리 → 투명 | 아니오 | 🛠 | E2 | 고침 | 고침 |
| LQ-010 | VQ-011 | wallet 충전 시트 | 간격 16/16/16 → 칩→라벨 x6 · 라벨→칸 x2 | 아니오 | 🛠 | E2 | 고침 | 고침 |
| LQ-011 | VQ-012 · 042 | deposit 「품질보증금이 뭔가요?」 시트 | 줄머리 없는 문장 3개 · 머리 아이콘 없음 → List + 그린 체크 + 머리 3D 64 (875행) | 아니오 | 🛠 | E2 | 고침 | 고침 |
| LQ-012 | VQ-014 | deposit 요약 카드 | 금액 x36 vs 지갑 x88 → WalletBalanceCard 배치 | ⚠ design-rules 420행 · §20.5 | 📐🛠 | E2 | 고침 | 고침 |
| LQ-013 | VQ-015 | completion-review 문제 접수 뒤 | [문제 접수 결과 보기] 가 카드 밖 회색 바탕에 투명 면 → 위 흰 카드 안으로 | 아니오 | 🛠 | C2 | 고침 | 고침 |
| LQ-014 | VQ-016 | completion-review 보증금 시트 | 금액·날짜가 설명과 같은 무게 → 라벨(muted) · 값(bold) 두 행 | ⚠ content.json 키 추가 | ✍📐🛠 | C2 | 고침 | 고침 |
| LQ-015 | VQ-017 + 새 | **로딩 뼈대 16화면**: home · my-orders · completion-review · my · profile-edit · notification-settings · issue-result · as-request · chat (예전) + order-detail · wallet · deposit · withdraw · measure-request · quote-checkout · door-detail (새) | 뼈대가 실제 배치와 달라 불러온 뒤 튐 → §20.3 ui-13 「실제 카드 수 · 순서 · 크기」. HeroSkeleton 은 공통이라 배지 알약은 prop 으로 끄기. **예전판 2차 소수정 교훈**: 폭 0 · 바탕과 같은 색 뼈대 · 줄 붙음 없게 (old VQ-063~065) | 아니오 | 🛠 | A-03 · B-02 · C1-07 · C2 · D · E1 · E2-03 | 고침 (작업량 큼) | 고침 |
| LQ-016 | VQ-018 | home.loading | 섹션 제목 뼈대가 바탕과 같은 색 → 흰 막대 | 아니오 | 🛠 | A | 고침 | 고침 |
| LQ-017 | VQ-019 | quote-checkout 동의 행 「필수」 · order-detail.cancelled 「취소됨」 | weak 배지가 같은 회색 면에서 사라짐 → outline | ⚠ cancelled 쪽 design-rules 740행 · seed-map | 📐🛠 | B · C1 | 고침 | 고침 |
| LQ-018 | VQ-021 + rv-119 | measure-payment 기존 회원 휴대폰 시트 · 계정 연결 시트 (+ 인증 오류 시트) | login-start 용 최소 높이 352(pv-37)가 다른 화면 시트에도 걸려 빈 띠 58~87 → **login-start 에서 열릴 때만** 적용 | 아니오 | 🛠 | B | 고침 | 고침 |
| LQ-019 | VQ-022 | login-start 인증 오류 시트 (390) | 최소 높이 352 미적용 → 노랑 띠 · 잘린 글자. **LQ-018 과 같은 조건으로** login-start 시트에만 352 | 아니오 | 🛠 | A | 고침 (LQ-018 과 함께) | 고침 |
| LQ-020 | VQ-023 | login-start · 로그인 방법 시트 | 흰 소셜 버튼 테두리 `stroke-neutral-muted` → §19.3 지정 `stroke-neutral-weak` | 아니오 | 🛠 | A | 고침 | 고침 |
| LQ-021 | VQ-025 | home 신뢰 목록 (360) | 꼬리 어절 「보상해요」 → `text-wrap: pretty`(§29.3) | 아니오 | 🛠 | A | 고침 | 고침 |
| LQ-022 | VQ-026 | profile-edit.reauth | 입력칸↔다음 라벨 8 → 항목 사이 x5 (reauth 에만 수정자 — `.sheet-field` 는 공통) | 아니오 | 🛠 | E1 | 고침 | 고침 |
| LQ-023 | VQ-027 + E1-01 | profile-edit 주소 칸 | 직접 만든 회색 버튼(규칙은 TextField outline) · 「주소 검색」 글자가 칸을 먹어 360 에서 주소 두 줄 → outline 모양 + 값 있을 때 화살표만 | ⚠ design-rules §20.21.7-3 · 416행 | 📐🛠 | E1 | 고침 | 고침 |
| LQ-024 | VQ-028 | as-request 사진 카드 | 제목↔첫 내용 0 → x3 | 아니오 | 🛠 | D | 고침 | 고침 |
| LQ-025 | VQ-029 | as-request 카드 제목 4개 | 20/700 · 16/500 · 16/700 · 20/700 → 같은 등급. **예전판 교훈**: 「자세한 내용」 라벨 margin + Field gap 이 겹쳐 20 이 되지 않게 (old VQ-062) | 아니오 | 🛠 | D | 고침 | 고침 |
| LQ-026 | VQ-030 + B-09 | as-request · measure-payment · quote-checkout 의 wallet-insufficient | 지갑 줄의 직접 그린 라디오 고리 → LQ-003 고친 뒤 SEED 선택 라디오 모양 재사용 (custom-registry 미등록) | 아니오 | 🛠 | B · D | 고침 | 고침 |
| LQ-027 | VQ-031 | issue-result.appeal (360) | 배지 때문에 제목 두 줄 → 배지를 제목 아래 줄로 | 아니오 | 🛠 | D | 고침 | 고침 |
| LQ-028 | VQ-032 | chat 사진 보내기 시트 | 한 버튼만 아이콘 → 둘 다 SEED 아이콘 | 아니오 | 🛠 | D | 고침 | 고침 |
| LQ-029 | VQ-033 + B-01 + E2-04 | masked-call 연결 중 · 결제 처리 중(Processing) · 견적 재계산 · 충전 중 | 진행 원이 바탕에 묻힘(1.36~1.50:1). **`tone="brand"` 는 쓰지 않는다** — 주황 면 + SEED 당근 track(예전판 VQ-061 사고 · §20.21.3 「진행은 그린」). range 를 `--seed-color-fg-positive`(또는 bg-positive-solid), track 을 `--seed-color-bg-positive-weak` 로 덮기 | ⚠ ChargeSheet 는 design-rules mo-09 「SEED 기본」 → 바꾸면 기록 | 📐🛠 | B · D · E2 | 고침 | 고침 |
| LQ-030 | VQ-034 | order-detail 후기 카드 | [공개 그만하기] 글자가 시작선보다 14 안쪽 → 음수 margin | 아니오 | 🛠 | C1 | 고침 | 고침 |
| LQ-031 | VQ-035 | order-detail.issue-reported · schedule-change-requested | 노란 · 파란 배너 모서리 0 → seed-map 값(r3 · r4) | 아니오 | 🛠 | C1 | 고침 | 고침 |
| LQ-032 | VQ-036 | order-detail.issue-reported | 배너 버튼 위 여백 0 → x2 (우선순위) | 아니오 | 🛠 | C1 | 고침 | 고침 |
| LQ-033 | VQ-037 | order-detail.unassigned-24h | [환불 요청] medium 40 → large 52 | 아니오 | 🛠 | C1 | 고침 | 고침 |
| LQ-034 | VQ-038 | order-detail.as-requested | A/S 단계 문장↔막대 0 → x3_5 | 아니오 | 🛠 | C1 | 고침 | 고침 |
| LQ-035 | VQ-039 | order-detail.as-requested | 내 후기 카드가 done 카드와 모양 다름(rv-103) → 같은 구조 | 아니오 | 🛠 | C1 | 고침 | 고침 |
| LQ-036 | VQ-040 + C1-01 | order-detail 취소 · 환불 확인창 7곳 | 회색 금액 상자 위 30 / 아래 16, 0원 상자는 위아래 4 → 모두 위아래 16 | 아니오 | 🛠 | C1 | 고침 | 고침 |
| LQ-037 | VQ-041 + D-02 | order-detail.closed · cancelled 결제 카드 · as-request 결제 카드 | AmountRows 첫 줄 위 · 마지막 줄 아래 패딩이 카드 여백에 더해져 38 → 카드 첫/끝 줄 패딩 0 (카드 안 `.ar` 한정) | 아니오 | 🛠 | C1 · D | 고침 | 고침 |
| LQ-038 | VQ-045 | order-detail 결제 내역 | 금액·상태 4줄이 같은 간격 → 쌍 사이 x4 | ⚠ seed-map payment-list · custom-registry AmountRows | 📐🛠 | C1 | 고침 | 고침 |
| LQ-039 | VQ-044 | completion-review 문제 접수 시트 | 390 36px · **360 76px** 넘침 — 입력칸이 34px 만 보임 → 라디오 행 40 + design-rules §2 예외 기록 (예전판에서 사용자가 정한 방식) | ⚠ design-rules §2 · seed-map issue-reasons | 📐🛠 | C2 | 고침 (예전 결정대로) | 고침 |

## 수정 권장 — 새로 나온 것 (23)

| LQ | 화면 | 문제 → 제안 | 적용 범위 | 설계 | 담당 | 출처 | 추천 | 선택 |
|---|---|---|---|---|---|---|---|---|
| LQ-040 | home 가격 카드 제목 (360) | 「우리 집 / 중문, 얼마일까요?」 → `.hd-row__title` `text-wrap: pretty` (측정으로 확인) | home 카드 제목 | 아니오 | 🛠 | A-01 | 고침 | 고침 |
| LQ-041 | home.multiple 둘째 주문 카드 (360) | 「결제를 기다리고 / 있어요」 — 폭이 40px 모자람, 줄바꿈 속성으로 안 풀림 → 문구 단축 | 이 화면 (키를 order-detail 과 같이 씀) | ⚠ content.json | ✍ | A-02 | 고침 | 고침 |
| LQ-042 | door-detail.error | [다시 시도] 만 하단 고정 → case-list error 처럼 Callout 아래 본문 안 | 이 화면만 | 아니오 | 🛠 | A-04 | 고침 | 고침 |
| LQ-043 | 시공 사례 시트 정보 행 | 라벨 t4 · 열 64 → door-detail 설치 조건과 같은 t5 medium · 열 96 | 공통 CaseDetailSheet | 아니오 | 🛠 | A-05 | 고침 | 고침 |
| LQ-044 | login-start 오류 Callout · 이름 시트 · 계정 연결 시트 | 두 문장이 한 덩어리 → 문장 단위 렌더(`Sentences`), Callout balance 빼기 (§29.3) | 공통 LoginSheets | 아니오 | 🛠 | A-06 | 고침 | 고침 |
| LQ-045 | door-detail 대략 가격대 (360) | 「2,630,000원 / ~3,380,000원」 → `원~` 을 앞에 묶기 | 이 화면만 | 아니오 | 🛠 | A-07 | 고침 | 고침 |
| LQ-046 | measure-request.door-fit-hard | 바탕 위 묶음 제목이 x16 → x36 (§29.6) | 이 줄만 수정자 | 아니오 | 🛠 | B-03 | 고침 | 고침 |
| LQ-047 | measure-request.step-address | 「주거 형태」 라벨만 muted → `fg-neutral` | 이 줄만 | 아니오 | 🛠 | B-04 | 고침 | 고침 |
| LQ-048 | measure-request.step-address | 첫 입력칸만 라벨 없음 → Field 라벨 추가 | 이 화면만 | ⚠ content.json 키 추가 | ✍🛠 | B-05 | 고침 | 고침 |
| LQ-049 | measure-request 도어 타일 (360) | 「2연동 / 슬라이딩」 줄만 타일 21px 높음 → 이름 줄 2줄 자리 고정(§20.11) | SelectTile choice (도어 질문만) | 아니오 | 🛠 | B-06 | 고침 | 고침 |
| LQ-050 | measure-request.step-existing | 「철거가 필요해요」 가 별칭 모양 → 설명 줄 모양 | 이 화면만 | 아니오 | 🛠 | B-07 | 고침 | 고침 |
| LQ-051 | quote-checkout 거절 사유 시트 (360) | 긴 시트 제목이 닫기 버튼에 1.5px — 버튼만 40 으로 키움 → 제목 오른쪽 여백 x16 | 공통 SheetHeader | 아니오 | 🛠 | B-08 | 고침 | 고침 |
| LQ-052 | order-detail 확인창 금액 줄 | 라벨 700 > 금액 500 (위계 역전) → 금액 bold · 라벨 regular (756행대로) | RefundInfo amountLabel 한정 | 아니오 | 🛠 | C1-02 | 고침 | 고침 |
| LQ-053 | order-detail production · schedule-* 확인창 | 「환불 금액 570,000원 · / 시공비와…」 문장이 2~3줄, 「·」가 줄 끝에 → 다른 확인창과 같은 금액 한 줄 + 이유 줄 | 이 화면만 | ⚠ content.json 기존 값 변경 | ✍🛠 | C1-03 | 고침 | 고침 |
| LQ-054 | 보증 안내 시트 배지 | 「방문비가 / 들어갈 수 있어요」 배지가 두 줄 — 시트 공통 `text-wrap: wrap` 이 SEED nowrap 을 덮음 → 시트·확인창 안 배지 label nowrap | 공통 — 시트 안 Badge | 아니오 | 🛠 | C1-04 | 고침 | 고침 |
| LQ-055 | order-detail 설치 변경 시트 | 「원하는 날짜 직접 고르기」 라벨이 위 타일에 붙음 → 달력 묶음으로 | 이 시트만 | 아니오 | 🛠 | C1-05 | 고침 | 고침 |
| LQ-056 | order-detail 6상태 머리글 (360 심함) | 가운데 정렬 머리글 5~7줄 → ui-41(3줄 이내)을 이 상태들에도, 보조 문장은 첫 카드 안으로 | 이 화면 | ⚠ design-rules ui-41 · content.json | 📐✍🛠 | C1-06 | 고침 | 고침 |
| LQ-057 | as-request.status · order-detail.as-requested | A/S 일정 카드 묶음 사이 4 → x3 | 공통 `.as-visit` | 아니오 | 🛠 | D-03 | 고침 | 고침 |
| LQ-058 | chat.number-warning | 빨간 띠 위 회색 [내용 고치기] → SEED Callout critical 링크 (누르는 영역 x10 확보) | 이 화면만 | 아니오 | 🛠 | D-04 | 고침 | 고침 |
| LQ-059 | issue-result.revisit (360) | 「기사님이 / 다시 방문하기로 했어요」 — 문구 안 NBSP 때문에 balance 가 못 나눔 → 일반 공백 | 이 화면만 | ⚠ content.json 기존 값 변경 | ✍ | D-05 | 고침 | 고침 |
| LQ-060 | wallet.refund-requested | 안내 카드 제목 `<p>` 기본 margin → 위 40 / 아래 24 → margin 0 | 이 화면만 | 아니오 | 🛠 | E2-01 | 고침 | 고침 |
| LQ-061 | wallet 잔액 카드 | 충전금 · 환불금 금액 오른쪽 끝이 안 맞음 (버튼 때문) → 3칸 grid | 이 화면만 | 아니오 | 🛠 | E2-02 | 고침 | 고침 |
| LQ-062 | (VQ-052 다시 보기) 결제 카드 라벨 | 「결제 수단」 등 라벨 t4 — 예전엔 §18 이 정한 값이라 해당 없음이었으나 최신 §29.2 가 「라벨 = t5 medium」 → 규칙 위반으로 바뀜 | measure-payment · quote-checkout | 아니오 (§29.2 대로) | 🛠 | B | 고침 | 고침 |

## 확인 필요 (5) — 규칙끼리 부딪치거나 결정이 필요한 것

| LQ | 무엇 | 부딪치는 것 | 출처 | 추천 | 선택 |
|---|---|---|---|---|---|
| LQ-063 | 하단 탭 숫자 배지 색 | 화면은 주황(§20.21.4 「탭 숫자 = 주황」) · seed-map `tab-badge` · §16.1 은 critical(빨강) | A-09 · C2-02 | **주황 유지 · seed-map · §16.1 을 주황으로 정리** (최신 브랜드 개정이 나중 결정) | 주황 유지 · seed-map · §16.1 정리 |
| LQ-064 | 진행 표시의 현재 단계 이름 색 (StageProgress · StepProgress) | §20.21.4 「현재 단계 글자 = 그린」 · §29.2 / 96행 「= 브랜드(주황)」 | D-01 · C1-08 | **그린** (§20.21.3 「주황은 주 행동·링크만, 진행은 그린」과 맞음) → §29.2 · 96행 정리 | 그린으로 통일 · §29.2 · 96행 정리 |
| LQ-065 | 카드 제목 등급(§29.1) 적용 범위 | §29.1 「t8 / t6 두 단계, t7 금지」 vs 「§3 t7 은 이 규칙이 닿지 않는 화면」 — 결제·견적 화면 카드 제목이 대상인지 | B-11 | **이번엔 범위 밖으로 두고 기록만** (화면 전체 위계 개편이라 별도 라운드) | 이번 범위 밖 · 기록만 |
| LQ-066 | 재방문 일정 타일 높이 (= VQ-046) | §20.17 「사용자 확인 대기」 | D | **이번에도 보류** (예전 결정 유지) | 보류 |
| LQ-067 | 위험 확인창 버튼 순서 (= VQ-043) | 예전 결정 「유지」 | D · C1 · E2 | **유지** | 유지 |

## 해당 없음 — 관찰만 (사용자 결정 11-24: 안 고침)

| (= VQ) | 관찰 | 출처 |
|---|---|---|
| VQ-047 · 048 · 049 · 058 + C2-01 | 옅은 선 · 옅은 글자 계열 (placeholder 2.10 · 입력칸 테두리 1.35 · 점선 1.15 · neutralOutline 테두리 1.15 — completion-review 결정 버튼 포함) | 전 묶음 |
| VQ-051 · 053 · 055 · 056 · 057 · 059 | 오류 화면 정렬 혼합 · 프로필 시작선 · 시트 설명 꼬리 · 단계 이름 칸 2줄 고정 · 360 단계 이름 두 줄 · as-repair 아이콘 두 번 | 각 묶음 |
| 새: A-08 | 사례 카드 사진 반경 r3 (안쪽 반경 공식과 다름, §16.2) | A |
| 새: B-10 | 도어 「어려움」 타일 점선 (§24.8) | B |
| 새: E2-05 | 보증금 행 시트 라벨 「기사님 지급 / 예정일」 두 줄 (§29.8 라벨 열 96) | E2 |

## 최신판에서 이미 해결된 예전 지적

VQ-002(부족 금액 빨강 — 브랜드 개정으로 #BE123C 6.29:1) · VQ-007(마이 「품질보증금」 360) · VQ-013(보증금 행 360 줄바꿈) · VQ-020(견적 지갑 부족 기한 반복) · VQ-024(탭 배지 색 구분 — 토큰 정리는 LQ-063) · VQ-050(위험 버튼 흰 글자 6.29:1) · VQ-054(온보딩 그림 위 빈 곳)

## 담당별 순서 (선택 뒤)

1. 📐 rules-builder — LQ-004 · 012 · 014 · 017(cancelled) · 023 · 029(mo-09) · 038 · 039 · 056 + 확인 필요 결정(063 · 064) 반영
2. ✍ ux-writer — LQ-014 · 041 · 048 · 053 · 056 · 059
3. 🛠 prototype-builder — 나머지 전부 (예전판 브랜치 변경 · 부작용 기록 참고)
4. after 캡처 → after 재검수 → compare.md → G3 재승인 → /audit final → G5 → (fetch 로 최신 확인) 배포 · GitHub
