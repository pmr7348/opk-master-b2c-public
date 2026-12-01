# 회고 — 시범 기간 기록

## 에이전트 실행 기록
| 에이전트 | 명령 · 모드 | 배정 | 끝 | 걸린 시간(분) | 결과 |
|---|---|---|---|---|---|
| reference-collector | /collect 앱 확정: soomgo, miso, ohouse, baemin, toss, karrot, coupang | 직접 호출 — 세션 기록으로 채움 | 2026-11-05T13:20:23+09:00 | — | check-research WAIT (3/6 통과 · 실패 0 · 대기 3: analysis 전) |
| reference-collector | /collect 보강 (후보 검색만, 앱 확정 대기) | 직접 호출 — 세션 기록으로 채움 | — | — | 수집 없음 · 게이트 미실행 |
| reference-collector | /collect 앱 확정 + 보강 (imbank, railone, chabot 추가) | 2026-11-05T13:24:27+09:00 | 2026-11-05T13:27:33+09:00 | 3 | check-research WAIT (3/6 통과 · 실패 0 · 대기 3: analysis 전) · raw 33장 |
| research-analyst | /analyze | 2026-11-05T13:28:25+09:00 | 2026-11-05T13:36:31+09:00 | 8 | check-research WAIT (4/6 통과 · 실패 0 · 대기 2: analysis.md 미저장 — 서브에이전트 md 쓰기 차단) |
| research-analyst | /analyze (재실행) | 2026-11-05T13:37:31+09:00 | 2026-11-05T13:44:51+09:00 | 7 | check-research WAIT (4/6) · analysis.md 또 차단: "Subagents should return findings as text, not write report files." |
| structure-builder | /structure | 직접 호출 — 세션 기록으로 채움 | 2026-11-05T13:57:56+09:00 (사후 측정) | — | check-contract WAIT (7/9 통과 · 실패 0 · 대기 2: ux-precheck.md 없음) |
| ux-auditor | /audit precheck (회차 1) | 2026-11-05T13:57:56+09:00 | 2026-11-05T14:02:13+09:00 | 4 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 FAIL) · check-contract FAIL 8/9 (미해결 Critical pc-01) |
| structure-builder | /structure (precheck 회차 1 반영) | 2026-11-05T14:03:39+09:00 | 2026-11-05T14:05:40+09:00 | 2 | check-contract FAIL 8/9 (남은 항목: ux-precheck.md 미해결 Critical — 재점검 전이라 auditor 몫) |
| ux-auditor | /audit precheck (회차 2) | 2026-11-05T14:05:49+09:00 | 2026-11-05T14:07:34+09:00 | 2 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS) · check-contract PASS 9/9 |
| structure-builder | /structure (precheck 회차 2 반영 pc-16~18) | 2026-11-05T14:09:14+09:00 | 2026-11-05T14:09:56+09:00 | 1 | check-contract PASS 9/9 |
| ux-auditor | /audit precheck (회차 3) | 2026-11-05T14:10:01+09:00 | 2026-11-05T14:10:49+09:00 | 1 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS · 미해결 0) · check-contract PASS 9/9 |
| rules-builder | /rules (초안 · 2안) | 2026-11-05T14:13:53+09:00 | 2026-11-05T14:26:57+09:00 | 13 | check-rules --draft PASS 12/12 · capture --preview PASS 9/9 |
| ux-auditor | /audit preview (회차 1) | 2026-11-05T14:27:04+09:00 | 2026-11-05T14:31:23+09:00 | 4 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 FAIL · Major 4 · Minor 11) |
| rules-builder | /rules (시안 회차 1 반영) | 2026-11-05T14:31:42+09:00 | 2026-11-05T14:36:39+09:00 | 5 | check-rules --draft PASS 12/12 · capture --preview PASS 9/9 |
| ux-auditor | /audit preview (회차 2) | 2026-11-05T14:36:46+09:00 | 2026-11-05T14:39:11+09:00 | 2 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS · 미해결 Minor 3) |
| rules-builder | /rules (A안 선택 + B 큰 총액 · 진녹만) | 2026-11-05T14:43:51+09:00 | 2026-11-05T14:46:50+09:00 | 3 | check-rules PASS 15/15 · design-rules status: draft |
| ux-writer | /write-copy | 2026-11-05T14:46:56+09:00 | 2026-11-05T14:53:27+09:00 | 7 | lint-copy PASS 6/6 · 34/34칸 · 문구 447개 |
| rules-builder | /rules (seed-map 빈틈: 휴대폰 입력 · 취소 버튼 · 선택 상태) | 2026-11-05T14:53:50+09:00 | 2026-11-05T14:55:25+09:00 | 2 | check-rules --draft PASS · 선택 상태 3개는 required:false 라 매핑 불가(구조 변경 필요) |
| structure-builder | /structure (G2 뒤 수정: 가입 단계 · 취소 확인창 · 진행 상태 3개 필수) | 2026-11-05T14:56:22+09:00 | 2026-11-05T14:57:23+09:00 | 1 | check-contract PASS 9/9 |
| ux-auditor | /audit precheck (회차 4) | 2026-11-05T14:57:31+09:00 | 2026-11-05T14:59:44+09:00 | 2 | check-audit-output PASS (검수 판정 PASS · 미해결 Major 1 pc-19 · Minor 2) · check-contract PASS 9/9 |
| structure-builder | /structure (precheck 회차 4 반영 pc-19~21) | 2026-11-05T14:59:52+09:00 | 2026-11-05T15:00:40+09:00 | 1 | check-contract PASS 9/9 |
| ux-auditor | /audit precheck (회차 5) | 2026-11-05T15:00:49+09:00 | 2026-11-05T15:02:00+09:00 | 1 | check-audit-output PASS (검수 판정 PASS · 미해결 Minor 1 pc-22) · check-contract PASS 9/9 |
| structure-builder | /structure (precheck 회차 5 반영 pc-22) | 2026-11-05T15:02:08+09:00 | 2026-11-05T15:02:48+09:00 | 1 | check-contract PASS 9/9 |
| ux-auditor | /audit precheck (회차 6) | 2026-11-05T15:02:55+09:00 | 2026-11-05T15:03:47+09:00 | 1 | check-audit-output PASS (검수 판정 PASS · 미해결 0) · check-contract PASS 9/9 |
| (코디네이터) | /approve G2 재승인 | — | 2026-11-05T15:05:55+09:00 | — | check-contract PASS · artifactsHash sha256:5fd071b16f5e… |
| rules-builder | /rules (G2 재승인 뒤 seed-map 보강) | 2026-11-05T15:06:00+09:00 | 2026-11-05T15:07:57+09:00 | 2 | check-rules PASS 12/12 |
| ux-writer | /write-copy (추가 상태 · 취소 확인창 · 인증 시트, 키 추가만) | 2026-11-05T15:08:04+09:00 | 2026-11-05T15:09:55+09:00 | 2 | lint-copy PASS 6/6 · 37/37칸 · 키 49개 추가 · check-rules PASS 15/15 |
| (코디네이터) | /approve G3 | — | 2026-11-05T15:13:00+09:00 | — | check-rules PASS 15/15 · lint-copy PASS 6/6 · design-rules confirmed · artifactsHash sha256:0124c2564a53… |
| prototype-builder | /build | 직접 호출 — 세션 기록으로 채움 | 2026-11-05T15:56:21+09:00 (사후 측정) | — | lint-tokens FAIL 4/6 (브랜드 hex — design/stack.json 미등록) · lint-code-copy PASS · check-coverage PASS 8/8 · capture 미실행 |
| (코디네이터) | design/stack.json 등록(사용자 승인) | — | 2026-11-05T15:57:00+09:00 | — | lint-tokens PASS 7/7 |
| prototype-builder | /build (G4 마무리 · 캡처) | 2026-11-05T15:57:51+09:00 | 2026-11-05T16:00:10+09:00 | 2 | lint-tokens PASS 7/7 · check-coverage PASS 8/8 · capture PASS 8/8 (57장) · lint-code-copy PASS |
| ux-auditor | /audit final (라운드 1) | 2026-11-05T16:00:19+09:00 | 2026-11-05T16:11:54+09:00 | 12 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 FAIL) · check-review FAIL 9/11 (점수 4점 미만 · 미해결 Major 14) |
| rules-builder | /rules (P5 수정 라운드 1: rv-02·03·06·23·30 + 구현 맞춤 2건) | 2026-11-05T16:18:53+09:00 | 2026-11-05T16:23:55+09:00 | 5 | check-rules --draft PASS · design-rules status: draft 로 되돌림 |
| ux-writer | /write-copy (P5 수정 라운드 1: rv-15 외 문구) | 2026-11-05T16:24:01+09:00 | 2026-11-05T16:26:05+09:00 | 2 | lint-copy PASS 6/6 · 기존 값 변경 7 · 키 추가 17 |
| (코디네이터) | /approve G3 재승인 (P5 라운드 1) | — | 2026-11-05T16:26:58+09:00 | — | check-rules PASS 15/15 · lint-copy PASS 6/6 · confirmed · artifactsHash sha256:1b9e804e3593… |
| prototype-builder | /build (P5 수정 라운드 1) | 2026-11-05T16:27:05+09:00 | 2026-11-05T16:46:33+09:00 | 19 | lint-tokens PASS 7/7 · lint-code-copy PASS · check-coverage PASS 8/8 · capture PASS 8/8 (57장) · 사용자: 캡처 품질 "엉망" 피드백 + 토스 스타일 제안 |
| reference-collector(⚠ 일반 에이전트로 실행됨) | /collect 토스 보강 | 2026-11-05T16:50:06+09:00 | 2026-11-05T16:53:16+09:00 | 3 | check-research PASS 6/6 · raw 51장 · 원칙 10 위반 가능(스킬 fork 가 플러그인 에이전트 타입으로 안 돎) |
| reference-collector | /collect 검증 (Agent 도구로 플러그인 타입 직접 지정) | 2026-11-05T16:53:56+09:00 | 2026-11-05T16:55:51+09:00 | 2 | check-research PASS 6/6 · 부적합 3장 제거 · 052~054 추가 · raw 51장 |
| rules-builder | /rules 토스 스타일 2안 (Agent 도구 직접) | 2026-11-05T16:56:07+09:00 | 2026-11-05T17:08:37+09:00 | 12 | check-rules --draft PASS 12/12 · capture --preview PASS 6/6 |
| ux-auditor | /audit preview 토스 방향 회차 1 | 2026-11-05T17:08:53+09:00 | 2026-11-05T17:13:03+09:00 | 4 | check-audit-output PASS (검수 판정 FAIL · Major 3 · Minor 5) |
| rules-builder | /rules 토스 방향 시안 회차 1 반영 | 2026-11-05T17:13:11+09:00 | 2026-11-05T17:19:43+09:00 | 7 | check-rules --draft PASS · capture --preview PASS 6/6 |
| ux-auditor | /audit preview 토스 방향 회차 2 | 2026-11-05T17:19:55+09:00 | 2026-11-05T17:22:35+09:00 | 3 | check-audit-output PASS · 검수 판정 PASS · 미해결 Minor 4 |
| rules-builder | /rules 시안 마감(Minor 4 · 3D 아이콘 · 반응형 360~430) | 2026-11-05T17:22:42+09:00 | 2026-11-05T17:28:52+09:00 | 6 | check-rules --draft PASS · capture --preview PASS 6/6 |
| ux-auditor | /audit preview 토스 방향 회차 3 (마지막) | 2026-11-05T17:29:01+09:00 | 2026-11-05T17:33:55+09:00 | 5 | check-audit-output PASS · 검수 판정 PASS · 미해결 Minor 5 · 반응형 360/390/430/520 24건 넘침 0 |
| rules-builder | /rules B안 선택 반영 (Agent 도구로 플러그인 타입 지정 · 에이전트는 '일반 세션'이라 자기 보고) | 2026-11-05T17:38:01+09:00 | 2026-11-05T17:47:06+09:00 | 9 | check-rules PASS 15/15 · 선택 B · status: draft · src/preview 변경 없음 |
| ux-writer | /write-copy B안 문구 보강 | 2026-11-05T17:47:14+09:00 | 2026-11-05T17:51:11+09:00 | 4 | lint-copy PASS 6/6 · check-rules PASS 15/15 · 기존 값 변경 5 · 키 추가 44(게이트 집계) |
| (코디네이터) | /approve G3 재승인 (토스 B안) | — | 2026-11-05T17:56:29+09:00 | — | check-rules PASS 15/15 · lint-copy PASS 6/6 · confirmed · artifactsHash sha256:38fb5419ff76… |
| prototype-builder | /build 토스 B안 전면 재구현 (사용자 요청으로 중단) | 2026-11-05T17:56:53+09:00 | 2026-11-05T18:06:26+09:00 (중단) | 10 | 미완료 — Custom 8개 재작성 후 order-detail 화면 착수 중 중단 · 게이트 미실행 |
| prototype-builder | /build 토스 B안 전면 재구현 (재개) | 2026-11-05T21:05:24+09:00 | 2026-11-05T21:51:40+09:00 | 46 | lint-tokens PASS 7/7 · lint-code-copy PASS · check-coverage PASS 8/8 (37/37 · 20/20) · capture PASS 8/8 (57장) · 반응형 360/390/430/520 problems 0 |
| prototype-builder | /build 소스 2차 연결 | 2026-11-05T21:54:15+09:00 | 2026-11-05T22:16:13+09:00 | 22 | lint-tokens PASS 7/7 · lint-code-copy PASS · check-coverage PASS 8/8 · capture PASS 8/8 (57장) |
| ux-auditor | /audit final (라운드 2 · 토스 B) | 2026-11-05T22:16:21+09:00 | 2026-11-05T22:31:21+09:00 | 15 | check-audit-output PASS · 검수 판정 FAIL (위계 3 · 가독성 4 · 밀도 4 · 일관성 3 · 사용성 2 · 라이팅 4 · Major 4 · Minor 16) |
| (코디네이터) | 라운드 2 대응 소스: 전·후 짝 렌더 2쌍(Blender Cycles · 사용자 선택) · 아이콘 4종 수정/신규 | 2026-11-05T22:35:00+09:00 | 2026-11-05T22:58:00+09:00 | — | public/assets/photo/before-after · status-icons |
| (코디네이터) | 전·후 짝 실사로 교체 (Codex 이미지 생성 · 편집 방식, 사용자 요청) | 2026-11-05T22:50:00+09:00 | 2026-11-05T22:55:00+09:00 | 5 | pair1·2 같은 공간 짝 확인 · public/assets/photo/before-after 교체 |
| prototype-builder | /build P5 수정 라운드 3 (Major 4 + 담당 Minor) | 2026-11-05T22:41:47+09:00 | 2026-11-05T23:09:38+09:00 | 28 | lint-tokens PASS 7/7 · lint-code-copy PASS · check-coverage PASS 8/8 · capture PASS 8/8 (57장, 실사 교체 뒤) · 반응형 4폭 57곳 problems 0 |
| ux-auditor | /audit final (라운드 3 · 마지막) | 2026-11-05T23:09:47+09:00 | 2026-11-05T23:18:18+09:00 | 9 | check-audit-output PASS · 검수 판정 FAIL (위계 4 · 가독성 4 · 밀도 4 · 일관성 4 · 사용성 3 · 라이팅 4 · Major 1 rv-46) · check-review FAIL 9/11 · 라운드 초과 — 사용자 판단 |
| (사용자 결정) | 라운드 3 FAIL → "계속 — 한 라운드 더" | — | 2026-11-05T23:19:00+09:00 | — | rv-46 + Minor rv-48 · rv-34 잔여 |
| (코디네이터) | out-of-area 아이콘 재렌더 (핀 + 금지 배지) | 2026-11-05T23:18:30+09:00 | 2026-11-05T23:19:53+09:00 | 1 | public/assets/3d-blender/status-icons/out-of-area.png |
| (코디네이터) | 사진 의미 점검 (사용자 요청) + 실측 장면 실사 2장 Codex 생성 | 2026-11-05T23:20:30+09:00 | 2026-11-05T23:25:00+09:00 | 5 | 시공 전 단계에 중문 설치 사진 4장 · 종류 불일치 사진 3장 발견 → builder 전달 · measure1/2 생성 |
| prototype-builder | /build P5 추가 라운드 (rv-46 · rv-48 · 사진 단계 의미) | 2026-11-05T23:20:10+09:00 | 2026-11-05T23:40:15+09:00 | 20 | lint-tokens PASS · lint-code-copy PASS · check-coverage PASS 8/8 · capture PASS (57장) · site-*/installed-* 참조 0 |
| ux-auditor | /audit final (라운드 4 · 추가) | 2026-11-05T23:40:24+09:00 | 2026-11-05T23:44:25+09:00 | 4 | check-audit-output PASS · 검수 판정 PASS (전 차원 4점 · Critical 0 · Major 0 · Minor 9) · check-review PASS 11/11 |
| (코디네이터) | /approve G5 최종 승인 | — | 2026-11-05T23:45:26+09:00 | — | check-review PASS 11/11 · artifactsHash sha256:6048619d2464… |
| (코디네이터) | 소스 다양화: 3D 상태 아이콘 10종(Blender) · 사진 큐레이션 18장 · GPT 프롬프트 시트 (사용자 요청 '중복 소스 금지') | 2026-11-05T21:10:00+09:00 | 2026-11-05T21:40:00+09:00 | — | design/04-build/asset-manifest.md · builder 에 전달 |
| (코디네이터) | 3D 도어 아이콘 9종 Blender 제작(사용자 요청 · 소스 생성) | 2026-11-05T17:15:00+09:00 | 2026-11-05T17:30:00+09:00 | — | assets-source/blender/door-types · public/assets/3d-blender/door-types |

## 예외 기록
- 2026-11-05T13:50 · analysis.md 를 코디네이터가 저장함(사용자 승인). research-analyst 재실행 보고의 본문을 그대로 옮김, 수정 없음. 원인: Claude Code 서브에이전트 공통 규칙("Subagents should return findings as text, not write report files.")이 analysis.md 쓰기를 2회 막음. 이후 check-research PASS 6/6 (13:50:27).
- 원인(확인): Claude Code Write 도구가 서브에이전트에게만 거는 이름 검사 `/^(REPORT|SUMMARY|FINDINGS|ANALYSIS).*\.md$/i`. 하네스 산출물 중 `analysis.md` 만 해당.
- 하네스 개선 후보: 서브에이전트 쓰기 시험(2026-11-05, 임시 폴더) 결과 파이프라인 md 13종 중 `analysis.md` 만 차단됨. competitors · flows · ux-precheck · preview-review · fix-list · build-log · design-rules · direction · retro · ux-writing.project · README 는 모두 쓰기 가능. → 이후 단계 재발 없음. `/analyze` 를 다시 돌릴 때만 재발. 근본 수정은 플러그인에서 산출물 이름 변경(예: patterns.md — 게이트 스크립트 · 에이전트 · 테스트 함께 수정) — 프로젝트 진행 중에는 하지 않고 플러그인 개선 때 처리.

---

# 완료 회고 (2026-11-05 · G5 승인 23:45)

## 결과
- 화면 5개 · 필수 상태 37칸 · 겹침 화면 20개 · Custom 8개 · 캡처 57장. 반응형 360 · 390 · 430 · 520 폭에서 넘침 0.
- 최종 검수 라운드 4: 위계 · 가독성 · 밀도 · 일관성 · 사용성 · 라이팅이 모두 4점. Critical 0 · Major 0 · Minor 9(이월).
- 소스: 3D 아이콘 33종(도어 9 · 상태·보조 24, Blender)과 실사 6장(Codex: 전·후 짝 4 · 실측 2)을 새로 만들고, 원본에서 사진 18장을 골랐다.

## 단계별 소요 (에이전트 실행 표 기준 · 코디네이터 측정, 분)
| 단계 | 에이전트 실행 합계 | 재작업 | 게이트 첫 통과 |
|---|---|---|---|
| P1 수집 · 분석 | 약 23 (+ 토스 보강 5) | 수집 보강 2회 · /analyze 재실행 1회(쓰기 차단) | G1: 아님 — analysis.md 차단으로 WAIT, 코디네이터 저장 뒤 PASS |
| P2 구조 | 약 18 | precheck 6회차(1차 FAIL · G2 뒤 보강 3회차) | G2: 첫 점검 FAIL(Critical 1) → 회차 2 PASS · 재승인 1회 |
| P3 방향 · 규칙 · 문구 (A안) | 약 45 | 시안 2회차 · seed-map 빈틈 보강 1회 | 시안 첫 검수 FAIL → 회차 2 PASS |
| P3' 방향 재설정 (토스 B안) | 약 50 | 시안 3회차 · B 반영 · 문구 보강 | 시안 첫 검수 FAIL → 회차 2 · 3 PASS · G3 재승인 3회(합계) |
| P4 구현 | 약 100 (A안 21 + B안 재구현 46 · 소스 연결 22 · 중단분 10) | A안 구현 → 폐기 · B안 전면 재구현 | G4: 첫 실행 FAIL(lint-tokens 브랜드 hex — stack.json 미등록) |
| P5 검수 · 수정 | 약 110 | 수정 라운드 4회(A안 1 · B안 3, 라운드 3 FAIL 뒤 사용자가 1회 추가) | 최종 검수 첫 통과 아님 — 라운드 4 PASS |

## 무엇이 잘 됐나
- 게이트와 판정 파일 확인(check-audit-output)이 에이전트 자체 보고와 실제 결과의 차이를 여러 번 잡아냈다. 시안 해시 불일치 · 문구 변경 수 집계 차이 · 통과 착각이 그 예다.
- 사진 단계 의미 점검, 전·후 짝, 같은 주문 일관성처럼 "보이는 품질"에서 생긴 문제는 검수와 사용자 피드백으로 끝까지 닫혔다.
- 3D 아이콘(Blender)과 실사(Codex 편집 방식)로 소스를 직접 만들 수 있어서, 중복 소스와 가짜 같은 이미지 문제를 빨리 해결했다.

## 무엇이 문제였나 (하네스 개선 근거)
1. **게이트 PASS ≠ 좋은 디자인.** A안은 모든 게이트를 통과했는데 사용자는 "엉망"이라고 평가했다(검수 점수 2점대). 시안 검수 기준에 "평범하면 실패" 수준의 시각 완성도 판정을 넣고, 코디네이터가 사용자에게 보여 주기 전에 캡처를 직접 열어 확인하는 절차를 정식 규칙으로 둘 것.
2. **반응형 범위가 config에 없다.** 기준 화면이 390 하나뿐이라 360~430 대응을 사용자가 짚을 때까지 놓쳤다. config.json에 지원 범위(min/max)를 두고, capture와 measure가 여러 폭을 돌게 할 것. 지금은 config가 시안 해시 대상이라 바꾸기 어려운 구조다.
3. **소스의 의미 검사가 없다.** 시공 전 단계에 중문 설치 사진, 도어 종류와 다른 제품 사진, 전·후가 다른 공간인 사진이 들어갔다. asset-manifest에 '단계 · 의미' 열을 정식으로 두고, auditor 판정 항목에 "소스가 화면 단계와 맞는가"를 넣을 것.
4. **서브에이전트 analysis.md 쓰기 차단.** 이름 정규식 때문이다. 산출물 이름을 `research-analysis.md` 등으로 바꿀 것. 게이트 · 에이전트 · 테스트를 함께 고쳐야 한다.
5. **스킬 fork가 일반 에이전트로 돈 경우가 1회 있었다(/collect).** 그 뒤로는 Agent 도구로 플러그인 타입을 직접 지정해 돌렸다. 에이전트가 자기 실행 방식을 "일반 세션"으로 잘못 보고하는 일도 반복됐다. 실행 방식은 에이전트 자기 보고가 아니라 하네스가 기록하게 할 것.
6. **stack.json 등록이 사용자 몫인데 /build가 막힌 뒤에야 드러났다.** 브랜드 색을 덮어쓰는 결정(G3)이 나오면 rules-builder가 stack.json 등록 필요를 미리 알리게 할 것.
7. **P5 수정 라운드 상한(3)을 넘겼다.** 방향을 통째로 바꾼 뒤에도 라운드 수를 이어서 셌기 때문이다. 방향을 재설정하면 라운드를 다시 세는 규칙을 검토할 것.

## 이월 (다음 설계 수정 때)
- ux-writer: rv-41 · 42 · 43 · 45 · 49 (시제 통일, 도어 이름 표기, 단계 표기, done 사진 제목 키 등)
- rules-builder: rv-37 · 44 · 47 (예외 화면 큰 제목, 사진 없음 안내 색, 다이얼로그 버튼 폭) + seed-map에 빌더 해석 3건 반영(부가세 배지 outline · 가격 안내 위치 · 옵션 미리보기 제거)
- prototype-builder: rv-50 (기존 문 '있어요'와 빈 개구부 사진의 어긋남 — 데이터를 '없어요'로 바꾸거나, 옛 문이 남은 시공 전 · 실측 사진을 쓴다)
- 선택: 기사님 프로필 실사 2장 (Codex)

## 이월 작업 실행 기록 (G5 뒤)
| 에이전트 | 명령 · 모드 | 배정 | 끝 | 걸린 시간(분) | 결과 |
|---|---|---|---|---|---|
| rules-builder | /rules 이월 Minor (rv-37 · 44 · 47 + 빌더 해석 3 + 기사님 프로필 사진 규칙) | 2026-11-05T23:48:41+09:00 | 2026-11-05T23:53:30+09:00 | 5 | check-rules --draft PASS 12/12 · design-rules status: draft (G3 재승인 필요) |
