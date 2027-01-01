/**
 * MGS-TB-12 — shared Playwright test helpers.
 */
"use strict";
const fs = require("fs");
const path = require("path");

const PKG_ROOT = path.resolve(__dirname, "..");
const ENGINE_FILE = "Prompt Library Engine v2.5.6 - Test.html";
const PORT = process.env.MGS_PORT || "8765";
const ENGINE_URL = `http://127.0.0.1:${PORT}/${encodeURIComponent(ENGINE_FILE)}`;
const SHOT_DIR = path.join(PKG_ROOT, "test-output", "screenshots");
const DL_DIR = path.join(PKG_ROOT, "test-output", "downloads");

function ensureDirs() {
  fs.mkdirSync(SHOT_DIR, { recursive: true });
  fs.mkdirSync(DL_DIR, { recursive: true });
}

/** Open the Engine and wait for boot (PLX app + DOM ready). */
async function openEngine(page) {
  await page.goto(ENGINE_URL, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(
    () => window.__PLX_APP && typeof window.__PLX_APP.PLX === "object",
    null,
    { timeout: 30_000 }
  );
  await page.waitForFunction(() => document.readyState === "complete", null, { timeout: 30_000 });
  await page.waitForTimeout(400); // let render hooks settle
  return page;
}

/** Add the contract fixture library and select its first prompt. */
async function addFixtureLibrary(page, libName = "tb12-chrome-fixture") {
  const fixture = fs.readFileSync(path.join(PKG_ROOT, "fixtures", "prompt-library.md"), "utf8");
  const info = await page.evaluate(
    ([md, name]) => {
      const app = window.__PLX_APP;
      app.addLibrary(md, name);
      const lib = app.S.libs[app.S.libs.length - 1];
      const p = lib.prompts[0];
      app.setTab("image");
      app.selectPrompt(p.uid);
      app.render({ force: true });
      return { libId: lib.id, uid: p.uid };
    },
    [fixture, libName]
  );
  await page.waitForTimeout(300);
  return info;
}

/** Grab the current PLX namespace from the page. */
function PLX(page) {
  return page.evaluate(() => window.__PLX_APP.PLX);
}

/** Full-page screenshot saved to test-output/screenshots/<name>.png */
async function shot(page, name) {
  ensureDirs();
  await page.screenshot({ path: path.join(SHOT_DIR, name + ".png"), fullPage: true });
}

/** Trigger a browser download through a page action and save it. */
async function captureDownload(page, trigger, suggestedName) {
  ensureDirs();
  const [download] = await Promise.all([
    page.waitForEvent("download", { timeout: 30_000 }),
    trigger()
  ]);
  const target = path.join(DL_DIR, suggestedName || download.suggestedFilename());
  await download.saveAs(target);
  return target;
}

/** Read the fixture PNG's known dominant/accent colors from the meta json. */
function fixtureMeta(file) {
  return JSON.parse(
    fs.readFileSync(path.join(PKG_ROOT, "fixtures", file + ".meta.json"), "utf8")
  );
}

/** Convert [r,g,b] to a CSS color string. */
function rgb(c) {
  return "rgb(" + c[0] + "," + c[1] + "," + c[2] + ")";
}

module.exports = {
  PKG_ROOT, ENGINE_FILE, ENGINE_URL, SHOT_DIR, DL_DIR,
  ensureDirs, openEngine, addFixtureLibrary, PLX, shot,
  captureDownload, fixtureMeta, rgb
};
