// 動畫主廚 Remy・渲染器：動畫 HTML → 影片檔（在使用者電腦執行，AI 會代跑）
// 用法：node tools/render.mjs --in out/我的動畫.html [--dur 5] [--fps 30] [--out out/我的動畫.mp4] [--alpha]
// --alpha＝輸出去背 ProRes 4444（.mov），疊口播用；預設輸出 MP4
import puppeteer from "puppeteer-core";
import { execFileSync } from "child_process";
import { mkdirSync, rmSync, existsSync } from "fs";
import path from "path";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > -1 ? process.argv[i + 1] : d; };
const has = (k) => process.argv.includes("--" + k);
const IN = arg("in"); if (!IN) { console.error("缺 --in 動畫檔"); process.exit(1); }
const FPS = +arg("fps", 30), DUR = +arg("dur", 5), ALPHA = has("alpha");
const OUT = arg("out", IN.replace(/\.html$/, ALPHA ? ".mov" : ".mp4"));

// 找 Chrome（macOS / Windows / Linux 常見路徑）
const chromes = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/usr/bin/google-chrome", "/usr/bin/chromium-browser",
];
const CHROME = chromes.find(existsSync);
if (!CHROME) { console.error("找不到 Chrome，請先安裝 Google Chrome"); process.exit(1); }

// 找 ffmpeg：優先 ffmpeg-static（npm install 會裝），退而求系統 ffmpeg
let FF = "ffmpeg";
try { FF = (await import("ffmpeg-static")).default; } catch {}

const tmp = path.join(path.dirname(OUT) || ".", ".remy-frames");
rmSync(tmp, { recursive: true, force: true }); mkdirSync(tmp, { recursive: true });

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars"] });
const page = await browser.newPage();

// 凍格核心：頁面「出生」前就把所有 CSS 動畫釘死在暫停，
// 避免載入期間動畫自己播完（進場動畫會整段遺失）。
await page.evaluateOnNewDocument(() => {
  const freeze = () => {
    const s = document.createElement("style");
    s.id = "remy-freeze";
    s.textContent = "*,*::before,*::after{animation-play-state:paused !important}";
    (document.head || document.documentElement).appendChild(s);
  };
  if (document.documentElement) freeze();
  else new MutationObserver((m, o) => {
    if (document.documentElement) { o.disconnect(); freeze(); }
  }).observe(document, { childList: true });
});

await page.goto("file://" + path.resolve(IN), { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready.then(() => true));
const dim = await page.evaluate(() => {
  const st = document.querySelector(".stage");
  return { w: +(st?.dataset.w || 1080), h: +(st?.dataset.h || 1920) };
});
await page.setViewport({ width: dim.w, height: dim.h, deviceScaleFactor: 1 });
if (ALPHA) await page.evaluate(() => { document.documentElement.style.background = "transparent"; document.body.style.background = "transparent"; });

const N = Math.round(FPS * DUR);
for (let f = 0; f < N; f++) {
  const t = f / FPS;
  // 逐格 seek：用 Web Animations API 把每一條動畫（含偽元素、含正向 delay 的錯開進場）
  // 精準跳到第 t 秒——delay 佔動畫自身時間軸的前段，天然正確，不會被輾平。
  await page.evaluate((ms) => {
    for (const a of document.getAnimations()) a.currentTime = ms;
  }, t * 1000);
  await new Promise(r => setTimeout(r, 8));
  await page.screenshot({ path: path.join(tmp, String(f).padStart(4, "0") + ".png"), omitBackground: ALPHA });
  if (f % FPS === 0) console.log(`渲染中 ${Math.round((f / N) * 100)}%`);
}
await browser.close();

const args = ALPHA
  ? ["-y", "-framerate", String(FPS), "-i", path.join(tmp, "%04d.png"), "-c:v", "prores_ks", "-profile:v", "4444", "-pix_fmt", "yuva444p10le", OUT]
  : ["-y", "-framerate", String(FPS), "-i", path.join(tmp, "%04d.png"), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-movflags", "+faststart", OUT];
execFileSync(FF, args, { stdio: "inherit" });
rmSync(tmp, { recursive: true, force: true });
console.log("✅ 完成：" + OUT);
