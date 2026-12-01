# 시각 디테일 QA — 2026-11-24 (최신판)

GitHub main 최신판(`ac6a4d8`, 11/16)을 기준으로 다시 하는 시각 QA 라운드다.
같은 날 앞서 한 라운드는 실수로 로컬 예전판(`053da05`, 11/10)에서 진행됐다 — 그 기록은 브랜치 `visual-qa-2026-11-24`(커밋 68e54bc, PR #1 닫음)에 있고, 지적 목록·비교·회고 사본을 `reference/` 에 두었다.

- 기준 문서: `.claude/skills/ui-visual-detail/` (규칙집 · checklist · reference-patterns · contrast.py)
- 검수 에이전트: `.claude/agents/ui-visual-reviewer.md` (읽기 전용)
- 우선순위: SEED 토큰 > 프로젝트 규칙(`design/03-rules/design-rules.md` — 최신판은 메인 주황 #F57231 · 서브 그린, §20.21 등) > 규칙집 > 레퍼런스 실측값
- 하네스 게이트(G4·G5) 판정을 대신하지 않는 별도 시각 QA 기록이다. 최신판 하네스 판정은 review.json(라운드 36 PASS) · `viewport-360.md`(360 참고 검수)에 있다.

## 범위

| 항목 | 값 |
|---|---|
| 화면 | 22개 (`design/04-build/routes.json`) — 예전판보다 case-list · door-detail 추가 |
| 화면×상태 | 164개 + 겹침 화면 126개 = 폭마다 290장 |
| 폭 | 390×844 (기준) · 360×800 |

## 지난 라운드에서 가져온 개선 (reference/old-retro.md §7)

1. **판정 기준**: 프로젝트 규칙이 정한 값이라도 누르는 글자 · 판단에 쓰는 글자가 4.5:1 미달이면 「해당 없음」이 아니라 「확인 필요」로 올린다.
2. **제안 적용 범위**: 지적마다 「이 화면만 / 공통 부품 — 쓰는 곳」을 적는다.
3. **SEED 부수 효과**: 컴포넌트 변형(tone · variant)을 바꾸자고 할 때는 SEED recipe 에서 그 변형이 바꾸는 값을 모두 확인해 적는다.
4. **360 · 로딩 뼈대**: 360 한 글자 꺾임, 로딩 뼈대(폭 0 · 바탕과 같은 색 · 실제 배치와 다름)를 체크 항목으로 넣는다.
5. **캡처 규칙**: 겹침 화면은 애니메이션 종료 대기 · 화면 크기 캡처 · 찍기 전 마우스 치우기.
6. **작업 폴더**: 묶음마다 측정 스크립트 폴더를 따로 준다.
7. **지난 지적을 점검표로**: 예전판 59건이 최신판에도 있는지 먼저 확인한다 (그대로 있음 / 이미 해결 / 화면이 바뀌어 해당 없음).

## 진행 단계

| 단계 | 내용 | 담당 | 상태 |
|---|---|---|---|
| 0 | GitHub 최신 pull (ac6a4d8) · Vercel 운영 되돌림(예전판 배포 → d4u5th8b6, 최신판 번들 index-D6wT7L4k.js 와 같음 확인) · 폴더 준비 | 코디네이터 | ✅ 14:5x |
| 1 | before 캡처 — 390 · 360 · 580장 | 코디네이터(캡처 스크립트) | ✅ 14:46 → 15:05 · 580장 · 실패 0 · ac6a4d8 |
| 2 | 7묶음 검수 (예전 지적 점검 + 새 지적) | ui-visual-reviewer | ✅ 15:07 → 15:27 · 원문 `reports/` |
| 3 | 취합 → `findings.md` | 코디네이터 | ✅ 67건 — 필수 6 · 권장 56 · 확인 5 · 설계 변경 13 |
| 4 | **멈춤** — 사용자가 고칠 항목 선택 | 👤 사용자 | ✅ 15:29 추천대로 — 고침 62 · 결정 5 (탭 배지 주황 · 단계 이름 그린 · 카드 제목 등급 범위 밖 · 재방문 보류 · 확인창 순서 유지) |
| 5 | 수정 — 설계 rules-builder → 문구 ux-writer → 👤 G3 재승인(15:38, 코드보다 먼저) → 코드 prototype-builder | 담당 에이전트 | ✅ 15:30 → 16:23 · check-rules · lint-copy · lint-code-copy · check-coverage · capture PASS · lint-tokens FAIL(원래부터, 이번 변경 0) |
| 6 | after 캡처 → after 재검수 → `compare.md` | 코디네이터 · ui-visual-reviewer | after 캡처 ✅ 16:23 → 16:41 · 580장 · 실패 0 · after 재검수 ✅ 16:43 → 17:01 (해결 58/62) → 2차 소수정 R2 12건(G3 17:17 · build 17:31) → R2 확인 ✅ 12/12 · 바뀐 화면 재촬영 17:45 |
| 7 | G3 재승인(설계 변경 시) → `/audit final` → G5 | 👤 · ux-auditor | ⏳ |
| 8 | 배포(사용자 확인 뒤 · 배포 전 git fetch 로 최신 확인) · GitHub 커밋 | 코디네이터 | ⏳ |
| 9 | 회고 | 코디네이터 | ⏳ |

### 검수 묶음

| 묶음 | 화면 | 상태 / 장 수(폭마다) |
|---|---|---|
| A 시작·탐색 | splash · onboarding · login-start · home · case-list · door-detail | 29 / 56 |
| B 실측·결제 | measure-request · measure-payment · quote-checkout | 37 / 57 |
| C1 주문 상세 | order-detail | 23 / 54 |
| C2 주문 목록·완료 | my-orders · completion-review | 11 / 20 |
| D 문제 해결 | issue-result · as-request · chat · masked-call | 30 / 43 |
| E1 내 정보 | my · profile-edit · notification-settings | 13 / 25 |
| E2 지갑 | wallet · deposit · withdraw | 21 / 35 |

## 폴더 구성

```
visual-qa-2026-11-24-latest/
├── README.md        이 파일
├── reference/       예전판 라운드 사본 (old-findings · old-compare · old-retro · old-README)
├── findings.md      지적 목록 (LQ-001 …)
├── compare.md       before | after 비교
├── reports/         검수 원문 · reports-after/ after 재검수 원문
├── before/  after/  캡처 (390 · 360, 같은 파일명이 짝)
└── retro.md         회고
```

- 지적 번호는 `LQ-001`부터(Latest) — 예전판 `VQ-` 번호와 섞이지 않게. 예전 지적과 같은 문제면 `(= VQ-0xx)` 로 잇는다.
- SEED 기준 · 파일명 · 처리 결과 · ⚠ 설계 변경 표시 규칙은 `reference/old-README.md` 와 같다.
