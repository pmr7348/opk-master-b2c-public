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
