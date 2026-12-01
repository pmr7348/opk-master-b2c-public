# 이전 → 이후 비교 — 시각 QA 최신판(ac6a4d8) · 2026-11-24

- before: 커밋 ac6a4d8 · 14:46 캡처 · `before/{390,360}/`
- after: 1차 수정(설계 · 문구 · 코드 62건, G3 15:38) 뒤 · 16:41 캡처 · `after/{390,360}/` — **같은 파일명이 짝이다**
- 판정: 같은 `ui-visual-reviewer` 7개가 before/after 를 픽셀 비교 + 직접 열람 + 개발 서버 실측으로 판정 (원문 `reports-after/{A..E2}.md`)
- 지적 상세: `findings.md` · 원문 `reports/` · 코드 변경 `design/04-build/build-log.md` 「라운드 55」(LQ 번호)

## 요약 (1차 수정 뒤)

| 결과 | 건수 | LQ |
|---|---|---|
| ✅ 해결 | 58 / 62 | 아래 표 |
| 🟡 부분 해결 | 3 | LQ-003(잠긴 라디오 1곳) · LQ-015(로딩 뼈대 5화면) · LQ-037(결제 수단 카드 아래 여백) |
| ⛔ 악화 | 1 | LQ-054 — 배지가 두 줄 대신 「…」로 잘림 |
| ❌ 미해결 | 0 | — |
| 🆕 수정이 만든 새 문제 | 10 | 아래 「2차 소수정 목록」에 합침 |
| 결정 항목 | LQ-063 탭 배지 주황 ✅ · LQ-064 지금 단계 이름 그린 ✅ · LQ-065~067 기록만 | |

- **지난 라운드 부작용 4가지(최소 높이 번짐 · 진행 원 당근색 · 줄바꿈 한 글자 꺾임 · 뼈대 폭 0/바탕색)**: 6개 묶음에서 0건. 다만 my 로딩 뼈대 맨 아래 카드의 「없는 아이콘 칸」 사고는 같은 모양으로 다시 났다(E1-N01).
- 범위 밖 변화: 모두 의도한 번짐이거나 1px 수준(홈 비로그인 카드 제목 줄바꿈이 더 자연스러워짐 · issue-result.appeal 390 배지 아래 줄 · 소셜 버튼 테두리가 로그인 시트 쓰는 모든 화면에 적용).

## 최종 (2차 소수정 뒤 · G5 17:41)

| 결과 | 건수 |
|---|---|
| ✅ 해결 | **62 / 62** (1차 58 + 2차에서 LQ-003 · 015 · 037 · 054) |
| 🆕 수정이 만든 새 문제 10건 | R2-01~12 로 모두 해결 (R2 확인 검수 `reports-after/R2.md`) |
| 다음 라운드 후보 | door-detail · withdraw 로딩 문구가 첫 화면 밖 (수정 권장) · 최종 검수 Minor rv-192 · 193 (범위 밖) |

- after 캡처: 바뀐 화면 12개를 17:45 에 다시 찍어 `after/` 에 덮음(398장). 1차 직후 캡처는 `after-r1/`.
- 최종 검수 라운드 55 PASS (위계 5 · 가독성 5 · 밀도 4 · 일관성 5 · 사용성 5 · 라이팅 4) → G5 17:41 → Vercel 운영 배포(index-DkgSUOJX.js).

## 해결 (1차 58)

| LQ | 내용 | before | after | 근거 |
|---|---|---|---|---|
| LQ-001 | 토스트 글꼴 Times → 앱 글꼴 | [390](before/390/completion-review--default--issue-reported-toast.png) | [390](after/390/completion-review--default--issue-reported-toast.png) | 전 묶음 computed font-family |
| LQ-002 | 비활성 버튼 글자 1.36 → 3.11:1 | [390](before/390/profile-edit--default.png) | [390](after/390/profile-edit--default.png) | 전 묶음 |
| LQ-004 | 회색 글자 버튼 3.42 → 6.62:1 | [390](before/390/completion-review--review.png) | [390](after/390/completion-review--review.png) | C1 · C2 |
| LQ-005 | 프로필 안내 3.42 → 6.62:1 | [390](before/390/profile-edit--default.png) | [390](after/390/profile-edit--default.png) | E1 |
| LQ-006 | **환불 실패 시트 [다시 시도] 화면 안으로** (888 → 812 · 360 844 → 768) | [390](before/390/wallet--refund-error--refund-account-sheet-error.png) | [390](after/390/wallet--refund-error--refund-account-sheet-error.png) | E2 (경계 처리 남음 → R2-12) |
| LQ-007~010 | 환불 계좌 칸 높이 · 빈 칸 글자 · 잠금 테두리 · 충전 시트 간격 | [390](before/390/wallet--default--refund-account-sheet.png) | [390](after/390/wallet--default--refund-account-sheet.png) | E2 |
| LQ-011 · 012 | 보증금 안내 시트 체크 목록 + 아이콘 · 요약 카드 배치 | [390](before/390/deposit--default--deposit-info-sheet.png) | [390](after/390/deposit--default--deposit-info-sheet.png) | E2 (꼬리 어절 → R2-11) |
| LQ-013 · 014 | 문제 접수 결과 버튼 카드 안 · 보증금 금액 라벨/값 | [390](before/390/completion-review--default--deposit-info-sheet.png) | [390](after/390/completion-review--default--deposit-info-sheet.png) | C2 |
| LQ-016 | 홈 섹션 제목 뼈대 보임 | [390](before/390/home--loading.png) | [390](after/390/home--loading.png) | A |
| LQ-017 | 「필수」 · 「취소됨」 배지 outline | [390](before/390/order-detail--cancelled.png) | [390](after/390/order-detail--cancelled.png) | B · C1 |
| LQ-018 · 019 | 최소 높이 352 는 login-start 에서만 · 오류 시트 노랑 띠 | [390](before/390/login-start--default--sms-verify-error.png) | [390](after/390/login-start--default--sms-verify-error.png) | A · B |
| LQ-020 · 021 | 소셜 버튼 테두리 · 홈 신뢰 목록 360 | [360](before/360/home--default.png) | [360](after/360/home--default.png) | A |
| LQ-022 · 023 | 재인증 간격 · 주소 칸 outline + 화살표 | [390](before/390/profile-edit--reauth.png) | [390](after/390/profile-edit--reauth.png) | E1 |
| LQ-024~028 | as-request 사진 카드 간격 · 카드 제목 등급(이중 간격 없음) · 지갑 줄 라디오 · appeal 360 · 사진 시트 아이콘 | [390](before/390/as-request--default.png) | [390](after/390/as-request--default.png) | D |
| LQ-029 | 진행 원 그린 (당근색 0) | [390](before/390/masked-call--connecting.png) | [390](after/390/masked-call--connecting.png) | B · D · E2 |
| LQ-030~036 | 주문 상세: 공개 그만하기 시작선 · 배너 모서리 · 배너 버튼 여백 · 환불 요청 크기 · A/S 간격 · 후기 카드 · 확인창 금액 상자 11종 | [390](before/390/order-detail--default--cancel-refund-dialog.png) | [390](after/390/order-detail--default--cancel-refund-dialog.png) | C1 |
| LQ-038 | 결제 내역 묶음 간격 | [390](before/390/order-detail--done.png) | [390](after/390/order-detail--done.png) | C1 |
| LQ-039 | 문제 접수 시트 넘침 (360 76 → 12, 입력칸 다 보임) | [360](before/360/completion-review--default--issue-report-sheet.png) | [360](after/360/completion-review--default--issue-report-sheet.png) | C2 |
| LQ-040~045 | 홈 가격 카드 제목 · 「결제를 기다려요」 · 문 상세 오류 버튼 · 사례 시트 정보 행 · 로그인 문장 나누기 · 가격대 줄바꿈 | [360](before/360/door-detail--default.png) | [360](after/360/door-detail--default.png) | A |
| LQ-046~051 · 062 | 결제 묶음: 묶음 제목 시작선 · 라벨 색 · 주소 라벨 · 도어 타일 높이 · 철거 설명 · 시트 제목 여백 · 결제 라벨 t5 | [390](before/390/measure-request--step-address.png) | [390](after/390/measure-request--step-address.png) | B (도어 타일 빈 줄 → R2-03) |
| LQ-052 · 053 · 055 · 056 | 확인창 금액 굵기 · 금액 줄 + 이유 줄 · 설치 변경 라벨 · 머리글 3줄 이내 (360 7 → 2~3줄) | [360](before/360/order-detail--unassigned-24h.png) | [360](after/360/order-detail--unassigned-24h.png) | C1 |
| LQ-057~059 | A/S 일정 간격 · 번호 경고 링크 · 재방문 제목 360 | [360](before/360/issue-result--revisit.png) | [360](after/360/issue-result--revisit.png) | D |
| LQ-060 · 061 | 지갑 안내 카드 여백 · 금액 오른쪽 끝 | [390](before/390/wallet--default.png) | [390](after/390/wallet--default.png) | E2 |
| LQ-064 | 지금 단계 이름 그린 | [390](before/390/issue-result--default.png) | [390](after/390/issue-result--default.png) | C1 · D |

## 부분 해결 · 악화 · 새 문제 → 2차 소수정 목록 (R2)

| R2 | 판정 | 화면 | 문제 → 제안 | 원인 | 설계 | 출처 |
|---|---|---|---|---|---|---|
| R2-01 | **수정 필수 (악화)** | 보증 안내 시트 5종 (+ 전수 검사 결과) | 배지가 「방문비가 들어갈 수 있…」로 잘림 → 시트 안 배지 `max-width: none` (SEED medium max-width 120) | LQ-054 | 아니오 | C1-N01 |
| R2-02 | 권장 | 주문 상세 취소 확인창 0원 3종 | 0원 상자만 한 문장 2줄 · 「·」 → 금액 한 줄 + 이유 줄 | LQ-053 범위 밖 | ⚠ content.json 기존 값 변경 | C1-N02 |
| R2-03 | 권장 | 도어 타일 (360) | 2줄 자리 고정으로 8칸에 이름↔별칭 빈 줄 24 → 이름을 칸 아래쪽에 붙이기 | LQ-049 | 아니오 | B-N01 |
| R2-04 | 권장 | quote-checkout.loading | 안내 문장이 첫 화면 밖 · 5번째 카드 · 하단 결제 자리 없음 → 뼈대는 첫 화면까지 + 하단 자리 + 문장 보이게 | LQ-015 | 아니오 | B-N02 · B LQ-015 |
| R2-05 | 권장 | my.loading | 맨 아래 카드에 없는 아이콘 칸(지난 라운드와 같은 사고) · 로딩 문구가 탭 바에 가려짐 → 아이콘 칸 빼기 · 문구는 화면 읽기용으로만 | LQ-015 | 아니오 | E1-N01 · N02 |
| R2-06 | 권장 | chat.loading | 글줄 막대 2px 간격으로 붙음 · 「주문 상세」 자리가 아이콘 네모 → 막대 사이 x1_5 · 글 열 막대 | LQ-015 | 아니오 | D-N01 · N02 |
| R2-07 | 권장 | door-detail.loading | 높이 모자람(옵션 −91 · 사례 1장 −154) → 「이 문의 특징」 묶음 · 그림 캡션 · 설치 조건 라벨/설명 자리 | LQ-015 | 아니오 | A LQ-015 |
| R2-08 | 권장 | withdraw.loading | 셋째 카드 69px 튐 → 「남는 것」 두 줄 막대 · 보조 줄 자리 | LQ-015 | 아니오 | E2 LQ-015 |
| R2-09 | 권장 | as-request.paying | 잠긴 라디오에서 고른 칸이 여전히 가장 흐림(SEED 비활성+선택) → `[data-disabled][data-checked]` 선·점만 `fg-neutral-subtle` | LQ-003 | 아니오 | D LQ-003 |
| R2-10 | 권장 | wallet-insufficient 3화면 결제 수단 카드 | 「부족」 줄 아래 38 (선택자가 `.paymethod` 안 AmountRows 에 안 닿음) → 카드 마지막 AmountRows 끝 줄 패딩 0 | LQ-037 | 아니오 | D LQ-037 |
| R2-11 | 권장 | 보증금 안내 · 개인정보 안내 시트 | 체크 목록 둘째 줄에 「보상해요」 한 어절 → `.privrows__desc { text-wrap: pretty }` (측정 확인) | LQ-011 | 아니오 | E2-N01 |
| R2-12 | 권장 | 환불 실패 시트 | 스크롤 경계에서 예금주 칸이 잘린 채 빨간 안내에 붙음 → 이 단계만 푸터 위 구분선 또는 끝까지 스크롤 | LQ-006 | 아니오 | E2-N02 |

## 캡처 메모
- 일부 토스트 캡처는 before 가 맨 위, after 가 스크롤된 상태로 찍힘(클릭한 버튼 위치에 머무는 동작) — 화면 문제 아님 (C1 참고).
