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
| rules-builder | /rules (수정 라운드 · 온보딩 A안) | 2026-11-10T14:02:48+09:00 | 2026-11-10T14:05:30+09:00 | 3 | check-rules --draft PASS 12/12 · design-rules.md draft 로 되돌림 |
| ux-auditor | /audit preview (회차 3 · 온보딩 A안) | 2026-11-10T14:05:38+09:00 | 2026-11-10T14:07:20+09:00 | 2 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS) |
| prototype-builder | /build (수정 라운드 · 온보딩 A안) | 미측정 — G3 기록(2026-11-10T14:12:11+09:00) 직후 배정 | 2026-11-10T14:20:13+09:00 | — | capture PASS · check-coverage PASS · lint-code-copy PASS · lint-tokens FAIL(기존 brand.css 직접값 · --op-* 변수) |
| rules-builder | /rules (수정 라운드 추가 · 로그인 시작 브랜딩) | 2026-11-10T14:20:48+09:00 | 2026-11-10T14:25:07+09:00 | 4 | check-rules --draft PASS 12/12 · design-rules.md draft 로 되돌림 |
| ux-auditor | /audit preview (회차 4 · 로그인 시작 브랜딩 + 온보딩 재확인) | 2026-11-10T14:25:14+09:00 | 2026-11-10T14:27:54+09:00 | 3 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS · error 상태 미캡처) |
| prototype-builder | /build (수정 라운드 추가 · 로그인 시작 브랜딩) | 2026-11-10T14:28:37+09:00 | 2026-11-10T14:36:45+09:00 | 8 | capture PASS · check-coverage PASS · lint-code-copy PASS · lint-tokens FAIL(brand.css hex · --op-social-* — 기록만 하기로 함) |
| ux-auditor | /audit final (라운드 22 · 온보딩 + 로그인 시작) | 2026-11-10T14:36:49+09:00 | 2026-11-10T14:40:30+09:00 | 4 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS) · check-review PASS 11/11 |
| structure-builder | /structure (새 라운드 · 시공 사례 목록) | 2026-11-10T14:49:13+09:00 | 2026-11-10T14:51:14+09:00 | 2 | check-contract PASS 9/9 |
| ux-auditor | /audit precheck (회차 21 · 시공 사례 목록) | 2026-11-10T14:51:29+09:00 | 2026-11-10T14:55:47+09:00 | 4 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS · 미해결 Major pc-68 1) · check-contract PASS 9/9 |
| structure-builder | /structure (precheck 회차 21 반영 pc-68~71) | 2026-11-10T14:55:52+09:00 | 2026-11-10T14:57:06+09:00 | 1 | check-contract PASS 9/9 |
| ux-auditor | /audit precheck (회차 22 · 재점검) | 2026-11-10T14:57:06+09:00 | 2026-11-10T14:58:21+09:00 | 1 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS · 미해결 0) · check-contract PASS 9/9 |
| rules-builder | /rules (새 라운드 · 시공 사례 목록) | 2026-11-10T14:59:16+09:00 | 2026-11-10T15:06:22+09:00 | 7 | check-rules --draft PASS 12/12 · capture --preview PASS 22/22 · design-rules.md draft 로 되돌림 |
| ux-writer | /write-copy (새 라운드 · 시공 사례 목록) | 2026-11-10T15:06:25+09:00 | 2026-11-10T15:08:08+09:00 | 2 | lint-copy PASS 6/6 · 키 추가만 |
| ux-auditor | /audit preview (새 라운드 회차 1 · 시공 사례 목록) | 2026-11-10T15:06:25+09:00 | 2026-11-10T15:10:26+09:00 | 4 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 FAIL · 미해결 Major pv-46 · pv-47) |
| rules-builder | /rules (시안 회차 1 반영 pv-46~51 · 시트 추가) | 2026-11-10T15:10:30+09:00 | 2026-11-10T15:14:18+09:00 | 4 | check-rules --draft PASS · capture --preview PASS 22/22 |
| ux-auditor | /audit preview (새 라운드 회차 2 · 시공 사례 목록) | 2026-11-10T15:14:18+09:00 | 2026-11-10T15:18:04+09:00 | 4 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS · 미해결 Minor 4) |
| prototype-builder | /build (새 라운드 · 시공 사례 목록) | 2026-11-10T15:18:48+09:00 | 2026-11-10T15:31:25+09:00 | 13 | capture PASS · check-coverage PASS 143/143 · lint-code-copy PASS · lint-tokens FAIL(기존 brand.css · --op-social-* — 기록만) |
| ux-auditor | /audit final (라운드 23 · 시공 사례 목록) | 2026-11-10T15:31:26+09:00 | 2026-11-10T15:36:09+09:00 | 5 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 FAIL · Major rv-117) · check-review FAIL 9/11 |
| rules-builder | /rules (최종 라운드 23 fix rv-120 · rv-118) | 2026-11-10T15:36:12+09:00 | 2026-11-10T15:37:40+09:00 | 1 | check-rules --draft PASS 12/12 · capture --preview PASS 22/22 |
| ux-auditor | /audit preview (시공 사례 라운드 회차 3 · › 화살표) | 2026-11-10T15:37:44+09:00 | 2026-11-10T15:38:55+09:00 | 1 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS) · check-rules PASS |
| prototype-builder | /build (최종 라운드 23 fix rv-117 · rv-120) | 2026-11-10T15:40:24+09:00 | 2026-11-10T15:48:06+09:00 | 8 | capture PASS · check-coverage PASS · lint-code-copy PASS · lint-tokens FAIL(기존 · 기록만) |
| ux-auditor | /audit final (라운드 24 · fix 2/3) | 2026-11-10T15:48:06+09:00 | 2026-11-10T15:50:48+09:00 | 3 | check-audit-output PASS · 검수 판정 FAIL(Major rv-121) · check-review FAIL 9/11 |
| prototype-builder | /build (최종 라운드 24 fix rv-121 · rv-122) | 2026-11-10T15:50:52+09:00 | 2026-11-10T15:58:38+09:00 | 8 | capture PASS · check-coverage PASS · lint-code-copy PASS · lint-tokens FAIL(기존 · 기록만) |
| ux-auditor | /audit final (라운드 25 · fix 3/3) | 2026-11-10T15:58:42+09:00 | 2026-11-10T16:00:19+09:00 | 2 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS) · check-review PASS 11/11 |
| rules-builder | /rules (새 라운드 · 브랜드 색 주황/그린) | 2026-11-10T17:02:52+09:00 | 2026-11-10T17:09:32+09:00 | 7 | check-rules --draft PASS 12/12 · capture --preview PASS 22/22 · design-rules.md draft 로 되돌림 · 보고에 '일반 에이전트 실행' 표기(편집은 03-rules · src/preview 범위 안) |
| ux-auditor | /audit preview (브랜드 색 회차 1) | 2026-11-10T17:09:40+09:00 | 2026-11-10T17:13:05+09:00 | 3 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 FAIL · Major pv-54) |
| rules-builder | /rules (브랜드 색 회차 1 반영 pv-54~56) | 2026-11-10T17:13:08+09:00 | 2026-11-10T17:15:14+09:00 | 2 | check-rules --draft PASS · capture --preview PASS 22/22 |
| ux-auditor | /audit preview (브랜드 색 회차 2) | 2026-11-10T17:15:14+09:00 | 2026-11-10T17:17:54+09:00 | 3 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS · Minor 5) |
| rules-builder | /rules (G3 전 registry 정리 pv-55 · pv-57 · StarRating 문장) | 2026-11-10T17:17:54+09:00 | 2026-11-10T17:18:44+09:00 | 1 | check-rules --draft PASS · 시안 해시 유지 |
| prototype-builder | /build (브랜드 색 라운드) | 2026-11-10T17:19:34+09:00 | 2026-11-10T17:28:47+09:00 | 9 | capture PASS · check-coverage PASS · lint-code-copy PASS · lint-tokens FAIL(brand.css hex · --op-social-* — 기록만) |
| ux-auditor | /audit final (라운드 26 · 브랜드 색) | 2026-11-10T17:28:51+09:00 | 2026-11-10T17:37:03+09:00 | 8 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS · Minor 6) · check-review PASS 11/11 |
| structure-builder | /structure (정리 라운드 · rv-119) | 2026-11-10T17:39:13+09:00 | 2026-11-10T17:39:35+09:00 | 0 | check-contract PASS · flows.md · screens.json 문구 3곳 |
| ux-auditor | /audit precheck (회차 23 · rv-119 확인) | 2026-11-10T17:39:51+09:00 | 2026-11-10T17:44:50+09:00 | 5 | check-audit-output PASS · 검수 판정 PASS · check-contract PASS |
| rules-builder | /rules (정리 라운드 rv-123 · 124 · 125 · 118) | 2026-11-10T17:39:51+09:00 | 2026-11-10T17:44:50+09:00 | 5 | check-rules --draft FAIL(G2 승인 뒤 02-structure 변경 — rv-119) · capture --preview PASS 22/22 · draft 로 되돌림 |
| ux-auditor | /audit preview (정리 라운드 회차 1) | 2026-11-10T17:44:50+09:00 | 2026-11-10T17:48:40+09:00 | 4 | check-audit-output PASS · 검수 판정 PASS · 새 Minor pv-58~60(문서) |
| rules-builder | /rules (G3 전 문서 정리 pv-58~60) | 2026-11-10T17:48:40+09:00 | 2026-11-10T17:49:24+09:00 | 1 | check-rules --draft PASS · 시안 해시 유지 |
| prototype-builder | /build (정리 라운드 rv-123 · 124 · 125) | 2026-11-10T17:51:28+09:00 | 2026-11-10T17:59:22+09:00 | 8 | capture PASS 248 · check-coverage PASS · lint-code-copy PASS · lint-tokens FAIL(기존 · 기록만) |
| ux-auditor | /audit final (라운드 27 · 정리 라운드) | 2026-11-10T17:59:23+09:00 | 2026-11-11T08:47:21+09:00 | 888 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS) · check-review PASS 11/11 · 에이전트 실행이 약 14.8시간 걸림(작업 중 멈춤 추정) |
| rules-builder | /rules (브랜드 마무리 · 로고 · 3D 변환 · pv-44/45 · rv-118) | 2026-11-11T08:55:22+09:00 | 2026-11-11T09:15:53+09:00 | 20 | check-rules --draft PASS · capture --preview PASS 22/22 · 사고: 앱 캡처 폴더 지워졌다 재캡처(248 PASS, 코드 해시 동일) |
| ux-writer | /write-copy (로고 alt 3개 opk Master) | 2026-11-11T09:16:08+09:00 | 2026-11-11T09:16:24+09:00 | — | lint-copy PASS 6/6 · 기존 값 변경 3 |
| ux-auditor | /audit preview (브랜드 마무리 회차 1) | 2026-11-11T09:16:08+09:00 | 2026-11-11T09:18:29+09:00 | 2 | check-audit-output PASS · 검수 판정 PASS · 미해결 0 |
| prototype-builder | /build (브랜드 마무리) | 2026-11-11T09:40:40+09:00 | 2026-11-11T09:49:17+09:00 | 9 | capture PASS 248 · check-coverage PASS · lint-code-copy PASS · lint-tokens FAIL(기존 · 기록만) |
| ux-auditor | /audit final (라운드 28 · 브랜드 마무리) | 2026-11-11T09:49:18+09:00 | 2026-11-11T09:53:27+09:00 | 4 | check-audit-output PASS · 검수 판정 PASS · check-review PASS 11/11 · 새 Minor rv-126 |
| rules-builder | /rules (3D 아이콘 색 규칙 §20.23) | 2026-11-11T10:01:38+09:00 | 2026-11-11T10:02:21+09:00 | — | check-rules --draft PASS · 시안 해시 유지 |
| prototype-builder | /build (아이콘 14장 교체) | 2026-11-11T10:10:05+09:00 | 2026-11-11T10:17:30+09:00 | 7 | capture PASS 248 · check-coverage PASS · 코드 변경 없음 |
| ux-auditor | /audit final (라운드 29 · 아이콘 정리) | 2026-11-11T10:17:30+09:00 | 2026-11-11T10:21:22+09:00 | 4 | check-audit-output PASS · 검수 판정 FAIL(Major rv-127 issue-received 노랑) · check-review FAIL 9/11 |
| prototype-builder | /build (fix r29 · rv-127 issue-received) | 2026-11-11T10:22:52+09:00 | 2026-11-11T10:29:55+09:00 | 7 | capture PASS 248 · check-coverage PASS · 코드 변경 없음 |
| ux-auditor | /audit final (라운드 30 · fix 2/3) | 2026-11-11T10:29:55+09:00 | 2026-11-11T10:30:51+09:00 | 1 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS) · check-review PASS 11/11 |
| rules-builder | /rules (아이콘 마무리 rv-128 · rv-129) | 2026-11-11T10:36:08+09:00 | 2026-11-11T10:36:47+09:00 | — | check-rules --draft PASS · 시안 해시 유지 |
| prototype-builder | /build (아이콘 v8 3장) | 2026-11-11T10:38:22+09:00 | 2026-11-11T10:45:28+09:00 | 7 | capture PASS 248 · 코드 변경 없음 |
| ux-auditor | /audit final (라운드 31 · 아이콘 마무리) | 2026-11-11T10:45:28+09:00 | 2026-11-11T10:46:41+09:00 | 1 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS) · check-review PASS 11/11 |
| rules-builder | /rules (아이콘 마지막 정리 · place-entrance-living · 파랑 핀 삭제) | 2026-11-11T10:57:42+09:00 | 2026-11-11T10:58:09+09:00 | — | check-rules --draft PASS · 시안 해시 유지 |
| prototype-builder | /build (아이콘 마지막 정리) | 2026-11-11T10:58:47+09:00 | 2026-11-11T11:05:57+09:00 | 7 | capture PASS 248 · check-coverage PASS · 코드 변경 없음 |
| ux-auditor | /audit final (라운드 32 · 아이콘 마지막 정리) | 2026-11-11T11:05:57+09:00 | 2026-11-11T11:07:50+09:00 | 2 | check-audit-output PASS (판정 파일 갱신 · 검수 판정 PASS) · check-review PASS 11/11 |
| structure-builder | /structure (고객 관점 기획 검토 반영) | 2026-11-11T11:30:26+09:00 | 2026-11-11T11:34:51+09:00 | 4 | check-contract PASS 9/9 · 필수 상태 +8 · 겹침 +14 |
| ux-auditor | /audit precheck (회차 24 · 기획 반영) | 2026-11-11T11:34:51+09:00 | 2026-11-11T11:38:06+09:00 | 3 | check-audit-output PASS · 검수 판정 PASS · 미해결 Major pc-72 · pc-73 |
| structure-builder | /structure (precheck 회차 24 반영 pc-72~77) | 2026-11-11T11:38:17+09:00 | 2026-11-11T11:40:05+09:00 | 2 | check-contract PASS 9/9 |
| ux-auditor | /audit precheck (회차 25 · 재점검) | 2026-11-11T11:40:05+09:00 | 2026-11-11T11:41:51+09:00 | 2 | check-audit-output PASS · 검수 판정 PASS · 새 Minor pc-78 |
| rules-builder | /rules (기획 반영 · §21) | 2026-11-11T11:45:55+09:00 | 2026-11-11T11:57:39+09:00 | 12 | check-rules --draft (시안 검수 전) · capture --preview PASS 22/22 · draft 로 되돌림 |
| ux-writer | /write-copy (기획 반영 · 키 +240 · 기존 값 변경 15) | 2026-11-11T11:45:55+09:00 | 2026-11-11T11:57:39+09:00 | 6 | lint-copy PASS 6/6 |
| ux-writer | /write-copy (P-04 취소 확인창 정합) | 2026-11-11T11:57:39+09:00 | 2026-11-11T11:58:36+09:00 | 1 | lint-copy PASS 6/6 |
| ux-auditor | /audit preview (기획 반영 회차 1) | 2026-11-11T11:57:39+09:00 | 2026-11-11T12:00:09+09:00 | 3 | check-audit-output PASS (검수 판정 PASS · Minor pv-61) · 사고: history 파일 덮어씀 → git 에서 복원 |
| prototype-builder | /build (기획 반영 · 새 상태 8 · 겹침 16) | 2026-11-11T12:54:59+09:00 | 2026-11-11T13:26:02+09:00 | 31 | capture PASS 272 · check-coverage PASS 151/151 · lint-code-copy PASS · lint-tokens FAIL(기존) · 재작업 1 |
| ux-auditor | /audit final (라운드 33 · 기획 반영) | 2026-11-11T13:26:03+09:00 | 2026-11-11T13:36:05+09:00 | 10 | check-audit-output PASS · 검수 판정 FAIL(Major 5) · check-review FAIL 9/11 |
| prototype-builder | /build (fix r33 · rv-130~134 · rv-145) | 2026-11-11T13:36:19+09:00 | 2026-11-11T13:46:26+09:00 | 10 | capture FAIL 271/272(겹침 열기 단계 누락 — structure 반송) · check-coverage PASS · lint-code-copy PASS |
| structure-builder + prototype-builder | 반송 처리 (겹침 열기 단계 install-change-date-first) | 2026-11-11T13:46:26+09:00 | 2026-11-11T14:02:55+09:00 | 16 | check-contract PASS · capture PASS 272/272 |
| ux-auditor | /audit final (라운드 34 · fix 2/3) | 2026-11-11T14:02:55+09:00 | 2026-11-11T14:04:26+09:00 | 2 | check-audit-output PASS (검수 판정 PASS) · check-review PASS 11/11 |
| structure-builder | /structure (테스트 전 마무리 · A-05 · B-18 · B-20) | 2026-11-11T14:11:18+09:00 | 2026-11-11T14:11:53+09:00 | 1 | check-contract PASS 9/9 |
| ux-auditor | /audit precheck (회차 26 · 마무리) | 2026-11-11T14:11:53+09:00 | 2026-11-11T14:13:33+09:00 | 2 | check-audit-output PASS · 검수 판정 PASS · Minor pc-79 → 반영 |
| rules-builder | /rules (마무리 · §22) | 2026-11-11T14:16:59+09:00 | 2026-11-11T14:22:27+09:00 | 5 | check-rules --draft PASS · capture --preview 22/22 |
| ux-writer | /write-copy (마무리) | 2026-11-11T14:16:59+09:00 | 2026-11-11T14:22:27+09:00 | 2 | lint-copy PASS 6/6 |
| ux-auditor | /audit preview (마무리 회차 1) | 2026-11-11T14:22:27+09:00 | 2026-11-11T14:23:53+09:00 | 1 | check-audit-output PASS · 검수 판정 PASS · Minor pv-61 · pv-62 |
| rules-builder | /rules (pv-62 보완 문서) | 2026-11-11T14:23:59+09:00 | 2026-11-11T14:24:21+09:00 | 1 | check-rules --draft PASS · 시안 해시 유지 |
| prototype-builder | /build (테스트 전 마무리 · §22) | 2026-11-11T14:24:48+09:00 | 2026-11-11T14:37:53+09:00 | 13 | capture PASS 272 · check-coverage PASS · lint-code-copy PASS · lint-tokens FAIL(기존) |
| ux-auditor | /audit final (라운드 35 · 마무리) | 2026-11-11T14:37:54+09:00 | 2026-11-11T14:41:06+09:00 | 3 | check-audit-output PASS (검수 판정 PASS · Minor 4) · check-review PASS 11/11 |
| rules-builder ∥ ux-writer | /rules · /write-copy (Minor 4건 rv-144·148·149·150) | 2026-11-11T14:46:36+09:00 | 2026-11-11T14:47:16+09:00 | 1 | check-rules PASS · lint-copy PASS 6/6 |
| prototype-builder | /build (Minor 정리 rv-144·148·149·150) | 2026-11-11T14:52:15+09:00 | 2026-11-11T15:00:58+09:00 | 9 | capture PASS 272 · check-coverage PASS · lint-code-copy PASS |
| ux-auditor | /audit final (라운드 36 · Minor 정리) | 2026-11-11T15:00:59+09:00 | 2026-11-11T15:02:27+09:00 | 2 | check-audit-output PASS (검수 판정 PASS · 미해결 0) · check-review PASS 11/11 |
| ux-auditor | 참고 검수 (360×640 · 게이트 밖) | 2026-11-12T09:01:24+09:00 | 2026-11-12T09:03:47+09:00 | 2 | viewport-360.md · Major 1 · Minor 8 |
| rules-builder ∥ ux-writer | /rules §23 · /write-copy (작은 화면) | 2026-11-12T09:03:59+09:00 | 2026-11-12T09:08:28+09:00 | 5 | check-rules PASS · lint-copy PASS |
| prototype-builder | /build (작은 화면 §23) | 2026-11-12T09:09:26+09:00 | 2026-11-12T09:23:09+09:00 | 14 | capture PASS 272 · check-coverage PASS · lint-code-copy PASS · 360 미충족 2(step-width · wallet-insufficient) 반송 |
| ux-auditor | /audit final (라운드 37 · 작은 화면) | 2026-11-12T09:23:09+09:00 | 2026-11-12T09:25:35+09:00 | 2 | check-audit-output PASS · 검수 판정 FAIL(Major rv-151 금액 표기) |
| prototype-builder | /build (fix r37 · rv-151) | 2026-11-12T09:25:42+09:00 | 2026-11-12T09:34:01+09:00 | 8 | capture PASS 272 · lint-code-copy PASS |
| ux-auditor | /audit final (라운드 38 · fix 2/3) | 2026-11-12T09:34:01+09:00 | 2026-11-12T09:34:51+09:00 | 1 | check-audit-output PASS (검수 판정 PASS · 미해결 0) · check-review PASS 11/11 |
| ux-writer | /write-copy (버그 수정 라운드 · 오류 · 환불 표시) | 2026-11-12T11:39:13+09:00 | 2026-11-12T11:40:16+09:00 | 1 | lint-copy PASS · 신규 키만 |
| prototype-builder | /build (버그 수정 🔴 18 주제 + 안전망) | 2026-11-12T11:40:47+09:00 | 2026-11-12T12:31:57+09:00 | 51 | capture PASS 272 · vitest 22/22 · eslint 0(경고 2) · 캡처 변화 43장(의도 4) |
| ux-auditor | /audit final (라운드 39 · 버그 수정) | 2026-11-12T12:32:02+09:00 | 2026-11-12T12:37:36+09:00 | 5 | check-audit-output PASS · 검수 판정 FAIL(Major rv-152 번호 하이픈 — sed 이스케이프 누락 회귀) |
| prototype-builder | /build (fix r39 · rv-152 정규식) | 2026-11-12T12:37:43+09:00 | 2026-11-12T12:46:14+09:00 | 9 | capture PASS 272 · vitest 26/26 · 코디네이터가 my--default 캡처로 하이픈 표시 확인 |
| ux-auditor | /audit final (라운드 40 · fix 2/3) | 2026-11-12T12:46:24+09:00 | 2026-11-12T12:47:14+09:00 | 1 | check-audit-output PASS (검수 판정 PASS · Minor 2) · check-review PASS 11/11 |
| ux-writer | /write-copy (R-01 · R-02 · rv-153 · rv-154) | 2026-11-12T12:50:36+09:00 | 2026-11-12T12:51:24+09:00 | 1 | lint-copy PASS · 신규 키만 |
| prototype-builder | /build (문구 연결 R-01 · R-02 · rv-153 · rv-154) | 2026-11-12T12:52:27+09:00 | 2026-11-12T13:02:08+09:00 | 10 | capture PASS 272 · vitest 27/27 · 코디네이터가 취소창 캡처에서 R-01 줄 확인 |
| ux-auditor | /audit final (라운드 41 · 문구 반영) | 2026-11-12T13:02:08+09:00 | 2026-11-12T13:03:30+09:00 | 1 | check-audit-output PASS (검수 판정 PASS · 미해결 0) · check-review PASS 11/11 |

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
| (코디네이터) | 3D 아이콘 6종 Codex 재생성 (Blender 판 품질 지적) | 2026-11-05T23:55:00+09:00 | 2026-11-06T00:00:00+09:00 | 5 | public/assets/3d-icon-gpt · status-icons 교체 |
| (코디네이터) | v1 보관 · PRD v2 초안(사용자 확인) · /prd-check | 2026-11-05T23:58:46+09:00 | 2026-11-06T00:03:00+09:00 | 4 | archive/v1-2026-11-05 · check-prd PASS 8/8 |
| reference-collector | /collect v2 화면 레퍼런스 | 2026-11-06T00:03:54+09:00 | 2026-11-06T00:07:38+09:00 | 4 | check-research PASS 6/6 · 35장 추가(055~089) · raw 86장 |
| research-analyst | /analyze v2 | 2026-11-06T00:07:45+09:00 | 2026-11-06T00:19:33+09:00 | 12 | check-research PASS 6/6 · 패턴 30개 추가(전체 65) · Edit 으로 저장돼 차단 없음 · 토스 034~054 관찰 미기록 · 중복 4장 |
| structure-builder | /structure v2 (12 화면 추가 · 총 17) | 2026-11-06T00:19:42+09:00 | 2026-11-06T00:24:22+09:00 | 5 | check-contract PASS 9/9 · 필수 53칸 · 겹침 30 |
| ux-auditor | /audit precheck v2 (회차 7) | 2026-11-06T00:24:30+09:00 | 2026-11-06T00:30:47+09:00 | 6 | check-audit-output PASS · 검수 판정 PASS · 미해결 Major 5 · Minor 11 |
| structure-builder | /structure v2 precheck 회차 7 반영 | 2026-11-06T00:30:50+09:00 | 2026-11-06T00:35:28+09:00 | 5 | check-contract PASS 9/9 · 필수 상태 8 · 겹침 7 추가 |
| ux-auditor | /audit precheck (회차 8) | 2026-11-06T00:35:35+09:00 | 2026-11-06T00:38:30+09:00 | 3 | check-audit-output PASS · 검수 판정 PASS · 미해결 Minor 2 (pc-39 · 40) |
| structure-builder | /structure pc-39 · 40 | 2026-11-06T00:38:40+09:00 | 2026-11-06T00:39:01+09:00 | 1 | check-contract PASS 9/9 |
| ux-auditor | /audit precheck (회차 9) | 2026-11-06T00:39:10+09:00 | 2026-11-06T00:41:30+09:00 | 2 | check-audit-output PASS · 검수 판정 PASS · 미해결 0 · check-contract PASS 9/9 |
| (코디네이터) | 3D 아이콘 Codex 생성: v2 20종 + 도어 9종 재생성(사용자 지적 '어떤 문인지 인지 안 됨') | 2026-11-06T00:41:00+09:00 | 2026-11-06T00:52:00+09:00 | 11 | 도어 9종 판정 8 ✅ · 1 🟡 · 앱 적용 · 캡처 확인 |
| (코디네이터) | /approve G2 재승인 (v2) | — | 2026-11-06T00:50:47+09:00 | — | check-contract PASS 9/9 · artifactsHash sha256:bc59dd8b4dc0… |
| (코디네이터) | 상태·보조 아이콘 18종 Codex 재생성 · 도어 9종 체감 크기 정규화 | 2026-11-06T00:53:00+09:00 | 2026-11-06T01:05:00+09:00 | 12 | public/assets/3d-icon-gpt/status · doors |
| rules-builder | /rules v2 (12화면 매핑 · Custom 3 추가 · §14 고정 칸 · §16 · §17 · 시안 4화면) | 2026-11-06T00:50:57+09:00 | 2026-11-06T01:06:16+09:00 | 15 | check-rules --draft PASS 12/12 · capture --preview PASS 14/14 · 후속: 상태 아이콘 경로 교체·재캡처 요청 |
| rules-builder | /rules v2 후속 (상태 아이콘 경로 · 18종 정정 · 타일 정렬 측정 · 재캡처) | 2026-11-06T01:06:30+09:00 | 2026-11-06T01:08:30+09:00 | 2 | check-rules --draft PASS · capture --preview PASS 14/14 · 라디오 6px 어긋남 수정 |
| ux-auditor | /audit preview v2 회차 1 | 2026-11-06T01:08:56+09:00 | 2026-11-06T01:14:00+09:00 | 6 | check-audit-output PASS · 검수 판정 FAIL (Major 1 pv-18 사례 사진-캡션 불일치 · Minor 9) |
| rules-builder | /rules v2 시안 회차 1 반영 (pv-18 사례 사진 · Minor 9) | 2026-11-06T01:16:40+09:00 | 2026-11-06T01:20:21+09:00 | — | check-rules --draft PASS · capture --preview PASS 14/14 · pv-22 문구 축약 필요(ux-writer) |
| ux-auditor | /audit preview v2 회차 2 | 2026-11-06T01:20:21+09:00 | 2026-11-06T01:23:21+09:00 | 3 | check-audit-output PASS · 검수 판정 PASS · 미해결 Minor 2 (pv-22 ux-writer · pv-27 rules) |
| ux-writer | /write-copy v2 (새 12화면 · pv-19/22/25 · rv-37/41/42/43/45/49) | 2026-11-06T01:23:21+09:00 | 2026-11-06T01:37:34+09:00 | 14 | lint-copy PASS 6/6 · 106/106칸 · 기존 값 변경 있음(G3 재승인 대상) |
| rules-builder | /rules 계속 v2 (pv-27 · seed-map 요소 승격 · 키 이름 맞춤) | 2026-11-06T01:37:54+09:00 | 2026-11-06T01:45:37+09:00 | 8 | check-rules --draft PASS 12/12 · capture --preview PASS 14/14 · 시안 해시 변경 |
| ux-writer | /write-copy 품질보증금 안내 시트 보강 | 2026-11-06T01:45:54+09:00 | 2026-11-06T01:46:33+09:00 | 1 | lint-copy PASS 6/6 · 키 추가 3 · 기존 값 변경 없음 |
| ux-auditor | /audit preview v2 회차 3 | 2026-11-06T01:45:46+09:00 | 2026-11-06T01:49:07+09:00 | 3 | check-audit-output PASS · 검수 판정 PASS · 미해결 Minor 1 (pv-28 rules · P4 반영) |
| prototype-builder | /build v2 (17화면 · 106상태 · 겹침 57) | 2026-11-06T01:53:21+09:00 | 2026-11-06T02:35:37+09:00 | 42 | lint-tokens · lint-code-copy · check-coverage · capture PASS (163장) · 기사 사진 조건 미충족 |
| prototype-builder | /build v2 추가 (기사님 사진 Codex 교체 반영 · 다시 캡처) | 2026-11-06T02:38:46+09:00 | 2026-11-06T02:44:14+09:00 | 5 | capture PASS 163장 · 코드 변경 없음 |
| ux-auditor | /audit final v2 1회차 (라운드 5) | 2026-11-06T02:44:14+09:00 | 2026-11-06T03:01:57+09:00 | 18 | check-audit-output PASS · check-review FAIL (Major 8 · Minor 20 · fix-list 3) |
| ux-writer | /write-copy P5 수정 라운드 (rv-49 · 54 · 69 · rv-58 전환 키) | 2026-11-06T03:02:24+09:00 | 2026-11-06T03:04:42+09:00 | 2 | lint-copy PASS 6/6 · 기존 값 변경 7 · 키 추가 9 |
| rules-builder | /rules 계속 P5 수정 라운드 (rv-56 · 62 · 65 · 70 · 71 · 72) | 2026-11-06T03:02:24+09:00 | 2026-11-06T03:06:14+09:00 | 4 | check-rules PASS · 새 아이콘 2 · PNG 정규화 기준 224 |
| ux-writer | /write-copy 작은 보강 (rv-71 견적 기한 한 곳) | 2026-11-06T03:06:28+09:00 | 2026-11-06T03:08:17+09:00 | 2 | lint-copy PASS 6/6 · 기존 값 변경 1 · 키 삭제 1 |
| prototype-builder | /build P5 수정 라운드 (fix r5 · 라운드 7) | 2026-11-06T03:02:24+09:00 | 2026-11-06T03:41:55+09:00 | 40 | lint-tokens · lint-code-copy · capture PASS · check-coverage FAIL(G3 재승인 대기) · 반송 문구 키 5 |
| ux-writer | /write-copy 빌더 반송 키 (rv-73 · 보상 · 재방문 · 보증금) | 2026-11-06T03:42:06+09:00 | 2026-11-06T03:44:30+09:00 | 2 | lint-copy PASS 6/6 · 키 추가 20 · 기존 값 변경 없음 |
| prototype-builder | /build 반송분 반영 (새 키 20 · 문제 장면 사진 4) | 2026-11-06T03:44:45+09:00 | 2026-11-06T03:55:13+09:00 | 10 | lint-tokens · lint-code-copy · capture PASS (163장) · check-coverage FAIL(G3 재승인 대기만) |
| ux-auditor | /audit final v2 2회차 (라운드 6) | 2026-11-06T07:01:45+09:00 | 2026-11-06T07:13:29+09:00 | 12 | check-audit-output PASS · check-review FAIL (Major 1 · Minor 11 · fix-list 3) |
| ux-writer | /write-copy P5 수정 라운드 3 (rv-69 · rv-82 · 새 키 2) | 2026-11-06T07:13:49+09:00 | 2026-11-06T07:14:54+09:00 | 1 | lint-copy PASS 6/6 · 기존 값 변경 3 · 키 추가 2 |
| prototype-builder | /build P5 수정 라운드 3 (fix r6 · 라운드 8 · 중간 멈춤 후 재개) | 2026-11-06T07:13:49+09:00 | 2026-11-06T09:27:02+09:00 | 133 | lint-tokens · lint-code-copy · capture PASS (163장) · check-coverage FAIL(G3 재승인 대기만) · 반응형 4폭 문제 0 |
| ux-writer | /write-copy 보상 시트 제목 (rv-74 반송) | 2026-11-06T09:27:02+09:00 | 2026-11-06T09:27:27+09:00 | 1 | lint-copy PASS 6/6 · 기존 값 변경 2 |
| ux-auditor | /audit final v2 3회차 (라운드 7) | 2026-11-06T09:32:25+09:00 | 2026-11-06T09:40:41+09:00 | 8 | check-audit-output PASS · check-review PASS 11/11 · 미해결 Minor 2 (rv-53 · rv-83) |

## v2 완료 회고 (2026-11-06 · G5 09:42:02)
- 범위: 소비자 앱 17화면 · 화면×필수 상태 106 · 겹침 57 · 캡처 163장. 반응형 360 · 390 · 430 · 520 가로 넘침 0.
- 게이트 첫 통과: G2 재승인 1회 · 시안 검수 v2 회차 3 PASS · 최종 검수 회차 3 PASS (1회차 FAIL Major 8 → 2회차 FAIL Major 1 → 3회차 PASS). G3 재승인 4회(수정 라운드마다 설계 수정 모아 한 번).
- 점수 변화: 위계 3→4→5 · 가독성 4→4→4 · 밀도 4→5→4 · 일관성 3→4→5 · 사용성 2→3→5 · 라이팅 4→4→5.
- 이월 Minor (사용자가 승인 시 다음 작업으로 넘김): rv-53 낱말 묶음 줄꺾임 7곳(nbsp 로 묶기) · rv-83 completion-review 접수 뒤 Callout↔버튼 간격 0. 담당 prototype-builder.
- 소스: 3D 아이콘 Codex 판으로 통일(55개 큰 변 224 정규화 + 도어 선택 타일 왼쪽 정렬판 doors-tile 9), 새 상태 아이콘 closed-x · out-of-area-green, 기사님 프로필 Codex 실사 3장(Unsplash 자동 접속 차단으로 대체), 문제 장면 실사 4장.

### 하네스 개선 근거 (v2)
1. 1회차 Major 8건이 모두 "행동 뒤 상태 전환 · 목 데이터 일관성"이었다 — 빌더 완료 확인에 "토스트 뒤 화면 상태 변화 · 같은 값(잔액 등) 화면 간 일치" 자체 점검이 있으면 1라운드를 줄일 수 있다.
2. 빌더 after 증거가 최종 코드 해시가 아닌 경우가 반복됐다 — measure 결과에 코드 해시를 적고 capture 해시와 다르면 경고하는 장치가 필요하다.
3. measure · capture 가 config 화면 크기만 지원해 360/430/520 반응형은 매번 임시 스크립트로 쟀다 — 반응형 폭 목록을 config 에 두는 것이 낫다.
4. 서브에이전트가 10분 무진행으로 한 번 멈췄다(캡처 중) — 긴 capture 는 나눠 돌리는 지침이 필요하다.
5. SEED RadioGroup.Item 이 data-* 속성을 DOM 에 넘기지 않아 규칙이 코드에 안 먹은 일이 있었다(rv-56) — 커스텀 래퍼의 스타일 훅은 className 으로 하라는 규칙을 공통 가이드에 둔다.
| prototype-builder | /build 배포 준비 (msw 빌드 켬 · vercel.json) | 2026-11-06T09:56:58+09:00 | 2026-11-06T09:58:24+09:00 | — | lint-tokens · lint-code-copy PASS · build 통과 · preview 확인 |
| reference-collector | /collect v3 (스플래시 · 온보딩 · 로그인 시작) | 2026-11-06T10:15:48+09:00 | 2026-11-06T10:17:26+09:00 | 2 | check-research PASS · 20장 추가(090~109) · 에이전트가 '대체 실행' 자체 보고(플러그인 타입으로 배정됨) |
| research-analyst | /analyze v3 (스플래시 · 온보딩 · 로그인) | 2026-11-06T10:17:36+09:00 | 2026-11-06T10:23:38+09:00 | 6 | check-research PASS · 패턴 28 추가(전체 93) |
| structure-builder | /structure v3 (splash · onboarding · login-start · F11~F15) | 2026-11-06T10:23:38+09:00 | 2026-11-06T10:26:36+09:00 | 3 | check-contract PASS 9/9 · 화면 20 · 새 필수 상태 9 · 겹침 8 |
| ux-auditor | /audit precheck 회차 10 (v3) | 2026-11-06T10:26:36+09:00 | 2026-11-06T10:30:41+09:00 | 4 | check-audit-output PASS · 판정 PASS · 미해결 Major 2 · Minor 3 (pc-41~45) |
| structure-builder | /structure v3 수정 (pc-41~45) | 2026-11-06T10:30:41+09:00 | 2026-11-06T10:34:41+09:00 | 4 | check-contract PASS 9/9 · 새 상태 name-saving · name-save-error · existing-member · id 통일 |
| ux-auditor | /audit precheck 회차 11 (v3) | 2026-11-06T10:34:41+09:00 | 2026-11-06T10:39:50+09:00 | 5 | check-audit-output PASS · 판정 PASS · 미해결 Major 2 · Minor 3 (pc-46~50) |
| structure-builder | /structure v3 수정 (pc-46~50 · 사용자 결정 2) | 2026-11-06T10:40:50+09:00 | 2026-11-06T10:43:00+09:00 | 2 | check-contract PASS 9/9 · overlay account-linked-sheet 추가 · existing-phone-* 4 삭제 |
| ux-auditor | /audit precheck 회차 12 (v3) | 2026-11-06T10:43:00+09:00 | 2026-11-06T10:46:17+09:00 | 3 | check-audit-output PASS · 판정 PASS · 미해결 Minor 2 (pc-51 · 52) |
| structure-builder | /structure v3 수정 (pc-51 · 52 · 메모) | 2026-11-06T10:46:17+09:00 | 2026-11-06T10:47:36+09:00 | 1 | check-contract PASS 9/9 |
| ux-auditor | /audit precheck 회차 13 (v3) | 2026-11-06T10:47:36+09:00 | 2026-11-06T10:49:07+09:00 | 2 | check-audit-output PASS · 판정 PASS · 미해결 0 |
| rules-builder | /rules 계속 v3 (splash · onboarding · login-start · 소셜 버튼 §19) | 2026-11-06T10:50:09+09:00 | 2026-11-06T11:06:48+09:00 | 17 | check-rules --draft PASS 12/12 · capture --preview PASS 20/20 · Custom 2 추가 |
| ux-writer | /write-copy v3 (splash · onboarding · login-start · common.login.*) | 2026-11-06T11:07:09+09:00 | 2026-11-06T11:11:30+09:00 | 4 | lint-copy PASS 6/6 · 120/120칸 · 키 추가 99 · 기존 값 변경 0 |
| ux-auditor | /audit preview v3 회차 1 | 2026-11-06T11:07:09+09:00 | 2026-11-06T11:12:41+09:00 | 6 | check-audit-output PASS · 검수 판정 FAIL (Major 5 · Minor 2) |
| rules-builder | /rules 시안 수정 v3 라운드 1 (pv-28~34) | 2026-11-06T11:12:41+09:00 | 2026-11-06T11:19:40+09:00 | 7 | capture --preview PASS 20/20 · check-rules --draft PASS |
| ux-auditor | /audit preview v3 회차 2 | 2026-11-06T11:19:40+09:00 | 2026-11-06T11:24:47+09:00 | 5 | check-audit-output PASS · 검수 판정 FAIL (미해결 Major 1 · Minor 2) |
| ux-writer | /write-copy 줄끝 묶기 (pv-36 · rv-53, U+00A0) | 2026-11-06T11:24:47+09:00 | 2026-11-06T11:26:23+09:00 | 2 | lint-copy PASS 6/6 · 값 변경 223(공백 종류만) |
| rules-builder | /rules 시안 수정 v3 라운드 2 (pv-35~37) | 2026-11-06T11:24:47+09:00 | 2026-11-06T11:32:37+09:00 | 8 | capture --preview PASS 20/20 · check-rules --draft PASS |
| ux-writer | /write-copy 「다시 + 단어」 묶기 | 2026-11-06T11:32:37+09:00 | 2026-11-06T11:33:49+09:00 | 1 | lint-copy PASS 6/6 · 값 변경 50(공백 종류만) |
| ux-auditor | /audit preview v3 회차 3 | 2026-11-06T11:32:37+09:00 | 2026-11-06T11:37:05+09:00 | 4 | check-audit-output PASS · 검수 판정 PASS · 미해결 Minor 1 (pv-38 시안 문구) |
| prototype-builder | /build v3 (splash · onboarding · login-start · 공통 시트 · 로그인 버그) | 2026-11-06T11:40:08+09:00 | 2026-11-06T12:05:51+09:00 | 26 | lint-tokens · lint-code-copy · check-coverage · capture PASS (197장) · e2e 로그인 6 시나리오 |
| ux-auditor | /audit final v3 1회차 (라운드 8) | 2026-11-06T12:05:51+09:00 | 2026-11-06T12:18:46+09:00 | 13 | check-audit-output PASS · check-review PASS 11/11 · 미해결 Minor 8 (rv-84~91) |
| structure-builder | /structure rv-88 (home 로그인 링크 overlay) | 2026-11-06T12:32:19+09:00 | 2026-11-06T12:32:54+09:00 | 1 | check-contract PASS 9/9 |
| ux-auditor | /audit precheck 회차 14 (rv-88) | 2026-11-06T12:32:54+09:00 | 2026-11-06T12:34:18+09:00 | 1 | 판정 PASS · 미해결 Minor 1 (pc-53) |
| ux-writer | /write-copy v3 Minor (rv-84 · 85 · 90) | 2026-11-06T12:32:19+09:00 | 2026-11-06T12:34:24+09:00 | 2 | lint-copy 문구 항목 PASS · G2 승인 뒤 변경 항목만 FAIL(재승인 대기) · 기존 값 변경 약 59 |
| structure-builder | /structure pc-53 | 2026-11-06T12:34:18+09:00 | 2026-11-06T12:34:56+09:00 | 1 | check-contract PASS 9/9 |
| ux-auditor | /audit precheck 회차 15 | 2026-11-06T12:34:56+09:00 | 2026-11-06T12:36:37+09:00 | 2 | 판정 PASS · 미해결 Minor 1 (pc-54) |
| rules-builder | /rules v3 Minor (rv-86 · 87 · 89 · 91 §19.8) | 2026-11-06T12:32:19+09:00 | 2026-11-06T12:36:57+09:00 | 5 | capture --preview PASS · check-rules FAIL(G2 재승인 · 시안 재검수 대기만) |
| structure-builder | /structure pc-54 | 2026-11-06T12:36:37+09:00 | 2026-11-06T12:37:02+09:00 | 1 | check-contract PASS |
| ux-auditor | /audit preview v3 수정 라운드 | 2026-11-06T12:36:57+09:00 | 2026-11-06T12:40:07+09:00 | 3 | check-audit-output PASS · 검수 판정 PASS · 미해결 Minor 2 (pv-38 · pv-39 — P4 에서 확인) |
| prototype-builder | /build v3 수정 라운드 (rv-84~91 · pv-39 · 라운드 10) | 2026-11-06T12:51:33+09:00 | 2026-11-06T13:11:33+09:00 | 20 | lint-tokens · lint-code-copy · check-coverage · capture PASS (198장) · e2e A~H 통과 |
| ux-auditor | /audit final v3 2회차 (라운드 9) | 2026-11-06T13:11:33+09:00 | 2026-11-06T13:19:40+09:00 | 8 | check-audit-output PASS · check-review PASS 11/11 · 미해결 Minor 2 (rv-92 · rv-93) |

## v3 완료 회고 (2026-11-06 · G5 13:25:17 · Vercel 배포 opk-consumer.vercel.app)
- 범위: 첫 실행 화면 3개(스플래시 · 온보딩 3장 · 로그인 시작) 추가 → 20화면 · 상태 120 · 겹침 78 · 캡처 198. 공통 로그인 시트 통일 · 사용자 제보 버그(이름 확인 [시작하기] 무반응) 원인 2개 수정 · e2e A~H.
- 게이트: 사전 점검 회차 10~15(지적 문장 빠짐이 회차마다 1건씩 나와 회차 15 뒤 pc-54 는 재점검 없이 승인) · 시안 검수 회차 3 PASS + 수정분 재검수 · 최종 검수 1회차 PASS(Minor 8) → 사용자 선택으로 수정 라운드 → 2회차 PASS(Minor 2).
- 사용자 결정: 로그인 건너뛰기 허용 · 로그아웃 뒤 다시 열면 로그인 시작 · 휴대폰은 번호 먼저 + 동의 한 줄 · 브랜드 색 등록.
- 이월 Minor: rv-92(「주세요」 단독 줄 3곳, ux-writer) · rv-93(문제 접수 시트 이유 줄 가운데 정렬, prototype-builder) · 소셜 공식 심볼 · 네이버 흰 버튼/문구 공식 가이드 확인.
### 하네스 개선 근거 (v3)
1. 문장 하나 고칠 때마다 다른 곳의 같은 목록 문장이 빠지는 지적이 반복됐다(pc-45·53·54) — screens.json 에 공통 목록을 한 곳에 두고 참조하는 구조가 필요하다.
2. SEED ActionButton loading 이 스피너를 그리지 않아 "눌러도 반응 없음"으로 보였다 — 공통 가이드에 적어 둘 것.
3. 줄끝 묶기(U+00A0)를 정규식으로 일괄 적용하면 묶음 길이 조정 라운드가 따라온다(rv-85→92) — 묶음 최대 길이 규칙을 처음부터 둘 것.
4. 승인 뒤 작은 Minor 수정이 G2·G3 재승인을 함께 부른다 — 수정 라운드 묶음 규칙을 더 앞에서 안내할 것.
| ux-auditor | 전체 UX 라이팅 정밀 검수 (별도 점검) | 2026-11-06T13:41:36+09:00 | 2026-11-06T13:48:17+09:00 | 7 | 지적 52 (Critical 1 · Major 14 · Minor 26 · Polish 11) · full-audit-writing-2026-11-06.md |
| ux-auditor | 전체 UI · GUI 디테일 정밀 검수 (별도 점검) | 2026-11-06T13:41:36+09:00 | 2026-11-06T13:53:07+09:00 | 12 | 지적 41 (Major 4 · Minor 27 · Polish 10) · full-audit-ui-2026-11-06.md |
| structure-builder | /structure 정밀 검수 반영 (wr-01 · 02 · 11 · 13 · 14 · ui-12 · 16, v5) | 2026-11-06T13:55:02+09:00 | 2026-11-06T14:00:12+09:00 | — | check-contract PASS 9/9 · 새 상태 7 · 고객센터 시트 |
| ux-auditor | /audit precheck 회차 16 (v5) | 2026-11-06T14:00:34+09:00 | 2026-11-06T14:04:24+09:00 | — | 판정 PASS · 미해결 Major 3 · Minor 1 (pc-55~58) |
| ux-writer | /write-copy 정밀 검수 반영 (wr-01~52 · rv-92 · v5 새 키) | 2026-11-06T14:00:34+09:00 | 2026-11-06T14:09:05+09:00 | — | lint-copy 문구 항목 PASS · G2 승인 뒤 변경만 FAIL · 값 변경 95 · NBSP 49 · 추가 100 · 삭제 5 |
| structure-builder | /structure pc-55~58 · 계좌로 받기 · 운영 시간 밖 | 2026-11-06T14:09:05+09:00 | 2026-11-06T14:13:01+09:00 | 4 | check-contract PASS 9/9 · 새 상태 5 · overlay 5 |
| ux-auditor | /audit precheck 회차 17 | 2026-11-06T14:13:01+09:00 | 2026-11-06T14:15:53+09:00 | 3 | 판정 PASS · 미해결 Major 1 · Minor 2 (pc-59~61) |
| structure-builder | /structure pc-59~61 | 2026-11-06T14:15:53+09:00 | 2026-11-06T14:16:24+09:00 | 1 | check-contract PASS |
| ux-writer | /write-copy 계좌로 받기 · 환불 안내 · 운영 시간 밖 | 2026-11-06T14:13:01+09:00 | 2026-11-06T14:16:47+09:00 | 4 | lint-copy 문구 항목 PASS (132/132) · G2 승인 뒤 변경만 FAIL · 추가 68 · 값 변경 6 |
| ux-auditor | /audit precheck 회차 18 | 2026-11-06T14:16:24+09:00 | 2026-11-06T14:17:34+09:00 | — | 판정 PASS · 미해결 Minor 1 (pc-62) |
| rules-builder | /rules 정밀 검수 반영 (ui-01~41 · v5 · v5b · §20) | 2026-11-06T14:00:34+09:00 | 2026-11-06T14:17:59+09:00 | — | check-rules --draft 승인 항목만 FAIL · capture --preview PASS 20/20 |
| structure-builder | /structure pc-62 · 버튼 이름 맞춤 | 2026-11-06T14:17:34+09:00 | 2026-11-06T14:19:08+09:00 | — | check-contract PASS |
| ux-writer | /write-copy §20.9 요청분 | 2026-11-06T14:17:59+09:00 | 2026-11-06T14:20:03+09:00 | 2 | lint-copy 문구 항목 PASS · G2 승인 항목만 FAIL · 추가 7 · 값 변경 5 · 삭제 1 |
| ux-auditor | /audit preview 정밀 검수 반영 회차 2 | 2026-11-06T14:17:59+09:00 | 2026-11-06T14:22:16+09:00 | 4 | 검수 판정 FAIL (Major 1 pv-40 · Minor 4) |
| rules-builder | /rules 시안 수정 (pv-38 · 40~42 · 간격) | 2026-11-06T14:22:16+09:00 | 2026-11-06T14:25:09+09:00 | 3 | capture --preview PASS · check-rules --draft PASS 12/12 |
| ux-auditor | /audit preview 정밀 검수 반영 회차 3 | 2026-11-06T14:25:09+09:00 | 2026-11-06T14:27:28+09:00 | 2 | check-audit-output PASS · 검수 판정 PASS · 미해결 Minor 1 (pv-39) |
| prototype-builder | /build 정밀 검수 반영 (라운드 11) — 로그인 만료로 중단 | 2026-11-06T14:28:26+09:00 | — | — | 인증 오류(Not logged in)로 중단 · CSS 일부만 반영 · 게이트 미실행 |
| prototype-builder | /build 정밀 검수 반영 이어서 (라운드 11) | 2026-11-06T14:38:30+09:00 | 2026-11-06T16:09:18+09:00 | 91 | lint-tokens · lint-code-copy · check-coverage · capture PASS (220장) · e2e A~H + 라운드11 32단계 |
| structure-builder | /structure 사용자 이슈 묶음 (사례 상세 · 후기→사례 흐름, v6) | 2026-11-06T16:25:52+09:00 | 2026-11-06T16:27:22+09:00 | 2 | check-contract PASS 9/9 · 새 상태 3 · overlay 5 |
| ux-auditor | /audit precheck 회차 19 (v6) | 2026-11-06T16:27:50+09:00 | 2026-11-06T16:29:54+09:00 | 2 | 판정 PASS · 미해결 Major 2 · Minor 1 (pc-63~65) |
| structure-builder | /structure pc-63~65 | 2026-11-06T16:29:54+09:00 | 2026-11-06T16:31:00+09:00 | 1 | check-contract PASS 9/9 · toast 1 추가 |
| ux-writer | /write-copy 사용자 이슈 묶음 (별칭 · 사례 시트 · 후기 공개 · 철회) | 2026-11-06T16:27:22+09:00 | 2026-11-06T16:31:12+09:00 | 4 | lint-copy 문구 항목 PASS (135/135) · G2 승인 항목만 FAIL · 값 변경 3 · 추가 약 90 |
| ux-auditor | /audit precheck 회차 20 | 2026-11-06T16:31:00+09:00 | 2026-11-06T16:32:19+09:00 | 1 | 판정 PASS · 미해결 Minor 2 (pc-66 · 67) |
| structure-builder | /structure pc-66 · 67 | 2026-11-06T16:32:19+09:00 | 2026-11-06T16:32:48+09:00 | 1 | check-contract PASS |
| rules-builder | /rules 사용자 이슈 묶음 (§20.11~14 · 도어 타일 · 목록 정렬 · v6 요소) | 2026-11-06T16:27:22+09:00 | 2026-11-06T16:34:49+09:00 | 7 | check-rules --draft PASS 12/12 · capture --preview PASS 20/20 |
| ux-auditor | /audit final (라운드 10) — 판정 안 함 | 2026-11-06T16:09:29+09:00 | 2026-11-06T16:35:09+09:00 | 27 | 검수 중 코드 해시 변경(사용자 이슈 묶음 동시 작업)으로 판정 보류 · 후보 지적 7건 메모 |
| ux-auditor | /audit preview 사용자 이슈 묶음 회차 1 | 2026-11-06T16:34:49+09:00 | 2026-11-06T16:38:08+09:00 | 3 | 검수 판정 PASS · Minor 2 (pv-43 · 44) |
| prototype-builder | /build 사용자 이슈 묶음 (라운드 12) | 2026-11-06T16:40:01+09:00 | 2026-11-06T17:30:25+09:00 | 50 | lint-tokens · lint-code-copy · check-coverage · capture PASS (234장) · e2e 통과 |
| ux-auditor | /audit final 라운드 11 | 2026-11-06T17:30:37+09:00 | 2026-11-06T17:53:34+09:00 | 23 | check-audit-output PASS · check-review FAIL (Major 2 · Minor 5) |
| ux-writer | /write-copy 라운드 11 (rv-98 · rv-101) | 2026-11-06T17:53:34+09:00 | 2026-11-06T17:54:09+09:00 | 1 | lint-copy PASS · 값 변경 2 |
| rules-builder | /rules 라운드 11 (rv-98 · 100 · 103) | 2026-11-06T17:53:34+09:00 | 2026-11-06T17:55:36+09:00 | 2 | check-rules --draft PASS |
| ux-writer | /write-copy as-requested 후기 키 | 2026-11-06T17:55:36+09:00 | 2026-11-06T17:56:29+09:00 | 2 | lint-copy PASS · 키 추가 8 + 상태별 6 (접미사 없는 2 삭제) |
| rules-builder | /rules seed-map as-request 결제 요소 (rv-103 나머지) | 2026-11-06T17:55:36+09:00 | 2026-11-06T17:56:20+09:00 | 2 | check-rules --draft PASS |
| rules-builder | /rules 수정 라운드 r11 fix-list (rv-98 규칙 · rv-103 seed-map) | 2026-11-09T09:07:10+09:00 | 2026-11-09T09:09:32+09:00 | 2 | check-rules PASS · seed-map 노트 3줄 |
| ux-writer | /write-copy 수정 라운드 r11 fix-list (rv-98 · rv-99 · rv-101) | 2026-11-09T09:07:10+09:00 | 2026-11-09T09:09:32+09:00 | 2 | lint-copy PASS · 키 추가 1 |
| prototype-builder | /build 수정 라운드 r11 fix-list (rv-98 · 99 · 100 · 102 · 101 확인 · 103 반송) | 2026-11-09T09:11:03+09:00 | 2026-11-09T09:32:40+09:00 | 22 | capture PASS 234/234 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS |
| ux-auditor | /audit final 수정 라운드 재검수 (r12) | 2026-11-09T09:32:55+09:00 | 2026-11-09T09:35:24+09:00 | 2 | check-audit-output PASS · check-review PASS · 검수 PASS (Major 0 · Minor 3) |
| rules-builder | /rules 모션·인터랙션 검토 + 데모 (motion-review.md · src/preview/motion/) | 2026-11-09T09:49:42+09:00 | 2026-11-09T10:06:14+09:00 | 17 | 게이트 미실행(제안 문서) · check-phase G3 ✗ 시안 해시 바뀜(src/preview/motion 추가) |
| rules-builder | /rules 모션 규칙 개정 (§6 · A~H 결정 반영 · capture --preview) | 2026-11-09T10:09:52+09:00 | 2026-11-09T10:13:58+09:00 | 4 | check-rules FAIL 14/15 (preview-review 시안 해시) · capture --preview PASS 9/9 |
| ux-auditor | /audit preview 시안 해시 갱신 재검수 | 2026-11-09T10:13:59+09:00 | 2026-11-09T10:15:01+09:00 | 1 | check-audit-output PASS · check-rules PASS 15/15 · lint-copy PASS |
| prototype-builder | /build 모션 30개 (라운드 13) | 2026-11-09T10:19:02+09:00 | 2026-11-09T10:35:03+09:00 | 16 | capture PASS 234/234 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS |
| ux-auditor | /audit final 모션 라운드 13 | 2026-11-09T10:35:03+09:00 | 2026-11-09T10:38:09+09:00 | 3 | check-audit-output PASS · check-review PASS · 검수 PASS (Major 0 · Minor 7) |
| structure-builder | /structure 라운드 14 (rv-103 overlay steps · rv-105 예시 사례 overlay) | 2026-11-09T10:43:25+09:00 | 2026-11-09T10:44:47+09:00 | 1 | check-contract PASS |
| rules-builder | /rules 라운드 14 (rv-106 §6.7 · rv-107 §6.3 · rv-108 확인) | 2026-11-09T10:43:25+09:00 | 2026-11-09T10:44:47+09:00 | 1 | check-rules --draft FAIL (G2 승인 뒤 screens.json 변경만) |
| prototype-builder | /build 라운드 14 (rv-103·105·106·108·109) | 2026-11-09T10:48:40+09:00 | 2026-11-09T11:07:06+09:00 | 18 | capture PASS 235장 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS |
| ux-auditor | /audit final 라운드 14 | 2026-11-09T11:07:07+09:00 | 2026-11-09T11:10:49+09:00 | 4 | check-audit-output PASS · check-review PASS · 검수 PASS (Major 0 · Minor 2) |
| rules-builder | /rules 라운드 15 칩 규칙 (§20.15 · seed-map 칩 매핑) | 2026-11-09T11:18:08+09:00 | 직접 확인 안 함 — 복구 작업 뒤 기록 | — | seed-map.json 손상(23.5k→8k줄) · 코디네이터가 11/06 백업+수정 재생으로 복구(해시 58d6c3a6 = 10:48 승인과 일치) · check-rules 미실행 |
| rules-builder | /rules 라운드 15 이어서 (seed-map 칩 매핑 · JSON 안전 편집) | 2026-11-09T11:35:33+09:00 | 2026-11-09T11:36:41+09:00 | 1 | check-rules PASS · 요소 1783→1783 |
| prototype-builder | /build 라운드 15 (칩 전환 · rv-109) | 2026-11-09T11:37:43+09:00 | 2026-11-09T11:49:33+09:00 | 12 | capture PASS 235장 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS |
| ux-auditor | /audit final 라운드 15 | 2026-11-09T11:49:34+09:00 | 2026-11-09T11:51:04+09:00 | 2 | check-audit-output PASS · check-review PASS · 검수 PASS (Major 0 · Minor 1) |
| prototype-builder | /build 라운드 16 (화면 이동 깜빡임 · Blender 축하 mo-45) | 2026-11-09T12:01:30+09:00 | 2026-11-09T12:18:13+09:00 | 17 | capture PASS 235장 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS |
| ux-auditor | /audit final 라운드 16 | 2026-11-09T12:18:14+09:00 | 2026-11-09T12:22:37+09:00 | 4 | check-audit-output PASS · check-review PASS · 검수 PASS (Major 0 · Minor 4) |
| prototype-builder | /build 라운드 17 (rv-112·113·114 · rv-104 가짜 값) | 2026-11-09T13:04:44+09:00 | 2026-11-09T13:14:26+09:00 | 10 | capture PASS 235장 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS |
| ux-auditor | /audit final 라운드 17 | 2026-11-09T13:14:26+09:00 | 2026-11-09T13:15:54+09:00 | 1 | check-audit-output PASS · check-review PASS · 검수 PASS (Major 0 · Minor 1) |
| rules-builder | /rules 라운드 18 탭 앱 바 제목 (§1 · seed-map tab-title 11) | 2026-11-09T13:34:41+09:00 | 2026-11-09T13:38:11+09:00 | 4 | check-rules PASS · 요소 1783→1794 |
| ux-writer | /write-copy 라운드 18 앱 바 제목 | 2026-11-09T13:34:41+09:00 | 2026-11-09T13:38:11+09:00 | 4 | lint-copy PASS · 키 추가 1 |
| prototype-builder | /build 라운드 18 (탭 앱 바 제목) | 2026-11-09T13:38:39+09:00 | 2026-11-09T13:48:09+09:00 | 10 | capture PASS 235장 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS |
| ux-auditor | /audit final 라운드 18 | 2026-11-09T13:48:09+09:00 | 2026-11-09T13:49:22+09:00 | 1 | check-audit-output PASS · check-review PASS · 검수 PASS (Major 0 · Minor 1) |
| rules-builder | /rules 라운드 19 옵션 칸 56→40 (§20.16) | 2026-11-09T13:53:09+09:00 | 2026-11-09T13:55:32+09:00 | 2 | check-rules PASS · 요소 1794→1794 |
| rules-builder | /rules 라운드 19 이어서 (residence compact · slot-tile 보류) | 2026-11-09T13:58:59+09:00 | 2026-11-09T14:00:38+09:00 | 2 | check-rules PASS · 요소 1794→1796 |
| prototype-builder | /build 라운드 19 (옵션 칸 compact 40) | 2026-11-09T14:01:25+09:00 | 2026-11-09T14:14:52+09:00 | 13 | capture PASS 235장 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS |
| ux-auditor | /audit final 라운드 19 | 2026-11-09T14:14:52+09:00 | 2026-11-09T14:16:42+09:00 | 2 | check-audit-output PASS · check-review PASS · 검수 PASS (Major 0 · Minor 1) |
| structure-builder | /structure 라운드 20 매칭 대기 UX | 2026-11-09T16:53:56+09:00 | 2026-11-09T16:55:13+09:00 | 1 | check-contract PASS 9/9 |
| rules-builder | /rules 라운드 20 매칭 대기 (§20.18 · seed-map) | 2026-11-09T16:56:00+09:00 | 2026-11-09T16:57:44+09:00 | 2 | check-rules PASS · 요소 1796→1824 |
| ux-writer | /write-copy 라운드 20 매칭 대기 | 2026-11-09T16:56:00+09:00 | 2026-11-09T16:57:44+09:00 | 2 | lint-copy PASS · 키 추가 · 136칸 |
| prototype-builder | /build 라운드 20 매칭 대기 UX | 2026-11-09T16:58:42+09:00 | 2026-11-09T17:10:55+09:00 | 12 | capture PASS 237장 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS |
| ux-auditor | /audit final 라운드 20 | 2026-11-09T17:10:55+09:00 | 2026-11-09T17:12:59+09:00 | 2 | check-audit-output PASS · check-review PASS · 검수 PASS (Major 0 · Minor 3) |
| ux-writer | /write-copy rv-116 | 2026-11-09T17:14:03+09:00 | 2026-11-09T17:15:48+09:00 | 2 | lint-copy PASS · 기존 값 변경 1 |
| rules-builder | /rules rv-115 (§20.18 묶음 카드) | 2026-11-09T17:14:03+09:00 | 2026-11-09T17:15:48+09:00 | 2 | check-rules PASS · 요소 1824→1826 |
| prototype-builder | /build rv-115 · rv-116 | 2026-11-09T17:40:43+09:00 | 2026-11-09T17:49:48+09:00 | 9 | capture PASS · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS |
| ux-auditor | /audit final 라운드 21 (rv-115·116) | 2026-11-09T17:49:48+09:00 | 2026-11-09T17:50:39+09:00 | 1 | check-audit-output PASS · check-review PASS · 검수 PASS (Major 0 · Minor 1) |
| structure-builder | /structure 구조 먼저 개정 (Q-09 가 값 · door-detail · 원슬라이딩) | 2026-11-13T10:29:29+09:00 | 2026-11-13T10:34:30+09:00 | 5 | check-contract PASS (9/9) |
| ux-auditor | /audit precheck 회차 27 (구조 먼저) | 2026-11-13T10:34:35+09:00 | 2026-11-13T10:38:36+09:00 | 4 | check-audit-output PASS · 검수 PASS (Critical 0 · Major 1 · Minor 8) |
| structure-builder | /structure pc-80~87 반영 | 2026-11-13T10:38:43+09:00 | 2026-11-13T10:39:50+09:00 | 1 | check-contract PASS (9/9) |
| ux-auditor | /audit precheck 회차 28 (재점검) | 2026-11-13T10:39:52+09:00 | 2026-11-13T10:41:40+09:00 | 2 | check-audit-output PASS · 검수 PASS (Major 0 · Minor 4 열림) |
| structure-builder | /structure pc-89 · pc-90 반영 | 2026-11-13T10:41:40+09:00 | 2026-11-13T10:42:17+09:00 | 1 | check-contract PASS |
| ux-writer | /write-copy 구조 먼저 개정 (병렬) | 2026-11-13T10:45:34+09:00 | 2026-11-13T10:56:25+09:00 | 11 | lint-copy PASS (6/6) |
| rules-builder | /rules 구조 먼저 개정 §24 (병렬) | 2026-11-13T10:45:34+09:00 | 2026-11-13T10:56:25+09:00 | 11 | check-rules PASS |
| prototype-builder | /build 구조 먼저 개정 (door-detail · 원슬라이딩 · 판정 함수) | 2026-11-13T10:58:20+09:00 | 2026-11-13T11:15:17+09:00 | 17 | capture PASS (283장) · lint-code-copy PASS · check-coverage PASS · lint-tokens FAIL(기존 예외) |
| ux-auditor | /audit final 라운드 42 (구조 먼저) | 2026-11-13T11:15:26+09:00 | 2026-11-13T11:20:47+09:00 | 5 | check-audit-output PASS · check-review FAIL (사용성·라이팅 3 · Major 2) |
| rules-builder | /rules rv-155·159·161·162·164 (병렬) | 2026-11-13T11:21:02+09:00 | 2026-11-13T11:23:59+09:00 | 3 | check-rules PASS |
| ux-writer | /write-copy rv-157·160·163 · 라벨 키 (병렬) | 2026-11-13T11:21:02+09:00 | 2026-11-13T11:23:59+09:00 | 3 | lint-copy PASS (6/6) |
| prototype-builder | /build fix r42 (rv-155·157·159~164) | 2026-11-13T11:29:41+09:00 | 2026-11-13T11:50:07+09:00 | 20 | capture PASS · lint-code-copy PASS · check-coverage PASS · lint-tokens FAIL(기존 예외) |
| ux-auditor | /audit final 라운드 43 (재검수) | 2026-11-13T11:50:07+09:00 | 2026-11-13T11:52:50+09:00 | 3 | check-audit-output PASS · check-review PASS (11/11) · 검수 PASS (Minor 2) |
| structure-builder | /structure 문 상세 보강 (정보 블록 · 열림 모션 · v9) | 2026-11-13T13:24:13+09:00 | 2026-11-13T13:25:06+09:00 | 1 | check-contract PASS |
| ux-auditor | /audit precheck 회차 29 (문 상세 보강) | 2026-11-13T13:25:14+09:00 | 2026-11-13T13:28:23+09:00 | 3 | check-audit-output PASS · 검수 PASS (Major 1 · Minor 9) |
| structure-builder | /structure pc-91~96 반영 | 2026-11-13T13:28:27+09:00 | 2026-11-13T13:29:21+09:00 | 1 | check-contract PASS |
| ux-auditor | /audit precheck 회차 30 (재점검) | 2026-11-13T13:29:25+09:00 | 2026-11-13T13:30:28+09:00 | 1 | check-audit-output PASS · 검수 PASS (미해결 Minor 5) |
| structure-builder | /structure pc-97 (순서 문구 정리) | 직접 호출 — 세션 기록으로 채움 | 2026-11-13T13:30:52+09:00 | — | check-contract PASS |
| ux-writer | /write-copy 문 상세 보강 (병렬) | 2026-11-13T13:31:39+09:00 | 2026-11-13T13:39:16+09:00 | 8 | lint-copy PASS (6/6) |
| rules-builder | /rules 문 상세 보강 §25 · DoorMotion (병렬) | 2026-11-13T13:31:39+09:00 | 2026-11-13T13:39:16+09:00 | 8 | check-rules PASS |
| prototype-builder | /build 문 상세 보강 (DoorMotion · 새 블록) | 2026-11-13T13:50:38+09:00 | 2026-11-13T14:07:32+09:00 | 17 | capture PASS (284장) · lint-code-copy PASS · check-coverage PASS · lint-tokens FAIL(기존 예외) |
| prototype-builder | /build 캡처 끝 프레임 · 열린 모습 문짝 중복 | 2026-11-13T14:07:46+09:00 | 2026-11-13T14:25:05+09:00 | 17 | capture PASS (284장) · lint-code-copy PASS · check-coverage PASS · lint-tokens FAIL(기존 예외) |
| structure-builder | /structure v10 (3D 아이콘 복귀 · 누르면 열림 · 사용자 피드백) | 2026-11-13T14:25:43+09:00 | 2026-11-13T14:27:19+09:00 | 2 | check-contract PASS |
| ux-auditor | /audit precheck 회차 31 (v10) | 2026-11-13T14:27:19+09:00 | 2026-11-13T14:29:27+09:00 | 2 | check-audit-output PASS · 검수 PASS (새 Minor 2) |
| structure-builder | /structure pc-98·99 | 직접 호출 — 세션 기록으로 채움 | 2026-11-13T14:30:05+09:00 | — | check-contract PASS |
| ux-writer | /write-copy v10 아이콘 안내 · 대체 글 (병렬) | 2026-11-13T14:31:01+09:00 | 2026-11-13T14:34:35+09:00 | 4 | lint-copy PASS (6/6) |
| rules-builder | /rules v10 §25 개정 · DoorTopView (병렬) | 2026-11-13T14:31:01+09:00 | 2026-11-13T14:34:35+09:00 | 4 | check-rules PASS |
| prototype-builder | /build v10 (3D 아이콘 토글 · DoorTopView · 전체 캡처 1회) | 2026-11-13T14:36:08+09:00 | 2026-11-13T14:48:23+09:00 | 12 | capture PASS (284장) · lint-code-copy PASS · check-coverage PASS · lint-tokens FAIL(기존 예외) |
| ux-auditor | /audit final 라운드 44 (문 상세 v10 · 범위 좁힘) | 2026-11-13T14:48:23+09:00 | 2026-11-13T14:51:29+09:00 | 3 | check-audit-output PASS · check-review PASS (11/11) · 검수 PASS (Minor 6) |
| structure-builder | /structure v11 (3D 위에서 본 그림 · 왼쪽 정렬 · 선 아이콘 · rv-170·171) | 직접 호출 — 세션 기록으로 채움 | 2026-11-13T14:57:29+09:00 | — | check-contract PASS |
| ux-auditor | /audit precheck 회차 32 (v11) | 2026-11-13T14:57:29+09:00 | 2026-11-13T14:59:00+09:00 | 2 | check-audit-output PASS · 검수 PASS (새 Minor 1) |
| structure-builder | /structure pc-100 (version 11) | 직접 호출 — 세션 기록으로 채움 | 2026-11-13T14:59:40+09:00 | — | check-contract PASS |
| ux-writer | /write-copy v11 위에서 본 그림 대체 글 (병렬) | 2026-11-13T15:03:33+09:00 | 2026-11-13T15:05:46+09:00 | 2 | lint-copy PASS (6/6) |
| rules-builder | /rules v11 §25.6·25.8 (3D 그림 · 정렬 · 선 아이콘) (병렬) | 2026-11-13T15:03:33+09:00 | 2026-11-13T15:05:46+09:00 | 2 | check-rules PASS |
| prototype-builder | /build v11 (3D 위에서 본 그림 · 선 아이콘 · rv-168·170·171 · 전체 캡처 1회) | 2026-11-13T15:06:42+09:00 | 2026-11-13T15:16:28+09:00 | 10 | capture PASS (284장) · lint-code-copy PASS · check-coverage PASS · lint-tokens FAIL(기존 예외) |
| ux-auditor | /audit final 라운드 45 (문 상세 v11 · 범위 좁힘) | 2026-11-13T15:16:28+09:00 | 2026-11-13T15:18:43+09:00 | 2 | check-audit-output PASS · check-review PASS (11/11) · 검수 PASS (Minor 4) |
| rules-builder | /rules §26 질문 그림 3D화 (옆벽 · 천장 · 폭 재는 법) | 2026-11-13T15:36:11+09:00 | 2026-11-13T15:37:46+09:00 | 2 | check-rules PASS |
| prototype-builder | /build r26 질문 그림 3D화 (전체 캡처 1회) | 2026-11-13T15:38:21+09:00 | 2026-11-13T15:49:09+09:00 | 11 | capture PASS · lint-code-copy PASS · check-coverage PASS · lint-tokens FAIL(기존 예외) |
| ux-auditor | /audit final 라운드 46 (질문 그림 3D화 · 범위 좁힘) | 2026-11-13T15:49:09+09:00 | 2026-11-13T15:51:29+09:00 | 2 | check-audit-output PASS · check-review FAIL (위계 3 · Major 1 rv-181) |
| rules-builder | /rules fix r46 (rv-181 작은 화면 그림 96 · rv-180) | 2026-11-13T15:52:57+09:00 | 2026-11-13T15:53:38+09:00 | 1 | check-rules PASS |
| prototype-builder | /build fix r46 (rv-180 · rv-181) | 2026-11-13T15:54:16+09:00 | 2026-11-13T16:03:41+09:00 | 9 | capture PASS · lint-code-copy PASS · check-coverage PASS · lint-tokens FAIL(기존 예외) |
| ux-auditor | /audit final 라운드 47 (재검수) | 2026-11-13T16:03:41+09:00 | 2026-11-13T16:04:44+09:00 | 1 | check-audit-output PASS · check-review PASS (11/11) · 검수 PASS (Minor 4) |
| structure-builder | /structure v12 (사례 더 보기 · 예시 2건 · case-list from-door) | 2026-11-13T16:29:27+09:00 | 2026-11-13T16:30:23+09:00 | 1 | check-contract PASS |
| ux-auditor | /audit precheck 회차 33 (v12) | 2026-11-13T16:30:23+09:00 | 2026-11-13T16:31:42+09:00 | 1 | check-audit-output PASS · 검수 PASS (새 Minor 1) |
| ux-writer | /write-copy v12 (사례 더 보기 · '{door} 상세로' · rv-179) (병렬) | 2026-11-13T16:32:32+09:00 | 2026-11-13T16:34:55+09:00 | 2 | lint-copy PASS (6/6) |
| rules-builder | /rules v12 §27 (더 보기 카드 · from-door · rv-178 라벨 열) (병렬) | 2026-11-13T16:32:32+09:00 | 2026-11-13T16:34:55+09:00 | 2 | check-rules PASS |
| prototype-builder | /build v12 (사례 더 보기 · from-door · 예시 2건 · rv-178·179) | 2026-11-13T16:35:42+09:00 | 2026-11-13T16:47:32+09:00 | 12 | capture PASS (288장) · lint-code-copy PASS · check-coverage PASS · lint-tokens FAIL(기존 예외) |
| ux-auditor | /audit final 라운드 48 (v12 · 범위 좁힘) | 2026-11-13T16:47:32+09:00 | 2026-11-13T16:49:52+09:00 | 2 | check-audit-output PASS · check-review PASS (11/11) · 검수 PASS (Minor 3) |
| structure-builder | /structure v13 (진행 표시 두 구간 · rv-182) | 2026-11-13T17:20:13+09:00 | 2026-11-13T17:21:06+09:00 | 1 | check-contract PASS |
| ux-auditor | /audit precheck 회차 34 (v13) | 2026-11-13T17:21:06+09:00 | 2026-11-13T17:23:12+09:00 | 2 | check-audit-output PASS · 검수 PASS (새 Minor 2) |
| structure-builder | /structure pc-102·103 | 직접 호출 — 세션 기록으로 채움 | 2026-11-13T17:23:44+09:00 | — | check-contract PASS |
| structure-builder | /structure 나가기(✕ · 확인 다이얼로그 · F21) | 2026-11-13T17:25:15+09:00 | 2026-11-13T17:26:08+09:00 | 1 | check-contract PASS |
| ux-auditor | /audit precheck 회차 35 (나가기) | 2026-11-13T17:26:08+09:00 | 2026-11-13T17:27:46+09:00 | 2 | check-audit-output PASS · 검수 PASS (Major 1 · Minor 2) |
| structure-builder | /structure pc-104·106 (재진입 규칙) | 직접 호출 — 세션 기록으로 채움 | 2026-11-13T17:28:22+09:00 | — | check-contract PASS |
| ux-auditor | /audit precheck 회차 36 (재점검) | 2026-11-13T17:28:22+09:00 | 2026-11-13T17:29:17+09:00 | 1 | check-audit-output PASS · 검수 PASS (미해결 Minor 7) |
| ux-writer | /write-copy v13 (실측 예약 진행 글자 · 나가기 문구) (병렬) | 2026-11-13T17:29:37+09:00 | 2026-11-13T17:32:46+09:00 | 3 | lint-copy PASS (6/6) · 끝 시각은 규칙 정정 뒤 함께 잼 |
| rules-builder | /rules v13 §28 + §28.2 정정 (병렬 뒤 1회 정정) | 2026-11-13T17:29:37+09:00 | 2026-11-13T17:32:46+09:00 | 3 | check-rules PASS |
| prototype-builder | /build v13 (진행 표시 두 구간 · 나가기 ✕ · from-door) | 2026-11-13T17:33:13+09:00 | 2026-11-13T17:43:37+09:00 | 10 | capture PASS (290장) · lint-code-copy PASS · check-coverage PASS · lint-tokens FAIL(기존 예외) |
| ux-auditor | /audit final 라운드 49 (v13 · 범위 좁힘) | 2026-11-13T17:43:37+09:00 | 2026-11-13T17:45:45+09:00 | 3 | check-audit-output PASS · check-review FAIL (사용성 3 · Major 1 rv-183) |
| prototype-builder | /build fix r49 (rv-183 ✕ 오른쪽 끝) | 2026-11-13T17:45:45+09:00 | 2026-11-13T17:54:24+09:00 | 9 | capture PASS · lint-code-copy PASS · check-coverage PASS · lint-tokens FAIL(기존 예외) |
| ux-auditor | /audit final 라운드 50 (재검수) | 2026-11-13T17:54:24+09:00 | 2026-11-13T17:55:20+09:00 | 2 | check-audit-output PASS · check-review PASS (11/11) · 검수 PASS (Minor 2) |
| ux-auditor | /audit final 라운드 51 (전체 시각 디테일) | 2026-11-16T09:22:37+09:00 | 2026-11-16T09:29:19+09:00 | 7 | check-audit-output PASS · check-review FAIL (위계 3 · 가독성 2 · Major 3) |
| rules-builder | /rules 시각 디테일 개정 §27 + V2 시안(door-detail · home) (병렬) | 2026-11-16T09:29:24+09:00 | 2026-11-16T09:39:25+09:00 | 10 | check-rules --draft PASS · 시안 캡처 36/36 |
| ux-writer | /write-copy 시각 개정 문장 나눔 · rv-165 (병렬) | 2026-11-16T09:29:24+09:00 | 2026-11-16T09:39:25+09:00 | 10 | lint-copy PASS (6/6) |
| ux-auditor | /audit preview V2 회차 1 | 2026-11-16T09:39:25+09:00 | 2026-11-16T09:41:46+09:00 | 2 | check-audit-output PASS · 시안 PASS (Minor 5) |
| rules-builder | /rules V2 Minor pv-63~67 (§29 번호 정리) | 직접 호출 — 세션 기록으로 채움 | 2026-11-16T09:43:56+09:00 | — | check-rules --draft PASS |
| ux-auditor | /audit preview V2 회차 2 | 2026-11-16T09:43:56+09:00 | 2026-11-16T09:45:04+09:00 | 1 | check-audit-output PASS · 시안 PASS |
| prototype-builder | /build fix r51 (§29 시각 개정 앱 전체 적용) | 2026-11-16T09:50:29+09:00 | 2026-11-16T10:11:52+09:00 | 21 | capture PASS (290장) · lint-code-copy PASS · check-coverage PASS · lint-tokens FAIL(기존 예외) |
| ux-auditor | /audit final 라운드 52 (§29 적용 재검수) | 2026-11-16T10:11:52+09:00 | 2026-11-16T10:16:44+09:00 | 5 | check-audit-output PASS · check-review FAIL (가독성 3 · Major 2 rv-186·187) |
| prototype-builder | /build fix r52 (rv-186 판단 문장 · rv-187 문장별 줄) | 2026-11-16T10:16:44+09:00 | 2026-11-16T10:26:35+09:00 | 10 | capture PASS (290장) · lint-code-copy PASS · check-coverage PASS · lint-tokens FAIL(기존 예외) |
| ux-auditor | /audit final 라운드 53 (재검수 · 3/3) | 2026-11-16T10:26:35+09:00 | 2026-11-16T10:28:50+09:00 | 2 | check-audit-output PASS · check-review FAIL (가독성 3 · Major 1 rv-194 · 라운드 상한 도달) |
| prototype-builder | /build fix r53 (rv-194 실측비 카드 넘침 · 사용자 허용 4라운드) | 2026-11-16T10:28:50+09:00 | 2026-11-16T10:52:14+09:00 | 23 | capture PASS (290장) · lint-code-copy PASS · check-coverage PASS · lint-tokens FAIL(기존 예외) · 사용자 선택 대기 시간 포함 |
| ux-auditor | /audit final 라운드 54 (재검수 · 사용자 허용 4라운드) | 2026-11-16T10:52:14+09:00 | 2026-11-16T10:53:05+09:00 | 1 | check-audit-output PASS · check-review PASS (11/11) · 검수 PASS (Minor 2) |

## 수정 라운드 회고 (2026-11-10 · G5 14:41:01 · 온보딩 A안 + 로그인 시작 브랜딩)
- 범위: 온보딩(3장) 면 정리 · 세로 균형 · 위계 / 로그인 시작 흰 한 면 · 로고 96 · 진녹 원 · ® 숨김(로그인만) · 브랜드 색 토큰 대입
- 흐름: /rules → /audit preview(회차 3 PASS) → G3 → /build → (같은 라운드에 로그인 추가) /rules → /audit preview(회차 4 PASS) → G3 → /build → /audit final(라운드 22 PASS) → G5
- 게이트 첫 통과: check-rules --draft 2/2 · audit preview 2/2 · audit final 1/1 · capture 2/2
- 재작업: 0회 (FAIL 없음)
- 남은 것: pv-44 · pv-45 · rv-104 (Minor) / lint-tokens FAIL — 스크립트가 stack.json brandFile·projectVars 를 읽지 않음(하네스 개선 후보) / stack.json 의 폐기된 --op-brand-* 6개 정리 / ® 없는 로고 파일 받아 스플래시·앱 바와 표기 통일
- 하네스 메모: 시안 검수 캡처가 화면당 기본 상태 1장뿐이라 error 상태를 P5 에서야 확인함 — preview 캡처에 핵심 상태 추가 검토

## 수정 라운드 회고 (2026-11-10 · G5 16:52:14 · 시공 사례 목록)
- 범위: 새 화면 case-list(도어 종류 필터 · 6상태 · 사례 상세 시트) · home [전체 보기] · measure-request door-picked [이 문 사례 보기 ›] · my-orders empty → case-list · from=measure 진입 맥락 유지
- 흐름: /structure → precheck 회차 21(PASS · Major 1) → /structure → precheck 22 PASS → G2 → /rules · /write-copy → preview 회차 1 FAIL → /rules → 회차 2 PASS → G3 → /build → final 23 FAIL(rv-117 사진 중복) → /rules(rv-120 ›) → preview 회차 3 PASS → G3 → /build → final 24 FAIL(rv-121 금지 사진 재사용) → /build → final 25 PASS → G5
- 게이트 첫 통과: check-contract 1/1 · precheck 1/2(Major 남음) · preview 1/3 · final 1/3 · capture 3/3
- 재작업: preview FAIL 1회 · final FAIL 2회 (둘 다 목업 사진 데이터)
- 남은 것: rv-118(visual-spec · seed-map 문서) · rv-119(flows F18 1 문구) · rv-104(고객센터 값) · pv-44 · pv-45 / 열린 질문: 예시 노출 종료 기준 · 전체 0건 · 0건 종류에서 [이 문 사례 보기] 숨김 여부
- 하네스 메모: 빌더 자체 확인("사진이 맞다")이 사실과 달랐던 사례(rv-121) — 사진 교체 시 원본 열람 + 금지 목록 대조를 빌더 지시에 명시하자 한 번에 해소. 사진 · 데이터 교체 fix 는 기본 지시에 넣을 후보.

## 수정 라운드 회고 (2026-11-10 · G5 17:37:29 · 브랜드 색 주황/그린)
- 범위: 메인(포인트) 주황 #F57231 → 버튼 · 글자용 #C8501A · #A8410F · #A8430F, 서브 그린 #51B95E (+ #2A7F3A · #1F6A2E · #3B9A4A), 1:2:7. brand.css 16값 · SEED Checkbox/Radio/Switch 안쪽 그린 · 진녹 직접값 0건
- 흐름: /rules → preview 회차 1 FAIL(pv-54 SEED 부품 안쪽 주황) → /rules → 회차 2 PASS → /rules(registry 정리) → G3 → /build → final 26 PASS(첫 통과) → G5
- 게이트 첫 통과: preview 1/2 · final 1/1 · capture 2/2
- 재작업: preview FAIL 1회
- 남은 것: rv-123(critical 빨강 ↔ 주황 구분 · 빨강 버튼 대비 3.76) · rv-124(별 색 금/주황 두 가지) · rv-125(§20.21 표 Switch 값 · §20.2 표기) · rv-118 · rv-119 · rv-104 · pv-44 · pv-45 · pv-52(닫을 수 있음) / 다음 라운드: 3D 그래픽 재렌더 · 로고 · 첫인상(splash · login 에 주황 없음)
- 하네스 메모: 첫 /rules 보고에 '일반 에이전트 실행' 표기가 섞임 — 편집 범위는 지켜졌으나 실행 방식 표기 확인 필요. 서브에이전트 보고 언어가 영어 · 일본어로 섞여 옴 — 코디네이터가 한국어로 옮겨 전달.

## 수정 라운드 회고 (2026-11-11 · G5 · 정리 라운드)
- 범위: rv-123 위험 빨강 #BE123C(흰 글자 6.29:1, 주황/빨강 채움 공존 금지) · rv-124 별 금색 fg-warning 한 색 · rv-125 · rv-119 · pv-52 · pv-55~60 문서 정리
- 흐름: /structure(rv-119) ∥ /rules → precheck 23 PASS · preview 회차 1 PASS → G2 → /rules(문서) → G3 → /build → final 27 PASS → G5
- 게이트 첫 통과: precheck 1/1 · preview 1/1 · final 1/1
- 재작업: 0회
- 남은 것: rv-118(visual-spec stateNotes.door-picked 한 줄) · rv-104(고객센터 값) · pv-44 · pv-45 / 다음: 3D 재렌더 · 로고
- 하네스 메모: final 검수 에이전트가 약 14.8시간 걸림(17:59 → 08:47, 중간 멈춤 추정) — 15분 넘으면 사용자에게 알리고 중단 · 재실행. 사용자 요청: 속도 개선(라운드 묶기 · 검수 범위 좁히기 · 병렬), 배포는 매번 확인.

## 수정 라운드 회고 (2026-11-11 · G5 · 브랜드 마무리)
- 범위: 'opk Master' 로고(사용자 원본 SVG — splash 160 · login 128 · 앱 바 32) · 3D 65장 자동 그린 변환(convert-3d-green.py, 백업 app-v2) · 첫인상 4장 Codex 재생성(주황 포인트 한 물체씩, 코디네이터가 Codex CLI 로 생성 · login-hero 1회 재생성으로 슬라이딩 문 교정) · pv-44 · pv-45 · rv-118
- 흐름: /rules → preview 회차 1 PASS ∥ /write-copy(로고 alt) → Codex 생성 → G3 → /build → final 28 PASS → G5
- 게이트 첫 통과: preview 1/1 · final 1/1 · capture 1/1
- 재작업: 0회 (이미지 1장 재생성)
- 시간: final 검수 4분(검수 범위를 바뀐 화면 + 자동 점검으로 좁힘 — 지난 라운드 14.8시간 대비)
- 남은 것: rv-126(진녹 잔재 아이콘 4장 — issue-received · masked-call · my-deposit · status/issue) · rv-104(고객센터 값) / 사고: /rules 중 캡처 스크립트 --help 로 앱 캡처 폴더 삭제 → 재캡처 복구

## 수정 라운드 회고 (2026-11-11 · G5 · 3D 아이콘 정리)
- 범위: §20.23 아이콘 색 규칙 신설 · 15장 Codex 재생성(v6 · v7 — 코디네이터가 Codex CLI 로 생성 · 투명 · 256 규격) — 노랑 · 금 · 파랑 · 갈색 · 주황 · 진녹 잔재 정리
- 흐름: Codex 생성 ∥ /rules → G3 → /build → final 29 FAIL(rv-127 issue-received 노랑) → Codex 재생성 → /build → final 30 PASS → G5
- 게이트 첫 통과: final 1/2
- 재작업: final FAIL 1회 (이미지 1장)
- 시간: final 검수 4분 · 1분 (범위 좁힌 지시)
- 남은 것: rv-128(범위 밖 아이콘 7장 노랑·금 — 추천: 3장 재생성 · 4장 예외) · rv-129(--skip 목록 규칙 문서) · rv-104(고객센터 값)

## 수정 라운드 회고 (2026-11-11 · G5 · 아이콘 마무리)
- 범위: v8 3장 Codex 재생성(status/visit · out-of-area-green · withdraw-wave) · §20.23.1 표현상 예외 4장 · §20.22.3 --skip 21장 (rv-128 · rv-129 해소)
- 흐름: Codex 생성 → /rules(문서) → G3 → /build → final 31 PASS → G5
- 게이트 첫 통과: final 1/1 · 재작업 0회 · final 검수 1분
- 남은 것: rv-104(고객센터 실제 값 — 사용자 결정 대기)

## 수정 라운드 회고 (2026-11-11 · G5 · 아이콘 마지막 정리)
- 범위: place-entrance-living v9 Codex 재생성(크림 신발장 · 흰 신발 + 그린) · 앱 미사용 status/out-of-area.png 삭제(원본 백업 유지) · --skip 22장
- 흐름: Codex 생성 → /rules(문서) → G3 → /build → final 32 PASS → G5 · 재작업 0회 · final 검수 2분
- 남은 것: rv-104(고객센터 실제 값) / 참고: 앱 미사용 옛 폴더 public/assets/3d-blender/ 정리 여부

## 수정 라운드 회고 (2026-11-11 · G5 · 고객 관점 기획 반영)
- 범위: 기획 검토(design/06-planning-review) 고객 테스트 전 필수 25건 · 프로토타입 적용 정책(policy-applied.md) · 새 필수 상태 8 · 겹침 +16 · 문구 +240 · 목업 데이터 정리
- 흐름: 기획 검토(일반 에이전트 3 병렬) → /structure → precheck 24(Major 2) → /structure → precheck 25 → /structure(pc-78) → G2 → /rules ∥ /write-copy → /write-copy(P-04 정합) ∥ preview 1 PASS → G3 → /build → final 33 FAIL(Major 5) → /build → structure·build 반송(열기 단계) → G2 → final 34 PASS → G5
- 게이트 첫 통과: precheck 1/2 · preview 1/1 · final 1/2 · capture 2/3
- 재작업: precheck 1 · final 1 · capture 1(겹침 열기 단계 누락)
- 남은 것(Minor 7): rv-140 · rv-143(rules) · rv-141 · rv-146 · rv-147(문구 키) · rv-142 · rv-144 / 출시 전 정책: policy-to-decide.md
- 사고: preview 검수가 history 파일을 덮어씀 → git 에서 복원 / 일반 에이전트 실행 표기 1회(structure — 편집 범위 안)

## 수정 라운드 회고 (2026-11-11 · G5 · 고객 테스트 전 마무리)
- 범위: Minor 7건(rv-140~147) · A-05 서비스 지역 · B-18 기사님께 물어보기 · B-20 옵션 차액 · 시각 표기 키 · pv-62 보완 / 병행: 고객 테스트 준비 문서 design/07-user-test (일반 에이전트)
- 흐름: /structure → precheck 26 PASS → /structure(pc-79) → G2 → /rules ∥ /write-copy → preview 1 PASS → /rules(pv-62) → G3 → /build → final 35 PASS → G5
- 게이트 첫 통과: precheck 1/1 · preview 1/1 · final 1/1 · capture 1/1 · 재작업 0
- 남은 것(Minor 4): rv-144 · rv-148 · rv-149 · rv-150

## 수정 라운드 회고 (2026-11-11 · G5 · Minor 정리)
- 범위: rv-144 줄바꿈 · rv-148 마이너스 차액 · rv-149 준비 카드 2단 · rv-150 캡션 블록 안으로 (§22.2 여백 규칙 코드에 맞춤)
- 흐름: /rules ∥ /write-copy → G3 → /build → final 36 PASS → G5 · 재작업 0 · 검수 2분
- 결과: 6개 차원 모두 5점 · 미해결 0
- 메모: 360 폭은 measure 범위 밖(design/config.json viewports 에 mobile 만) — 필요하면 360 viewport 추가

## 수정 라운드 회고 (2026-11-12 · G5 · 작은 화면 대응)
- 범위: 360×640 참고 검수(게이트 밖, viewport-360.md) → §23 작은 화면 규칙(높이 640 이하) · my 라벨 nowrap(전 폭) · 완료 확인 sticky + 한 줄 요약(C-08 위험 완화) · rv-151 비활성 결제 버튼 금액 표기
- 흐름: 360 스윕(코디네이터 Playwright) → 참고 검수 → /rules ∥ /write-copy → /rules(§23.8 보완) → G3 → /build → final 37 FAIL(rv-151 — 이전부터 있던 결함) → /build → final 38 PASS → G5
- 게이트 첫 통과: final 1/2 · capture 2/2
- 남은 것(추적 메모, 게이트 밖): 360×640 step-width 둘째 선택지 · quote-checkout wallet-insufficient 부족 금액 줄 가림
- 하네스 메모: 정식 측정은 config viewports 의 mobile(390)만 — 360 은 임시 스윕으로 보완함

## 수정 라운드 회고 (2026-11-12 · G5 · 코드 리뷰 1단계 버그 수정)
- 범위: 코드 리뷰(design/08-code-review, 일반 에이전트 4 병렬 · 91건) 의 🔴 18개 주제 — 결제 중복 · 환불 표시 일치 · 24시간 마감/환불 계산 단일화 · 한국 시간 · 채팅 IME · 후기/재방문 중복 · 사진/번호 유지 · 오류 안내 · R4-01 글자색 / 안전망: react-hooks lint · vitest 26
- 흐름: 코드 리뷰 → /write-copy(오류 · 환불 키 50) → G3 → /build → final 39 FAIL(rv-152 — sed 이스케이프 누락 회귀) → /build → final 40 PASS → G5
- 재작업: 1 (sed 로 고친 정규식 역슬래시 누락) — 교훈: 코드 수정은 편집 도구로
- 남은 것: rv-153 · rv-154(문구 키) · 코드 리뷰 🟠 구조 정리(order-detail 분해 · 공용화 · CSS @layer 통합) · 서버 연결 준비 / 기획 질문: 부분 환불 합계 3만 원 차이 표기 · 보상금 계좌 신청 시 지갑 환불금 합산 안내

## 수정 라운드 회고 (2026-11-12 · G5 · 환불·보상 표시 보완)
- 범위: R-01 부분 환불 실측비 차감 안내 · R-02 보상금 계좌 신청 시 지갑 환불금 합산 안내 · rv-153 알림 꺼짐 안내 · rv-154 프로필 상세 주소 칸
- 흐름: 정책 기록(policy-applied R-01 · R-02) → /write-copy(신규 키 30) → G3 → /build → final 41 PASS → G5 · 재작업 0
- 결과: 6개 차원 모두 5점 · 미해결 0

## 수정 라운드 회고 (2026-11-13 · G5 · 구조 먼저 개정)
- 범위: 내부 피드백 "설치 공간 → 구조 → 중문 종류" 반영 — 진입 A(구조 먼저) · 진입 B(door-detail 신설 → 설치 가능 결과) · 옆벽 · 천장 · 벽 공사 질문 · 추천/어려운 문 · 원슬라이딩 추가(10종) · 3·4연동 · 히든(행거) 표기 · 판정 함수 doorFit.ts (Q-09 가 값)
- 흐름: /structure → precheck 27 (Major 1) → /structure → precheck 28 PASS → /structure(문장) → G2 → /write-copy ∥ /rules → G3 → /build → final 42 FAIL (Major 2: 회색 타일 = 바탕색 · 대안 이유 키 없음) → /rules ∥ /write-copy → G3 → /build → final 43 PASS → G5
- 게이트 첫 통과: precheck ✗ (27) · final ✗ (42) · 재작업 2회
- 배운 점: ① 규칙의 면 토큰(bg-neutral-weak)이 실제 바탕색과 같아 '회색 = 비활성'으로 읽힘 — 토큰 이름이 아니라 측정값으로 대비를 정해야 함 ② ux-writer · rules-builder 병렬 실행 시 서로 필요한 키 이름을 프롬프트에서 미리 맞추면 반송이 줄어듦(2차에서 적용, 반송 0)
- 남은 것: Minor rv-165(견적 안내 줄바꿈) · rv-167(내 주문 · 품질보증금 도어 별칭 표기) · Q-09 가 값 확인 · 1분 안 예상 가격(pc-88) 고객 테스트에서 측정

## 수정 라운드 회고 (2026-11-13 · G5 15:27:20 · 문 상세 보강)
- 범위: 문 상세에 브랜드 사이트(스테이징) 정보 블록 · 열림 표현 · 설치 조건 그림 · 선 아이콘. 근거 door-catalog-site.md (Q-10 임시 원문)
- 흐름: v9 2D 모션(G2 → G3 → /build ×2) → 사용자 피드백 "도면이 투박" → v10 3D 아이콘 누르면 열림(G2 → G3 → /build → final 44 PASS) → 사용자 피드백 "왼쪽 정렬 · 위에서 본 그림 3D · 선 아이콘" → v11(G2 → G3 → /build → final 45 PASS) → G5
- 게이트 첫 통과: precheck 5/5(지적은 승인 전 문서 정리) · check-rules 3/3 · lint-copy 3/3 · audit final 2/2 · capture 4/4
- 재작업: 방향 2회(사용자 시각 피드백) · 캡처 1회(재생 시작 프레임이 찍힘 → 캡처 모드 끝 프레임)
- 배운 점: (1) 움직임 표현은 2D 도면보다 앱의 3D 아이콘 그림체로 이어야 첫 반응이 좋다 — 시안 단계에서 그림체를 먼저 보여 줄 것. (2) 전체 캡처(284장)가 /build 시간의 대부분 → 고치는 동안 바뀐 화면만 찍고 전체 캡처는 1회로 17분 → 10~12분. (3) 하네스 capture 에 범위 옵션이 있으면 더 줄일 수 있음(하네스 개선 후보)
- 남은 것: Minor rv-178('열릴 자리' 두 줄) · rv-179(그림 이름표 시점) · rv-165 · rv-167 / Q-10 사이트 원문 확정 · 원슬라이딩 문구 확인 / 3D 그림은 생성 이미지(가)

## 수정 라운드 회고 (2026-11-13 · G5 · 질문 그림 3D화)
- 범위: 가격 알아보기 폭 재는 법 · 옆벽 3 · 천장 3 그림을 2D SVG → 3D 일러스트(Codex 생성 7장), 답 칸 그림 72 → 96
- 흐름: 그림 생성(코디네이터) → /rules §26 → G3 → /build → final 46 FAIL(rv-181 360×640 첫 선택지 가림) → 👤 '작은 화면만 그림 축소' 선택 → /rules → G3 → /build → final 47 PASS → G5. 구조 변화 없어 G2 생략
- 게이트 첫 통과: check-rules 2/2 · audit final 1/2 · capture 2/2
- 재작업: 1회 (작은 화면 세로 공간 — 그림을 키우면 360×640 첫 화면 계산을 하단 고정 바까지 넣어 재야 함. 빌더 첫 측정은 바를 빼고 셈)
- 배운 점: measure.mjs 가 config 화면 크기만 재서 360×640 은 별도 스크립트가 필요했다(하네스 개선 후보)

## 수정 라운드 회고 (2026-11-13 · G5 · 문 상세 사례 노출 v12)
- 범위: 사례 4개 이상이면 3장 + '사례 더 보기' → case-list from-door · 피벗/양개 예시 사례 · '{door} 상세로' 뒤로가기 · rv-178 라벨 열 96 · rv-179 이름표 '열 때 필요한 자리'
- 흐름: /structure → precheck 33 PASS → G2 → /write-copy ∥ /rules → G3 → /build → final 48 PASS → G5 (재작업 0)
- 게이트 첫 통과: check-contract 1/1 · precheck 1/1 · check-rules 1/1 · lint-copy 1/1 · audit final 1/1
- 배운 점: 전체 길이 캡처는 가로 목록 밖 카드를 못 찍는다 — 검수가 개발 서버를 직접 열어 확인함. 승계 판정 + 바뀐 칸만 보는 좁은 검수로 라운드가 약 20분에 끝남
- 남은 것: Minor rv-182('{door} 상세로' 줄임표) · rv-165 · rv-167

## 수정 라운드 회고 (2026-11-13 · G5 · 진행 표시 두 구간 + 나가기)
- 범위: 진행 표시를 가격 알아보기 6단계 / 실측 예약 3단계로 분리 · 예상 가격 막대 없음 · 앱 바 ✕ 나가기 + 확인 다이얼로그 · 재진입 이어하기 · case-list from-door 제목 숨김(rv-182)
- 흐름: /structure → precheck 34 → (사용자 추가 요청: 홈으로 나가기) /structure → precheck 35(Major pc-104 약속-동작 불일치) → /structure → precheck 36 PASS → G2 → /write-copy ∥ /rules(+정정 1회) → G3 → /build → final 49 FAIL(rv-183 ✕ 위치) → /build → final 50 PASS → G5
- 게이트 첫 통과: precheck 2/3 · check-rules 1/1 · lint-copy 1/1 · audit final 1/2
- 재작업: 3회 (pc-104 재진입 규칙 · §28.2 ✕ 적용 범위 정정 · rv-183 CSS 우선순위)
- 배운 점: (1) 문구가 약속하는 동작(이어서 할 수 있어요)은 계약에 재진입 규칙으로 함께 적어야 함. (2) 병렬 rules 가 '막대 있는 상태'로 범위를 좁혀 계약과 어긋남 — 적용 범위는 상태 id 목록으로 넘기면 안전. (3) SEED 버튼 스타일 선택자 우선순위로 정렬이 무시됨 — 빌더 자체 확인에 위치 measure 포함 필요

## 수정 라운드 회고 (2026-11-16 · G5 · 시각 디테일 개정 §29)
- 범위: 사용자 '엉성해 보임' → 전체 시각 검수(패턴 P1~P8) → 규칙 §29 · V2 시안(door-detail · home) → 앱 전체 적용
- 흐름: final 51(전체 시각 검수 FAIL) → /rules ∥ /write-copy → preview V2 회차 1 PASS(Minor 5) → /rules → 회차 2 PASS → G3 → /build → final 52 FAIL(rv-186·187 일부 화면 누락) → /build → final 53 FAIL(rv-194 글자 키움 → 카드 max-height 넘침) → 👤 '한 라운드 더' → /build → final 54 PASS → G5
- 점수 변화: 위계 3→4 · 가독성 2→4
- 재작업: 수정 라운드 4회(1회는 사용자 허용 초과)
- 배운 점: (1) 패턴 단위 검수 → 규칙 개정 → 시안 2장 → 전체 적용 순서가 방향 재작업을 막음. (2) 같은 부품을 화면별로 고치면 누락(rv-186) — 빌더에 원인 부품 이름을 넘겨야 함. (3) 글자 크기를 올리는 변경은 고정 높이(max-height) 부품 점검을 같이 해야 함(rv-194)
- 남은 것: Minor rv-192(두 어절 꼬리 줄) · rv-193(단계 칸 최소 폭 규칙값) · lint-tokens brand.css 예외 처리 방침
| ui-visual-reviewer ×7 | 시각 QA 최신판(ac6a4d8) 7묶음 검수 (동시 배정) | 2026-11-24T15:07:40+09:00 | 2026-11-24T15:27:37+09:00 (마지막 A 수신 · 나머지는 그 이전, 개별 미측정) | 20 | 예전 지적 ≈40 그대로 · 7 해결 → findings 67건 (필수 6 · 권장 56 · 확인 5) |
| rules-builder | /rules 시각 QA 최신판 설계 반영 (LQ-004·012·014·017·023·029·038·039·056 + 결정 063·064·065~067) | 2026-11-24T15:30:13+09:00 | 2026-11-24T15:34:40+09:00 | 4 | check-rules --draft PASS · seed-map 요소 2512→2512 · design-rules status draft |
| ux-writer | /write-copy 시각 QA 최신판 (LQ-014·041·048·053·056·059) | 2026-11-24T15:34:40+09:00 | 2026-11-24T15:37:46+09:00 | 3 | lint-copy PASS · 키 추가 11 · 삭제 4 · 기존 값 변경 |
| prototype-builder | /build 시각 QA 최신판 62건 (LQ-001~062 · 064) | 2026-11-24T15:38:43+09:00 | 2026-11-24T16:23:01+09:00 | 44 | capture PASS · lint-code-copy PASS · check-coverage PASS · lint-tokens FAIL(brand.css 직접 색값 — ac6a4d8 커밋 상태부터 FAIL, 이번 변경 0건) |
| ui-visual-reviewer ×7 | 시각 QA 최신판 after 재검수 (동시 배정) | 2026-11-24T16:43:10+09:00 | ≤ 2026-11-24T17:01:46+09:00 (마지막 C1 수신 직후 미측정 — 다음 측정 시각 이전) | ≤ 18 | 해결 58/62 · 부분 3 · 악화 1(LQ-054) · 새 문제 10 → R2 12건 |
| ux-writer | /write-copy 시각 QA 최신판 R2-02 (0원 확인창 금액 줄 + 이유 줄) | 2026-11-24T17:15:27+09:00 | 2026-11-24T17:16:08+09:00 | 1 | lint-copy PASS · 기존 값 변경 4 · 키 추가 1 |
| prototype-builder | /build 시각 QA 최신판 2차 소수정 R2-01~12 | 2026-11-24T17:17:24+09:00 | 2026-11-24T17:31:48+09:00 | 14 | capture PASS · lint-code-copy PASS · check-coverage PASS · lint-tokens FAIL(기존 brand.css) |
| ux-auditor | /audit final 라운드 55 (시각 QA 최신판 반영 뒤, R2 확인과 병렬) | 2026-11-24T17:31:48+09:00 | 2026-11-24T17:40:42+09:00 | 9 | check-audit-output PASS · check-review PASS · 검수 PASS (Major 0 · Minor 2 rv-192·193 범위 밖) |
| ui-visual-reviewer | 시각 QA 최신판 R2 확인 검수 (최종 검수와 병렬) | 2026-11-24T17:31:48+09:00 | ≤ 2026-11-24T17:46:04+09:00 | ≤ 14 | R2 12/12 해결 · 새 문제 0 · 범위 밖 1(로딩 문구 2화면) |

## 시각 디테일 QA — 최신판(ac6a4d8) 라운드 요약 (2026-11-24)

상세: `design/05-review/visual-qa-2026-11-24-latest/` (findings 67건 · compare · reports · reports-after). 앞선 예전판(053da05) 라운드는 실수로 옛 코드에서 진행 — 브랜치 visual-qa-2026-11-24 에 기록만 남김.

| 단계 | 걸린 시간(분) | 재작업 | 게이트 첫 통과 |
|---|---|---|---|
| 7묶음 검수 | 20 | — | — |
| 설계 → 문구 → G3 → 코드 62건 | 53 | — | check-rules · lint-copy · lint-code-copy · check-coverage · capture 첫 통과 / lint-tokens FAIL(원래부터) |
| after 재검수 7묶음 | ≤18 | 2차 소수정 1회 (새 문제 10 · 부분 3 · 악화 1) | — |
| 2차 소수정 (문구 → G3 → 코드) | 16 | — | 첫 통과 |
| 최종 검수 + R2 확인 (병렬) | 9 | — | check-review 첫 통과 (라운드 55 PASS) |

- 결과: 고침 62/62 해결 · G3 ×2 · G5 1회 · 배포 1회(rollback 뒤라 promote 필요).
- 하네스 고칠 거리: capture.mjs 진입 · 겹침 애니메이션 종료 대기 없음(최종 검수에서 약 20장 흐림) · 360 폭 측정 도구(measure 는 config 크기만) · 사용자 피드백 「속도」 → 병렬 배정 · 바뀐 화면만 재촬영으로 2차부터 단축.
- 예전판 라운드 교훈 중 반복된 것: my 로딩 맨 아래 카드 아이콘 칸 (지시에 넣었는데도 1차에 재발 → 2차에서 실측 지시로 해결).
