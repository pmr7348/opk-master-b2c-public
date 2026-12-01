// 시안용 임시 문구 — 모션·인터랙션 데모 진입 (버리는 코드). design/03-rules/motion-review.md 와 짝.
import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { Snackbar, Switch } from "@seed-design/react";
import "@seed-design/css/all.css";
import "../../styles/brand.css";
import "../shared/brand-v2.css";
import "../../styles/app.css";
import "../../styles/screens.css";
import "../../styles/auth.css";
import "../../styles/round11.css";
import "../../styles/round12.css";
import "./motion.css";
import { MoCard, RmCtx } from "./frame.tsx";
import * as D from "./Demos.tsx";

function Section({ title }: { title: string }) {
  return <h2 className="mo-sec">{title}</h2>;
}

function Demo() {
  const [rm, setRm] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    document.documentElement.dataset.rm = rm ? "on" : "off";
  }, [rm]);
  return (
    <RmCtx.Provider value={rm}>
      <Snackbar.RootProvider>
        <div className="mo-page">
          <header className="mo-top">
            <h1>모션 데모 · 구현 대상 30 (필수 11 + 권장 code 19)</h1>
            <p>카드마다 [모션 없음 / 모션 있음]을 바꿔 가며 눌러 보세요. 없음 = 지금 앱 그대로.</p>
            <Switch.Root className="mo-rm" size="24" checked={rm} onCheckedChange={setRm}>
              <span>모션 줄이기 켜기 (이동 · 확대 · 반복 끔)</span>
              <Switch.HiddenInput aria-label="모션 줄이기" />
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
            </Switch.Root>
          </header>

          <Section title="공통" />
          <MoCard id="mo-01" name="눌림 피드백" prio="필수" desc="버튼 · 카드 · 타일을 누르면 98%로 살짝 작아지고 면색이 바뀐다 (SEED 기본 값).">
            <D.D01 />
          </MoCard>
          <MoCard id="mo-02" name="화면 전환 (앞으로 · 뒤로)" prio="필수" desc="앞으로는 오른쪽에서 24px + 페이드 250ms, 뒤로는 반대 방향.">
            <D.D02 />
          </MoCard>
          <MoCard id="mo-03" name="시트 열림 · 닫힘" prio="필수" desc="SEED BottomSheet 기본 동작 유지." noToggle>
            <D.D03 />
          </MoCard>
          <MoCard id="mo-04" name="다이얼로그 열림 · 닫힘" prio="필수" desc="SEED Dialog 기본 동작 유지." noToggle>
            <D.D04 />
          </MoCard>
          <MoCard id="mo-05" name="토스트 등장 · 퇴장" prio="필수" desc="SEED Snackbar 기본 동작 유지." noToggle>
            <D.D05 />
          </MoCard>
          <MoCard id="mo-06" name="스켈레톤 → 내용 교체" prio="권장" desc="뼈대가 사라지며 실제 내용이 250ms 페이드로 들어온다. 뼈대 반짝임은 SEED 기본.">
            <D.D06 />
          </MoCard>
          <MoCard id="mo-07" name="안내 박스 등장 (펼침)" prio="권장" desc="안내가 생길 때 아래 내용이 튀지 않고 300ms 동안 밀려 내려간다.">
            <D.D07 />
          </MoCard>
          <MoCard id="mo-08" name="오류 흔들기" prio="필수" desc="입력 오류 때 입력칸이 좌우로 4px, 300ms 한 번. 빨간 선은 그대로 남는다.">
            <D.D08 />
          </MoCard>
          <MoCard id="mo-09" name="처리 중 표시" prio="필수" desc="SEED ActionButton loading · ProgressCircle 기본 동작 유지." noToggle>
            <D.D09 />
          </MoCard>
          <MoCard id="mo-10" name="완료 체크" prio="권장" desc="체크 원이 85% → 100%로 튀어 오르고 문구가 이어서 올라온다 (300ms · 한 번).">
            <D.D10 />
          </MoCard>
          <D.ExcludedCard id="mo-11" name="금액 카운트업" reason="사용자 결정 D — 쓰지 않음. 금액은 끝값을 바로 보여 준다 (mo-25 · mo-39 도 끝값 표시)." />
          <MoCard id="mo-12" name="값 바뀜 강조 · 새 줄 삽입" prio="권장" desc="새 내역 줄이 위에서 펼쳐지며 옅은 진녹이 한 번 반짝이고 사라진다.">
            <D.D12 />
          </MoCard>
          <MoCard id="mo-13" name="진행 막대 칸 채움" prio="권장" desc="단계가 넘어갈 때 새 칸이 왼쪽에서 오른쪽으로 250ms 차오른다.">
            <D.D13 />
          </MoCard>
          <MoCard id="mo-15" name="탭 전환 목록 교체" prio="권장" desc="탭 막대(SEED 기본) + 목록이 아래에서 8px 올라오며 바뀐다.">
            <D.D15 />
          </MoCard>
          <MoCard id="mo-16" name="선택 타일 선택" prio="필수" desc="선택 면이 150ms에 걸쳐 바뀌고 체크가 튀어 오른다. 누르는 동안 98%.">
            <D.D16 />
          </MoCard>
          <MoCard id="mo-17" name="잠긴 토글 흔들기" prio="권장" desc="끌 수 없는 토글을 누르면 그 줄이 한 번 흔들리고 이유 토스트가 뜬다.">
            <D.D17 />
          </MoCard>

          <Section title="시작 (스플래시 · 온보딩 · 로그인)" />
          <MoCard id="mo-20" name="스플래시 로고 등장" prio="권장" desc="로고가 300ms 동안 85% → 100%로 자리 잡고, 홈이 페이드로 이어진다 (전체 1.5초 안).">
            <D.D20 />
          </MoCard>
          <MoCard id="mo-21" name="온보딩 장 전환" prio="권장" desc="그림은 48px, 글은 8px 올라오며 바뀌고 현재 점이 길어진다.">
            <D.D21 />
          </MoCard>
          <MoCard id="mo-23" name="로그인·가입 시트 단계 전환" prio="권장" desc="시트 안 내용이 옆으로 이어지고 시트 높이가 같이 변한다.">
            <D.D23 />
          </MoCard>

          <Section title="실측 의뢰" />
          <MoCard id="mo-24" name="질문 단계 전환" prio="필수" desc="다음 질문은 오른쪽에서, 이전 질문은 왼쪽에서 들어오고 위 막대 칸이 한 칸 차오른다.">
            <D.D24 />
          </MoCard>
          <MoCard id="mo-25" name="예상 가격대 공개" prio="권장" desc="계산 중 표시 뒤 카드가 튀어 오르고 금액은 끝값을 바로 보여 준다 (카운트업 없음).">
            <D.D25 />
          </MoCard>
          <MoCard id="mo-26" name="지역 밖 알림 신청 완료" prio="권장" desc="회색 안내 면이 진녹 옅은 면으로 바뀌고 체크가 튀어 오른다.">
            <D.D26 />
          </MoCard>

          <Section title="주문" />
          <MoCard id="mo-27" name="주문 상태 카드 전환" prio="필수" desc="상태 그림이 튀어 오르고 제목이 이어 올라오며, 진행 막대가 새 칸만 차오른다.">
            <D.D27 />
          </MoCard>

          <Section title="완료 · 후기" />
          <MoCard id="mo-31" name="사진 로드 페이드" prio="권장" desc="사진이 늦게 와도 빈 칸 색 위에서 250ms 페이드로 나타난다.">
            <D.D31 />
          </MoCard>
          <MoCard id="mo-32" name="별점 선택" prio="권장" desc="고른 별까지 40ms 간격으로 하나씩 튀어 오르며 채워진다.">
            <D.D32 />
          </MoCard>
          <MoCard id="mo-33" name="완료 축하 (코드판)" prio="권장" desc="3D 아이콘이 --op-motion-slow(500ms)로 튀어 오르고 점 10개가 한 번 퍼진다. 이 모션에만 500ms를 쓴다. Blender 판(mo-45)이 나오면 같은 자리를 교체.">
            <D.D33 />
          </MoCard>

          <Section title="채팅 · 통화" />
          <MoCard id="mo-35" name="새 말풍선 등장" prio="필수" desc="새 말풍선이 8px 올라오며 250ms 페이드로 나타난다. 처음 열 때 있던 말풍선은 움직이지 않는다.">
            <D.D35 />
          </MoCard>
          <MoCard id="mo-36" name="번호 공유 경고 입력창 강조" prio="권장" desc="보내기를 누르면 입력창 테두리가 빨갛게 켜졌다 1.4초에 걸쳐 사라진다 + 안내 토스트.">
            <D.D36 />
          </MoCard>
          <MoCard id="mo-38" name="안심번호 연결 중" prio="권장" desc="연결되는 동안만 퍼지는 원이 반복되고, 연결되면 멈추며 체크가 나타난다.">
            <D.D38 />
          </MoCard>

          <Section title="지갑 · 오류" />
          <MoCard id="mo-39" name="충전 완료 (지갑)" prio="권장" desc="잔액은 끝값을 바로 보여 주고, 새 내역 줄 펼침 + 반짝임을 한 번에.">
            <D.D39 />
          </MoCard>
          <MoCard id="mo-43" name="오류 화면 진입" prio="권장" desc="아이콘은 튀어 오르되 흔들지 않고, 제목과 할 일 안내가 순서대로 올라온다. 불안을 키우지 않는다.">
            <D.D43 />
          </MoCard>

          <Section title="Blender 3D 모션 (완료 축하 1개만 시범 · 나머지 제외)" />
          <D.BlenderStill id="mo-45" name="완료 축하 3D — 자리 예약 (제작은 별도)" src="/assets/3d-icon-gpt/status/celebrate.png" note="mo-33 코드판과 같은 자리 · 같은 크기(아이콘 칸 64~96px 정사각)에서 교체. 파일: 투명 webm 256px + 정지 PNG(마지막 프레임). 모션 줄이기 · 로드 실패면 정지 PNG." />
          <D.ExcludedCard id="mo-46" name="빈 화면 3D" reason="사용자 결정 A·F — 이번 구현 제외 (정지 이미지 유지)." />
          <D.ExcludedCard id="mo-47" name="온보딩 히어로 3D" reason="사용자 결정 A·F·E — 제외 (반복 모션 금지)." />
          <D.ExcludedCard id="mo-48" name="기사 찾는 중 3D" reason="사용자 결정 A·F·E — 제외 (반복 모션 금지)." />
          <Section title="이번 구현에서 뺀 선택 후보 (code 13개)" />
          <D.ExcludedCard id="mo-sel" name="mo-14 18 19 22 28 29 30 34 37 40 41 42 44" reason="사용자 결정 A — 이번 구현 제외. 데모도 만들지 않음." />
        </div>
        <Snackbar.Region>
          <Snackbar.Renderer />
        </Snackbar.Region>
      </Snackbar.RootProvider>
    </RmCtx.Provider>
  );
}

createRoot(document.getElementById("root")!).render(<Demo />);
