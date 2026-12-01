import { useEffect, useRef, useState } from "react";
import { NO_ALT } from "../../lib/content.ts";

const DOTS = 10;
const VIDEO_SRC = "/assets/3d-blender/motion/celebrate.webm";
/** 영상 프레임(384px) 안에서 아이콘은 가운데 256px(2/3) — 칸(size)의 아이콘이 영상에서도 size 가 되려면 영상은 size × 1.5 */
const VIDEO_SCALE = 1.5;

type Mode = "video" | "code";

/** 투명 VP9 webm 을 재생할 수 있고, 모션 줄이기·캡처 모드가 아닐 때만 Blender 판(mo-45)을 쓴다. 아니면 코드판(mo-33) 그대로 */
function pickMode(): Mode {
  if (typeof document === "undefined") return "code";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "code";
  if (document.documentElement.classList.contains("is-capture")) return "code";
  /* 자동화 브라우저(캡처·측정)는 영상 중간 프레임이 찍히지 않게 정지 아이콘 + 코드판 */
  if (navigator.webdriver === true) return "code";
  const canPlay = document.createElement("video").canPlayType('video/webm; codecs="vp09.00.10.08"');
  return canPlay === "" ? "code" : "video";
}

/** 완료 축하 — 3D 아이콘 칸 하나. 칸 밖 레이아웃을 밀지 않는다 (영상·점은 absolute).
 *  Blender 판(mo-45): 투명 영상이 한 번 재생된 뒤 마지막 프레임(아이콘)에서 멈춘다.
 *  코드판(mo-33 · design-rules §6.6): 아이콘이 튀어 오르고 점 10개가 같은 칸 중심에서 한 번 퍼진다 — 영상을 못 쓰는 환경·모션 줄이기·캡처 모드 */
export function Celebrate({ src, size, className = "", testId, video: useVideo = false }: { src: string; size: number; className?: string; testId?: string; video?: boolean }) {
  /** useVideo: 축하 아이콘(celebrate) 자리에서만 true — 다른 아이콘(as-repair 등)은 영상 없이 코드판 */
  const [mode, setMode] = useState<Mode>(() => (useVideo ? pickMode() : "code"));
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const video = mode === "video";

  useEffect(() => {
    if (!video) return;
    videoRef.current?.play().catch(() => setMode("code"));
  }, [video]);

  const box = Math.round(size * VIDEO_SCALE);
  return (
    <span className={video ? (playing ? "celebrate celebrate--video celebrate--playing" : "celebrate celebrate--video") : "celebrate"} style={{ width: size, height: size }} data-testid={testId ?? "celebrate"}>
      <img className={className} src={src} alt={NO_ALT} width={size} height={size} />
      {video ? (
        <video
          ref={videoRef}
          className="celebrate__video"
          src={VIDEO_SRC}
          style={{ width: box, height: box, left: -(box - size) / 2, top: -(box - size) / 2 }}
          muted
          playsInline
          autoPlay
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onError={() => setMode("code")}
        />
      ) : (
        Array.from({ length: DOTS }, (_, i) => <i key={i} className="mo-confetti" aria-hidden="true" />)
      )}
    </span>
  );
}
