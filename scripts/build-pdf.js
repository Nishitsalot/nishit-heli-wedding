// Builds assets/pdf/nishit-heli-invitation.pdf from invite.html (same config + styles as the website).
// Usage: npm run pdf      (starts its own server on a spare port, so the dev server can stay running)
const { chromium } = require("playwright-core");
const { spawn } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "assets", "pdf", "nishit-heli-invitation.pdf");
const PORT = 3917;

// Find a Chromium: $CHROME_PATH, then any Playwright-downloaded Chromium, then installed Google Chrome.
function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const cache = path.join(os.homedir(), "Library", "Caches", "ms-playwright");
  const candidates = [];
  if (fs.existsSync(cache)) {
    for (const d of fs.readdirSync(cache).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse()) {
      candidates.push(path.join(cache, d, "chrome-mac-arm64", "Google Chrome for Testing.app", "Contents", "MacOS", "Google Chrome for Testing"));
      candidates.push(path.join(cache, d, "chrome-mac", "Chromium.app", "Contents", "MacOS", "Chromium"));
    }
  }
  candidates.push("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome");
  const hit = candidates.find((p) => fs.existsSync(p));
  if (!hit) throw new Error("No Chrome found. Install Google Chrome, or run: npx playwright install chromium");
  return hit;
}

(async () => {
  const server = spawn(process.execPath, [path.join(ROOT, "server.js")], { env: { ...process.env, PORT }, stdio: "ignore" });
  await new Promise((r) => setTimeout(r, 600));
  const browser = await chromium.launch({ executablePath: findChrome() });
  try {
    const page = await browser.newPage();
    await page.goto(`http://localhost:${PORT}/invite.html`, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r))));
    });
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    await page.pdf({ path: OUT, preferCSSPageSize: true, printBackground: true });
    console.log("PDF written →", path.relative(ROOT, OUT), `(${(fs.statSync(OUT).size / 1024 / 1024).toFixed(1)} MB)`);
  } finally {
    await browser.close();
    server.kill();
  }
})().catch((e) => { console.error(e.message); process.exit(1); });
