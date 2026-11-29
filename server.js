// Tiny local static server for previewing the site.
// Run: node server.js   →  http://localhost:3000
// No dependencies. On Vercel the folder deploys as-is (static site).
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PORT = process.env.PORT || 3000;

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".mp3": "audio/mpeg", ".ico": "image/x-icon", ".pdf": "application/pdf",
};

function send(res, code, body, type) {
  res.writeHead(code, { "content-type": type });
  res.end(body);
}

http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");

  // static files
  let p = decodeURIComponent(url.pathname);
  if (p === "/") p = "/index.html";
  const file = path.normalize(path.join(ROOT, p));
  if (!file.startsWith(ROOT)) return send(res, 403, "no", "text/plain");
  fs.readFile(file, (err, buf) => {
    if (err) return send(res, 404, "Not found", "text/plain");
    res.writeHead(200, { "content-type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream" });
    res.end(buf);
  });
}).listen(PORT, () => console.log(`Wedding site → http://localhost:${PORT}`));
