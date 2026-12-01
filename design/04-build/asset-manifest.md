# 소스 매니페스트 (2026-11-05)

원칙: 같은 소스를 여러 화면에 돌려 쓰지 않는다. 화면과 상태마다 기획 의도에 맞는 소스를 쓴다. 원본은 `assets-source/`에 두고, 앱에는 아래 최적화본만 넣는다.

## 3D 도어 종류 아이콘 (Blender, 256px PNG 투명)
`public/assets/3d-blender/door-types/` — design-rules §14를 따른다.

## 3D 상태 아이콘 (Blender, 256px PNG 투명) — 주문 상태 머리글 `status-icon`
`public/assets/3d-blender/status-icons/`
| 파일 | 쓰는 상태 |
|---|---|
| finding.png | order-detail.default (기사 찾는 중) |
| payment.png | order-detail.payment-pending · measure-payment 머리글 |
| calendar.png | order-detail.measure-scheduled · schedule-confirmed |
| measuring.png | order-detail.measuring |
| quote.png | order-detail.quote-ready · quote-checkout 머리글 |
| production.png | order-detail.production |
| install.png | order-detail.in-progress |
| confirm.png | order-detail.confirm-pending · completion-review 머리글 |
| done.png | order-detail.done · 후기 등록 완료 |
| issue.png | order-detail.issue-reported · unassigned-24h · closed · 오류·만료·지역 밖 화면 |

## 3D 보조 아이콘 2차 (Blender, 같은 폴더 `public/assets/3d-blender/status-icons/`)
| 파일 | 쓰는 곳 |
|---|---|
| place-entrance-living · place-living-kitchen · place-dressroom · place-other | measure-request '설치할 곳' 선택 타일 (common.option.place.*) |
| existing-yes · existing-no | measure-request '기존 문' 선택 타일 |
| visit · recommend (+ 기존 quote) | measure-payment '실측비에 포함된 것' 3줄 — 항목마다 다른 아이콘 |
| out-of-area | measure-request.out-of-area |
| expired | quote-checkout.expired · order-detail.unassigned-24h |
| network-error | 모든 화면의 error 상태 |
| pay-fail | measure-payment.error · quote-checkout.pay-error |
| celebrate | order-detail.done · 후기 등록 완료 |
| sms | 가입 시트 문자 인증 단계 머리 |
→ 이전 표의 issue.png 는 이제 order-detail.issue-reported · closed 에만 쓴다 (오류·만료·지역 밖·결제 실패는 위 전용 아이콘으로).

## 사진 (webp, 장당 5~31KB)
| 경로 | 쓰는 곳 |
|---|---|
| `public/assets/photo/door-types/{perfect-sliding,two-sliding,bi-parting-sliding,pocket,hanger,pivot,swing}.webp` | 견적 '추천 제품' 썸네일, 의뢰 내용 도어 종류 (선택한 종류의 사진). folding은 사진이 없어 3D 아이콘을 쓴다 |
| `public/assets/photo/options/frame-{black,silver}--glass-{clear,bronze,satin}.webp` | 견적 옵션 선택 시 미리보기 (선택한 프레임×유리 조합). UI 프레임 색 '화이트·샴페인 골드'는 원본이 없어 silver로 대체 표시 |
| `public/assets/photo-gpt/site-{entrance,hall,kitchen,living}.webp` | 고객이 올린 현장 사진 (시공 전). 주문마다 다른 조합을 쓴다 |
| `public/assets/photo/installed/installed-{dining,hall,laundry,entrance,kitchen,living,bright,wide}.webp` | 시공 후 사진 (completion-review 전·후 비교의 '후', done 상태) — 주문·상태마다 다른 사진 |
| `public/assets/photo/door-types/{two-sliding,perfect-sliding,swing,pocket,pivot}-2.webp` | 같은 도어 종류의 두 번째 사진 — 의뢰 내용 썸네일과 견적 추천 제품이 같은 사진을 쓰지 않게 나눠 쓴다 |

## 시공 전·후 같은 공간 짝 (실사 — Codex 이미지 생성, '후 생성 → 문만 지우는 편집'으로 같은 공간, 800×600 webp) — 2026-11-05 라운드 2 rv-33 대응
(처음엔 Blender 렌더였는데 사용자가 "가짜 같다"고 해서 22:55에 같은 파일명으로 실사로 교체했다. 원본은 assets-source/photo-gpt/codex/에 있다.)
`public/assets/photo/before-after/pair{1,2}-{before,after}.webp` — completion-review 전·후 비교(default · no-photos 제외). 같은 공간 · 같은 구도, 후는 검정 슬림 프레임 2연동 슬라이딩(주문 제품과 일치). pair1 정면, pair2 비스듬한 각도. 원본 .blend: assets-source/blender/before-after/.

## 같은 주문의 사진 흐름 (사용자 지적 · 23:25) — 시공 전 → 실측 → 시공 후
| 단계 | 화면 자리 | 파일 |
|---|---|---|
| 시공 전 (고객이 올린 현장 사진) | order-detail '현장 사진' | before-after/pair1-before · pair2-before |
| 실측 (기사님이 찍은 사진) | quote-checkout '실측 결과' | before-after/measure1(가로 폭 재기) · measure2(세로 높이 재기) — Codex 편집 실사 |
| 시공 후 | completion-review '후' · order-detail.done | before-after/pair1-after · pair2-after |
- **시공 전 단계 화면에는 새 중문이 보이는 사진을 쓰지 않는다.** photo-gpt/site-entrance · kitchen · living(중문 설치됨), site-hall(끝에 문 보임)은 시공 전 단계에 쓰지 않는다.
- 도어 종류 사진 중 종류와 안 맞는 것은 쓰지 않는다: two-sliding-2(한 짝), swing-2(두 짝 여닫이), pivot-2(회전이 안 보임).

## 아이콘 수정 (라운드 2 rv-34 대응)
- existing-yes: 빼기 배지 → 나무 문 + 망치(철거)로 교체
- quote: 크림색 종이 + 진한 줄로 교체(흰 카드 위 시인성)
- install: 은색 → 강철색 렌치로 교체
- closed.png 신규(보관 상자): order-detail.closed 전용. issue.png 는 issue-reported 에만.

## 제품 사진 일치 (라운드 2 rv-32 대응)
- 견적 추천 제품 썸네일 = `door-types/two-sliding.webp`(검정 2연동, 주문 제품과 일치). `two-sliding-2`(나무 벽 1짝)는 견적에 쓰지 않는다.
- `photo/options/*` 는 4짝 문이라 2연동 주문과 맞지 않는다 → 견적 화면 옵션 미리보기에서 쓰지 않는다(색·유리는 선택 타일로만 표현).

## 아직 없는 것 (GPT 담당, `assets-source/photo-gpt/PROMPTS.md`)
- 같은 공간의 시공 전·후 짝 사진 2쌍. 지금은 전(site-*)과 후(installed-*)가 서로 다른 공간이다.
- 기사님 프로필 사진 2장. 지금은 이니셜 원으로 표시한다.

## v2 · 3D 아이콘 Codex 판 (2026-11-06) — Blender 판 품질 지적("명확성이 없다")으로 교체
- 생성: Codex 이미지 생성, 레퍼런스 design/3D icon reference/ 3장 첨부, 흰 배경 → 플러드필로 투명 처리 → 256px. 원본 assets-source/3d-icon-gpt/codex/
- 도어 종류 9종: public/assets/3d-icon-gpt/doors/ (열리는 방식이 보이게 — 겹침 · 앞뒤 레일 · 가운데 갈라짐 · 벽 속 · 천장 레일 · 지그재그 · 가운데 축 · 경첩). 지금 코드 경로(3d-blender/door-types/)에도 같은 파일을 덮어써 적용함 → **다음 /build 에서 경로를 3d-icon-gpt/doors 로 옮기고 아이콘별 왼쪽 보정값을 새 PNG 로 다시 잴 것**
- 설치할 곳 4 · 기존 문 2: public/assets/3d-icon-gpt/ (status-icons 경로에도 덮어씀)
- v2 화면용 20종: public/assets/3d-icon-gpt/{my-profile, my-notification, my-wallet, my-deposit, my-support, my-terms, as-repair, issue-revisit, issue-compensation, issue-rejected, issue-reviewing, chat-bubble, masked-call, empty-orders, empty-chat, empty-history, withdraw-wave, wallet-charge, home-price, home-trust}.png
- 남은 Blender 판(상태 아이콘 · 보조 아이콘)은 같은 Codex 방식으로 다시 만들어 한 벌로 맞출 예정
- 상태 · 보조 아이콘 18종 Codex 판 (2026-11-06): public/assets/3d-icon-gpt/status/{finding, payment, calendar, measuring, quote, production, install, confirm, celebrate, issue, closed, expired, out-of-area, network-error, pay-fail, sms, visit, recommend}.png — 체감 크기 정규화(같은 정사각 캔버스 · 같은 시각 무게). 지금 코드 경로(3d-blender/status-icons/)에도 덮어써 적용함 → 다음 /build 에서 경로를 3d-icon-gpt/status 로 옮길 것. 도어 9종도 같은 방식으로 정규화했다 → **아이콘별 왼쪽 보정값(shift)은 폐기하고 고정 칸 규칙(design-rules §14)을 따를 것.**
- Blender 판 아이콘은 더 이상 쓰지 않는다(원본 .blend 는 assets-source/blender/ 에 보관).
- 홈 시공 사례 실사 (Codex 생성, 2026-11-06 · 시안 검수 pv-18 대응): public/assets/photo/cases/case-{two-sliding, perfect-sliding, swing, folding}.webp 를 홈 사례 4칸에 캡션과 같은 도어 종류로 쓴다. case-pocket · case-hanger 는 종류 표현이 약해서 예비로 둔다. 기존 installed-* 사진은 사례 칸에 쓰지 않는다(종류 불일치).

## v2 · 코드 경로 정리 (2026-11-06 /build)
- 3D 아이콘 경로는 모두 `public/assets/3d-icon-gpt/` — 도어 9종 `doors/` · 상태 18종 `status/` · 설치할 곳 4 · 기존 문 2 · v2 화면용 20종은 바로 아래. 코드는 `src/lib/doorIcons.ts` 한 곳(`ICON_BASE` · `STATUS_ICON_BASE`)만 본다. `public/assets/3d-blender/` 는 코드에서 더 이상 쓰지 않는다(파일은 그대로 둠). 아이콘별 왼쪽 보정값(shift)은 없앴다 — design-rules §14 고정 칸(72 · 64 · 56 · 48 · 40) 규칙.
- 홈 시공 사례 4칸: `photo/cases/` — case-two-sliding(2연동 슬라이딩 · 성동구 거실-주방) · case-perfect-sliding(퍼펙트 슬라이딩 · 마포구 거실-다이닝) · case-swing(여닫이 · 송파구 현관) · case-folding(폴딩 · 강서구 거실-발코니). 카드마다 다른 사진 · 도어 종류 = 캡션.
- 새 중문 사진 규칙 지킴: 시공 전 화면(order-detail 의뢰 내용 · 의뢰 단계)에는 `before-after/pair*-before` 만 쓴다. 문제 접수 사진 = installed-living · installed-bright(issue-result) · A/S 접수 내용 = installed-hall · installed-entrance · installed-laundry · 채팅 사진 보내기 = installed-kitchen · installed-dining (v1 에서 안 쓰던 시공 후 사진 5장) — 같은 사진을 두 곳에 돌려 쓰지 않는다.

## 기사님 프로필 사진 (가안 · Codex 생성 실사)
Codex 로 생성한 실사 가안이다. 처음 시도한 Unsplash 사진은 서양인 사무직 프로필이라 시공 기사 의미와 맞지 않았고, Unsplash 검색 · 사진 페이지는 자동 접속 차단(Anubis)이라 대체했다. Unsplash 3장은 쓰지 않는다.
저장: `public/assets/photo/masters/master-{1,2,3}.webp` (288px) · 원본 `assets-source/photo-gpt/codex/masters/master-{1,2,3}.png`. 쓰는 곳: MasterCard · 채팅 · 안심번호 전화 · 주문 카드의 기사님 줄(SEED Avatar 48 · alt = common.order.master.avatar-alt).
| 파일 | 쓰는 기사님 | 내용 |
|---|---|---|
| master-1.webp | 김도현 | 50대 초반 한국인 남성 · 남색 작업 점퍼 · 정면 · 밝은 배경 |
| master-2.webp | 박성호 | 40대 초반 · 진녹 작업 폴로 |
| master-3.webp | 이정민 | 30대 중반 · 회색 작업 조끼에 줄자 |
실제 기사님 프로필이 생기면 주소만 바꾼다(규칙 변경 없음).

## 라운드 7 (2026-11-06 · rv-57) - 문제 접수 · A/S 사진 = 이 주문 제품(검정 슬림 2연동) 문제 장면 실사
- issue-result 모든 상태 접수 사진 3장 = photo/issue/issue-top-rail · issue-bottom-rail · issue-panel-gap (.webp)
- as-request.status 접수 사진 2장 = photo/issue/as-angle · issue-bottom-rail (issue-result 와 한 장만 겹침)
- 시공 후 사진 돌려쓰기 예외는 없앴다. 원본: assets-source/photo-gpt/codex/issue/
- chat 사진 첨부(installed-kitchen · installed-dining)는 채팅 보내기 시연용이라 바꾸지 않았다.

## v3 (2026-11-06 /build 라운드 9) — 스플래시 · 온보딩 · 로그인 시작
- 3D 그래픽(Codex 생성, 이미 들어와 있음): `public/assets/3d-icon-gpt/onboarding/{onboard-price, onboard-master, onboard-care, login-hero}.png` — 온보딩 1~3장 · 로그인 시작 히어로. 스플래시 로고는 앱이 쓰는 `public/assets/brand/opk-logo-black.svg`(가로 144).
- 소셜 로그인 심볼: **임시 — 공식 심볼로 교체 필요.** `public/assets/brand/social/{kakao,naver,apple}.svg` 는 모양만 비슷한 임시 도형(칸 24 정사각 안 가운데 20 · design-rules §19.3 자리 규격)이다. 카카오 · 네이버 · Apple 공식 배포 파일이 오면 같은 이름으로 덮어쓰고, 코드는 SocialLoginButton 의 `.slb__mark`(CSS mask 로 모양만 쓰고 색은 브랜드 변수) 한 곳을 파일 그대로(`<img>`)로 바꾼다. 네이버 흰 면 변형 허용 여부는 최신 네이버 가이드 확인 필요.
- 브랜드 색(사용자 승인): `--op-social-kakao-bg #FEE500` · `--op-social-kakao-fg #191919` · `--op-social-naver-mark #03C75A` — design/stack.json projectVars 에 등록, `src/styles/brand.css` 한 곳에서만 정의.

## 브랜드 마무리 (2026-11-11 /build · design-rules §20.22)
- 로고: `assets-source/logo/opk-master-logo.svg` → `public/assets/brand/opk-master-logo.svg` (원본 그대로 · 242×69 · ® 없음). 쓰는 곳: splash 가로 160 · login-start 가로 128 (clip-path 삭제) · 홈 앱 바(`TabAppBar logo`) 높이 32. `public/assets/brand/opk-logo-black.svg` 삭제 (참조 0).
- 3D 색 변환: 변환 전 앱용 69장을 `assets-source/3d-icon-gpt/app-v2/` 에 백업(첫인상 4장은 변환 입력에서 뺌 → 백업 폴더에 4장 없음 · 변환은 한 번만). `design/03-rules/tools/convert-3d-green.py --src assets-source/3d-icon-gpt/app-v2 --out public/assets/3d-icon-gpt` 로 65장 변환(진녹 → #51B95E 계열).
- 첫인상 4장(v5): `assets-source/3d-icon-gpt/codex/v5/app/{onboard-price, onboard-master, onboard-care, login-hero}.png`(512×512 투명 · 원본 1024 흰 배경은 codex/v5/) → `public/assets/3d-icon-gpt/onboarding/` 같은 이름으로 덮어씀. 주황 포인트 1개씩(가격표 고리 · 작업 모자 · 렌치 · 열쇠).

## 3D 아이콘 14장 재생성 · v6 · v7 (2026-11-11 /build · design-rules §20.23.4)
- Codex 재생성 → 투명 처리 → 앱 규격(256×256 · 여백 0.88)으로 맞춘 14장: `assets-source/3d-icon-gpt/codex/v7/app/` → `public/assets/3d-icon-gpt/` 같은 상대 경로로 덮어씀. 원본(1024 흰 배경): `assets-source/3d-icon-gpt/codex/v7/` · `codex/v6/`.
- 14장: home-price · home-trust · my-notification · issue-reviewing · issue-received · masked-call · my-deposit · place-dressroom · place-other · place-living-kitchen · status/measuring · status/expired · status/closed · status/issue.
- 변환 다시 돌리지 않음. §20.22.3 `convert-3d-green.py --skip` 에 더할 목록(재생성본은 이미 새 색 · 덮이면 안 됨): `onboarding/onboard-price,onboarding/onboard-master,onboarding/onboard-care,onboarding/login-hero,home-price,home-trust,my-notification,issue-reviewing,issue-received,masked-call,my-deposit,place-dressroom,place-other,place-living-kitchen,status/measuring,status/expired,status/closed,status/issue` (design-rules.md §20.22.3 실행 줄 갱신은 rules-builder 몫 — 스크립트 파일에는 목록이 없고 인자로만 받는다).

## issue-received 재생성 (2026-11-11 /build · fix-list r29 rv-127)
- `issue-received` 를 노랑 없이 Codex 로 다시 만든 것으로 교체: `assets-source/3d-icon-gpt/codex/v7/app/issue-received.png`(256×256 투명 · 여백 0.88) → `public/assets/3d-icon-gpt/issue-received.png` 덮어씀. 원본 1024: `assets-source/3d-icon-gpt/codex/v7/issue-received.png`. 이름 · 규격 · `--skip` 목록 그대로 (변환 다시 돌리지 않음). 코드 변경 없음.

## 3D 아이콘 3장 재생성 · v8 (2026-11-11 /build · design-rules §20.23.4)
- Codex 재생성 → 투명 · 256×256: `assets-source/3d-icon-gpt/codex/v8/app/` → `public/assets/3d-icon-gpt/` 같은 상대 경로로 덮어씀. 3장: status/visit · status/out-of-area-green · withdraw-wave. 변환 다시 돌리지 않음. `--skip` 에 더할 목록: `status/visit,status/out-of-area-green,withdraw-wave` (design-rules.md §20.22.3 갱신은 rules-builder 몫). 코드 변경 없음.

## 아이콘 마지막 정리 · v9 (2026-11-11 /build · design-rules §20.23.4)
- `place-entrance-living` 교체: `assets-source/3d-icon-gpt/codex/v9/app/place-entrance-living.png`(256×256 투명) → `public/assets/3d-icon-gpt/place-entrance-living.png` 덮어씀 (58139 → 54315 바이트). 변환 다시 돌리지 않음.
- `public/assets/3d-icon-gpt/status/out-of-area.png` 삭제: src/(preview 제외)에 참조 없음 확인 (사용처는 `out-of-area-green` 뿐). 원본은 `assets-source/3d-icon-gpt/app-v2/` 백업에 남아 있음. 코드 변경 없음.
