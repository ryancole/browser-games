// A small local web server for trying the games, with caching off so a reload
// always picks up your latest edit. Serves src/ by default, or dist/ to check
// the minified build.
//
//   npm run serve              http://localhost:8137
//   npm run serve:dist         http://localhost:8140
//   node scripts/serve.mjs <dir> [port]
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve(process.argv[2] || "src");
const port = Number(process.argv[3]) || 8137;

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp",
  ".ico": "image/x-icon", ".mp3": "audio/mpeg", ".ogg": "audio/ogg", ".wav": "audio/wav",
  ".glb": "model/gltf-binary", ".woff2": "font/woff2", ".md": "text/plain; charset=utf-8",
};

http.createServer(async (req, res) => {
  let file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
  // Nothing outside the folder being served.
  if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  try {
    if ((await fs.stat(file)).isDirectory()) {
      // A folder without its trailing slash: redirect, so the page's relative links work.
      if (!req.url.split("?")[0].endsWith("/")) { res.writeHead(301, { Location: req.url.replace(/^([^?]*)/, "$1/") }).end(); return; }
      file = path.join(file, "index.html");
    }
    const body = await fs.readFile(file);
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(body);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
  }
}).listen(port, () => console.log(`Serving ${path.relative(process.cwd(), root) || "."} at http://localhost:${port}/`));
