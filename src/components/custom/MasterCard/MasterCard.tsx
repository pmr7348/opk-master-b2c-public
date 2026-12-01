import { ActionButton, Avatar, Badge, Icon, PrefixIcon } from "@seed-design/react";
import { t } from "../../../lib/content.ts";
import { masterName } from "../../../lib/format.ts";
import { IcChat, IcPhone, IcShield, IcStar } from "../../../lib/icons.tsx";
import "./MasterCard.css";

type Props = {
  name: string;
  company: string;
  rating: string;
  reviews: number;
  /** 상태의 주 버튼이 기사님께 전화인 상태(measure-scheduled · measuring)에서는 false — 채팅 1개(전체 폭)만 */
  showCall?: boolean;
  callTestId?: string;
  /** 프로필 사진 주소 (가안 사진) — 없거나 못 불러오면 이니셜 원 */
  photo?: string;
  onCall?: () => void;
  onChat?: () => void;
  /** 전화 안내 한 줄 — 카드 안 버튼 바로 위 (ui-41 · master-call-note) */
  note?: string;
};

/** 기사님 카드 안 한 묶음 — 신뢰 정보 + 전화 · 채팅 + 안심번호 안내 (custom-registry: MasterCard) */
export function MasterCard({ name, company, rating, reviews, showCall = true, callTestId = "master-call", photo, onCall, onChat, note }: Props) {
  return (
    <div className="mc" data-testid="master-card">
      <div className="mc__top">
        <Avatar.Root size="48">
          {photo ? <Avatar.Image src={photo} alt={t("common.order.master.avatar-alt", { name })} /> : null}
          <Avatar.Fallback>{name.slice(0, 1)}</Avatar.Fallback>
        </Avatar.Root>
        <div className="mc__info">
          <div className="mc__name-row">
            <span className="mc__name">{masterName(name)}</span>
            <Badge tone="positive" variant="weak" size="medium">
              {t("common.order.master.badge")}
            </Badge>
          </div>
          <div className="mc__meta">
            <span className="mc__star">
              <Icon svg={IcStar} size="x3_5" />
            </span>
            <span>{t("common.order.master.meta", { rating, reviews, company })}</span>
          </div>
        </div>
      </div>
      {note ? (
        <p className="mc__call-note" data-testid="master-call-note">
          {note}
        </p>
      ) : null}
      <div className={showCall ? "mc__actions" : "mc__actions mc__actions--one"}>
        {showCall ? (
          <ActionButton variant="neutralWeak" size="medium" data-testid={callTestId} onClick={onCall}>
            <PrefixIcon svg={IcPhone} />
            {t("common.order.master.call")}
          </ActionButton>
        ) : null}
        <ActionButton variant="neutralWeak" size="medium" data-testid="master-chat" onClick={onChat}>
          <PrefixIcon svg={IcChat} />
          {t("common.order.master.chat")}
        </ActionButton>
      </div>
      <p className="mc__note">
        <Icon svg={IcShield} size="x4" />
        <span>{t("common.order.master.phone-note")}</span>
      </p>
    </div>
  );
}
