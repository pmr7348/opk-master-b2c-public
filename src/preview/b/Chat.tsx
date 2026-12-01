// 시안용 임시 문구 — B안 / 채팅 (default). 새 화면 방향 확인용
import { useState } from "react";
import { ActionButton } from "@seed-design/react";
import { IcChevron } from "../shared/icons";
import { Appbar } from "../shared/toss";
import { Icon3d, ico } from "./newparts";

const Send = () => <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12l16-8-6 16-3-7z" /></svg>;

export function ChatB() {
  const [text, setText] = useState("");
  return (
    <div className="t-page tb tn tn-chat">
      <Appbar title="김도현 기사님" />
      <div className="tb-stack tn-stack">
        <section className="tb-card tn-statuscard" aria-label="주문 상태">
          <Icon3d src={ico("chat-bubble")} size={40} />
          <span className="tn-statuscard__text"><span className="tn-statuscard__title">견적이 도착했어요</span><span className="t-cap">11월 12일(목)까지</span></span>
          <button className="tn-link">주문 상세<IcChevron size={16} /></button>
        </section>

        <p className="tn-date">11월 5일(목)</p>

        <div className="tn-msg tn-msg--master">
          <span className="t-cap">김도현 기사님</span>
          <p className="tn-bubble">안녕하세요, 실측 결과 정리해서 견적 올렸어요. 궁금한 점은 편하게 물어보세요.</p>
          <span className="tn-time">오후 2:10</span>
        </div>
        <div className="tn-msg tn-msg--mine">
          <p className="tn-bubble">문틀이 기울어진 건 시공할 때 맞춰 주시는 거죠?</p>
          <span className="tn-time">오후 2:14</span>
        </div>
        <div className="tn-msg tn-msg--master">
          <p className="tn-bubble">네, 레벨 조정까지 견적에 포함돼 있어요.</p>
          <span className="tn-time">오후 2:16</span>
        </div>

        <section className="tn-syscard" aria-label="주문 상태 변화">
          <span className="tn-syscard__title">견적이 도착했어요</span>
          <span className="t-cap tn-warnline">11월 12일(목)까지 확인해 주세요</span>
          <ActionButton variant="neutralWeak" size="medium">견적 확인하기</ActionButton>
        </section>
      </div>

      <div className="tn-inputbar">
        <input className="tn-input" placeholder="기사님께 궁금한 걸 남겨 보세요" aria-label="메시지" value={text} onChange={(e) => setText(e.target.value)} />
        <ActionButton variant="brandSolid" size="medium" data-testid="send-message" disabled={text.trim() === ""}><span className="tn-send"><Send />보내기</span></ActionButton>
      </div>
    </div>
  );
}
