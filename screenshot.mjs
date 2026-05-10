// Take a full-page screenshot via Puppeteer.
// Usage:
//   node screenshot.mjs http://localhost:3000
//   node screenshot.mjs http://localhost:3000 mobile        (suffix label)
//   node screenshot.mjs http://localhost:3000 desktop 1440  (label + width)
//
// Saves to ./temporary screenshots/screenshot-N[-label].png (auto-incremented).
// Requires puppeteer:  npm install puppeteer
import { mkdir, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve, join } from "node:path";

const url = process.argv[2];
const label = process.argv[3] || "";
const widthArg = parseInt(process.argv[4] || "0", 10);

if (!url) {
  console.error("Usage: node screenshot.mjs <url> [label] [width]");
  process.exit(1);
}

let puppeteer;
try {
  puppeteer = (await import("puppeteer")).default;
} catch {
  console.error("Puppeteer is not installed. Run:  npm install puppeteer");
  process.exit(1);
}

const outDir = resolve("./temporary screenshots");
if (!existsSync(outDir)) await mkdir(outDir, { recursive: true });

// Auto-increment screenshot-N filename.
const existing = await readdir(outDir);
let maxN = 0;
for (const name of existing) {
  const m = /^screenshot-(\d+)/.exec(name);
  if (m) maxN = Math.max(maxN, parseInt(m[1], 10));
}
const n = maxN + 1;
const filename = `screenshot-${n}${label ? "-" + label : ""}.png`;
const outPath = join(outDir, filename);

// Pick viewport — mobile by default if label says so, else desktop.
const isMobile = /mobile|phone|sm/i.test(label);
const width = widthArg || (isMobile ? 390 : 1440);
const height = isMobile ? 844 : 900;

const browser = await puppeteer.launch({
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1, isMobile });
  await page.goto(url, { waitUntil: "networkidle0", timeout: 30000 });
  // Give web fonts and CDN-injected icons (Lucide) time to settle.
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: outPath, fullPage: true });
  console.log(`Saved ${outPath} (${width}x${height} fullPage)`);
} finally {
  await browser.close();
}
