# 시각 디테일 QA — 2026-11-24

새로 만든 `ui-visual-detail` 스킬과 `ui-visual-reviewer` 에이전트로 OPK 소비자 앱 전체를 검수하는 테스트 라운드다.
고치기 전(before)과 고친 뒤(after)를 같은 지적 번호로 비교할 수 있게 남긴다.

- 기준 문서: `.claude/skills/ui-visual-detail/` (규칙집 `rules.md` · `checklist.md` · `reference-patterns.md` · `contrast.py`)
- 검수 에이전트: `.claude/agents/ui-visual-reviewer.md` (읽기 전용 — Read · Grep · Glob · Bash)
- 우선순위: SEED 토큰 > 프로젝트 규칙(`design/03-rules/design-rules.md`) > 이 규칙집 > 레퍼런스 실측값
- 이 라운드는 하네스 게이트(G4·G5) 판정을 대신하지 않는다. 별도 시각 QA 기록이다.

## SEED 기준 — 이 라운드의 판정 바탕

이 앱의 디자인시스템은 **당근 SEED**(`@seed-design/css` · `@seed-design/react`)다. 새 규칙집은 SEED를 대신하지 않는다. SEED 값을 **어떻게 조합했는지**를 보는 데만 쓴다.

**검수 전에 읽을 파일**
| 파일 | 용도 |
|---|---|
| `design/03-rules/design-rules.md` | 프로젝트 규칙 SSOT — 레이아웃 · 간격 · 타이포 · 색 · 반경 · 상태 · 반응형(§13 최소 폭 360) |
| `design/03-rules/seed-map.json` | 화면 요소 → SEED 컴포넌트·토큰 대응 |
| `design/03-rules/visual-spec.json` | 시각 디테일 값 |
| `design/03-rules/custom-registry.json` | SEED에 없어서 등록한 Custom 요소 |
| `design/03-rules/seed-inventory.md` | 설치된 SEED 컴포넌트 목록 |
| `src/styles/brand.css` · `design/stack.json` | 브랜드 테마 변수(`--op-*`) — SEED 위에 얹은 프로젝트 변수 |
| `node_modules/@seed-design/css` | SEED 토큰 실제 값 (색 대비 계산 시 여기서 값을 읽는다) |

**판정 규칙**
1. 제안값은 **SEED 토큰 이름**(`--seed-color-*` · `--seed-dimension-*` · `--seed-radius-*` · `t1~t10` 글자 단계 등)이나 **프로젝트 변수**(`--op-*`)로만 쓴다. 토큰 밖의 임의 숫자·색은 제안하지 않는다.
2. 규칙집 숫자와 SEED·프로젝트 규칙이 다르면 **SEED·프로젝트 규칙이 맞다.** 예를 들어 4의 배수가 아닌 SEED 간격이나 규칙집 범위 밖의 SEED 글자 크기는 지적하지 않는다. 그래도 화면이 실제로 나빠 보이면 `해당 없음(SEED 우선)`으로 적고 관찰만 남긴다.
3. 화면 요소가 SEED 컴포넌트로 만들어져야 하는데 직접 만든 것이면 지적한다. Custom 요소는 `custom-registry.json`에 있으면 정상이고, 없으면 지적한다.
4. 고치는 방향은 "SEED 컴포넌트·변형(variant)·토큰 바꾸기"를 먼저 쓴다. 새 Custom이 필요하면 `⚠ 설계 변경`(custom-registry 등록 → 재승인)으로 표시한다.
5. 대비 계산(`contrast.py`)은 SEED 토큰과 `--op-*` 변수의 **실제 값**으로 한다. 이 값은 다크 모드가 아니라 라이트 기준이다.

## 범위

| 항목 | 값 |
|---|---|
| 화면 | 20개 (`design/04-build/routes.json`) |
| 화면×상태 주소 | 136개 + 겹침 화면(시트 · 다이얼로그 · 토스트) |
| 폭 | 390×844 (기준) · 360×800 (작은 폰 확인) |
| PC | 제외 — 모든 주소가 mobile |

## 진행 단계

| 단계 | 내용 | 담당 | 상태 |
|---|---|---|---|
| 0 | 스킬·에이전트 프로젝트 설치, 폴더 뼈대 | 코디네이터 | ✅ 11-24 09:47 |
| 1 | 새 에이전트 불러오기 | 자동 반영 — 재시작 불필요 | ✅ 11-24 |
| 2 | before 캡처 — 현재 코드 기준 390 · 360 (커밋 053da05) | 코디네이터(캡처 스크립트) | ✅ 11-24 10:04 · 474장 · 실패 0 (`before/index.json`) |
| 2b | before 겹침 화면 다시 찍기 — 검수자 지적(B-07 · A-11 · D-12): 애니메이션 도중·전체 페이지 캡처 → 애니메이션 종료 대기 + 화면 크기 캡처 | 코디네이터(캡처 스크립트) | ✅ 10:25 · 202장 · 실패 0 · 같은 커밋 053da05, src 변경 없음 |
| 3 | 화면별 검수 — 7묶음(A · B · C1 · C2 · D · E1 · E2) 동시 배정 | ui-visual-reviewer | ✅ 10:04 → 10:17 · 원문 76건 (`reports/`) |
| 4 | 보고 취합 → `findings.md` (원문은 `reports/`, 겹침 합쳐 번호 부여) | 코디네이터 | ✅ 59건 — 필수 7 · 권장 34 · 확인 5 · 해당 없음 13 |
| 5 | **멈춤** — 사용자가 고칠 항목 선택 (`findings.md` 선택 칸) | 👤 사용자 | ✅ 10:26 추천대로 — 고침 44 · 유지 1(043) · 보류 1(046) · 안 고침 13(047~059) |
| 6 | 수정 — 설계 rules-builder(7건) → 문구 ux-writer(2건) → 코드 prototype-builder(44건) | 담당 에이전트 | ✅ 10:27 → 10:51 · check-rules · lint-copy · lint-tokens · lint-code-copy · capture PASS / check-coverage FAIL(G3 재승인 대기) · VQ별 변경은 `design/04-build/build-log.md` |
| 7 | after 캡처 (before와 같은 파일명) | 코디네이터(캡처 스크립트) | ✅ 10:52 → 11:07 · 474장 · 실패 0 (`after/index.json`) |
| 8 | after 재검수 7묶음 (원문 `reports-after/`) → `compare.md` | ui-visual-reviewer · 코디네이터 | ✅ 11:08 → 11:15 · 해결 40 · 부분 3 · 미해결 1 · 악화 0 · 새 문제 7 |
| 8b | 2차 소수정(코드 9 · VQ-044 §2 예외 기록) → after 재촬영(이전 after 는 `after-r1/`) → 확인 검수 `reports-after/R2.md` | 담당 에이전트 · 코디네이터 | ✅ 11:17 → 13:58 (11:46~13:51 사용자 요청으로 중단) · 9건 해결 · 새 문제 0 → 최종 해결 43 · 종료 1(VQ-020) |
| 9 | 설계 파일이 바뀌었으면 G3 재승인 한 번 (`/approve G3`) | 👤 사용자 | ✅ 14:00 · check-rules · lint-copy PASS · artifactsHash sha256:80cc64644f47… · 이후 check-coverage PASS |
| 10 | 회고 — 새 스킬·에이전트 평가(맞은 지적 · 틀린 지적 · 놓친 것) | 코디네이터 | ✅ 14:03 · `retro.md` (개선 제안 7 · 다음 라운드 후보 4) |

### 검수 묶음 (3단계 배정 단위)
한 번에 136개를 맡기면 품질이 떨어지므로 흐름별로 나눈다.

| 묶음 | 화면 | 주소 수 |
|---|---|---|
| A 시작 | splash · onboarding · login-start · home | 17 |
| B 실측·결제 | measure-request · measure-payment · quote-checkout | 23 |
| C 주문 | my-orders · order-detail · completion-review | 32 |
| D 문제 해결 | issue-result · as-request · chat · masked-call | 30 |
| E 내 정보·지갑 | my · profile-edit · notification-settings · wallet · deposit · withdraw | 34 |

## 폴더 구성

```
visual-qa-2026-11-24/
├── README.md        이 파일 — 기준 · 범위 · 진행 상태
├── findings.md      지적 목록 (VQ-001 … ) — 화면별, 수정 필수 / 수정 권장 / 확인 필요
├── reports/         검수 에이전트 원문 보고 (A · B · C1 · C2 · D · E1 · E2) — findings 의 「출처」 번호
├── compare.md       지적마다 before | after 캡처 + 처리 결과
├── reports-after/   after 재검수 원문 보고
├── before/390/  before/360/   고치기 전 캡처
├── after/390/   after/360/    고친 뒤 캡처 (before와 같은 파일명)
└── evidence/        contrast.py 대비 계산 · measure 측정값
```

## 규칙

- **파일명**: `{screen}--{state}[--{overlay}].png` — `design/04-build/captures/` 와 같은 규칙. before와 after는 같은 이름이라 바로 짝이 맞는다.
- **지적 번호**: `VQ-001` 부터. 한 번호에 문제 하나. 번호는 after에서도 바꾸지 않는다.
- **지적 형식**: `[규칙 번호] 위치 — 문제 / 현재 → 제안 (근거)` + 파일 경로·선택자. 수치는 `contrast.py` 계산값이나 `measure` 측정값만 근거로 쓴다.
- **처리 결과**: `고침` · `보류(이유)` · `해당 없음(SEED·프로젝트 규칙이 우선)` · `틀린 지적` 중 하나.
- **재승인 대상 표시**: 고치려면 `design/03-rules/` 설계 파일을 바꿔야 하는 지적은 `⚠ 설계 변경`으로 표시한다. 수정 라운드 끝에 한 번 재승인받는다.
- **시간 기록**: 배정 직전·직후 `date -Iseconds` 값을 `design/05-review/retro.md` 의 에이전트 실행 기록 표에 남긴다.
