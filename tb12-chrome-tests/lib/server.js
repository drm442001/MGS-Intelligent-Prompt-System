/**
 * MGS-TB-12 — zero-dependency static file server for browser tests.
 *
 * Serves the repository root so the Engine runs over http://127.0.0.1
 * (real localStorage / IndexedDB / download behaviour, unlike file://).
 *
 * Usage:  node lib/server.js          (default port 8765)
 * Env:    MGS_PORT=9000 node lib/server.js
 */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, ".."); // package root (self-contained: Engine HTML + fixtures live here)
const PORT = Number(process.env.MGS_PORT || 8765);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".zip": "application/zip",
  ".txt": "text/plain; charset=utf-8"
};

const server = http.createServer((req, res) => {
  try {
    let urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
    if (urlPath === "/") urlPath = "/Prompt%20Library%20Engine%20v2.5.6%20-%20Test.html";
    const filePath = path.normalize(path.join(ROOT, urlPath));
    // path traversal guard
    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403); res.end("forbidden"); return;
    }
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("not found: " + urlPath);
        return;
      }
      res.writeHead(200, {
        "Content-Type": MIME[path.extname(filePath).toLowerCase()] || "application/octet-stream",
        "Cache-Control": "no-store"
      });
      res.end(data);
    });
  } catch (e) {
    res.writeHead(500); res.end("server error");
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`[mgs-tb12] static server: http://127.0.0.1:${PORT}/  (root: ${ROOT})`);
});
