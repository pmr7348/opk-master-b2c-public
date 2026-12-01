// 시안용 임시 문구 — door-detail 개정 규칙(§29) 예시. 문구는 기존 content.json 키만 쓴다 (버리는 코드)
import { useState } from "react";
import { ActionButton, Badge, Icon, ImageFrame } from "@seed-design/react";
import { t } from "../../lib/content.ts";
import { doorIconSrc, doorOpenIconSrc, doorTopSrc } from "../../lib/doorIcons.ts";
import { won } from "../../lib/format.ts";
import { IcBack } from "../../lib/icons.tsx";

const S = "screens.door-detail.default";
const DOOR = "one-sliding";
const I = `common.door-info.${DOOR}`;
const name = t(`common.option.door-type.${DOOR}`);
const alias = t(`common.option.door-type.${DOOR}.alias`);
// 두 문장을 이은 안내는 문장마다 한 줄 (§29.5)
const sentences = (s: string) => s.split(/(?<=\.)\s+/);

export function DoorDetailV2() {
  const [open, setOpen] = useState(false);
  const spaces = t(`${I}.spaces`)
    .split("·")
    .map((x) => x.trim());
  return (
    <div className="page vv2">
      <header className="appbar cl-appbar">
        <ActionButton variant="ghost" size="medium" layout="iconOnly" className="cl-back" aria-label={t("common.action.back")}>
          <Icon svg={IcBack} size="x6" />
        </ActionButton>
        <h1 className="cl-appbar__title">{name}</h1>
        <span />
      </header>
      <main className="main">
        <div className="cards cards--tight-top vv-stack">
          {/* 머리 영역 — 아이콘 · 이름 · 한 줄 · 공간 칩을 한 카드로 (1차) */}
          <section className="card vv-head">
            <button type="button" className="vv-head__media" aria-pressed={open} onClick={() => setOpen((v) => !v)}>
              <span className={`dd-icon dd-icon--${DOOR}${open ? " dd-icon--open" : ""}`}>
                <img className="dd-icon__img dd-icon__img--closed" src={doorIconSrc(DOOR)} alt="" />
                <img className="dd-icon__img dd-icon__img--open" src={doorOpenIconSrc(DOOR)} alt="" />
              </span>
              <span className="vv-meta">{t(`${S}.${open ? "door-icon-hint-open" : "door-icon-hint"}`)}</span>
            </button>
            <div className="vv-head__text">
              <h2 className="vv-name">
                {name}
                <span className="vv-alias">({alias})</span>
              </h2>
              <p className="vv-oneline">{t(`common.option.door-type.${DOOR}.desc`)}</p>
            </div>
            <div className="vv-chips" aria-label={t(`${S}.door-spaces-title`)}>
              {spaces.map((s) => (
                <Badge key={s} tone="neutral" variant="outline" size="large" className="vv-chip">
                  {s}
                </Badge>
              ))}
            </div>
          </section>

          {/* 설치 조건 (1차 · 카드 제목 t8) */}
          <section className="card vv-card">
            <h2 className="vv-title vv-title--1">{t(`${S}.door-requirements-title`)}</h2>
            <dl className="vv-kv">
              {(["space", "floor", "work"] as const).map((k) => (
                <div className="vv-kv__row" key={k}>
                  <dt>{t(`${S}.door-requirements-${k}-label`)}</dt>
                  <dd>{t(`${I}.need-${k}`)}</dd>
                </div>
              ))}
            </dl>
            <div className="vv-group">
              <p className="vv-label">{t(`${S}.door-requirements-top-label`)}</p>
              <ImageFrame src={doorTopSrc(DOOR)} alt="" ratio={3 / 2} borderRadius="r3" />
            </div>
            <hr className="vv-divider" />
            <div className="vv-lines">
              {sentences(t(`${I}.requirement`)).map((x) => (
                <p className="vv-text" key={x}>
                  {x}
                </p>
              ))}
              <p className="vv-text vv-text--muted">{t(`${S}.door-requirements-note`)}</p>
            </div>
          </section>

          {/* 대략 가격대 (1차) */}
          <section className="card vv-card">
            <h2 className="vv-title vv-title--1">{t(`${S}.door-price-title`)}</h2>
            <p className="vv-price">{t(`${S}.door-price-range`, { min: won(2630000), max: won(3380000) })}</p>
            <div className="vv-lines">
              {sentences(t(`${S}.door-price-note`)).map((s) => (
                <p className="vv-text" key={s}>
                  {s}
                </p>
              ))}
            </div>
          </section>

          {/* 2차 묶음 — 묶음 사이 x8 (제목 문구 없이 간격으로만 나눔) */}
          <section className="card vv-card vv-gap-group">
            <h2 className="vv-title vv-title--2">{t(`${S}.door-moves-title`)}</h2>
            <div className="vv-items">
              {[1, 2, 3].map((n) => (
                <div className="vv-item" key={n}>
                  <h3 className="vv-item__title">{t(`${I}.move-${n}-title`)}</h3>
                  <p className="vv-text vv-text--muted">{t(`${I}.move-${n}-body`)}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card vv-card">
            <h2 className="vv-title vv-title--2">{t(`${S}.door-pros-cons-title`)}</h2>
            <div className="vv-items">
              <div className="vv-item">
                <h3 className="vv-item__title">
                  <span className="vv-sign" aria-hidden="true">
                    +
                  </span>
                  {t(`${S}.door-pros-label`)}
                </h3>
                <p className="vv-text">{t(`${I}.pro`)}</p>
              </div>
              <div className="vv-item">
                <h3 className="vv-item__title">
                  <span className="vv-sign" aria-hidden="true">
                    −
                  </span>
                  {t(`${S}.door-cons-label`)}
                </h3>
                <p className="vv-text">{t(`${I}.con`)}</p>
              </div>
            </div>
          </section>

          {/* 사례 — 카드 없는 묶음 (제목은 바탕 위) */}
          <section className="vv-bare">
            <h2 className="vv-title vv-title--2 vv-title--bare">{t(`${S}.door-cases-title`)}</h2>
            <button type="button" className="casecell vv-case">
              <span className="casecell__photo">
                <ImageFrame src="/assets/photo/installed/installed-entrance.webp" alt="" ratio={1} borderRadius="r3" />
                <Badge tone="neutral" variant="solid" size="medium" className="casecell__badge">
                  {t(`${S}.case-example-badge`)}
                </Badge>
              </span>
              <span className="casecell__title">{name}</span>
              <span className="casecell__cap">{t(`${S}.case-caption-sub`, { region: "강동구", space: "현관-거실" })}</span>
            </button>
          </section>

          {/* 3차 — 옵션 + 특징 한 카드 · 선 아이콘 없음 */}
          <section className="card vv-card">
            <h2 className="vv-title vv-title--2">{t(`${S}.door-options-title`)}</h2>
            <ul className="vv-options">
              {["frame-color", "glass", "handle", "grille", "pattern", "smart"].map((k) => (
                <li key={k}>{t(`common.door-option.${k}`)}</li>
              ))}
            </ul>
            <hr className="vv-divider" />
            <div className="vv-item">
              <h3 className="vv-item__title">{t(`${S}.door-features-title`)}</h3>
              <p className="vv-text">{t(`${I}.feature-1`)}</p>
            </div>
          </section>
        </div>
      </main>
      <div className="vv-bottom">
        <ActionButton variant="brandSolid" size="large" className="full">
          {t(`${S}.check-fit`)}
        </ActionButton>
      </div>
    </div>
  );
}
