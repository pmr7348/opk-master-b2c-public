# 3D 그래픽 재생성 프롬프트 시트 v3 — 첫인상 4장 (주황 포인트)

> status: draft · 2026-11-11 · 근거 `design-rules.md` §20.22 · §20.21.3(1 : 2 : 7)
> 사용자가 Codex 로 직접 생성한다. 재생성본이 들어오기 전까지 앱은 **색 변환본**(`design/03-rules/tools/convert-3d-green.py`)을 쓴다.

## 1. 대상 4장

| 파일 | 쓰는 곳 | 칸 | 이번에 바꾸는 이유 |
|---|---|---|---|
| `onboarding/onboard-price.png` | onboarding 1장 | 240 | 첫인상 — 주황 포인트가 들어간 그림 |
| `onboarding/onboard-master.png` | onboarding 2장 | 240 | 같음 |
| `onboarding/onboard-care.png` | onboarding 3장 | 240 | 같음 |
| `onboarding/login-hero.png` | login-start 히어로(224) · home.logged-out 소개 카드(64) | 224 | 같음 |

나머지 약 65장은 재생성하지 않고 변환본을 그대로 쓴다.

## 2. 만드는 방법 (기존 「3D 아이콘 Codex 판」 방식 그대로 — `design/04-build/asset-manifest.md` v2 절)

1. Codex 이미지 생성. **레퍼런스 `design/3D icon reference/` 의 3장을 첨부**한다(스타일 고정).
2. 한 번에 한 장 · 1024×1024 · **순백(#FFFFFF) 배경** · 파일명은 위 표의 이름.
3. 원본 저장: `assets-source/3d-icon-gpt/codex/v5/{파일명}.png` (기존 `codex/onboarding/` 는 그대로 둔다 — 덮어쓰지 않는다).
4. 흰 배경을 플러드필로 투명 처리 → **512×512 투명 PNG**(기존 `onboarding/` 4장과 같은 규격 · 큰 변이 칸의 약 88%) → `public/assets/3d-icon-gpt/onboarding/{파일명}.png` 에 같은 이름으로 덮어쓴다.
5. 덮어쓰기 전에 지금 파일을 `assets-source/3d-icon-gpt/app-v2/onboarding/` 에 복사해 둔다.
6. **이 4장은 색 변환 대상에서 뺀다**(`--skip "onboarding/onboard-price,onboarding/onboard-master,onboarding/onboard-care,onboarding/login-hero"`) — 이미 새 그린이라 다시 옮기면 색이 틀어진다.
7. 4장을 나란히 놓고 확인: 같은 광원 · 같은 두께 · 같은 크기감 · 주황이 한 장에서 한 덩어리 · 노랑이 없다.

## 3. 공통 프롬프트 블록 (모든 장 앞에 붙인다)

```
Use your image generation tool to create ONE square 1024x1024 3D icon and save it as {FILE}.png in the current directory.
Match the attached reference icons exactly in style: chunky soft-plastic 3D emoji-style object, large rounded bevels, clean saturated colors, soft studio lighting with gentle shading, no outlines, no text or letters, no ground shadow, slight top-down 3/4 view, the object group fills about 80% of a square canvas, plain PURE WHITE (#FFFFFF) background.
Color system (strict): ORANGE accent #F57231 and GREEN accent #51B95E, plus neutral materials only. Ratio by visible surface area: orange about 1 part, green about 2 to 3 parts, neutral (cream #F6E9CF, near-black aluminium #2B2B2D window frame, pale sky-blue glass, white) about 6 to 7 parts. Orange is ONE single object per image, never two separate places, never on a large surface. No yellow, no gold, no red, no blue other than window glass, no dark forest green, no teal or mint.
Single clear group that reads at 56px. Only generate and save the file; do not write any code.
```

색 규칙 요약: 주황은 **한 덩어리만**(큰 면 금지) · 그린은 이 앱의 서브 그린 #51B95E 계열(밝고 선명, 진녹 #2B8024 아님) · 노랑 · 금 · 빨강 금지(앱의 경고 노랑 · 위험 빨강과 헷갈린다) · 창문 프레임은 검정 슬림 알루미늄(실제 제품), 유리는 옅은 하늘.

## 4. 장별 프롬프트

### 4-1. onboard-price (온보딩 1장 · 「로그인 없이 예상 가격 확인」)
```
{공통 블록, FILE = onboard-price}
Subject: a black slim-frame two-panel sliding window (pale sky-blue glass), with a cream price tag leaning on its front right, and a short stack of three green coins with a green circular check badge in front of the tag.
Color placement: the tag's hanging loop (ring) is ORANGE #F57231 — the only orange object. The coin stack and the check badge are GREEN #51B95E with a cream check mark. Tag body cream, window frame near-black, glass pale sky-blue.
```
| 색 | 위치 |
|---|---|
| 주황 #F57231 | 가격표 고리 하나 |
| 그린 #51B95E | 동전 3개 · 체크 배지 |
| 나머지 | 크림 태그 몸체 · 검정 창틀 · 하늘 유리 |

### 4-2. onboard-master (온보딩 2장 · 「OPK 교육을 이수한 기사님이 실측과 시공」)
```
{공통 블록, FILE = onboard-master}
Subject: a black slim-frame two-panel sliding window with pale sky-blue glass; a technician's work cap sitting on its top-left corner; a cream tape measure stretched across the glass with a small rounded tape-case at its left end; a shield with a cream check mark at the lower right.
Color placement: the work cap is ORANGE #F57231 — the only orange object. The tape-case body and the shield are GREEN #51B95E (shield check mark cream). Tape band cream with small tick marks (no numbers).
```
| 색 | 위치 |
|---|---|
| 주황 #F57231 | 작업 모자 하나 (기사님 = 주황 알약 「Master」 로고와 같은 색 연결) |
| 그린 #51B95E | 줄자 케이스 · 방패 |
| 나머지 | 크림 줄자 띠 · 검정 창틀 · 하늘 유리 |

### 4-3. onboard-care (온보딩 3장 · 「진행 상황 알림과 A/S까지 안심」)
```
{공통 블록, FILE = onboard-care}
Subject: a cream smartphone seen at a slight angle with a simple screen (a green progress bar and three small green dots, no text), a large wrench leaning on the phone's right side, and a green shield with a cream heart in front of the lower right.
Color placement: the wrench is ORANGE #F57231 — the only orange object (metal-look is NOT allowed: paint it as soft orange plastic, no chrome). The shield and the screen's progress bar and dots are GREEN #51B95E. Phone body cream, screen white.
```
| 색 | 위치 |
|---|---|
| 주황 #F57231 | 렌치 하나 (은색 · 크롬 금지 — 주황 플라스틱) |
| 그린 #51B95E | 방패 · 화면의 진행 막대와 점 3개 |
| 나머지 | 크림 폰 몸체 · 흰 화면 · 크림 하트 |

### 4-4. login-hero (로그인 시작 히어로 · 「중문 실측부터 시공까지 한 앱에서」)
```
{공통 블록, FILE = login-hero}
Subject: a small cream house with a rounded green roof, a black slim-frame sliding door (pale sky-blue glass, one panel slightly open) as its front, and a big chunky key leaning at its lower right.
Color placement: the key is ORANGE #F57231 — the only orange object. The roof is GREEN #51B95E. House body cream, door frame near-black, glass pale sky-blue.
```
| 색 | 위치 |
|---|---|
| 주황 #F57231 | 열쇠 하나 |
| 그린 #51B95E | 지붕 |
| 나머지 | 크림 집 몸체 · 검정 문틀 · 하늘 유리 |

이 그림은 옅은 그린 원(`bg-positive-weak` #EAF7EC) 위에 놓인다 — 지붕 그린이 원과 같은 계열이라 윤곽이 묻히지 않게 지붕 아래 모서리의 어두운 음영(그린 #3F9F4D 정도)을 살려 달라고 한 번 더 요청해도 된다.

## 5. 받은 뒤 확인표 (이 에이전트 / ux-auditor)

| 확인 | 기준 |
|---|---|
| 주황 한 덩어리 | 장마다 주황 #F57231 이 한 물체뿐 · 큰 면 아님 |
| 비율 1 : 2~3 : 6~7 | 눈으로 대략 (주황 ≤ 10% · 그린 20~30%) |
| 그린 톤 | PageDots 현재 점 #51B95E · 변환본 65장과 같은 톤 — 진녹 #2B8024 가 남아 있지 않다 |
| 금지 색 | 노랑 · 금 · 빨강 · 은색 금속 · 민트 없음 |
| 읽힘 | 56px 로 줄여도 주제가 읽힌다 (login-hero 는 home 소개 카드 64) |
| 규격 | 512×512 투명 PNG · 가장자리 흰 띠 없음 |
