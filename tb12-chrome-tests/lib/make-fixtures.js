/**
 * MGS-TB-12 — deterministic logo fixture generator.
 *
 * Produces real PNG images with unambiguous solid colors so browser tests can
 * verify that ACTUAL logo pixels land in Canvas output (color sampling),
 * without depending on any external asset or font.
 *
 * Output (written next to this script):
 *   fixtures/sample-logo.png  320x120 — magenta field + cyan disc + white frame
 *   fixtures/alt-logo.png     240x90  — emerald field + orange disc
 *
 * Run:  node lib/make-fixtures.js
 * (Requires sharp; SETUP.bat installs it as a devDependency.)
 */
"use strict";
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const OUT_DIR = path.join(__dirname, "..", "fixtures");

function makeLogo(w, h, bg, shape, accent, frame) {
  const buf = Buffer.alloc(w * h * 4);
  const cx = Math.floor(w * 0.66);
  const cy = Math.floor(h * 0.5);
  const r = Math.floor(Math.min(w, h) * 0.22);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      let c = bg;
      // circular accent disc (distance test)
      if ((x - cx) * (x - cx) + (y - cy) * (y - cy) <= r * r) c = accent;
      // 1px white frame around the whole logo
      if (x < 1 || y < 1 || x >= w - 1 || y >= h - 1) c = frame;
      buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2]; buf[i + 3] = 255;
    }
  }
  return buf;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const jobs = [
    {
      file: "sample-logo.png",
      data: makeLogo(320, 120, [233, 30, 99], "disc", [0, 188, 212], [255, 255, 255]),
      meta: { width: 320, height: 120, dominant: [233, 30, 99], accent: [0, 188, 212] }
    },
    {
      file: "alt-logo.png",
      data: makeLogo(240, 90, [0, 137, 123], "disc", [255, 112, 0], [255, 255, 255]),
      meta: { width: 240, height: 90, dominant: [0, 137, 123], accent: [255, 112, 0] }
    }
  ];
  for (const job of jobs) {
    const out = path.join(OUT_DIR, job.file);
    await sharp(job.data, { raw: { width: job.meta.width, height: job.meta.height, channels: 4 } })
      .png({ compressionLevel: 9 })
      .toFile(out);
    const meta = await sharp(out).metadata();
    console.log("wrote", out, meta.width + "x" + meta.height, meta.format);
    fs.writeFileSync(out + ".meta.json", JSON.stringify(job.meta, null, 2));
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
