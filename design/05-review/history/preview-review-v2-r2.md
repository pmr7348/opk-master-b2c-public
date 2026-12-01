# 시안 검수 (preview)
- 대상: src/preview/b(확정 방향 B · 토스 소프트 카드) × home · my-orders · my · chat(default) · measure-request(default) + 비교 기준 order-detail(quote-ready) · quote-checkout(default) · 검수일 2026-11-06 · 회차 2 (v2)
- 캡처: design/05-review/preview/b--home.png · b--my-orders.png · b--my.png · b--chat.png · b--measure-request.png · b--order-detail.png · b--quote-checkout.png 전부 (화면마다 mobile 390×844 · 전체 길이 캡처)
- 시안 해시: sha256:2bebe42ef81471c167e5595bd68dc0301a0063d149ce69f44ccefded5c7d8d2f

> v2 회차 2 (재검수). 앞 회차 판정은 design/05-review/history/preview-review-v2-r1.md 로 남김. 지적 id 는 이어 쓴다.
> code-hash --preview 결과 = index.json previewHash 일치 확인 (sha256:2bebe42e…d8d2f).
> 방향은 G3 에서 B 로 확정 — a--*.png 는 판정하지 않음.
> 고정 점검: `design/rules/audit-checks.project.md` 없음 — 건너뜀.
> 문구는 판정하지 않음 (시안 임시 문구). 줄바꿈처럼 레이아웃에 보이는 것만 G 로 본다.
> preview 모드라 수치는 적지 않음. 360 · 430 폭은 코디네이터 지시대로 시안 서버(localhost:5412)를 Playwright 로 직접 열어 봤다 (검수자 임시 폴더에만 저장 · 공식 캡처 아님).
> 사례 사진 의미 확인: Home.tsx 의 cases 목록이 가리키는 public/assets/photo/cases/*.webp 4장과 my-orders 썸네일 door-types/*.webp 3장을 원본 크기로 직접 열어 봤다.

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
| pv-22 | b.measure-request (360 폭) | Minor | ui-detail:G | 360 에서 「피벗」 설명이 여전히 "문 가운데" / "축을 중심으로" / "돌아서 열려요" 세 줄로 꺾여 이 줄 타일만 한 줄 길다 (390 · 430 은 두 줄). rules-builder 보고대로 줄바꿈 처리로는 안 줄고 문구를 줄여야 한다 | 설명을 360 칸에서 두 줄에 드는 길이로 줄인다 (예: 뜻만 남겨 "가운데 축으로 돌아 열려요" 정도 — 문구 결정은 ux-writer). P4 에서 content.json 반영 | ux-writer | open |
| pv-23 | b.chat | Minor | usability:예측가능성 · llm-inferred | (앞 회차) 빈 입력인데 [보내기] 가 진녹 활성이었다. → 이번: 빈 입력에서 회색 바탕 · 회색 아이콘 · 글자의 비활성 모양이라 누를 수 없음이 읽힌다. 360 에서도 아이콘 + 글자 유지 | - | rules-builder | resolved |
| pv-24 | b.my | Minor | prd | (앞 회차) 품질보증금 금액이 보이지 않았다. → 이번: 「품질보증금」 줄 오른쪽 › 앞에 맡긴 금액이 회색 보조 값으로 보인다. 360 에서도 한 줄로 잘리지 않는다 | - | rules-builder | resolved |
| pv-25 | b.home | Minor | usability:일관성 · llm-inferred | (앞 회차) 그리드 라벨이 의뢰 화면 이름과 달랐다. → 이번: 「퍼펙트 슬라이딩」 · 「2연동 슬라이딩」 · 「양개 슬라이딩」 으로 의뢰 타일 제목과 같은 이름이다 (「행거」 는 의뢰 타일 제목도 「행거」 + 보충 「히든」 이라 맞음) | - | rules-builder | resolved |
| pv-26 | b.my-orders | Minor | usability:일관성 · ui-detail:H | (앞 회차) 견적 도착 카드만 › 가 없었다. → 이번: 세 카드 모두 머리 오른쪽 같은 자리에 › 가 있다 | - | rules-builder | resolved |
| pv-27 | b.home (360 폭) | Minor | ui-detail:G · ui-detail:D | pv-25 로 라벨이 길어진 뒤, 360 에서 도어 그리드 첫 줄 「퍼펙트 슬라이딩」 만 "퍼펙트" / "슬라이딩" 두 줄로 꺾이고 같은 줄 「2연동 슬라이딩」 · 「양개 슬라이딩」 은 한 줄이라, 첫 줄 세 칸의 라벨 높이가 다르다 (칸 높이는 같아 깨지지는 않음). 390 · 430 은 세 칸 모두 한 줄 | 좁은 폭에서도 세 칸이 같은 모양이 되게 한다 — 라벨 영역을 두 줄 높이로 고정해 가운데 맞추거나, 3열 라벨 글자를 한 단계 줄이거나, 짧은 라벨을 쓴다면 의뢰 타일과 함께 바꾼다 (문구면 ux-writer). P4 에서 반영해도 됨 | rules-builder | open |

## 반응형 확인 (360 · 430 — 시안 서버 직접 열기 · 공식 캡처 아님)
- 방법: B × home · my-orders · my · chat · measure-request · quote-checkout 를 360 · 430 폭(높이 844)으로 열어 문서 가로 폭과 창 폭 비교 · 화면 밖 요소 수를 스크립트로 세고 전체 화면을 직접 열어 봤다.
- **넘침 · 가로 스크롤: 없음.** 12장 모두 문서 가로 폭 = 창 폭, 화면 밖 요소 0.
- **칸 수 유지:** home 도어 3×3 · 사례 2열, measure-request 2열 타일이 360 · 430 에서 그대로. 사례 4장 순서 · 캡션도 같다.
- **꺾임:** 남은 것은 360 피벗 설명 세 줄(pv-22 — ux-writer)과 360 「퍼펙트 슬라이딩」 그리드 라벨 두 줄(pv-27). 환불 문장(pv-17)은 고르게 두 줄로 바뀜. 360 의 폴딩 설명 두 줄 꺾임은 옆 행거 설명과 같은 두 줄이라 줄이 맞는다.

## 판정 메모 — 같은 앱으로 보이는가
- **보인다.** 앞 회차에 어긋나던 두 곳이 모두 풀렸다 — order-detail 머리글이 3D 아이콘(pv-20)이 되어 전 화면 3D 결이 같아졌고, 사례 사진이 캡션과 맞아(pv-18) 사례가 도어 그리드 · 의뢰 타일에서 배운 종류를 실제 모습으로 확인시켜 준다.
- my-orders 썸네일(2연동 · 퍼펙트 · 여닫이)도 원본을 열어 봤다 — two-sliding 은 손잡이 하나 · 겹친 문짝 2장, perfect-sliding 은 문짝 4장 연동, swing 은 고정창 옆 한 짝이 열린 여닫이라 카드 이름과 맞는다.
- 새로 생긴 큰 문제는 없다. pv-27 은 pv-25 수정이 360 에서 남긴 다듬기다.

## 요약
- Critical 0 · Major 1 · Minor 14 (미해결 Critical 0 · Major 0 · Minor 2 — pv-22(ux-writer) · pv-27(rules-builder))
- 판정: PASS — 미해결 Critical/Major 0 · 라운드 2/3 (남은 Minor 2건은 P4 에서 반영)
