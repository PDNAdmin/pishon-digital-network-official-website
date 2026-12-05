/**
 * Records the homepage hero background video from the dev-only /dev/hero-recorder page.
 *   1. npx next dev -p 3007
 *   2. node scripts/record-hero.js
 * Writes public/hero/hero-{desktop,mobile}.{mp4,webm,webp}. Needs puppeteer-core (not a project
 * dependency: npm i -D puppeteer-core, or point NODE_PATH at an install) + Edge/Chrome (BROWSER=...);
 * uses the ffmpeg that ships with Remotion.
 */
const { spawn } = require("child_process");
const path = require("path");
const fs = require("fs");
const puppeteer = require("puppeteer-core");
const sharp = require("sharp");

const BROWSER = process.env.BROWSER || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const FFMPEG = path.join(__dirname, "../node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe");
const OUT = path.join(__dirname, "../public/hero");
const FPS = 30, LOOP = 30;
const VARIANTS = [
  { name: "desktop", w: 1920, h: 1080, q: "", crf264: 27, crf9: 38 },
  { name: "mobile", w: 720, h: 1440, q: "?m=1", crf264: 27, crf9: 38 },
];
const only = process.argv[2];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await puppeteer.launch({ executablePath: BROWSER, headless: "new", args: ["--use-angle=d3d11", "--enable-gpu"] });
  for (const v of VARIANTS.filter((x) => !only || x.name === only)) {
    const page = await browser.newPage();
    await page.setViewport({ width: v.w, height: v.h, deviceScaleFactor: 1 });
    await page.goto(`http://localhost:3007/dev/hero-recorder${v.q}`, { waitUntil: "networkidle2", timeout: 120000 });
    await page.waitForFunction(() => window.__heroReady, { timeout: 60000 });

    const base = path.join(OUT, `hero-${v.name}`);
    const ff = spawn(FFMPEG, [
      "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
      "-an", "-c:v", "libx264", "-preset", "slow", "-crf", String(v.crf264), "-pix_fmt", "yuv420p", "-profile:v", "high", "-movflags", "+faststart", `${base}.mp4`,
      "-an", "-c:v", "libvpx-vp9", "-crf", String(v.crf9), "-b:v", "0", "-row-mt", "1", "-deadline", "good", "-cpu-used", "3", "-pix_fmt", "yuv420p", `${base}.webm`,
    ], { stdio: ["pipe", "inherit", "inherit"] });
    const done = new Promise((r, j) => ff.on("close", (c) => (c === 0 ? r() : j(new Error("ffmpeg exit " + c)))));

    const frames = FPS * LOOP;
    for (let i = 0; i < frames; i++) {
      const b64 = await page.evaluate((t) => window.__heroRender(t), i / FPS);
      const buf = Buffer.from(b64, "base64");
      if (i === 0) await sharp(buf).webp({ quality: 72 }).toFile(`${base}.webp`);
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
      if (i % 150 === 0) process.stdout.write(`${v.name} ${i}/${frames}\n`);
    }
    ff.stdin.end();
    await done;
    for (const ext of ["mp4", "webm", "webp"]) console.log(`${base}.${ext}`, Math.round(fs.statSync(`${base}.${ext}`).size / 1024), "KB");
    await page.close();
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
