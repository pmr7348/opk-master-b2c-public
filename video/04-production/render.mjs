// index.html 을 한 장면씩 찍어 mp4 로 만든다.
// 실행: node render.mjs            → 전체 (58초) → ../05-output/
//       node render.mjs --stills   → 확인용 정지 화면만 (frames/still-*.png)
//       node render.mjs --name v2  → 파일 이름 뒤에 붙일 이름
import { chromium } from "playwright";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ffmpeg from "ffmpeg-static";

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const arg = (k, d) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const FPS = 30, DURATION = 58;
const frames = path.join(here, "frames");
fs.mkdirSync(frames, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
page.on("pageerror", (e) => console.log("page error:", e.message));
await page.goto(pathToFileURL(path.join(here, "index.html")).href + "?render");
await page.evaluate(() => window.ready);

if (args.includes("--stills")) {
  const times = (arg("--at", "") || "1.5,4,7.5,9.9,11.4,13,15.8,19,23.9,27.5,30,33,35.9,38,41,44,47.2,50,52.2,53.5,56").split(",").map(Number);
  for (const f of fs.readdirSync(frames)) if (f.startsWith("still-")) fs.unlinkSync(path.join(frames, f));
  for (const t of times) {
    await page.evaluate((x) => window.renderAt(x), t);
    await page.screenshot({ path: path.join(frames, `still-${t.toFixed(1).padStart(4, "0")}.png`) });
  }
  console.log("stills", times.length);
  await browser.close();
  process.exit(0);
}

for (const f of fs.readdirSync(frames)) if (/^f\d+\.jpg$/.test(f)) fs.unlinkSync(path.join(frames, f));
const total = FPS * DURATION;
for (let i = 0; i < total; i++) {
  await page.evaluate((x) => window.renderAt(x), i / FPS);
  await page.screenshot({ path: path.join(frames, `f${String(i).padStart(5, "0")}.jpg`), type: "jpeg", quality: 97 });
  if (i % 300 === 0) console.log(`frame ${i}/${total}`);
}
await browser.close();

const outDir = path.join(here, "..", "05-output");
fs.mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, `opk-master-intro-${arg("--name", "v1")}.mp4`);
const r = spawnSync(ffmpeg, [
  "-y", "-framerate", String(FPS), "-i", path.join(frames, "f%05d.jpg"),
  "-f", "lavfi", "-i", "anullsrc=channel_layout=stereo:sample_rate=44100",
  "-c:v", "libx264", "-preset", "slow", "-crf", "15", "-pix_fmt", "yuv420p", "-profile:v", "high",
  "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart", out,
], { stdio: ["ignore", "ignore", "pipe"] });
if (r.status !== 0) { console.log(String(r.stderr).split("\n").slice(-12).join("\n")); process.exit(1); }
console.log("done", out, (fs.statSync(out).size / 1e6).toFixed(1) + "MB");
