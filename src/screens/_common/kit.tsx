// 새 화면이 함께 쓰는 SEED 조합 조각 — 새 Custom 이 아니다 (design-rules §16)
import type { ReactNode } from "react";
import { ActionButton, Avatar, BottomSheet, Dialog, Icon, Snackbar, useSnackbarAdapter } from "@seed-design/react";
import { NO_ALT, has, t } from "../../lib/content.ts";
import { iconUrl, statusIconUrl } from "../../lib/doorIcons.ts";
import { IcChevron } from "../../lib/icons.tsx";
import { Celebrate } from "./Celebrate.tsx";
import { SheetHeader } from "./SheetHeader.tsx";
import { optionLabel } from "./SummaryList.tsx";

export type IconSize = 40 | 48 | 56 | 64 | 72 | 96;

/** 3D 아이콘 — 투명 PNG · 고정 정사각 칸 · contain · 보정 없음 · 장식(alt 빈 값). 칸 크기는 design-rules §14 단계 */
export function Icon3d({ file, status, size, testId, className = "" }: { file?: string; status?: string; size: IconSize; testId?: string; className?: string }) {
  const src = status ? statusIconUrl(status) : iconUrl(file ?? "");
  return <img className={`ico3d ico3d--${size} ${className}`} src={src} alt={NO_ALT} width={size} height={size} data-testid={testId} />;
}

/** 상단 가운데 머리글 — 3D 아이콘 64 → 큰 제목 t10 → 보조 한 줄 t6 */
export function Hero({ file, status, title, sub, testId, children, size = 64, celebrate }: { file?: string; status?: string; title: string; sub?: string; testId?: string; children?: ReactNode; size?: 64 | 96; celebrate?: boolean }) {
  return (
    <section className="hero" data-testid={testId ?? "state-header"} data-mo={celebrate ? "celebrate" : undefined}>
      {celebrate ? <Celebrate video={status === "celebrate"} src={status ? statusIconUrl(status) : iconUrl(file ?? "")} size={size} className={`ico3d ico3d--${size} hero__ico`} /> : <Icon3d file={file} status={status} size={size} className="hero__ico" />}
      <h1 className="h1" data-testid="state-title">
        {title}
      </h1>
      {sub ? (
        <p className="lead" data-testid="state-sub">
          {sub}
        </p>
      ) : null}
      {children}
    </section>
  );
}

/** 토스트 — 하단 행동 영역 · 탭 바 위에 뜬다 */
export function useToast() {
  const adapter = useSnackbarAdapter();
  return (message: string, testId: string, variant: "default" | "positive" = "default") =>
    adapter.create({
      render: () => (
        <Snackbar.Root variant={variant} data-testid={testId}>
          <Snackbar.Content>
            <Snackbar.Message>{message}</Snackbar.Message>
          </Snackbar.Content>
        </Snackbar.Root>
      ),
    });
}

/** 요청 실패 토스트 — 무슨 일 + 회복 방법(common.error.request-failed.*) · 다시 시도 버튼이 있으면 누르면 같은 동작을 다시 한다. 화면 고유 문구가 있으면 key 로 넘긴다 */
export function useFailToast() {
  const adapter = useSnackbarAdapter();
  return (opts?: { key?: string | string[]; list?: boolean; onRetry?: () => void }) => {
    const message = opts?.key
      ? [opts.key].flat().map((k) => t(k)).join(" ")
      : opts?.list
        ? `${t("common.error.list-failed.title")} ${t("common.error.list-failed.description")}`
        : `${t("common.error.request-failed.title")} ${t("common.error.request-failed.description")}`;
    const onRetry = opts?.onRetry;
    return adapter.create({
      timeout: onRetry ? 8000 : undefined,
      render: () => (
        <Snackbar.Root data-testid="request-failed-toast">
          <Snackbar.Content>
            <Snackbar.Message>{message}</Snackbar.Message>
          </Snackbar.Content>
          {onRetry ? (
            <Snackbar.ActionButton data-testid="request-failed-retry" onClick={onRetry}>
              {t("common.error.retry")}
            </Snackbar.ActionButton>
          ) : null}
        </Snackbar.Root>
      ),
    });
  };
}

/** 바텀시트 한 벌 — 머리(손잡이 · 닫기 · 아이콘 · 제목 · 설명) + 본문 + 하단 버튼 영역 */
export function AppSheet({
  open,
  onOpenChange,
  testId,
  title,
  description,
  icon,
  iconFile,
  fit,
  children,
  footer,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  testId: string;
  title: string;
  description?: string;
  icon?: string;
  iconFile?: string;
  /** 본문이 짧은 시트 — 본문이 접히지 않게 (전체 페이지 캡처에서도 본문이 보인다) */
  fit?: boolean;
  children?: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <BottomSheet.Root open={open} onOpenChange={onOpenChange}>
      <BottomSheet.Backdrop />
      <BottomSheet.Positioner>
        <BottomSheet.Content className={fit ? "sheet-opk sheet-opk--fit" : "sheet-opk"} data-testid={testId}>
          <SheetHeader title={title} description={description} icon={icon} iconFile={iconFile} />
          {children ? (
            <BottomSheet.Body>
              <div className="sheet-body">{children}</div>
            </BottomSheet.Body>
          ) : null}
          {footer ? (
            <BottomSheet.Footer>
              <div className="sheet-footer">{footer}</div>
            </BottomSheet.Footer>
          ) : null}
        </BottomSheet.Content>
      </BottomSheet.Positioner>
    </BottomSheet.Root>
  );
}

/** 되돌릴 수 없는 확인창 — 버튼은 세로로 쌓는다(위 안전한 쪽 · 아래 확정), 둘 다 large 전체 폭 (design-rules §7 rv-47) */
export function ConfirmDialog({
  open,
  onOpenChange,
  testId,
  title,
  description,
  body,
  dismissLabel,
  confirmLabel,
  onConfirm,
  busy,
  tone = "criticalSolid",
  dismissId,
  confirmId,
  confirmFirst,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  testId: string;
  title: string;
  description?: string;
  body?: ReactNode;
  dismissLabel: string;
  confirmLabel: string;
  onConfirm: () => void;
  busy?: boolean;
  tone?: "criticalSolid" | "brandSolid" | "neutralSolid";
  dismissId?: string;
  confirmId?: string;
  /** 확정(주) 버튼을 위에 둔다 — 흐름 나가기 확인처럼 주 행동이 홈으로일 때 */
  confirmFirst?: boolean;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content className="dialog-opk" data-testid={testId}>
          <Dialog.Header>
            <Dialog.Title>{title}</Dialog.Title>
            {description ? <Dialog.Description>{description}</Dialog.Description> : null}
          </Dialog.Header>
          {body ? <div className="dialog-body">{body}</div> : null}
          <Dialog.Footer>
            <div className="dialog-actions">
              {(() => {
                const dismissBtn = (
                  <ActionButton key="d" variant="neutralWeak" size="large" data-testid={dismissId ?? `${testId}-dismiss`} onClick={() => onOpenChange(false)}>
                    {dismissLabel}
                  </ActionButton>
                );
                const confirmBtn = (
                  <ActionButton key="c" variant={tone} size="large" loading={busy} data-testid={confirmId ?? `${testId}-confirm`} onClick={onConfirm}>
                    {confirmLabel}
                  </ActionButton>
                );
                return confirmFirst ? [confirmBtn, dismissBtn] : [dismissBtn, confirmBtn];
              })()}
            </div>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  );
}

/** 메뉴 줄 — 높이 x14 · 왼쪽 3D 아이콘 40(칸 왼쪽 끝 = 카드 안쪽 시작선) · 제목 t5 · 오른쪽 값 + › */
export function MenuRow({ file, title, value, muted, onClick, testId }: { file?: string; title: string; value?: React.ReactNode; muted?: boolean; onClick?: () => void; testId?: string }) {
  return (
    <button type="button" className="menurow" data-muted={muted ? "" : undefined} onClick={onClick} data-testid={testId}>
      {file ? <Icon3d file={file} size={40} /> : null}
      <span className="menurow__title">{title}</span>
      {value ? <span className="menurow__value">{value}</span> : null}
      <span className="menurow__chev" aria-hidden="true">
        <Icon svg={IcChevron} size="x5" />
      </span>
    </button>
  );
}

/** 기사님 프로필 사진 — SEED Avatar (사진 · 못 불러오면 이니셜 원) */
export function MasterAvatar({ name, photo, size = "48" }: { name: string; photo?: string; size?: "48" | "56" }) {
  return (
    <Avatar.Root size={size}>
      {photo ? <Avatar.Image src={photo} alt={t("common.order.master.avatar-alt", { name })} /> : null}
      <Avatar.Fallback>{name.slice(0, 1)}</Avatar.Fallback>
    </Avatar.Root>
  );
}

/** 도어 종류 이름 (별칭 없이) — 실측 의뢰 타일 제목과 같은 이름 */
export const doorName = (id: string | null | undefined) => (!id || id === "unknown" ? t("common.value.dont-know") : t(`common.option.door-type.${id}`));

/** 도어 이름 + 별칭 — `{이름}({별칭})` (common.format.door-type-with-alias). 별칭은 한 덩어리라 줄은 이름과 괄호 사이에서만 바뀐다 (design-rules §29.9). 별칭이 없으면 이름만 */
export function DoorLabel({ id, className = "" }: { id: string | null | undefined; className?: string }) {
  const full = optionLabel("door-type", id);
  const aliasKey = `common.option.door-type.${id}.alias`;
  if (!id || !has(aliasKey)) return <span className={className}>{full}</span>;
  const cut = full.lastIndexOf(`(${t(aliasKey)})`);
  if (cut <= 0) return <span className={className}>{full}</span>;
  return (
    <span className={className}>
      {full.slice(0, cut)}
      <span className="door-alias">{full.slice(cut)}</span>
    </span>
  );
}

/** 탭 화면 앱 바 — 뒤로 가기 없음 · 높이 x14 · 연회색. home 은 가운데 OPK 로고 */
export function TabAppBar({ logo, title }: { logo?: boolean; title?: string }) {
  return (
    <header className="appbar appbar--tab" data-testid="app-bar">
      {logo ? <img className="appbar__logo" src="/assets/brand/opk-master-logo.svg" alt={t("common.appbar.home-logo")} /> : null}
      {title ? <h1 className="appbar__tab-title" data-testid="tab-title">{title}</h1> : null}
    </header>
  );
}
