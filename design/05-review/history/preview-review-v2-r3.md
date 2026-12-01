# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B · 토스 소프트 카드) × home · my-orders · my · chat(default) · measure-request(default) + 비교 기준 order-detail(quote-ready) · quote-checkout(default) · 검수일 2026-11-06 · 회차 3 (v2)
- 캡처: design/05-review/preview/b--home.png · b--my-orders.png · b--my.png · b--chat.png · b--measure-request.png · b--order-detail.png · b--quote-checkout.png 전부 (화면마다 mobile 390×844 · 전체 길이 캡처)
- 시안 해시: sha256:bedc7b5eafe73150383e072cfc69a13d7f1c65e056f890ef5b1d08aa0a9b78d7

> v2 회차 3 (재검수). 앞 회차 판정은 design/05-review/history/preview-review-v2-r2.md 로 남김. 지적 id 는 이어 쓴다.
> code-hash --preview 결과 = index.json previewHash 일치 확인 (sha256:bedc7b5e…78d7).
> 방향은 G3 에서 B 로 확정 — a--*.png 는 판정하지 않음 (열어 본 a--home.png 는 A 주문 상세 화면이 그대로 들어 있어 A 캡처가 화면별 내용이 아님 — 판정 대상 아님).
> 고정 점검: `design/rules/audit-checks.project.md` 없음 — 건너뜀.
> 문구는 판정하지 않음 (시안 임시 문구). 줄바꿈처럼 레이아웃에 보이는 것만 G 로 본다.
> preview 모드라 수치는 적지 않음. 360 · 430 폭은 이번에도 시안 서버(localhost:5412)를 Playwright 로 직접 열어 봤다 (검수자 임시 폴더에만 저장 · 공식 캡처 아님). home 도어 그리드는 360 · 390 · 430 의 칸 · 아이콘 · 라벨 상자 위치를 스크립트로 서로 비교했다 (상대 비교만 적음).

## 지적
| id | 안.화면 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 상태 |
|---|---|---|---|---|---|---|---|
| pv-13 | b.measure-request | Minor | ui-detail:L · law:유사의 법칙 · usability:이해가능성 | (회차 1 해결) 「모르겠어요」 아이콘이 다른 8개와 같은 재질 · 무게 | - | rules-builder | resolved |
| pv-15 | b.measure-request | Minor | law:근접의 법칙 · ui-detail:B | (회차 1 해결) 보충 줄 없는 타일의 빈 줄 자리 없음 | - | rules-builder | resolved |
| pv-16 | b.measure-request | Minor | ui-detail:D | (회차 1 해결) 9칸 아이콘 왼쪽 선 · 위 여백 · 라디오 높이 일치 | - | rules-builder | resolved |
| pv-17 | b.quote-checkout (360 폭) | Minor | ui-detail:G | (앞 회차) 360 에서 환불 둘째 문장 꼬리 두 어절이 둘째 줄에 남았다. → 이번: "제작이 시작되면 단순" / "변심으로는 환불이 안 돼요" 로 두 줄 길이가 고르게 꺾여 꼬리 매달림이 없어졌다. 390 · 430 은 한 줄. ("단순 / 변심" 사이 꺾임은 P4 에서 `keep-all` · 의미 단위 묶음으로 더 다듬을 수 있으나 판정을 막지 않음) | - | rules-builder | resolved |
| pv-18 | b.home | Major | prd · usability:이해가능성 · usability:일관성 · law:유사의 법칙 | (앞 회차) 사례 4장 사진 속 문 종류와 캡션이 맞지 않았다. → 이번: 사진을 원본으로 직접 열어 확인. ① 「2연동 슬라이딩」 case-two-sliding — 손잡이 둘(왼쪽 문짝 앞끝 · 오른쪽 문짝 뒤끝)의 문짝 **2장**이 겹쳐 선 미서기, 뒤로 주방 아일랜드. ② 「퍼펙트 슬라이딩」 case-perfect-sliding — 가는 프레임 문짝 **4장**이 한쪽으로 겹쳐 모인 연동형, 뒤로 다이닝 테이블. ③ 「여닫이」 case-swing — 왼쪽 경첩 3개로 **한 짝이 안쪽으로 열린** 여닫이, 뒤로 현관문. ④ 「폴딩」 case-folding — 경첩으로 이어진 문짝이 **지그재그로 접힌** 폴딩, 뒤로 발코니 창. 4장 모두 캡션 종류 · 장소(거실-주방 · 거실-다이닝 · 현관 · 거실-발코니)가 사진과 맞고, 바로 위 도어 그리드 · 실측 의뢰 타일 설명("3~6개가 연결돼 한쪽으로 모여" · "2개가 옆으로 밀려" · "밀고 당겨" · "접히면서")과도 맞는다. 360 · 430 에서도 같은 4장 · 같은 순서 | - | rules-builder | resolved |
| pv-19 | b.home · b.chat (390 · 360 폭) | Minor | ui-detail:G | (앞 회차) 가운뎃점이 줄 끝에 매달렸다. → 이번: home 주문 카드는 "11월 12일(목)까지 확인해 주세요" / "김도현 기사님" 두 줄, chat 상태 카드는 "견적이 도착했어요" / "11월 12일(목)까지" 로 처음부터 나뉘어 360 · 390 · 430 모두 같은 모양이다 | - | rules-builder | resolved |
| pv-20 | b.order-detail ↔ b.home · b.chat · b.my | Minor | usability:일관성 · law:유사의 법칙 · ui-detail:A | (앞 회차) order-detail 머리글만 평면 아이콘이었다. → 이번: 머리글이 home 주문 카드와 같은 3D `status/quote` 아이콘으로 바뀌어 같은 상태를 같은 그림으로 말한다 | - | rules-builder | resolved |
| pv-21 | b.measure-request | Minor | ui-detail:D · law:근접의 법칙 | (앞 회차) 행거 · 폴딩 줄 설명 시작선이 어긋났다. → 이번: 폴딩 칸이 보충 줄 높이만큼 자리를 둬 "문짝이 접히면서 열려요" 가 행거 설명 "바닥 레일 없이" 와 같은 높이에서 시작한다. 360 · 430 도 같다 | - | rules-builder | resolved |
| pv-22 | b.measure-request (360 폭) | Minor | ui-detail:G | (앞 회차) 360 에서 「피벗」 설명만 세 줄로 꺾였다. → 이번: 설명이 "가운데 축으로" / "돌아서 열려요" 두 줄이 되어 같은 줄 「여닫이」 설명("일반 방문처럼" / "밀고 당겨 열려요")과 줄 수 · 칸 높이가 같다. 390 도 두 줄 · 430 은 한 줄. 시안 shared/data.ts 문구가 content.json common.option.door-type.pivot.desc 현재 값과 같다 | - | ux-writer | resolved |
| pv-23 | b.chat | Minor | usability:예측가능성 · llm-inferred | (앞 회차) 빈 입력인데 [보내기] 가 진녹 활성이었다. → 이번: 빈 입력에서 회색 바탕 · 회색 아이콘 · 글자의 비활성 모양이라 누를 수 없음이 읽힌다. 360 에서도 아이콘 + 글자 유지 | - | rules-builder | resolved |
| pv-24 | b.my | Minor | prd | (앞 회차) 품질보증금 금액이 보이지 않았다. → 이번: 「품질보증금」 줄 오른쪽 › 앞에 맡긴 금액이 회색 보조 값으로 보인다. 360 에서도 한 줄로 잘리지 않는다 | - | rules-builder | resolved |
| pv-25 | b.home | Minor | usability:일관성 · llm-inferred | (앞 회차) 그리드 라벨이 의뢰 화면 이름과 달랐다. → 이번: 「퍼펙트 슬라이딩」 · 「2연동 슬라이딩」 · 「양개 슬라이딩」 으로 의뢰 타일 제목과 같은 이름이다 (「행거」 는 의뢰 타일 제목도 「행거」 + 보충 「히든」 이라 맞음) | - | rules-builder | resolved |
| pv-26 | b.my-orders | Minor | usability:일관성 · ui-detail:H | (앞 회차) 견적 도착 카드만 › 가 없었다. → 이번: 세 카드 모두 머리 오른쪽 같은 자리에 › 가 있다 | - | rules-builder | resolved |
| pv-27 | b.home (360 폭) | Minor | ui-detail:G · ui-detail:D | (앞 회차) 360 에서 「퍼펙트 슬라이딩」 라벨만 두 줄이라 첫 줄 세 칸의 라벨 높이가 달랐다. → 이번: 9칸 모두 라벨 자리가 두 줄 높이로 같아졌다. 360 에서 「퍼펙트 슬라이딩」 은 여전히 "퍼펙트" / "슬라이딩" 두 줄이지만, 같은 줄 세 칸의 칸 높이 · 아이콘 위치 · 라벨 첫 줄 시작 높이가 같아 한 줄로 고르게 읽힌다. 390 · 430 은 세 칸 모두 한 줄. 360 · 390 · 430 모두 3×3 유지 · 가로 넘침 없음 | - | rules-builder | resolved |
| pv-28 | b.home (390 · 430 폭 · 360 둘째 · 셋째 줄) | Minor | ui-detail:B · llm-inferred | pv-27 수정의 회귀. 라벨 자리를 두 줄 높이로 잡고 글자는 위에 붙여, 한 줄 라벨 칸(390 · 430 은 9칸 전부, 360 은 「퍼펙트 슬라이딩」 외 8칸)에는 라벨 아래에 빈 한 줄이 남는다. 칸 위 여백(칸 위 → 아이콘)보다 아래 여백(라벨 → 칸 아래)이 눈에 띄게 커서 칸 안 묶음이 위로 쏠려 보인다. 칸끼리는 모두 같은 모양이라 정렬은 깨지지 않음 | 두 줄 자리를 남기되 아이콘 + 라벨 묶음을 칸 안에서 세로 가운데로 두거나(위아래 여백을 같게), 두 줄 자리 확보를 라벨이 실제로 꺾이는 좁은 폭에서만 쓴다. P4 에서 반영해도 됨 | rules-builder | open |

## 반응형 확인 (360 · 430 — 시안 서버 직접 열기 · 공식 캡처 아님)
- 방법: B × home · my-orders · my · chat · measure-request · quote-checkout · order-detail 를 360 · 390 · 430 폭(높이 844)으로 열어 문서 가로 폭과 창 폭 비교 · 화면 밖 요소 수를 스크립트로 세고, home 도어 그리드와 measure-request 전체를 직접 열어 봤다.
- **넘침 · 가로 스크롤: 없음.** 21장 모두 문서 가로 폭 = 창 폭, 화면 밖 요소 0.
- **home 도어 그리드:** 세 폭 모두 3×3 · 9칸 같은 높이 · 같은 줄 아이콘 위치 같음 · 라벨 상자 높이 같음 · 라벨 첫 줄 시작 높이 같음. 남은 것은 한 줄 라벨 아래 빈 줄(pv-28).
- **measure-request:** 360 · 390 · 430 모두 2열 타일 유지. 아이콘 왼쪽 선 · 제목 시작선이 8칸 모두 같고, 라디오는 왼쪽 열 · 오른쪽 열 각각 같은 자리(칸 오른쪽 위)이며 전체 폭 「모르겠어요」 칸의 라디오도 오른쪽 열 라디오와 같은 세로선 · 같은 위 여백이다. 「모르겠어요」 는 가로 배치라 아이콘 고정 칸 오른쪽에서 제목이 시작하고, 제목이 아이콘 세로 가운데에 맞는다. 줄마다 설명 줄 수가 같다(360: 피벗 · 여닫이 두 줄, 행거 · 폴딩 두 줄 / 430: 포켓 · 피벗 · 폴딩만 한 줄이지만 같은 줄 짝 칸 높이는 같고 설명 시작 높이 같음).
- **나머지 화면(my-orders · my · chat · order-detail · quote-checkout):** 이번 변경 범위 밖이며 공식 390 캡처에서 앞 회차와 같은 모양 — 회귀 없음.

## 판정 메모 — 같은 앱으로 보이는가
- **보인다.** 앞 회차 남은 두 건(pv-22 · pv-27)이 풀렸다. 피벗 설명이 360 에서도 두 줄이라 의뢰 화면 8칸이 줄마다 같은 높이로 읽히고, 홈 그리드는 좁은 폭에서도 칸 모양이 같다.
- 새로 생긴 것은 pv-27 수정이 남긴 칸 안 아래 여백(pv-28 · Minor) 하나다. 판정을 막지 않으며 P4 에서 다듬으면 된다.

## 요약
- Critical 0 · Major 1 · Minor 14 (미해결 Critical 0 · Major 0 · Minor 1 — pv-28(rules-builder))
- 판정: PASS — 미해결 Critical/Major 0 · 라운드 3/3 (남은 Minor 1건은 P4 에서 반영)
