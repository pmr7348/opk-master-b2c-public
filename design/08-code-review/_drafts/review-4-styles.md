# 코드 리뷰 ④ 스타일 (CSS)

> 범위: `src/` 아래 CSS 24개 파일(`src/preview/` 제외). 전역 10개(`styles/`) 4,611줄 + 컴포넌트 14개 748줄 = **5,359줄**. 화면 코드의 인라인 `style={{}}`와 `main.tsx` import 순서도 함께 봤습니다. 빌드 결과물(`dist/assets/*.css`)은 참고로만 확인했습니다.
> 방법: 주석을 빼고 CSS를 파싱하는 스크립트로 선택자·속성·클래스를 셌고, `src/**/*.ts(x)`(preview 제외) 토큰과 대조했습니다. 수치는 근사치입니다(±몇 개).
> 읽기만 했습니다. 고친 파일은 없습니다.

## 요약 (수치 포함)

| 항목 | 수치 |
|---|---|
| CSS 파일 / 줄 | 24개 / 5,359줄. 라운드 덧칠 파일 5개(`round11·12·23·31·36`)가 **1,536줄**로 전역 CSS의 33% |
| 고유 선택자 | 968개. 이 중 **42개는 2개 이상 파일에 정의**되고, 같은 파일 안팎에서 두 번 이상 정의된 것은 84개 |
| 같은 선택자·같은 속성을 다른 파일에서 다시 선언 | 14건이고, 그중 **값이 다른 덮어쓰기 10건(선택자 7개)**. 이 10건은 앞 파일의 선언이 죽은 코드가 됨 |
| 클래스 블록 분산 | 블록 224개 중 **82개가 2개 이상 파일, 28개가 3개 이상 파일**에 흩어짐(`hero`·`card`·`cards`는 각 5개 파일) |
| 컴포넌트 클래스를 전역 파일에서 스타일링 | 약 **54개 규칙**(`stile` 13 · `st` 9 · `ar`·`tabbar` 각 5 · `pc` 4 …) |
| 우선순위 올리기 꼼수 | `:root .x` 접두 **41개**, `.a.a` 같은 클래스 두 번 쓰기 5개, `brand.css`의 `:root:root:root` 1개, `!important` **12개**(app-motion 11 · SelectTile 1) |
| 안 쓰는 CSS | 참조 없는 클래스 **37개, 약 264줄**(app.css 20 · screens.css 12 · auth 2 · app-motion 2 · round31 1) |
| 토큰 규율 | `brand.css` 밖 hex **0** · rgba **0** · font-size 직접값 **0** · px는 `1px` 선(27곳)만. 남은 직접값은 ms 리터럴 30 · 숫자 line-height 24 · `calc(x16 * n)` 배수 66 |
| 반응형 | `max-height` 미디어쿼리 2개(700 · 640, 모두 `round36.css`). 640은 TS(`lib/useMediaQuery.ts:17`)에도 따로 정의됨. 캡처는 **390×844 한 가지 크기만** 찍음 |
| 접근성·모션 | `prefers-reduced-motion` 블록 4개가 2개 파일에 흩어짐. outline 제거는 **0건**(좋음). 직접 만든 `:focus-visible` 규칙은 2개인데 색이 서로 다름 |
| 빌드 산출물 | CSS 31개 · 717KB(index 540KB). SEED 부품 CSS가 lazy 청크에 다시 실림(`Checkbox-*.css` 등). 이것이 순서 꼬임의 근본 원인 |

심각도별 개수: 🔴 1 · 🟠 6 · 🟡 10 (총 17건)

## 발견

| id | 심각도 | 위치 | 문제 | 왜 문제인가 | 제안 | 노력 |
|---|---|---|---|---|---|---|
| R4-01 | 🔴 | `styles/round11.css:380-383` ↔ `components/custom/SelectTile/SelectTile.css:26-31` | ui-29 지시는 `.stile__alias { color: fg-neutral; font-weight: medium }`인데, 컴포넌트 파일의 `.stile__alias, .stile__desc { color: fg-neutral-muted }`와 우선순위가 같습니다(0,1,0). `SelectTile.css`는 lazy 화면 청크(`dist/assets/SelectTile-*.css`)로 **index.css보다 뒤에** 실립니다. | 나중에 실린 컴포넌트 규칙이 이겨서, 별칭 줄이 **보조색(muted)으로 표시될 가능성이 높습니다**. 즉 round11의 수정이 실제로는 반영되지 않았을 수 있습니다. 작성자도 같은 함정을 알고 있었습니다(`round11.css:344` 주석 "SEED 스타일이 화면 조각과 함께 한 번 더 뒤에 실리므로 … :root 로 우선순위를 올린다"). 그런데 이 규칙에는 그 처리가 빠졌습니다. | 규칙을 `SelectTile.css` 안으로 옮기고 `.stile__alias`의 color를 fg-neutral로 바꿉니다(`.stile__desc`만 muted로). 바꾸기 전에 DevTools와 measure-request door 단계 캡처로 지금 실제 색을 확인합니다. | S |
| R4-02 | 🟠 | `main.tsx:3-13`, `lib/screenLoaders.ts`, `dist/assets/*.css`(31개) | 전역 CSS는 main.tsx에서 순서대로 실리지만, 컴포넌트 CSS와 SEED 부품 CSS는 **화면 청크를 처음 열 때** 뒤에 붙습니다. 그래서 캐스케이드 순서가 어떤 화면을 먼저 열었는지에 따라 달라집니다. | 선언 순서로 이기는 규칙이 탐색 경로에 따라 이기기도, 지기도 합니다. 이를 막으려고 `:root` 접두 41개, 이중 클래스 5개, `!important`가 쌓였습니다(우선순위 싸움). SEED CSS가 index(540KB)와 청크에 중복으로 실려 717KB가 됐습니다. | **CSS `@layer` 도입**: `@layer seed, brand, base, components, patterns, screens, motion;`을 맨 앞에 선언하고, SEED는 `@import "…/all.css" layer(seed)`, 각 파일은 자기 레이어로 감쌉니다. 그러면 로딩 순서와 상관없이 레이어 순서로 이깁니다. 또 `@seed-design/react`가 부품별 CSS를 다시 import하는지 확인해서, 한쪽(all.css 또는 부품별)만 남깁니다. | M |
| R4-03 | 🟠 | `app.css:993-1012` ↔ `round11.css:325-333`(`.incl` gap·아이콘 크기), `screens.css:392-399` ↔ `round11.css:79-86`(`.facts-list li`), `screens.css:637-654` ↔ `round36.css:4-16`(`.menurow__title/__value` flex·white-space), `screens.css:933` ↔ `round11.css:433`(`.loselist li` flex→grid), `SelectTile.css:29` ↔ `round11.css:382` | 원래 규칙을 고치지 않고 라운드 파일에 같은 선택자를 다시 써서 값을 덮었습니다. 값이 다른 덮어쓰기가 10건(선택자 7개)입니다. | 원래 위치의 선언(예: `.facts-list li { line-height: 1.5; align-items: center }`)은 이제 아무 효과가 없는데도 남아 읽는 사람을 헷갈리게 합니다. 원래 규칙을 고치면 덮어쓰기에 가려 "고쳤는데 안 바뀌는" 일이 생깁니다. | 덮어쓰기 10건마다 최종 값을 원래 규칙에 반영하고 라운드 쪽 선언은 지웁니다. 캡처 비교 결과가 0이어야 합니다. | S |
| R4-04 | 🟠 | `styles/round11.css`(473줄) · `round12.css`(340) · `round23.css`(80) · `round31.css`(493) · `round36.css`(150) | 파일이 **화면이나 부품 단위가 아니라 검수 라운드 단위**로 나뉘어 있습니다. 블록 82개가 2개 이상 파일에, 28개가 3개 이상 파일에 흩어졌습니다(`hero`·`card`·`cards`는 각 5개 파일, `sheet-footer`·`qhead`·`pb`·`kv`·`chip-pick`·`lead`는 각 4개 파일). | 한 부품의 최종 모양을 알려면 파일 5개를 import 순서대로 머릿속에서 합쳐야 합니다. 새 라운드가 생길 때마다 파일이 하나씩 늘어나는 구조라서 부담이 계속 커집니다. | 아래 「정리 계획」의 파일 구조(패턴별 · 화면별 · 컴포넌트별)로 옮기고, 라운드 번호는 주석의 `§`/`ui-` 근거로만 남깁니다. 앞으로는 "새 라운드 파일 금지" 규칙을 design-rules나 빌더 지침에 넣습니다. | L |
| R4-05 | 🟠 | `round11.css`(stile·mc·ar·pb), `round31.css:212-220`(`.tile-grid--col1 .stile--option`), `round12.css`(st), `round36.css:29`(`.pb .pb__hint--press`), `round36.css:84-149`(`:root .pc`·`:root .wgf__svg`·`:root .wgf__caption`), `app-motion.css`(tabbar·stg·sp·qp·pdots·cb) | 컴포넌트 전용 클래스(접두 `stile`·`st`·`pc`·`wgf`·`pb` 등)를 전역 파일에서 스타일링하는 규칙이 약 54개입니다. 특히 PhotoCompare와 WidthGuideFigure의 **작은 화면 상태**(§23.3·23.8)가 컴포넌트 파일이 아니라 `round36.css`에 있고, `:root`로 우선순위를 올려 덮습니다. | 컴포넌트를 열어도 실제 모양을 알 수 없고, 컴포넌트를 지우거나 옮겨도 전역에 고아 규칙이 남습니다. custom-registry가 말하는 "Custom 부품의 작은 화면 상태"는 그 부품이 가지고 있어야 합니다. | 상태와 변형 규칙은 해당 `Component.css`로 옮깁니다(작은 화면 `@media`도 함께). 화면마다 다른 배치(예: `.tile-grid--col1` 안의 타일)는 화면 CSS에 남기되, 부품 내부 요소를 직접 건드리지 말고 부품의 modifier(`stile--compact` 등)를 통해 바꿉니다. 모션(app-motion)은 예외로 둬도 됩니다. | M |
| R4-06 | 🟠 | `round36.css:72`(`max-height: 700px`), `round36.css:84`(`max-height: 640px`), `lib/useMediaQuery.ts:17-18`(`SHORT_SCREEN_HEIGHT = 640`) | 640 경계가 CSS 리터럴과 TS 상수 두 곳에 있습니다. CSS 쪽은 화면 6개(login · step-width · schedule · order-detail · completion-review · date-picker)의 규칙을 한 `@media` 블록에 몰아 담았습니다. | 경계를 바꿀 때 한쪽만 고치면 렌더 구조(§23.7·23.8, JS 분기)와 스타일(CSS)이 어긋납니다. 예를 들어 버튼은 하단으로 옮겨졌는데 사진은 축소되지 않는 상태가 생깁니다. 화면 규칙이 화면 파일 밖에 있어서 찾기도 어렵습니다. | 기준을 하나로 만듭니다. ① `useMediaQuery`가 `html[data-short-screen]`을 켜고 CSS는 이 속성 선택자를 쓰거나, ② `postcss-custom-media`로 `@custom-media --short-screen (max-height: 640px)`를 한 파일에 정의하고 TS 상수와 테스트로 일치를 검사합니다. 블록은 각 화면이나 부품 파일로 나눕니다. | S |
| R4-07 | 🟠 | `design/04-build/captures/index.json`(`viewports.mobile = 390×844`만), `app.css:1068-1071` · `screens.css:1037-1038`(`.is-capture` → sticky 해제) | 회귀 확인용 캡처 272장이 모두 390×844입니다. `max-height` 640·700 규칙(§23 전체)은 **한 번도 캡처되지 않습니다.** 또 캡처 모드에서는 하단 영역이 `position: relative`로 바뀌어 sticky 동작도 찍히지 않습니다. | CSS를 통합할 때 가장 다치기 쉬운 곳이 `round36`(작은 화면, `:root` 꼼수 14개)인데, 이 부분이 캡처 비교의 사각지대입니다. | 정리를 시작하기 전에 capture 설정에 **360×640 viewport**를 추가해 기준선을 만듭니다(최소 §23에 해당하는 화면×상태. 가능하면 전체). sticky는 첫 화면 크기 캡처(`fullPage:false`) 몇 장으로 따로 확인합니다. | S |
| R4-08 | 🟡 | 미사용 클래스 37개, 예: `screens.css:210-233`(`.methodtile*` 4개), `screens.css:677-697`(`.walletcard*` 3개), `screens.css:822-830`(`.balancecard__row(s)`), `screens.css:36`(`.page-title`), `screens.css:372`(`.doorcell-skel`), `screens.css:1125`(`.match-eta`), `app.css:151-170`(`.hero__icon*` 4개 · 지금은 `hero__icon3d` 사용), `app.css:593`(`.pair`), `app.css:880,1110`(`.dialog-footer-pair`), `app.css:213,340,532,686,732,956`(`resultline`·`kv__block`·`refund__lines`·`err-lines`·`sheet-section`·`textlink`), `auth.css:26-43`(`.splash__error`·`.splash__retry`), `round31.css:68`(`.cards--stack-x3`), `app-motion.css:224`(`.mo-shake` 클래스 · keyframe는 사용 중), `app-motion.css:266`(`.onb__text-keyed`) | `src`(preview 제외)의 어떤 토큰과도, `xxx-${…}` 형태의 동적 조립 접두사와도 맞지 않는 클래스입니다. 삭제된 기능(지갑 카드, 결제 방식 타일, 스플래시 오류)이 남긴 것으로 보입니다. 약 264줄로 전역 CSS의 5.7%입니다. | 읽을 분량과 오해할 여지가 늘어납니다. `hero__icon`과 `hero__icon3d`처럼 비슷한 이름이 공존하면 잘못 고르기 쉽습니다. | 37개를 지운 뒤 캡처 diff가 0인지 확인합니다. 스크립트(className 토큰과 CSS 클래스 대조)를 `tools/`에 넣어 게이트로 돌립니다. | S |
| R4-09 | 🟡 | `components/custom/SelectTile/SelectTile.css:3`(`display:flex !important`), `app-motion.css:150,332`(`animation:none !important`), `app-motion.css:12-16,34-37` | `!important` 12개. 모션 줄이기와 캡처 정지(9개)는 전역 강제라 정당합니다. 하지만 SelectTile의 `display` 1개와 `.hero[data-still] *` · `.mo-ring` 2개는 순서와 우선순위 싸움의 흔적입니다. | `!important`끼리는 다시 우선순위 싸움이 됩니다. 나중에 작은 화면에서 `display`를 바꿀 수 없습니다. | R4-02의 레이어를 도입한 뒤 SelectTile의 `!important`를 빼고 캡처를 비교합니다. 모션 쪽 2개는 `motion` 레이어 안에서 일반 선언으로 충분한지 확인합니다. | S |
| R4-10 | 🟡 | `brand.css:10`(`:root:root:root`), `screens.css:1083`(`:root .outer .outer__action.seed-action-button`, 0,4,0), `round23.css:16`(`.cl-back.cl-back`), `screens.css:104,240`(`.card__ghost.card__ghost--left`, `.chip-pick.chip-pick[data-checked]`), `SelectTile.css:108`, `round31.css:212`, `round11.css:108-466`·`round12.css:4-193`·`round36.css:86-147`(`:root` 접두 32개) | 우선순위를 인위적으로 올리는 선택자가 47개입니다. `brand.css`의 3중 `:root`는 SEED의 `:root[data-seed-color-mode="light-only"]`(0,2,0)를 이기려는 것입니다. | SEED 버전이 올라가 선택자 우선순위가 바뀌면 조용히 깨집니다. 나중에 쓰는 사람은 더 높은 우선순위로 맞서게 되어 악순환이 됩니다. | 레이어(R4-02) 뒤에는 대부분 `:root`·이중 클래스를 그냥 지울 수 있습니다. `brand.css`는 `@layer brand`에 두거나, SEED 셀렉터와 같은 `:root[data-seed-color-mode]`를 그대로 써서 의도를 드러냅니다. stylelint `selector-max-specificity: "0,3,0"`. | M |
| R4-11 | 🟡 | `app-motion.css:117-118,137-197`(`80ms` ×10), `app-motion.css:346-356`(`500ms` ×11), `app-motion.css:292-295`(40·80·120·160ms), `app-motion.css:309`(1400ms), `app-motion.css:328`(800ms), `app-motion.css:` mo-flash `900ms`, mo-ring `1600ms` | ms 직접값이 30개입니다. 파일 머리(`app-motion.css:1`)에 "lint-tokens 가 `--mo-*` 별칭을 허용하지 않아 SEED 토큰을 직접 쓴다"고 적혀 있지만, SEED에 없는 간격(stagger 80ms)은 결국 리터럴로 남았습니다. | 순차 지연(stagger)을 바꾸려면 10곳을 고쳐야 합니다. 토큰 규칙이 오히려 매직 넘버를 만들고 있습니다. | lint-tokens에 `--op-motion-*` 같은 프로젝트 접두 별칭을 허용하고(brand.css와 같은 승인 예외), `--op-motion-stagger: 80ms` 하나로 모읍니다. confetti 10줄은 `--i` 변수와 한 규칙으로 줄입니다. | S |
| R4-12 | 🟡 | 숫자 line-height 24곳(`app.css` 7 · `screens.css` 7 · `auth.css` 3 · `round11.css` 2 · 컴포넌트 5), 예: `screens.css:397`(1.5, 이미 덮어써져 죽은 선언), `screens.css:695`(1.25), `auth.css:37`(1.5) · `calc(var(--seed-dimension-x16) * n)` 66곳(×2 18 · ×1.5 6 · ×1.75 4 · ×3.75 · ×7.5 등) | 글자 크기는 토큰을 쓰는데 줄 높이는 직접값입니다. 큰 크기는 `x16`의 배수로 만들어 숫자가 의미를 갖지 않습니다(×1.75 = 112가 무엇인지 알 수 없음). | 같은 글자 크기에서 줄 높이가 화면마다 달라질 수 있습니다. 크기 단계(96·112·128 …)가 여러 파일에 계산식으로 흩어져 있습니다. | line-height는 `--seed-line-height-tN`으로 바꿉니다. 크기 단계는 한 파일에 `--op-size-96: calc(var(--seed-dimension-x16) * 1.5)`처럼 이름을 붙여 둡니다(lint 예외 승인 필요). | M |
| R4-13 | 🟡 | `app-motion.css:8-28`, `app-motion.css:219-221`, `app-motion.css:361-376`, `round12.css:142` | `prefers-reduced-motion` 블록이 4개이고, `.celebrate > img { animation:none }`은 220줄과 375줄에 **똑같이 두 번** 있습니다. 전역 규칙은 duration을 0이 아니라 d3로 두는데(§6.7 의도), 블록마다 대상이 달라 한눈에 보이지 않습니다. | 모션을 줄였을 때의 동작을 확인하려면 2개 파일 4곳을 봐야 합니다. 새 모션을 추가할 때 빠뜨리기 쉽습니다. | `motion` 레이어 끝에 블록 하나로 모으고(키프레임 재정의 포함), round12의 showpick 규칙도 옮깁니다. 중복 줄은 지웁니다. | S |
| R4-14 | 🟡 | `round12.css:20-22`(`.casecell:focus-visible` → `stroke-focus-ring`), `screens.css:587-588`(`.inputbar__input:focus-visible` → `stroke-brand-solid`), `app-motion.css:81`(직접 만든 버튼 12종 목록) | 직접 만든 누름 요소가 최소 12종인데, 키보드 포커스 표시를 직접 정의한 것은 2개뿐이고 색도 서로 다릅니다. 나머지는 브라우저 기본 링에 맡깁니다. outline을 없앤 곳은 없습니다(좋음). | 포커스 표시가 화면마다 달라 보이고, 브랜드 주황 바탕 위에서는 기본 링의 대비가 보장되지 않습니다. | `base`에 공통 규칙 하나: `:where(button, [role=button], a, input):focus-visible { outline: var(--seed-dimension-x0_5) solid var(--seed-color-stroke-focus-ring); outline-offset: … }`. 입력창의 brand 색이 의도된 것인지 design-rules에서 확인합니다. | S |
| R4-15 | 🟡 | `[data-testid=…]` 선택자 12개: `app-motion.css` 4 · `screens.css` 4 · `app.css` 1 · `round11.css:29` · `round12.css` 1 · `round36.css:118`(`review-prompt-card`) 등 | 테스트용 훅을 스타일 선택자로 씁니다. | 테스트 id 이름을 바꾸거나 지우면 모양이 조용히 깨집니다. 캡처 스크립트, measure, 스타일이 같은 id에 묶여 있습니다. | 스타일용 클래스나 `data-state`를 붙이고, testid 선택자는 stylelint `selector-attribute-name-disallowed-list`로 막습니다. | S |
| R4-16 | 🟡 | 전역 클래스 블록 224개 | 이름 규칙이 섞여 있습니다. 하이픈 블록 113개(`fee-note`, `bottom-action-area`, `cl-appbar`)와 붙여 쓴 블록 111개(`menurow`, `orderrow`, `walletbal`, `casecell`)가 있고, 3자 이하 약어 블록 18개(`pc`·`sp`·`st`·`stg`·`qp`·`pb`·`cb`·`kv`·`nb`·`ar`·`mc`·`slb`·`wgf` …)가 있습니다. `sp`(StepProgress), `st`(StarRating), `stg`(StageProgress)는 이름이 거의 같습니다. 접두 `cl-`(round23)는 화면 이름(case-list)을 축약했습니다. | 검색이 어렵고(`.st` 검색에 `.stile`·`.stg`가 섞임), 이름이 겹칠 위험이 있으며, 새로 온 사람은 규칙을 추측해야 합니다. | 규칙을 문서로 정합니다. 부품은 `컴포넌트명-소문자__요소--변형`(예: `star-rating__star`), 화면 전용은 `화면id__요소`. 파일을 옮길 때 함께 이름을 바꾸고 캡처 diff로 확인합니다(약어는 부품 파일 안에서 한 번에 바꿀 수 있음). | M |
| R4-17 | 🟡 | `design/gate-results/lint-tokens.json`(verdict `FAIL`, 4/6) | 승인된 예외(brand.css hex 23개, `--op-social-*` 3개)가 매번 실패로 집계됩니다. | 게이트가 늘 FAIL이면 진짜 위반이 새로 생겨도 묻힙니다(이미 "원래 실패하는 게이트"로 취급되고 있음). | lint-tokens에 허용 목록(`brand.css`, `--op-social-*`)을 추가해 PASS/FAIL이 의미를 갖게 합니다. 이번 정리에서 생기는 `--op-motion-*`·`--op-size-*`도 같은 목록으로 관리합니다. | S |

## 정리 계획 (단계별)

각 단계가 끝날 때마다 **캡처 전후 비교**를 합니다. 단계마다 코드 해시(`captures/index.json`의 `codeHash`)는 바뀌고 픽셀 diff는 0이어야 합니다. diff가 생기면 의도한 변경(R4-01 같은 버그 수정)인지 판정해 build-log에 남깁니다.

**0단계 — 기준선 (S, 반나절)**
1. capture 설정에 360×640 viewport를 추가합니다(R4-07). 기존 272장(390×844)과 360×640(최소 §23 대상 화면×상태)을 찍어 `captures-baseline/`에 고정합니다.
2. 비교 도구: 픽셀 diff(pixelmatch나 odiff, 임계 0 · anti-alias 무시)와 `evidence/responsive-check.json` 재실행. 핵심 testid 30개 정도의 `getComputedStyle` 덤프(JSON)를 함께 남기면 "픽셀은 같은데 값이 다른" 경우(예: line-height 차이가 줄바꿈 전까지 보이지 않는 경우)도 잡을 수 있습니다.
3. 정리 전에 R4-01의 실제 렌더 색을 확인해 기록합니다(버그로 확정되면 0.5단계에서 따로 고치고 diff를 의도된 변경으로 남김).

**1단계 — 레이어로 순서 고정 (M, 1일)** — R4-02 · R4-09 · R4-10
1. `styles/index.css`에 `@layer seed, brand, base, patterns, components, screens, motion;`. SEED는 `@import "@seed-design/css/all.css" layer(seed);`. SEED 부품 CSS가 청크에 다시 실리는 원인(@seed-design/react의 부품별 CSS import 여부)을 확인해 하나만 남깁니다.
2. 기존 파일을 내용 변경 없이 레이어로만 감쌉니다(round 파일은 일단 `screens` 레이어 안에서 지금 import 순서 유지). → diff 0을 확인합니다.
3. `:root` 접두 41개, 이중 클래스 5개, `!important` 3개(SelectTile, `.hero[data-still] *`, `.mo-ring`)를 하나씩 제거합니다. → 매번 diff 0.

**2단계 — 버리기 (S, 반나절)** — R4-08 · R4-03
1. 미사용 클래스 37개(약 264줄)를 지웁니다.
2. 값이 다른 덮어쓰기 10건을 원래 규칙에 반영하고, 덮인 선언을 지웁니다. → diff 0.

**3단계 — 파일 재배치 (L, 1~2일)** — R4-04 · R4-05 · R4-06 · R4-13
목표 구조:
```
src/styles/
  index.css            # @layer 순서 선언 + import (main.tsx 는 이것 하나만)
  tokens/brand.css     # (지금 그대로) + op-motion/op-size 별칭
  base/reset.css       # html·body·button·img·word-break·focus-visible 공통
  base/layout.css      # .page · .appbar · .main · .bottom-action-area · 화면 뼈대
  patterns/            # 여러 화면이 쓰는 블록 — card.css · hero.css · lead.css · sheet.css ·
                       # dialog.css · rows.css(menurow·orderrow·deprow·helprow) · chips.css ·
                       # skeleton.css · seed-overrides.css(date-picker·avatar 등 SEED 내부 덮기)
  motion/motion.css    # app-motion 그대로 + reduced-motion 블록 1개(맨 끝)
src/screens/<id>/<id>.css   # 화면 전용(21개, auth.css 는 splash·onboarding·login-start 로 분할) — 화면 index.tsx 에서 import
src/components/custom/<C>/<C>.css  # 작은 화면 @media 포함 (PhotoCompare·WidthGuideFigure·PayBar)
```
옮기는 순서(위험이 낮은 것부터):
1. `round23.css`(80줄, case-list 전용) → `screens/case-list/case-list.css`
2. `round36.css` → §23.1은 `patterns/rows.css`, §23.2는 `screens/login-start`, §23.3·23.8은 각 컴포넌트 CSS, §23.4는 `screens/measure-request`(+ `seed-overrides`), §23.7은 `screens/order-detail`. 이때 `@custom-media` 또는 `data-short-screen`으로 기준을 하나로 만듭니다(R4-06). **360×640 diff가 핵심입니다.**
3. 컴포넌트 클래스 규칙 약 54개를 각 `Component.css`로 옮깁니다(R4-05).
4. `round12.css` → `round31.css` → `round11.css` 순서로 옮깁니다. 규칙마다 주석의 `ui-`·`§` 근거로 대상 파일을 정합니다. 같은 레이어 안에서 순서가 바뀌므로, 옮길 때마다 "여러 파일에 정의된 42개 선택자" 목록에 걸리는지 확인합니다.
5. `app.css`·`screens.css`를 `base`·`patterns`·화면 파일로 나눕니다. 마지막에 `round*.css`, `app.css`, `screens.css`를 지웁니다.
각 4~5개 파일을 옮길 때마다 캡처 diff를 확인합니다.

**4단계 — 다시 쌓이지 않게 (S, 반나절)** — R4-11 · R4-12 · R4-14 · R4-15 · R4-16 · R4-17
- stylelint: `declaration-no-important`(motion 파일 예외), `selector-max-specificity 0,3,0`, `selector-class-pattern`, `no-duplicate-selectors`, testid 속성 선택자 금지.
- 저장소 스크립트로 ① 미사용 클래스 ② 여러 파일에 정의된 선택자 수를 검사하고 게이트에 연결합니다.
- lint-tokens 허용 목록(R4-17), `--op-motion-stagger`·`--op-size-*` 도입(R4-11·12), 공통 focus-visible(R4-14).
- 빌더 지침과 design-rules에 "라운드 파일 금지, 원래 규칙을 고친다"를 추가합니다.

예상 총량: 3~4일. 기대 효과: 약 300~400줄 감소, 우선순위 꼼수 약 60개를 0개 근처로, 한 블록은 한 파일에서만 정의.

## 잘 된 점
- **토큰 규율이 매우 좋습니다.** `brand.css` 밖에서 hex·rgba·font-size 직접값이 0이고, px는 1px 선만(파일 머리 주석의 약속과 일치) 씁니다. z-index는 1·2 두 값뿐이며, SEED 겹침 변수와 맞춘 이유가 `app.css:11-16`에 적혀 있습니다.
- **brand.css 설계.** 브랜드 hex를 한 파일에서 SEED 의미 토큰에 대입하고, 체크·라디오·스위치 안쪽만 부품 범위에서 다른 토큰으로 다시 가리킵니다(`brand.css:37-47`). hex를 늘리지 않고 색 역할을 나눴습니다. `index.html`의 `light-only`로 다크 모드 충돌 가능성도 막았습니다.
- **접근성 기본기.** outline·focus를 지운 곳이 0입니다. 모션 줄이기가 전역과 키프레임 양쪽으로 들어가 있고, 캡처 모드에서 모션을 끝 상태로 고정합니다(`app-motion.css:31-41`). §23.7은 CSS `order`가 아니라 렌더 순서를 바꿔 읽기 순서와 포커스 순서를 지켰습니다(`order-detail/index.tsx:240,464`).
- **인라인 스타일 거의 없음.** `style={{}}`는 `screens/_common/Celebrate.tsx:39,46`의 동적 크기 2곳뿐이고, 나머지는 모두 클래스입니다.
- **근거를 따라갈 수 있습니다.** 규칙마다 `§`(65곳)나 `ui-`·`rv-`·`pc-` id(75곳) 주석이 붙어 있어, 3단계 재배치 때 규칙을 어느 파일로 옮길지 판단할 근거가 이미 있습니다. 컴포넌트 14개는 각자 CSS 파일을 가지고 있습니다.

## 확인하지 못한 것
- **실제 렌더 결과.** 앱을 띄우지 않았습니다. R4-01(별칭 색이 muted로 보이는지)과 R4-02(청크 로딩 순서)는 빌드 산출물의 파일 구성과 import 구조로 추정한 것입니다. DevTools의 Computed 탭이나 캡처로 확인해야 합니다.
- **미사용 클래스의 오탐 가능성.** 문자열을 조립하는 패턴(`xxx-${…}`)은 접두사로 제외했지만, 객체 맵이나 다른 형태로 조립하는 클래스는 놓쳤을 수 있습니다. `src/preview/`와 테스트, 캡처 스크립트는 대조 범위에서 뺐습니다. 지우기 전에 37개를 한 번 더 전체 검색해야 합니다.
- **같은 요소를 다른 선택자로 덮는 경우.** 덮어쓰기 수치는 "정확히 같은 선택자 문자열" 기준입니다. `.a`와 `.page .a`처럼 다른 선택자로 같은 요소를 덮는 경우는 세지 않았으므로 실제 덮어쓰기는 더 많습니다.
- **SEED CSS가 중복으로 실리는 원인.** `@seed-design/react`가 부품별 CSS를 import하는지, Vite 설정 때문인지 node_modules까지는 확인하지 않았습니다.
- **포커스 링이 잘리는지.** 카드에 `overflow:hidden`이 있으면 기본 링이 잘릴 수 있는데, 실제 키보드 탐색으로 확인하지 않았습니다.
- **design-rules §19~§23 대조.** §23은 대조했지만, §19~§22 각 수치가 CSS에 정확히 반영됐는지 줄 단위로 검증하지는 않았습니다(리뷰 범위 밖).
