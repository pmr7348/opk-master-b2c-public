# 서비스 소개 영상 — OPK MASTER 소비자 앱

> 고객용 홍보 · 세로(9:16) 인스타 릴스 · 유튜브 쇼츠용 · 1분 이내 · 자막 중심
> 영상과 관련된 파일은 모두 이 폴더에 둡니다.

| 폴더 | 내용 | 상태 |
|---|---|---|
| [01-plan/](01-plan/plan.md) | 기획서 — 목적 · 볼 사람 · 핵심 메시지 · 규격 | 초안 (확인 필요) |
| [02-storyboard/](02-storyboard/storyboard.md) | 스토리보드 — 장면별 시간 · 화면 · 자막 | 초안 (확인 필요) |
| [03-style-guide/](03-style-guide/style-guide.md) | 영상 스타일 가이드 — 색 · 글자 · 자막 · 전환 규칙 | 초안 (확인 필요) |
| [04-production/](04-production/) | 제작 소스 — `index.html`(영상 본체 · 브라우저로 열면 미리 보기) · `shots.mjs`(앱 화면 다시 찍기) · `render.mjs`(mp4 로 뽑기) | 시안 v1 |
| [05-output/](05-output/) | **완성 영상 파일(mp4)** — `opk-master-intro-v1.mp4` (1080×1920 · 58초 · 무음) | 시안 v1 (확인 필요) |

## 진행 순서
1. 기획서 · 스토리보드 · 스타일 가이드 ✅
2. 전체 시안 v1 제작 ✅ (2026-11-13)
3. 검토 · 수정 ← **지금 여기**
4. 음악 넣기 (음원을 받으면)
5. 최종 출력 → `05-output/`

## 다시 만드는 법
```
cd video/04-production
node shots.mjs            # 앱 화면이 바뀌었을 때만 (개발 서버 켜진 상태)
node render.mjs --name v2 # → ../05-output/opk-master-intro-v2.mp4
```
자막 · 시간 · 화면 순서는 `index.html` 안의 `CAPS` · `CUES` · `TAPS` 표에서 고칩니다.
