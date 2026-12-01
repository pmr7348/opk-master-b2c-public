# 시각 QA 지적 목록 — 2026-11-24 (1차)

- 검수: `ui-visual-reviewer` 7개 (묶음 A · B · C1 · C2 · D · E1 · E2), 배정 10:04 → 끝 10:17
- 기준: SEED 토큰 > `design-rules.md` > `ui-visual-detail` 규칙집 (README 「SEED 기준」)
- 원문 보고: `reports/{묶음}.md` — 아래 각 항목의 `출처`가 원문 번호다. 수치·선택자·근거 상세는 원문에 있다.
- before 캡처: `before/390/` · `before/360/` (커밋 053da05)
- 원문 76건 → 겹침을 합쳐 **59건** (캡처 문제 3건은 별도 처리 — 맨 아래)

## 요약

| 판정 | 건수 | 그중 ⚠ 설계 변경 |
|---|---|---|
| 수정 필수 | 7 | 2 |
| 수정 권장 | 34 | 4 |
| 확인 필요 | 5 | 2 |
| 해당 없음(SEED·프로젝트 규칙 우선) — 관찰만 | 13 | 바꾸려면 전부 설계 변경 |

**담당 표시**: 🛠 prototype-builder(코드) · ✍ ux-writer(content.json) · 📐 rules-builder(design-rules · seed-map)
**⚠ 설계 변경**: 고치면 `design/03-rules/` 파일이 바뀐다 → 라운드 끝에 G3 재승인 한 번.

**선택 칸**: 사용자가 `고침` / `보류` / `안 고침` 중 하나를 고른다. 비워 두면 추천을 따른다.

---

## 수정 필수 (7)

| VQ | 화면 | 문제 → 제안 | 설계 | 담당 | 출처 | 추천 | 선택 |
|---|---|---|---|---|---|---|---|
| VQ-001 | 앱 전체 토스트 | 토스트만 브라우저 기본 글꼴(Times New Roman)로 그려짐 — 글꼴이 `.page` 에만 지정돼 포털로 뜨는 Snackbar 가 못 물려받음 → `body` 에 `--seed-font-family` · `keep-all` | 아니오 | 🛠 | C2-01 · E1-02 | 고침 | 고침 |
| VQ-002 | measure-payment · quote-checkout · as-request 의 wallet-insufficient | 「부족 −금액」 빨간 글자 대비 3.76:1 (4.5 미달) → `--seed-color-fg-critical-contrast` (8.94:1) | ⚠ design-rules §16.6 · §20.7 | 📐🛠 | B-01 · D-02 | 고침 | 고침 |
| VQ-003 | profile-edit · reauth · my 고객센터 시간 외 시트 (앱 전체 가능성) | 비활성 주 버튼 글자색 규칙(§4 `fg-neutral-subtle`)이 SEED CSS 에 덮여 `fg-disabled`(1.36:1)로 거의 안 보임 → 선택자 우선순위 올리기 | 아니오 (규칙대로 구현) | 🛠 | E1-03 | 고침 | 고침 |
| VQ-004 | as-request.paying · 결제 수단 시트 · 재방문 일정 시트 (SelectTile·PaymentMethodSheet 쓰는 곳 전부) | 라디오 안쪽 점(`RadioGroup.ItemIndicator`)이 빠져, 잠긴 상태에서 고른 칸이 빈 원·안 고른 칸이 채운 원으로 거꾸로 보임 → SEED 기본 구성대로 점 추가 | 아니오 | 🛠 | D-01 | 고침 | 고침 |
| VQ-005 | order-detail 후기 카드 [공개 그만하기] · completion-review [나중에 쓸게요] | 누르는 글자 버튼이 `fg-neutral-subtle` 3.42:1 (4.5 미달) → `--seed-color-fg-neutral-muted` (6.62:1) | ⚠ design-rules 872행 · §4 rv-02 · seed-map `unpublish-case` | 📐🛠 | C1-01 · C2-08 | 고침 | 고침 |
| VQ-006 | profile-edit 휴대폰 칸 아래 안내 | 판단에 쓰는 안내 글 3.42:1 → `--seed-color-fg-neutral-muted` | 아니오 | 🛠 | E1-01 | 고침 | 고침 |
| VQ-007 | my (360) | 「품질보증금」 제목이 「품질보증 / 금」 한 글자 꺾임 (§13 위반) → 제목 nowrap, 금액 칸이 두 줄로 내려가게 | 아니오 | 🛠 | E1-04 | 고침 | 고침 |

> 참고 — VQ-005 는 검수자 둘의 판정이 갈렸다. C1 은 「수정 필수 · 설계 변경」, C2 는 같은 문제를 「해당 없음(규칙이 정한 값)」으로 봤다. 대비 미달인 누르는 글자라 필수로 올렸다. (회고 항목)

## 수정 권장 (34)

### 입력칸 · 폼
| VQ | 화면 | 문제 → 제안 | 설계 | 담당 | 출처 | 추천 | 선택 |
|---|---|---|---|---|---|---|---|
| VQ-008 | wallet · withdraw 환불 계좌 | 은행 칸 56 / 계좌·예금주 52 높이 다름 (규칙은 셋 다 x14) → TextField 도 `--seed-dimension-x14` | 아니오 | 🛠 | E2-01 | 고침 | 고침 |
| VQ-009 | 〃 | 빈 은행 칸 「은행 선택」이 다른 칸 안내 글보다 진해 값처럼 보임 → 비었을 때 `--seed-color-fg-placeholder` | 아니오 | 🛠 | E2-02 | 고침 | 고침 |
| VQ-010 | wallet.refund-requesting | 잠긴 은행 칸만 테두리가 남음 → disabled 테두리 투명 | 아니오 | 🛠 | E2-03 | 고침 | 고침 |
| VQ-011 | wallet 충전 시트 | 안내→칩→라벨→입력 간격이 모두 16이라 라벨 소속이 안 보임 → 칩→라벨 x6, 라벨→칸 x2 | 아니오 | 🛠 | E2-04 | 고침 | 고침 |
| VQ-026 | profile-edit.reauth | 입력칸↔다음 라벨 8 = 라벨↔입력 8 → 기본 상태처럼 `.form`(항목 사이 x5) | 아니오 | 🛠 | E1-05 | 고침 | 고침 |
| VQ-027 | profile-edit 주소 칸 | seed-map 은 TextField outline 인데 직접 만든 회색 버튼 — 위 두 칸과 모양 다름 → outline 모양으로 | 아니오 | 🛠 | E1-06 | 고침 | 고침 |
| VQ-021 | measure-payment 기존 회원 휴대폰 시트 | 입력칸과 버튼 사이 빈 띠 86px (이전 시트 높이 유지) → 시트 높이를 내용에 맞춤 | 아니오 | 🛠 | B-04 | 고침 | 고침 |
| VQ-022 | login-start 인증 오류 시트 (390) | 시트 윗변이 뒤 카카오 버튼을 잘라 노랑 띠 보임 → 최소 높이 352 (§19.3 pv-37 「모두」) | 아니오 | 🛠 | A-01 | 고침 | 고침 |

### 간격 · 정렬
| VQ | 화면 | 문제 → 제안 | 설계 | 담당 | 출처 | 추천 | 선택 |
|---|---|---|---|---|---|---|---|
| VQ-028 | as-request 「문제가 보이는 사진」 카드 | 제목↔첫 내용 간격 0 (다른 카드 12) → `--seed-dimension-x3` | 아니오 | 🛠 | D-03 | 고침 | 고침 |
| VQ-034 | order-detail 후기 카드 | [공개 그만하기] 글자가 카드 시작선보다 14px 안쪽 → 음수 margin 으로 시작선 맞춤 | 아니오 | 🛠 | C1-02 | 고침 | 고침 |
| VQ-036 | order-detail.issue-reported | 배너 안 버튼이 설명 줄에 붙음 (margin-top 이 적용 안 됨) → 우선순위 올려 x2 | 아니오 | 🛠 | C1-05 | 고침 | 고침 |
| VQ-038 | order-detail.as-requested | A/S 카드 단계 문장↔막대 간격 0 → x3_5 | 아니오 | 🛠 | C1-07 | 고침 | 고침 |
| VQ-040 | order-detail 취소·환불 확인창 4곳 | 회색 금액 상자 위 30 / 아래 16 → 위아래 x4 | 아니오 | 🛠 | C1-09 | 고침 | 고침 |
| VQ-041 | order-detail.closed · cancelled | 결제 카드 아래 여백 38 (다른 카드 24) → 마지막 줄 아래 padding 0 | 아니오 | 🛠 | C1-10 | 고침 | 고침 |

### 줄바꿈 (360)
| VQ | 화면 | 문제 → 제안 | 설계 | 담당 | 출처 | 추천 | 선택 |
|---|---|---|---|---|---|---|---|
| VQ-013 | deposit (360) | 「기사님 지급 / 예정 12월 15일(화)」로 말이 끊김 → 날짜를 한 덩어리로 | 아니오 | 🛠 | E2-06 | 고침 | 고침 |
| VQ-025 | home (360) | 신뢰 목록 둘째 줄에 1~2어절 꼬리 → `keep-all` + `text-wrap: balance` | 아니오 | 🛠 | A-06 | 고침 | 고침 |
| VQ-031 | issue-result.appeal (360) | 배지 때문에 제목 두 줄, 배지가 가운데 뜸 → 배지를 제목 아래 줄로 | 아니오 | 🛠 | D-06 | 고침 | 고침 |

### 같은 기능 같은 모양 · 컴포넌트
| VQ | 화면 | 문제 → 제안 | 설계 | 담당 | 출처 | 추천 | 선택 |
|---|---|---|---|---|---|---|---|
| VQ-012 | deposit 「품질보증금이 뭔가요?」 시트 | 문장 3개가 줄머리 없이 이어짐 — 규칙(870행)은 privacy 시트와 같은 체크 목록 → SEED List + 진녹 체크 | 아니오 | 🛠 | E2-05 | 고침 | 고침 |
| VQ-014 | deposit 요약 카드 | 지갑 잔액 카드와 금액 위치가 다름(x=36 vs 88) → WalletBalanceCard 배치로 | ⚠ design-rules §20.5 ui-08 대상 추가 | 📐🛠 | E2-07 | 고침 | 고침 |
| VQ-015 | completion-review 문제 접수 뒤 | [문제 접수 결과 보기]가 카드 밖 회색 바탕에 투명 면으로 떠 있음 → 위 흰 카드 안으로 | 아니오 | 🛠 | C2-02 | 고침 | 고침 |
| VQ-016 | completion-review 보증금 시트 | 금액·날짜가 설명 문장과 같은 무게 → 라벨(muted) 왼쪽 · 값(bold) 오른쪽 행 | ⚠ content.json 키 나누기 | ✍🛠 | C2-03 | 고침 | 고침 |
| VQ-019 | quote-checkout 동의 행 「필수」 · order-detail.cancelled 「취소됨」 | weak 배지가 같은 회색 면 위에서 사라짐 (1.00:1) → `variant="outline"` | ⚠ cancelled 쪽만 (design-rules 735행 · seed-map) | 📐🛠 | B-02 · C1-03 | 고침 | 고침 |
| VQ-020 | quote-checkout.wallet-insufficient | 기한이 Callout·알약·안내 줄 세 곳 반복, 노란 면 두 개 → Callout 에서 기한 문장 빼기 (§16.6 rv-71 대로) | ⚠ content.json 기존 값 변경 | ✍ | B-03 | 고침 | 고침 |
| VQ-023 | login-start · 로그인 방법 시트 | 흰 소셜 버튼 테두리가 입력칸보다 옅음 → `--seed-color-stroke-neutral-weak` (§19.3 지정값) | 아니오 | 🛠 | A-02 | 고침 | 고침 |
| VQ-024 | 하단 탭 「내 주문」 숫자 배지 | 진녹이라 현재 탭과 같은 색 → `--seed-color-bg-critical-solid` (seed-map 지정값) | 아니오 | 🛠 | A-03 | 고침 | 고침 |
| VQ-029 | as-request | 카드 제목 4개가 t7 bold / t5 medium / t5 bold / t7 bold → 모두 t7 bold | 아니오 | 🛠 | D-04 | 고침 | 고침 |
| VQ-030 | as-request.wallet-insufficient | 지갑 줄에 누를 수 없는 직접 그린 라디오 원 (시트 라디오와 모양 다름) → SEED 라디오 모양 또는 원 없는 줄 | 아니오 (원 제거 시 예) | 🛠 | D-05 | 고침 | 고침 |
| VQ-032 | chat 사진 보내기 시트 | 두 버튼 중 하나만 아이콘 → 둘 다 SEED 아이콘 | 아니오 | 🛠 | D-07 | 고침 | 고침 |
| VQ-033 | masked-call.connecting | 연결 중 원이 회색 바탕에서 안 보임 (1.36:1) → `ProgressCircle tone="brand"` | 아니오 | 🛠 | D-08 | 고침 | 고침 |
| VQ-035 | order-detail.issue-reported | 노란 배너 모서리 0 (seed-map 은 r3) → `--seed-radius-r3` | 아니오 | 🛠 | C1-04 | 고침 | 고침 |
| VQ-037 | order-detail.unassigned-24h | [환불 요청] medium 40 (같은 자리 다른 상태는 large 52, seed-map 도 large) → large | 아니오 | 🛠 | C1-06 | 고침 | 고침 |
| VQ-039 | order-detail.as-requested | 내 후기 카드가 done 상태 카드와 모양 다름 (규칙 rv-103 위반) → done 카드 구조 재사용 | 아니오 | 🛠 | C1-08 | 고침 | 고침 |

### 로딩 뼈대
| VQ | 화면 | 문제 → 제안 | 설계 | 담당 | 출처 | 추천 | 선택 |
|---|---|---|---|---|---|---|---|
| VQ-017 | home · my-orders · completion-review · my · profile-edit · notification-settings · issue-result · as-request · chat 의 loading | 뼈대가 실제 배치와 다름(카드 수 · 아이콘 칸 · 탭 없음 · 폭/높이 0) → 불러온 뒤 화면이 튐. §20.3 「뼈대 = 실제 배치」대로 화면별 재구성 | 아니오 | 🛠 | A-05 · C2-04 · C2-05 · E1-07 · D-09 | 고침 (작업량 큼) | 고침 |
| VQ-018 | home.loading | 섹션 제목 뼈대가 바탕과 같은 색(1.00:1)이라 안 보임 → 흰 막대 `--seed-color-bg-layer-default` | 아니오 | 🛠 | A-04 | 고침 | 고침 |

## 확인 필요 (5) — 사용자 결정 또는 해석 확인

| VQ | 화면 | 무엇을 정해야 하나 | 설계 | 출처 | 추천 | 선택 |
|---|---|---|---|---|---|---|
| VQ-042 | deposit 안내 시트 | 규칙 「privacy 시트와 같은 모양」에 머리 3D 아이콘 64 까지 포함인가? | 해석만 | E2-12 | 포함 (VQ-012 와 같이) | 고침 (포함) |
| VQ-043 | 위험 확인창 (탈퇴 · 취소 등) | 세로 쌓기에서 위험 버튼 아래 · 취소 위 순서가 SEED 권장과 맞나? (지금 앱 전체 같은 순서로 일관됨 — C1 확인) | 아니오 | E2-13 | 유지 (일관성 OK) | 유지 |
| VQ-044 | completion-review 문제 접수 시트 (360 심함) | 시트 본문 36px 넘쳐 입력칸이 반쯤 가림 — 줄일지 시트 높이를 늘릴지 | 아니오 | C2-09 | 고침 (라디오 행 간격 조정) | 고침 |
| VQ-045 | order-detail 결제 내역 카드 | 금액·상태 4줄이 같은 간격 — 「상태」가 어느 금액 줄인지 묶이지 않음. 묶음 간격 추가? | ⚠ seed-map / custom-registry | C1-14 | 고침 (쌍 사이 x4) | 고침 |
| VQ-046 | issue-result 재방문 일정 타일 | §20.17 에 「사용자 확인 대기」로 남은 높이 56 결정과 같은 건 | ⚠ design-rules §20.17 | D-13 | 이전 결정 대기 건 — 이번에 함께 결정 | 보류 |

## 해당 없음 — SEED·프로젝트 규칙이 정한 값 (13, 관찰만)

규칙집 기준으로는 어긋나지만 SEED 기본값이거나 design-rules 가 정한 값이라 지적하지 않은 것. 바꾸려면 모두 설계 변경이다. **사용자 결정(11-24): 13건 모두 안 고침** — 옅은 선 계열(047·048·049·058)도 이번엔 테마 규칙으로 바꾸지 않음.

| VQ | 관찰 | 값 | 출처 |
|---|---|---|---|
| VQ-047 | 입력칸 placeholder 가 옅음 | `fg-placeholder` 2.10:1 | A-08 · B-06 · E1-09 · E2-09 |
| VQ-048 | 입력칸 · 체크박스 · 라디오 테두리가 옅음 | `stroke-neutral-weak` 1.35:1 | A-09 · B-06 · C2-06 · E2-10 |
| VQ-049 | 빈 사진 칸 점선이 거의 안 보임 | `stroke-neutral-muted` 1.14:1 (§20.6 ui-26) | C2-07 · D-11 |
| VQ-050 | 빨간 위험 버튼 흰 글자 18px Bold | 3.76:1 (큰 글자 기준 바로 아래) | E2-08 |
| VQ-051 | 오류 화면 머리 가운데 정렬 + Callout 왼쪽 정렬 혼합 | rv-37 | E2-11 |
| VQ-052 | 결제 카드에서 「결제 수단」 라벨만 t4 | §18 | B-05 |
| VQ-053 | my 프로필 이름 시작선이 아래 카드와 20px 어긋남 | Avatar 56 (§16.6 · §20.5) | E1-08 |
| VQ-054 | 온보딩 그림 위쪽 1/3 이 비어 보임 | 그림 아래 정렬 (§20.6 ui-39) | A-07 |
| VQ-055 | 시트 설명 360 에서 꼬리 어절 | 어절 단위 줄바꿈 (§19.4) | A-10 |
| VQ-056 | StageProgress 이름 칸 2줄 고정이라 카드 아래가 빔 | §20.6 ui-19 | D-10 |
| VQ-057 | StepProgress 단계 이름이 360 에서 거의 다 두 줄 | §20.6 ui-19 | C1-11 |
| VQ-058 | 노란 배너 위 outline 버튼 테두리 안 보임 | SEED neutralOutline 1.15:1 | C1-12 |
| VQ-059 | as-requested 같은 as-repair 아이콘 두 번 | design-rules 447행 | C1-13 |

> VQ-047 · 048 · 049 · 058 은 여러 묶음에서 반복해서 나온 「옅은 선·옅은 글자」 계열이다. 하나씩 고치지 말고, 고친다면 **SEED 위 프로젝트 테마 결정 한 번**(design-rules 에 예외 규칙)으로 묶는 것을 권한다.

## 캡처 문제 (지적 아님 · 코디네이터 처리)

| 출처 | 내용 | 처리 |
|---|---|---|
| B-07 · A-11 · D-12 | 겹침 화면(시트·토스트)을 애니메이션 도중 · 전체 페이지로 찍어 시트가 잘리거나 아래가 비거나 본문 일부가 빠짐 | 캡처 스크립트 수정 — 겹침 화면은 모든 애니메이션 종료까지 대기 + 화면 크기(viewport) 캡처. before 겹침 화면 202장을 같은 커밋으로 다시 찍음 (`before/index-overlays-recapture.json`). after 도 같은 방식 |

## 담당별 묶음 (선택 뒤 배정 순서)

1. 📐 rules-builder — 설계 변경 항목만 먼저: VQ-002 · 005 · 014 · 019(cancelled) · (045 · 046 결정 시)
2. ✍ ux-writer — VQ-016 · 020
3. 🛠 prototype-builder — 나머지 코드 수정 전부 (1·2 반영 뒤 한 번에)
4. after 캡처 → 같은 검수 에이전트로 after 재검수 → `compare.md`
5. 설계 변경이 있었으면 `/approve G3` 한 번
