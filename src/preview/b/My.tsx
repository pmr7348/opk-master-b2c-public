// 시안용 임시 문구 — B안 / 마이 (default). 새 화면 방향 확인용
import { Avatar } from "@seed-design/react";
import { IcChevron } from "../shared/icons";
import { Icon3d, MenuRow, TabBar, ico } from "./newparts";

export function MyB() {
  return (
    <div className="t-page tb tn">
      <header className="tn-appbar" />
      <div className="tb-stack tn-stack">
        <section className="tb-card tn-profile" aria-label="프로필">
          <Avatar.Root size="56"><Avatar.Fallback>홍</Avatar.Fallback></Avatar.Root>
          <div className="tn-order__text">
            <span className="t-sec-title">홍길동</span>
            <span className="t-cap">010-****-1234</span>
          </div>
        </section>

        <button className="tb-card tn-wallet" aria-label="내 지갑">
          <Icon3d src={ico("my-wallet")} size={40} />
          <span className="tn-wallet__text">
            <span className="t-cap">내 지갑</span>
            <span className="tn-wallet__amount">12,000원</span>
          </span>
          <IcChevron size={20} />
        </button>

        <section className="tb-card tn-menu">
          <MenuRow icon="my-profile" title="내 정보 수정" />
          <MenuRow icon="my-notification" title="알림 설정" />
          <MenuRow icon="my-deposit" title="품질보증금" value="320,000원" />
        </section>
        <section className="tb-card tn-menu">
          <MenuRow icon="my-support" title="고객센터 문의" />
          <MenuRow icon="my-terms" title="약관 · 정책" />
        </section>
        <section className="tb-card tn-menu">
          <MenuRow title="로그아웃" />
          <MenuRow title="탈퇴하기" muted />
        </section>
      </div>
      <TabBar current="my" badge={1} />
    </div>
  );
}
