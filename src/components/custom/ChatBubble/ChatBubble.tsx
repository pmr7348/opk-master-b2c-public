import type { ReactNode } from "react";
import "./ChatBubble.css";

type Props = {
  variant: "mine" | "master";
  /** master 말풍선 위 이름 */
  name?: string;
  time?: string;
  /** 사진을 보낸 말풍선 */
  photo?: string;
  photoAlt?: string;
  children?: ReactNode;
  testId?: string;
  /** 대화 중 새로 생긴 말풍선 — 올라오며 나타남 (처음 열 때 있던 것은 false) */
  fresh?: boolean;
};

/** 대화 말풍선 — 내 말은 그린 면 · 오른쪽, 기사님 말은 흰 면 · 왼쪽 + 이름 (custom-registry: ChatBubble). 시스템 카드는 화면이 흰 카드로 둔다 */
export function ChatBubble({ variant, name, time, photo, photoAlt, children, testId, fresh }: Props) {
  return (
    <div className={`cb cb--${variant}`} data-testid={testId} data-fresh={fresh ? "" : undefined}>
      {variant === "master" && name ? <span className="cb__name">{name}</span> : null}
      {photo ? <img className="cb__photo" src={photo} alt={photoAlt ?? ""} /> : null}
      {children ? <p className="cb__bubble">{children}</p> : null}
      {time ? <span className="cb__time">{time}</span> : null}
    </div>
  );
}
