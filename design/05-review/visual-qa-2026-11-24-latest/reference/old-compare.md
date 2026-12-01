# 이전 → 이후 비교 — 시각 QA 2026-11-24

- before: 커밋 053da05 · 10:04 캡처(겹침 화면 10:25 재촬영) · `before/{390,360}/`
- after(최종): 1차 수정(설계 7 · 문구 2 · 코드 44) + 2차 소수정(코드 9 · 설계 기록 1) 뒤 · 11:45 캡처 · `after/{390,360}/` — **같은 파일명이 짝이다**
- after-r1: 1차 수정 직후 · 11:07 캡처 · `after-r1/{390,360}/` (기록용 — 아래 「1차 결과」 칸이 이것을 보고 판정함)
- 판정: 같은 `ui-visual-reviewer` 가 before/after 를 픽셀 비교 + 직접 열람 + 개발 서버 실측으로 판정 (1차 원문 `reports-after/{A..E2}.md` · 2차 원문 `reports-after/R2.md`)
- 지적 상세: `findings.md` · 1차 원문 `reports/` · 코드 변경 `design/04-build/build-log.md` (VQ 번호로 검색)

## 요약 (최종)

| 결과 | 건수 | VQ |
|---|---|---|
| ✅ 해결 | 43 | 아래 표 (1차 40 + 2차에서 VQ-007 · 013 · 017) |
| 🟡 부분 해결 — 사용자 결정으로 종료 | 1 | VQ-020 (노란 면 두 개는 §16.6 유지 · 11-24 결정) |
| ❌ 미해결 | 0 | — |
| ⛔ 악화 | 0 | — |
| 🆕 수정 중 새로 생긴 문제 | 7 → 해결 6 · 유지 1 | VQ-060~065 2차에서 해결 · VQ-066 §4 유지(사용자 결정) |

> 1차 결과(after-r1 기준): 해결 40 · 부분 3 · 미해결 1 · 새 문제 7 → 2차 소수정 뒤 위와 같이 됨. 2차 픽셀 비교에서 범위 밖 변화 15쌍은 모두 캡처 잡음(로딩 원 회전 · 시트 캡처 시점)으로 판정됨 (R2).

- 고치지 않기로 한 것: VQ-043 유지 · VQ-046 보류 · VQ-047~059 안 고침 — 비교 대상 아님
- **바뀌지 않아야 할 화면은 그대로다**: 묶음마다 픽셀 비교에서 지적 밖 화면은 before 와 픽셀이 같았다 (예: order-detail 14장 × 두 폭, measure-payment·quote-checkout 29쌍).

---

## 수정 필수 (7)

| VQ | 문제 | before | after | 결과 | 근거 |
|---|---|---|---|---|---|
| VQ-001 | 토스트만 다른 글꼴 | [390](before/390/completion-review--default--issue-reported-toast.png) | [390](after/390/completion-review--default--issue-reported-toast.png) | ✅ | computed font-family Times New Roman → Pretendard 계열. 7묶음 모든 토스트에서 확인 (C2 · E1 · E2 · C1 · D · B) |
| VQ-002 | 부족 금액 빨간 글자 대비 | [390](before/390/measure-payment--wallet-insufficient.png) | [390](after/390/measure-payment--wallet-insufficient.png) | ✅ | #FA342C 3.76:1 → #921708 8.94:1 · quote-checkout · as-request 도 같음 (B · D) |
| VQ-003 | 비활성 버튼 글자가 SEED 에 덮임 | [390](before/390/profile-edit--default.png) | [390](after/390/profile-edit--default.png) | ✅ | rgb(209,211,216) 1.36:1 → rgb(134,139,148) 3.11:1(§4 값). 앱 전체 퍼짐 확인 (E1 · A · B · C2 · C1 · D · E2) |
| VQ-004 | 잠긴 라디오 선택 표시 거꾸로 | [390](before/390/as-request--paying.png) | [390](after/390/as-request--paying.png) | ✅ | 고른 칸에만 안쪽 점. 결제 수단 시트 · 재방문 시트 · 문제 접수 시트도 같음 (D · B · C2) |
| VQ-005 | 회색 글자 버튼 대비 | [390](before/390/order-detail--done-review-published.png) | [390](after/390/order-detail--done-review-published.png) | ✅ | 3.42:1 → 6.62:1 · [나중에 쓸게요] 도 같음 (C1 · C2) |
| VQ-006 | 휴대폰 칸 안내 대비 | [390](before/390/profile-edit--default.png) | [390](after/390/profile-edit--default.png) | ✅ | 3.42:1 → 6.62:1 (E1) |
| VQ-007 | 마이 360 「품질보증/금」 | [360](before/360/my--default.png) | [360](after/360/my--default.png) | ✅ (2차) | 1차: 제목은 해결됐으나 금액 칸 「302,000원 보관 / 중」 한 글자 꺾임(E1-N01) → 2차: 「302,000원 / 보관 중」 (R2) |

## 수정 권장 (34)

| VQ | 문제 | before | after | 결과 | 근거 |
|---|---|---|---|---|---|
| VQ-008 | 환불 계좌 칸 높이 | [390](before/390/wallet--default--refund-account-sheet.png) | [390](after/390/wallet--default--refund-account-sheet.png) | ✅ | 56/52/52 → 56/56/56 (E2) |
| VQ-009 | 빈 은행 칸 글자색 | 〃 | 〃 | ✅ | → `fg-placeholder` (E2) |
| VQ-010 | 잠긴 은행 칸 테두리 | [390](before/390/wallet--refund-requesting.png) | [390](after/390/wallet--refund-requesting.png) | ✅ | 테두리 투명, 세 칸 같은 모양 (E2) |
| VQ-011 | 충전 시트 간격 | [390](before/390/wallet--default--charge-sheet.png) | [390](after/390/wallet--default--charge-sheet.png) | ✅ | 칩→라벨 16→24 · 라벨→칸 16→8 (E2) |
| VQ-012 | 보증금 안내 시트 목록 | [390](before/390/deposit--default--deposit-info-sheet.png) | [390](after/390/deposit--default--deposit-info-sheet.png) | ✅ | 진녹 체크 목록 3줄 (E2) |
| VQ-013 | 보증금 행 360 줄바꿈 | [360](before/360/deposit--default.png) | [360](after/360/deposit--default.png) | ✅ (2차) | 1차: 미해결 — `app.css:213 .metaline { text-wrap: balance }` 가 덮음, build-log 기록과 화면이 달랐음(E2) → 2차: 「기사님 지급 예정 / 12월 15일(화)」 (R2) |
| VQ-014 | 보증금 요약 카드 배치 | [390](before/390/deposit--default.png) | [390](after/390/deposit--default.png) | ✅ | 금액 x36 → x88 (지갑 카드와 같음) (E2) |
| VQ-015 | [문제 접수 결과 보기] 위치 | [390](before/390/completion-review--default--issue-reported-toast.png) | [390](after/390/completion-review--default--issue-reported-toast.png) | ✅ | 흰 카드 안으로 (C2) |
| VQ-016 | 보증금 시트 금액 라벨/값 | [390](before/390/completion-review--default--deposit-info-sheet.png) | [390](after/390/completion-review--default--deposit-info-sheet.png) | ✅ | 라벨 muted 왼쪽 · 값 bold 오른쪽 (C2) |
| VQ-017 | 로딩 뼈대 = 실제 배치 (9화면) | [390](before/390/my--loading.png) | [390](after/390/my--loading.png) | ✅ (2차) | 1차: 9화면 배치는 맞췄으나 completion-review 사진 뼈대 고정 높이(360 에서 24px 튐) · my 맨 아래 카드 아이콘 칸이 남음 (A · C2 · E1 · D) → 2차: 사진 뼈대 367/367(360) · 390/390, 튐 1px · my 아이콘 칸 제거 (R2). 참고: completion-review 체크 카드 안 버튼 뼈대가 실제보다 약 17px 아래 — 카드 크기는 같아 튀지 않음, 고칠 대상 아님 |
| VQ-018 | home 섹션 제목 뼈대 | [390](before/390/home--loading.png) | [390](after/390/home--loading.png) | ✅ | 흰 막대로 보임 (A) |
| VQ-019 | weak 배지가 같은 면에서 사라짐 | [390](before/390/order-detail--cancelled.png) | [390](after/390/order-detail--cancelled.png) | ✅ | outline 으로 알약 모양 복원 · quote-checkout 「필수」도 (C1 · B) |
| VQ-020 | 견적 지갑 부족 기한 반복 | [390](before/390/quote-checkout--wallet-insufficient.png) | [390](after/390/quote-checkout--wallet-insufficient.png) | 🟡 종료 | 기한 3곳 반복은 해소(Callout 1줄). 노란 면 두 개는 §16.6 이 둘 다 정해 둔 것 — 사용자 결정(11-24)으로 규칙 유지 (B) |
| VQ-021 | 기존 회원 휴대폰 시트 빈 띠 | [390](before/390/measure-payment--existing-member--existing-kakao-sms-verify-sheet.png) | [390](after/390/measure-payment--existing-member--existing-kakao-sms-verify-sheet.png) | ✅ | 86 → 29 (B) |
| VQ-022 | login-start 인증 오류 시트 높이 | [390](before/390/login-start--default--sms-verify-error.png) | [390](after/390/login-start--default--sms-verify-error.png) | ✅ | 노랑 띠 사라짐. 단 같은 부품이 measure-payment 에도 걸림 → VQ-060 (A · B) |
| VQ-023 | 흰 소셜 버튼 테두리 | [390](before/390/login-start--default.png) | [390](after/390/login-start--default.png) | ✅ | → `stroke-neutral-weak` (A) |
| VQ-024 | 탭 배지 색 | [390](before/390/home--default.png) | [390](after/390/home--default.png) | ✅ | 진녹 → `bg-critical-solid` (A) |
| VQ-025 | home 360 신뢰 목록 꼬리 줄 | [360](before/360/home--default.png) | [360](after/360/home--default.png) | ✅ | 두 줄 고르게 (A) |
| VQ-026 | reauth 항목 간격 | [390](before/390/profile-edit--reauth.png) | [390](after/390/profile-edit--reauth.png) | ✅ | 8 → 20 (E1) |
| VQ-027 | 주소 칸 모양 | [390](before/390/profile-edit--default.png) | [390](after/390/profile-edit--default.png) | ✅ | outline 흰 면 (E1) |
| VQ-028 | 사진 카드 제목 간격 | [390](before/390/as-request--default.png) | [390](after/390/as-request--default.png) | ✅ | 0 → 12 (D) |
| VQ-029 | as-request 카드 제목 크기 | 〃 | 〃 | ✅ | 네 개 모두 20/700. 단 「자세한 내용」 아래 간격 20 → VQ-062 (D) |
| VQ-030 | 지갑 줄 장식 원 | [390](before/390/as-request--wallet-insufficient.png) | [390](after/390/as-request--wallet-insufficient.png) | ✅ | SEED 라디오 모양 (D) |
| VQ-031 | appeal 360 배지 | [360](before/360/issue-result--appeal.png) | [360](after/360/issue-result--appeal.png) | ✅ | 제목 한 줄 + 아래 배지 (D) |
| VQ-032 | 사진 시트 아이콘 짝 | [390](before/390/chat--default--photo-attach-sheet.png) | [390](after/390/chat--default--photo-attach-sheet.png) | ✅ | 두 버튼 모두 아이콘 (D) |
| VQ-033 | 연결 중 원 | [390](before/390/masked-call--connecting.png) | [390](after/390/masked-call--connecting.png) | ✅ | 1.36 → 4.52:1. 단 깔린 원이 당근 오렌지 → VQ-061 (D) |
| VQ-034 | [공개 그만하기] 시작선 | [390](before/390/order-detail--done-review-published.png) | [390](after/390/order-detail--done-review-published.png) | ✅ | 글자 x50 → x36 (C1) |
| VQ-035 | 배너 모서리 | [390](before/390/order-detail--issue-reported.png) | [390](after/390/order-detail--issue-reported.png) | ✅ | 0 → r3 (C1) |
| VQ-036 | 배너 버튼 위 여백 | 〃 | 〃 | ✅ | 0 → 8 (C1) |
| VQ-037 | [환불 요청] 크기 | [390](before/390/order-detail--unassigned-24h.png) | [390](after/390/order-detail--unassigned-24h.png) | ✅ | 40 → 52 (C1) |
| VQ-038 | A/S 단계 문장 간격 | [390](before/390/order-detail--as-requested.png) | [390](after/390/order-detail--as-requested.png) | ✅ | 0 → 14 (C1) |
| VQ-039 | as-requested 후기 카드 | 〃 | 〃 | ✅ | done 카드와 같은 구조 (C1) |
| VQ-040 | 확인창 금액 상자 여백 | [390](before/390/order-detail--default--cancel-refund-dialog.png) | [390](after/390/order-detail--default--cancel-refund-dialog.png) | ✅ | 위 30 → 16 = 아래 16 (C1) |
| VQ-041 | 결제 카드 아래 여백 | [390](before/390/order-detail--cancelled.png) | [390](after/390/order-detail--cancelled.png) | ✅ | 38 → 24 (C1) |

## 확인 필요 중 고친 것 (3)

| VQ | 문제 | before | after | 결과 | 근거 |
|---|---|---|---|---|---|
| VQ-042 | 보증금 안내 시트 머리 아이콘 | [390](before/390/deposit--default--deposit-info-sheet.png) | [390](after/390/deposit--default--deposit-info-sheet.png) | ✅ | `my-deposit` 3D 아이콘 (E2) |
| VQ-044 | 문제 접수 시트 넘침 | [360](before/360/completion-review--default--issue-report-sheet.png) | [360](after/360/completion-review--default--issue-report-sheet.png) | ✅ | 390 넘침 0, 360 12px(입력칸은 다 보임). 라디오 행 56→40 은 보기·터치 문제 없음 (C2). 사용자 결정으로 40 유지 → 2차에서 design-rules §2 예외 목록 · seed-map `issue-reasons` 에 기록 (check-rules PASS) |
| VQ-045 | 결제 내역 묶음 간격 | [390](before/390/order-detail--done.png) | [390](after/390/order-detail--done.png) | ✅ | 쌍 안 50 · 쌍 사이 66 (C1) |

---

## 🆕 1차 수정으로 새로 생긴 문제 (7) → 2차 소수정 결과

| VQ | 판정 | 화면 | 문제 → 고친 것 | 원인 수정 | before | after-r1 (1차 뒤) | after (최종) | 결과 | 출처 |
|---|---|---|---|---|---|---|---|---|---|
| VQ-060 | 권장 | measure-payment 인증 오류 시트 | login-start 용 최소 높이 352 가 결제 화면 시트에도 걸려 빈 띠 97px → login-start 에서만 적용 | VQ-022 | [390](before/390/measure-payment--default--sms-verify-error.png) | [390](after-r1/390/measure-payment--default--sms-verify-error.png) | [390](after/390/measure-payment--default--sms-verify-error.png) | ✅ 높이 288(390)·310(360), 빈 띠 0 · login-start 는 352 그대로 | B-N01 · R2 |
| VQ-061 | 권장 | masked-call.connecting | 깔린 원이 SEED 기본 당근 오렌지 → brand.css 에 `--track-color: --seed-color-bg-brand-weak` | VQ-033 | [390](before/390/masked-call--connecting.png) | [390](after-r1/390/masked-call--connecting.png) | [390](after/390/masked-call--connecting.png) | ✅ #FFE8DB → #EDF6EB | D-N01 · R2 |
| VQ-062 | 권장 | as-request 「자세한 내용」 카드 | 제목↔입력 20 → 12 | VQ-029 | [390](before/390/as-request--default.png) | [390](after-r1/390/as-request--default.png) | [390](after/390/as-request--default.png) | ✅ 12 | D-N02 · R2 |
| VQ-063 | 권장 | home.loading 신뢰 카드 | 목록 뼈대 폭 0 → 체크 자리 + 막대 | VQ-017 | [390](before/390/home--loading.png) | [390](after-r1/390/home--loading.png) | [390](after/390/home--loading.png) | ✅ 원 20 + 막대 286 | A-N01 · R2 |
| VQ-064 | 권장 | issue-result.loading | 안내 상자 뼈대 바탕색 → 흰 면 | VQ-017 | [390](before/390/issue-result--loading.png) | [390](after-r1/390/issue-result--loading.png) | [390](after/390/issue-result--loading.png) | ✅ | D-N03 · R2 |
| VQ-065 | 권장 | issue-result.loading | 단계 이름 뼈대 → 짧은 막대 4개 한 줄 · 줄 사이 x1 | VQ-017 | 〃 | 〃 | 〃 | ✅ | D-N04 · R2 |
| VQ-066 | 확인 필요 | quote-checkout 진행 안 함 시트 | 비활성 글자가 진해지며 아래 `neutralWeak` 버튼과 비슷해 보임 — §4 규칙 그대로 | VQ-003 | — | — | — | 유지 (사용자 결정 11-24) | B-N02 |

## 남은 일

없음. 이번 라운드에서 고치기로 한 것은 모두 해결됐고, 남은 두 건(VQ-020 노란 면 · VQ-066)은 사용자 결정으로 규칙 유지.
다음 단계: 설계 파일 변경에 대한 **G3 재승인**(`/approve G3`) → `check-coverage` 재실행.

## 캡처 메모

- 일부 확인창·토스트 캡처에 마우스 호버 상태가 찍혔다(누른 위치에 마우스가 남음). before 에도 같은 조건이라 비교에는 영향 없음. 다음 캡처부터 찍기 전에 마우스를 화면 밖으로 옮긴다 (C1 · C2 참고).
