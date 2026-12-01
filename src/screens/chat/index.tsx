import { Fragment, useRef, useState } from "react";
import { ActionButton, Box, Callout, Icon, PrefixIcon, Skeleton } from "@seed-design/react";
import { ChatBubble } from "../../components/custom/ChatBubble/ChatBubble.tsx";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { dateLabel, masterName } from "../../lib/format.ts";
import { IcBack, IcCamera, IcImage, IcPhone, IcSend } from "../../lib/icons.tsx";
import { openOrderDetail } from "../../lib/orders.ts";
import { goBack, navigate } from "../../lib/router.ts";
import type { ChatData, ChatMessage } from "../../lib/types.ts";
import { useResource } from "../../lib/useResource.ts";
import { statusCard } from "../order-detail/status.ts";
import { ErrorScreen } from "../_common/ErrorBlock.tsx";
import { AppSheet, Icon3d, useToast } from "../_common/kit.tsx";
import { useRequestAction } from "../_common/useRequestAction.ts";
import { CustomerSupportSheet } from "../_common/SupportSheet.tsx";
import { Bar, LoadingMessage } from "../_common/Loading.tsx";
import { AppBar } from "../_common/AppBar.tsx";
import { BottomActionArea } from "../_common/BottomActionArea.tsx";

const S = "screens.chat";
/** 전화번호 · 계좌번호처럼 보이는 글 — 보내지 않고 경고한다 */
const looksLikeNumber = (text: string) => /\d{2,4}[-\s]?\d{3,4}[-\s]?\d{4}/.test(text) || /\d{9,}/.test(text.replace(/\D/g, ""));
const timeLabel = () => new Date().toLocaleTimeString("ko-KR", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Seoul" });

export default function Chat() {
  const { resource, retry } = useResource<ChatData>("/api/chat");
  const bar = <AppBar onBack={() => goBack("order-detail")} />;
  if (resource.status === "loading") {
    // 실제 배치 그대로(§20.3 ui-13): 앱 바(뒤로 · 이름 · 전화) → 주문 상태 카드 → 말풍선 3개 → 입력 바 (LQ-015 · 폭 0 · 바탕과 같은 색 막대 없음)
    return (
      <div className="page page--chat">
        <header className="appbar appbar--chat" data-testid="app-bar">
          <ActionButton variant="ghost" size="medium" layout="iconOnly" aria-label={t("common.action.back")} onClick={() => goBack("order-detail")} data-testid="back-button">
            <Icon svg={IcBack} size="x6" />
          </ActionButton>
          <span className="appbar__title" aria-hidden="true">
            <Bar w={3} lh="t6" />
          </span>
          <span className="appbar__right" aria-hidden="true">
            <Bar w={2} lh="t5" />
          </span>
        </header>
        <main className="main chatmain" data-testid="chat-loading">
          <div className="card statuscard" aria-hidden="true">
            <Skeleton width="x10" height="x10" radius="16" tone="neutral" />
            <span className="statuscard__text statuscard__text--skel">
              <Bar w={4} lh="t4" />
              <Bar w={3} lh="t3" />
              <Bar w={2} lh="t2" />
            </span>
            <span className="statuscard__linkskel">
              <Bar w="full" lh="t5" />
            </span>
          </div>
          <div className="chatlog chat-skel" aria-hidden="true" data-testid="bubble-skeleton">
            <Skeleton className="skel-w5" height="x12" radius="16" tone="neutral" />
            <Skeleton className="skel-w4 chat-skel__mine" height="x10" radius="16" tone="neutral" />
            <Skeleton className="skel-w6" height="x12" radius="16" tone="neutral" />
          </div>
          <LoadingMessage text={t(`${S}.loading.loading-message`)} />
        </main>
        <div className="inputbar-wrap" aria-hidden="true">
          <div className="inputbar">
            <Skeleton width="x10" height="x10" radius="16" tone="neutral" />
            <Skeleton className="skel-grow" height="x12" radius="16" tone="neutral" />
            <Skeleton width="x16" height="x10" radius="16" tone="neutral" />
          </div>
        </div>
      </div>
    );
  }
  if (resource.status === "error") {
    return <ErrorScreen bar={bar} title={t(`${S}.error.exception-title`)} callout={t(`${S}.error.error-callout`)} retryLabel={t(`${S}.error.retry`)} onRetry={retry} testId="retry" />;
  }
  return <Room data={resource.data} />;
}

function Room({ data }: { data: ChatData }) {
  const K = data.kind;
  const [messages, setMessages] = useState<ChatMessage[]>(data.messages);
  const [text, setText] = useState(data.draft ?? "");
  const initialCount = useRef(data.messages.length);
  const [warn, setWarn] = useState(K === "number-warning");
  const [attachOpen, setAttachOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const toast = useToast();
  const head = statusCard(data.order);
  const name = masterName(data.master.name);
  const metaLines = head.lines.filter(Boolean);

  const send = async () => {
    const value = text.trim();
    if (!value) return;
    if (looksLikeNumber(value)) {
      setWarn(true);
      toast(t(`${S}.number-warning.number-warning-toast`), "number-warning-toast");
      return;
    }
    setWarn(false);
    setText("");
    const id = `m${messages.length + 1}`;
    setMessages((prev) => [...prev, { id, from: "mine", text: value, time: timeLabel(), day: "" }]);
    await post(id, { text: value });
  };
  const sendPhoto = async (src: string) => {
    setAttachOpen(false);
    const id = `m${messages.length + 1}`;
    setMessages((prev) => [...prev, { id, from: "mine", photo: src, time: timeLabel(), day: "" }]);
    await post(id, { photo: true });
  };
  // 서버가 받지 못하면 그 말풍선에 실패를 표시한다 (보낸 것처럼 보이지 않게) — [다시 시도] 로 같은 말을 다시 보낸다
  const post = async (id: string, body: { text: string } | { photo: true }) => {
    try {
      await api("/api/chat/messages", { method: "POST", body });
    } catch {
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, failed: true } : m)));
    }
  };
  const resend = async (m: ChatMessage) => {
    setMessages((prev) => prev.map((x) => (x.id === m.id ? { ...x, failed: false } : x)));
    await post(m.id, m.text ? { text: m.text } : { photo: true });
  };
  const openOrder = useRequestAction(openOrderDetail);

  /* 같은 날 · 같은 사람이 이어 보낸 말은 마지막만 시각을 보인다 */
  const days = messages.filter((m) => m.day).map((m) => m.day);
  const firstDay = days[0];

  return (
    <div className="page page--chat">
      <header className="appbar appbar--chat" data-testid="app-bar">
        <ActionButton variant="ghost" size="medium" layout="iconOnly" aria-label={t("common.action.back")} onClick={() => goBack("order-detail")} data-testid="back-button">
          <Icon svg={IcBack} size="x6" />
        </ActionButton>
        <span className="appbar__title" data-testid="chat-master-name">
          {name}
        </span>
        <ActionButton variant="ghost" size="medium" color="fg.neutralMuted" className="appbar__right" data-testid="call-masked" onClick={() => void navigate("masked-call")}>
          <PrefixIcon svg={IcPhone} />
          {t(`${S}.default.call-masked-label`)}
        </ActionButton>
      </header>

      <main className="main chatmain">
        {/* 주문 상태 시스템 카드 — 아이콘 40 + 상태 문장 + 기한 줄 + 보조 [주문 상세] */}
        {K === "closed" ? null : (
          <Box as="section" className="card statuscard" data-testid="order-status-card" aria-label={head.title}>
            <Icon3d file="chat-bubble" size={40} />
            <span className="statuscard__text">
              <span className="statuscard__title">{head.title}</span>
              {metaLines.map((l) => (
                <span className="metaline" key={l}>
                  {l}
                </span>
              ))}
            </span>
            <ActionButton variant="ghost" size="medium" color="fg.neutralMuted" data-testid="go-order-link" onClick={() => void openOrder.run(data.order)}>
              {t(`${S}.default.go-order-link`)}
            </ActionButton>
          </Box>
        )}

        {K === "closed" ? (
          <Box as="section" className="card statuscard" data-testid="order-status-card" aria-label={head.title}>
            <Icon3d file="chat-bubble" size={40} />
            <span className="statuscard__text">
              <span className="statuscard__title">{head.title}</span>
            </span>
            <ActionButton variant="ghost" size="medium" color="fg.neutralMuted" data-testid="go-order-link" onClick={() => void openOrder.run(data.order)}>
              {t(`${S}.closed.go-order-link`)}
            </ActionButton>
          </Box>
        ) : null}

        {K === "empty" ? (
          <Box as="section" className="card syscard" data-testid="empty-chat-card">
            <Icon3d file="empty-chat" size={64} />
            <h2 className="card__title card__title--lg">{t(`${S}.empty.empty-title`)}</h2>
            <p className="card__cap card__cap--flush">{t(`${S}.empty.empty-sub`)}</p>
          </Box>
        ) : (
          <div className="chatlog" data-testid="chat-log">
            {firstDay ? <p className="chatday">{dateLabel(firstDay)}</p> : null}
            {messages.map((m, i) => {
              const nextSame = messages[i + 1]?.from === m.from;
              return m.from === "master" ? (
                <ChatBubble key={m.id} fresh={i >= initialCount.current} variant="master" name={i === 0 || messages[i - 1].from !== "master" ? name : undefined} time={nextSame ? undefined : m.time}>
                  {m.text}
                </ChatBubble>
              ) : (
                <Fragment key={m.id}>
                  <ChatBubble fresh={i >= initialCount.current} variant="mine" time={nextSame ? undefined : m.time} photo={m.photo} photoAlt={m.photo ? t("common.alt.sent-photo") : undefined}>
                    {m.text}
                  </ChatBubble>
                  {m.failed ? (
                    <div className="chat-failed" role="alert" data-testid="message-failed">
                      <span>{t(`${S}.default.message-failed`)}</span>
                      <ActionButton variant="ghost" size="xsmall" color="fg.critical" data-testid="message-resend" onClick={() => void resend(m)}>
                        {t("common.error.retry")}
                      </ActionButton>
                    </div>
                  ) : null}
                </Fragment>
              );
            })}
            {K === "default" || K === "number-warning" ? <p className="chatday chatday--eta">{t(`${S}.default.reply-eta-band`)}</p> : null}
          </div>
        )}
      </main>

      {K === "closed" ? (
        <BottomActionArea>
          <p className="bottom-action-area__text" data-testid="closed-reason">
            {t(`${S}.closed.closed-reason`)}
          </p>
          <ActionButton variant="brandSolid" size="large" className="full" data-testid="contact-support" onClick={() => setSupportOpen(true)}>
            {t(`${S}.closed.contact-support`)}
          </ActionButton>
        </BottomActionArea>
      ) : (
        <div className="inputbar-wrap">
          {warn ? (
            <div className="inputbar-warn">
              <Callout.Root tone="critical" data-testid="number-warning-band">
                <Callout.Content>
                  <Callout.Title>{t(`${S}.number-warning.number-warning-title`)}</Callout.Title>
                  <Callout.Description>{t(`${S}.number-warning.number-warning-description`)}</Callout.Description>
                  {/* LQ-058 — 띠 글자와 같은 계열의 SEED Callout 링크(critical 글자 · 밑줄 · t4). 누르는 영역 x10 은 CSS 에서 확보 */}
                  <Callout.Link className="callout__edit" data-testid="edit-message" onClick={() => inputRef.current?.focus()}>
                    {t(`${S}.number-warning.edit-message`)}
                  </Callout.Link>
                </Callout.Content>
              </Callout.Root>
            </div>
          ) : null}
          <div className="inputbar" data-testid="chat-input-bar">
            <ActionButton variant="ghost" size="medium" layout="iconOnly" color="fg.neutralMuted" aria-label={t(`${S}.default.attach-photo-label`)} data-testid="attach-photo" onClick={() => setAttachOpen(true)}>
              <Icon svg={IcCamera} size="x6" />
            </ActionButton>
            <input
              ref={inputRef}
              className="inputbar__input"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (warn && !looksLikeNumber(e.target.value)) setWarn(false);
              }}
              onKeyDown={(e) => {
                // 한글 입력 중(조합 중)에 누른 Enter 는 글자 확정이다 — 보내지 않는다
                if (e.key === "Enter" && !e.nativeEvent.isComposing) void send();
              }}
              placeholder={t(`${S}.default.chat-input-placeholder`)}
              aria-label={t(`${S}.default.chat-input-label`)}
              data-testid="chat-input"
            />
            <ActionButton variant="brandSolid" size="medium" disabled={text.trim() === ""} data-locked={looksLikeNumber(text) || undefined} data-testid="send-message" onClick={() => void send()}>
              <PrefixIcon svg={IcSend} />
              {t(`${S}.default.chat-send`)}
            </ActionButton>
          </div>
        </div>
      )}

      <CustomerSupportSheet open={supportOpen} onOpenChange={setSupportOpen} />
      <AppSheet open={attachOpen} onOpenChange={setAttachOpen} testId="photo-attach-sheet" title={t(`${S}.default.photo-attach-sheet-title`)}>
        <ActionButton variant="neutralWeak" size="large" className="full" data-testid="attach-camera" onClick={() => void sendPhoto("/assets/photo/installed/installed-kitchen.webp")}>
          <PrefixIcon svg={IcCamera} />
          {t(`${S}.default.attach-camera`)}
        </ActionButton>
        <ActionButton variant="neutralWeak" size="large" className="full" data-testid="attach-gallery" onClick={() => void sendPhoto("/assets/photo/installed/installed-dining.webp")}>
          <PrefixIcon svg={IcImage} />
          {t(`${S}.default.attach-gallery`)}
        </ActionButton>
      </AppSheet>
    </div>
  );
}
