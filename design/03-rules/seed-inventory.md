# SEED 목록 (설치된 패키지에서 확인한 것)

- 패키지: `@seed-design/react` 2.6.1 · `@seed-design/css` 2.9.2 (`package.json` · `node_modules/@seed-design/*/package.json`)
- 확인한 날: 2026-11-05. 컴포넌트 573개 export(하위 부품 · 훅 포함) · CSS 변수 602개(`--seed-…`)
- 출처: 컴포넌트 `node_modules/@seed-design/react/lib/index.d.ts` → `lib/components/index.d.ts` · props `lib/components/*/*.d.ts` · variant `node_modules/@seed-design/css/recipes/*.d.ts` · 토큰 `node_modules/@seed-design/css/base.css` · `all.css` · `vars/`
- 이후 모든 매핑(seed-map.json)은 이 목록 안에서만 한다. 아이콘 패키지(`@seed-design/react-icon`)는 설치돼 있지 않아 아이콘은 인라인 SVG 를 `Icon`/`PrefixIcon` 에 넘긴다 (아이콘 전용 버튼은 반드시 `Icon` 을 자식으로).

## 컴포넌트 (이 프로젝트가 쓰는 것 · 모두 `lib/components/` 에서 확인)

| 구분 | 이름 | 확인한 props · variant (출처 .d.ts) |
|---|---|---|
| 레이아웃 | `Box` · `Flex` · `Stack` · `VStack` · `HStack` · `Inline` · `Grid` · `Columns` · `Layout` · `AspectRatio` · `Divider` | 스타일 props(`gap` · `padding` · `bg` · `borderRadius` …)는 `utils/styled.d.ts` — 값은 토큰 이름(`x4` · `bg.layerDefault` · `r4`) |
| 글자 | `Text` | `textStyle`(screenTitle · articleBody · t1~t14 Regular/Medium/Bold …) · `color`(`fg.*`) · `maxLines` · `align` |
| 버튼 | `ActionButton` | `variant` brandSolid · neutralSolid · neutralWeak · criticalSolid · brandOutline · neutralOutline · ghost / `size` xsmall~large / `layout` withText · iconOnly |
| 버튼 | `ActionChip` · `Chip`(Chip.Root · Chip.Label …) · `ToggleButton` · `Fab` | Chip: `variant` solid · outlineStrong · outlineWeak / `size` large · medium · small — 선택 표시는 `data-checked` (Root · Label 둘 다) |
| 표시 | `Badge` | `tone` neutral · brand · informative · positive · warning · critical / `variant` weak · solid · outline / `size` medium · large |
| 표시 | `Callout` · `InlineBanner` · `PageBanner` | Callout: `tone` neutral · informative · positive · warning · critical · magic |
| 표시 | `Avatar` · `ImageFrame` · `Skeleton` · `ProgressCircle` · `LoadingIndicator` | Avatar `size` 20~108 / ImageFrame `ratio` · `src` · `alt` / Skeleton `radius` 0 · 8 · 16 · full, `tone` |
| 입력 | `TextField`(Input · Textarea) · `Checkbox` · `RadioGroup` · `CheckSelectBox` · `RadioSelectBox` · `AttachmentInput` · `Switch` · `Select` · `DatePicker` | TextField `variant` outline · underline / `size` large · medium · Checkbox `size` large · medium (Indicator 는 `checked` 아이콘 필수) |
| 겹침 | `BottomSheet` · `Dialog` · `ContentDialog` · `Snackbar` · `ActionSheet` | Snackbar `variant` default · positive · critical |
| 목록 | `List`(ListItem · ListContent · ListTitle · ListDetail) · `Accordion` · `Tabs` | — |

날짜 선택 보조 export: `maxSelectionCount` · `excludeDates` · `rangeDayCountAtLeast` … (`DatePicker` 안 — 희망 일시 최대 3개 · 당일 다음 날 회색에 사용).

## 토큰 (CSS 변수 · 이 프로젝트가 쓰는 것)

| 종류 | 이름 | 출처 |
|---|---|---|
| 배경 | `--seed-color-bg-layer-basement` · `bg-layer-default` · `bg-brand-solid` · `bg-brand-weak` · `bg-neutral-weak` · `bg-warning-weak` · `bg-disabled` · `bg-neutral-inverted` | `vars/color/bg.d.ts` · `base.css` |
| 글자색 | `--seed-color-fg-neutral` · `fg-neutral-muted` · `fg-neutral-subtle` · `fg-neutral-inverted` · `fg-brand-contrast` · `fg-critical` · `fg-warning` · `fg-disabled` | `vars/color/fg.d.ts` |
| 선 | `--seed-color-stroke-neutral-weak` · `stroke-neutral-subtle` · `stroke-neutral-muted` · `stroke-brand-weak` | `vars/color/stroke.d.ts` |
| 간격 | `--seed-dimension-x0_5` ~ `x16` (x1=4px · x2=8 · x3=12 · x4=16 · x5=20 · x6=24 · x8=32 · x10=40 · x12=48 · x14=56) · `--seed-dimension-spacing-x-global-gutter` · `spacing-y-between-text` · `spacing-y-component-default` · `spacing-y-screen-bottom` · `spacing-y-nav-to-title` | `vars/dimension/` |
| 글자 크기 | `--seed-font-size-t1` ~ `t14` (t2=12 · t3=13 · t4=14 · t5=16 · t6=18 · t7=20 · t8=22 · t9=24 · t10=26) · `--seed-font-weight-regular` · `medium` · `bold` · `--seed-line-height-t1` ~ `t14` | `vars/font-size.d.ts` · `font-weight.d.ts` · `line-height.d.ts` |
| 모서리 | `--seed-radius-r0_5` ~ `r6` · `--seed-radius-full` (r2=8 · r3=12 · r4=16 · r6=24) | `vars/radius.d.ts` |
| 그림자 | `--seed-shadow-s1` · `s2` · `s3` | `vars/shadow.d.ts` |
| 모션 | `--seed-duration-d1` ~ `d6` · `--seed-duration-color-transition` · `--seed-duration-pressed-scale` · `--seed-timing-function-*` | `vars/duration.d.ts` · `timing-function.d.ts` |

## 브랜드 테마 덮어쓰기 (프로젝트 결정 — SEED 기본은 오렌지)

SEED 의 브랜드 의미 토큰은 기본이 당근 오렌지(`--seed-color-palette-carrot-*`)다. PRD §9 는 "오렌지는 앱 화면에 쓰지 않는다 · 버튼 · 녹색 글자는 진녹 #2B8024" 라고 정했다. 그래서 **토큰 이름은 그대로 두고 값만** 프로젝트 CSS 로 덮는다 (시안: `src/preview/shared/brand.css`).

| 덮는 토큰 | 값 | 근거 |
|---|---|---|
| `--seed-color-bg-brand-solid` · `-pressed` | #2B8024 · #226B1D | prd (§9 버튼 배경) |
| `--seed-color-fg-brand` | #2B8024 | prd (§9 녹색 글자 · 대비 약 5:1) |
| `--seed-color-fg-brand-contrast` · `--seed-color-stroke-brand-solid` | #1F6A1A · #2B8024 | prd + llm-inferred (눌림 · 선) |
| `--seed-color-bg-brand-weak` · `-pressed` · `--seed-color-stroke-brand-weak` | #EDF6EB · #DCEDD9 · #B9DCB4 | llm-inferred (진녹의 옅은 면) |

- 브랜드 밝은 녹색 #53B548 은 대응하는 SEED 의미 토큰이 없어 쓰지 않았다 (흰 배경 대비 2.6:1). 사용자가 진녹 #2B8024 만 쓰기로 결정했다 — 밝은 녹색은 쓰지 않고 Custom 토큰으로도 등록하지 않는다.


## 추가 확인 토큰 (시안 회차 2) — 출처 node_modules/@seed-design/css/base.css
- `--seed-color-stroke-warning-solid` · `--seed-color-stroke-neutral-contrast` (확인함)
- `Chip` size: large 높이 40px · medium 36px · small 32px (node_modules/@seed-design/css/recipes/chip.css)

## 추가 확인 (토스 스타일 재설정) — 출처 node_modules/@seed-design/css/base.css · recipes/
- `--seed-font-size-t11`(28) · `t12`(32) · `t13`(40) · `t14`(48) 확인 — 큰 총액은 `t13`. `--seed-radius-r5`(20) 확인.
- 선택 행 = `RadioGroup`(`RadioGroupField.Root` 안의 `RadioGroup.Root` · `Item` · `ItemControl`, `size` large · medium), 연회색 알약 = `Chip variant="solid"`(recipes/chip.d.ts), 얇은 막대는 Custom `QuestionProgress`.

## 추가 확인 (B안 선택 정리) — 출처 node_modules/@seed-design/css/base.css · react/lib/components/
- 토큰: `--seed-dimension-x1_5` · `x3_5` · `x7` · `x16` · `--seed-color-bg-warning-weak` · `--seed-color-fg-warning-contrast` · `--seed-color-stroke-brand-solid` · `--seed-radius-r5` 확인.
- 컴포넌트: `Grid`(`columns` 숫자 = `repeat(n, minmax(0, 1fr))`, `Grid/Grid.d.ts`) · `SelectBox`(`CheckSelectBox` · `RadioSelectBox`, `SelectBox/`). `SelectBox` 의 선택선은 `--seed-color-stroke-neutral-contrast`(검정, `recipes/select-box.css`)라 선택 = 진녹 규칙과 맞지 않아 쓰지 않고 Custom `SelectTile` 로 등록했다.
- `Badge` size 는 medium · large (`recipes/badge.d.ts`) — 견적 기한 알약은 `Badge tone="warning" variant="weak" size="large"`.


## 추가 확인 (PRD v2 새 화면 12개 · 2026-11-06) — 출처 node_modules/@seed-design/react/lib/components/ · css/recipes/
- 컴포넌트(react 2.6.1 에서 폴더 · `.namespace.d.ts` 확인): `Switch`(Root · Control · Thumb · Label · HiddenInput) · `Tabs`(Root · List · Trigger · Indicator · Content) · `List`(Root · Item · Prefix · Content · Title · Detail · Suffix) · `NotificationBadge`(+ `NotificationBadgePositioner`) · `ChipTabs` · `SegmentedControl` · `Select` · `Menu` · `Avatar`(size 20~108, recipes/avatar.d.ts) · `ImageFrame`(stroke) — 모두 `index.d.ts` export.
- SEED 에 **없는 것**(→ Custom 등록): 하단 탭 바(앱 하단 3칸 · 라벨) · 채팅 말풍선 · 4칸 단계 막대. 토큰 `--seed-dimension-x18` 없음(x16 다음 x16 + x2 계산으로 72).
- 토큰(base.css 확인): `--seed-color-bg-critical-solid` · `--seed-color-fg-critical` · `--seed-color-fg-neutral-inverted` · `--seed-dimension-x4_5` · `x9` · `x13` 존재.

## 브랜드 색 변경 (2026-11-10 · design-rules §20.21 — 위 "진녹 덮기" 표를 대신한다)

패키지(`@seed-design/css` all.css)에서 확인한 이름만 쓴다: `--seed-color-bg-positive-solid` · `-pressed` · `-weak` · `-weak-pressed` · `--seed-color-fg-positive` · `--seed-color-fg-positive-contrast` · `--seed-color-stroke-positive-solid` · `--seed-color-stroke-positive-weak`. 브랜드 8개 + positive 8개 = 16개를 brand.css 에서 값만 덮는다. 값 · 대비 · 배정은 design-rules.md §20.21. SEED warning(`--seed-color-palette-yellow-*` 계열)은 바꾸지 않는다.
