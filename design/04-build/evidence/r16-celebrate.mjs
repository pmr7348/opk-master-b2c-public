// r16 — mo-45 Blender 완료 축하: 영상 크기·위치, 멈춘 마지막 프레임 아이콘이 정지 아이콘(캡처 모드)과 같은 자리·크기인지.
import { chromium } from "playwright";
import fs from "node:fs";
const url = "http://localhost:5412/order-detail?state=done";
const browser = await chromium.launch();
const bbox = async (page, clip) => {
  const buf = await page.screenshot({ clip });
  return page.evaluate(async (b64) => {
    const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode();
    const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
    const x = c.getContext("2d"); x.drawImage(img, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data;
    const bg = [d[0], d[1], d[2]]; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
    for (let y = 0; y < c.height; y++) for (let xx = 0; xx < c.width; xx++) { const i = (y * c.width + xx) * 4; if (Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]) > 24) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    return { x0, y0, x1, y1, w: x1 - x0 + 1, h: y1 - y0 + 1 };
  }, buf.toString("base64"));
};
const run = async (capture) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  if (capture) await page.addInitScript(() => { window.__HARNESS_CAPTURE__ = true; });
  await page.goto(url); await page.waitForTimeout(3500);
  const info = await page.evaluate(() => {
    const cel = document.querySelector(".celebrate"), img = cel.querySelector("img"), v = cel.querySelector("video");
    const r = (e) => { const b = e.getBoundingClientRect(); return { x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1) }; };
    return { cell: r(cel), img: r(img), imgVisibility: getComputedStyle(img).visibility, video: v ? { ...r(v), ended: v.ended, currentTime: +v.currentTime.toFixed(2), duration: +v.duration.toFixed(2), paused: v.paused } : null, dots: cel.querySelectorAll(".mo-confetti").length };
  });
  const c = info.cell; const pad = 8;
  const clip = { x: Math.max(0, c.x - pad), y: Math.max(0, c.y - pad), width: c.w + pad * 2, height: c.h + pad * 2 };
  const box = await bbox(page, clip);
  const abs = { x0: +(clip.x + box.x0).toFixed(1), y0: +(clip.y + box.y0).toFixed(1), w: box.w, h: box.h };
  await ctx.close();
  return { mode: capture ? "capture(정지 아이콘)" : "video", ...info, iconPixelBBox: abs };
};
const video = await run(false), still = await run(true);
await browser.close();
const d = { dx: +(video.iconPixelBBox.x0 - still.iconPixelBBox.x0).toFixed(1), dy: +(video.iconPixelBBox.y0 - still.iconPixelBBox.y0).toFixed(1), dw: video.iconPixelBBox.w - still.iconPixelBBox.w, dh: video.iconPixelBBox.h - still.iconPixelBBox.h };
fs.writeFileSync("design/04-build/evidence/r16-celebrate.json", JSON.stringify({ route: "order-detail.done", video, still, diffVideoMinusStill: d }, null, 1));
console.log(JSON.stringify({ video, still, d }));
