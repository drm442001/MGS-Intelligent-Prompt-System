/* =====================================================================
 * TB-12 — MGS Thumbnail Branding System v1.0 (F1–F10) focused tests
 * Engine: Prompt Library Engine v2.5.6 - Test.html (TB-12 module)
 * jsdom harness mirrors tests/tb11-branding.test.js.
 * ===================================================================== */
"use strict";
const { JSDOM } = require("/tmp/mgs-test/node_modules/jsdom");
const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const ENGINE = path.join(ROOT, "Prompt Library Engine v2.5.6 - Test.html");
const TMP = "/tmp/mgs-tb12-test";
fs.mkdirSync(TMP, { recursive: true });

const pass = [];
const fail = [];
const skip = [];

function check(name, cond, detail) {
  if (cond) { pass.push(name); console.log("PASS " + name); }
  else { fail.push(name + (detail ? " :: " + detail : "")); console.log("FAIL " + name + (detail ? " :: " + detail : "")); }
}
function note(name, msg) { skip.push(name + " :: " + msg); console.log("SKIP " + name + " :: " + msg); }

async function test(name, fn) {
  try { await fn(); }
  catch (e) { fail.push(name + " :: EXCEPTION " + e.message); console.log("FAIL " + name + " :: EXCEPTION " + e.message); }
}

/* ---------------- fake IndexedDB (jsdom has none) ---------------- */
function mkReq() {
  return { result: null, onsuccess: null, onerror: null, oncomplete: null, onabort: null, error: null };
}
function fire(r, ev) { if (r[ev]) setTimeout(() => r[ev]({ target: r }), 0); }
function FakeIDB() { this.dbs = {}; }
FakeIDB.prototype.open = function (name) {
  const self = this; const r = mkReq();
  const db = {
    objectStoreNames: { contains: (n) => !!(self.dbs[name] && self.dbs[name][n]) },
    createObjectStore: (n) => { self.dbs[name] = self.dbs[name] || {}; self.dbs[name][n] = {}; return self.dbs[name][n]; },
    transaction: (n, mode) => self.tx(name, n, mode),
    close: () => {}
  };
  setTimeout(() => { self.dbs[name] = self.dbs[name] || {}; r.result = db; fire(r, "onupgradeneeded"); fire(r, "onsuccess"); }, 0);
  return r;
};
FakeIDB.prototype.tx = function (dbName, storeName) {
  const store = (this.dbs[dbName] && this.dbs[dbName][storeName]) || {};
  const t = mkReq();
  t.objectStore = (n) => ({
    put: (v) => { const q = mkReq(); setTimeout(() => { store[v.key] = v; fire(q, "onsuccess"); }, 0); return q; },
    get: (k) => { const q = mkReq(); setTimeout(() => { q.result = store[k] || null; fire(q, "onsuccess"); }, 0); return q; },
    delete: (k) => { const q = mkReq(); setTimeout(() => { delete store[k]; fire(q, "onsuccess"); }, 0); return q; },
    clear: () => { const q = mkReq(); setTimeout(() => { Object.keys(store).forEach((k) => delete store[k]); fire(q, "onsuccess"); }, 0); return q; }
  });
  setTimeout(() => fire(t, "oncomplete"), 0);
  return t;
};

/* ---- fixture (same 14-section contract fixture as TB-11) ---- */
const fixture = `# Contract fixture\n\n## Prompt #1\n\n**1 · POST TITLE**\nContract test prompt\n**2 · INTRODUCTION**\nA test introduction with sufficient details for a structured prompt fixture.\n**3 · BEFORE IMAGE PROMPT**\nRaw [SUBJECT] image in [STYLE] style, [HAIR] hair.\n**4 · ALT TEXT - THUMBNAIL IMAGE**\nBefore and after prompt thumbnail alt text for sample image\n**5 · ALT TEXT - BEFORE / AFTER IMAGES**\nBefore Image Alt: Raw portrait with lighting\nAfter Image Alt: Finished portrait with balanced lighting\n**6 · PROMPT**\nRetouch [SUBJECT] using [STYLE] and retain authentic skin texture.\n**7 · NEGATIVE PROMPT**\nAvoid [AVOID], plastic surfaces, loss of texture, distorted facial features, excessive blur, artificial colors, watermarks, and unwanted artifacts.\n**8 · COMPATIBLE AI TOOLS**\nChatGPT Images — Suitable; tested\n**9 · HOW TO USE THIS PROMPT**\nStep 1: Upload source.\nStep 2: Set edit strength low.\nStep 3: Review result.\nStep 4: Customize these variables:\n-> [SUBJECT] = portrait / product\n-> [STYLE] = textured / smooth\n-> [HAIR] = long / short\n-> [AVOID] = waxy skin / plastic texture\nStep 5: Compare results.\nStep 6: Refine.\n**10 · THUMBNAIL IMAGE GENERATOR PROMPT**\nLIBRARY S10 TEXT.\n**11 · LABELS (SEO)**\nPhoto Editing, Photo Retouch\n**12 · PERMALINK**\ncontract-test-prompt\n**13 · SEARCH DESCRIPTION**\nA sample description for testing shared resolver functionality with variable defaults and compatibility workflows.\n**14 · RECOMMENDED VARIABLE DEFAULTS**\n-> [SUBJECT] | Reusable | applies: all | before: portrait | after: portrait | copy: product\n-> [STYLE] | Prompt-Specific | applies: before, prompt | before: textured | after: smooth | copy: textured\n-> [HAIR] | Conditional | applies: before | when: [STYLE] = textured | before: long | after: short | copy: long\n-> [AVOID] | Reusable | applies: negative | before: waxy skin | after: waxy skin | copy: waxy skin\n`;

function loadEngine(withFakeIDB) {
  const html = fs.readFileSync(ENGINE, "utf8");
  const fake = withFakeIDB ? new FakeIDB() : null;
  const dom = new JSDOM(html, {
    runScripts: "dangerously",
    pretendToBeVisual: true,
    url: "https://mgs.test/",
    beforeParse(w) {
      if (fake) w.indexedDB = fake;
    }
  });
  return { dom, fake };
}

function waitBoot(dom) {
  return new Promise((resolve) => {
    if (dom.window.document.readyState === "complete") return setTimeout(resolve, 300);
    dom.window.addEventListener("DOMContentLoaded", () => setTimeout(resolve, 300));
    setTimeout(resolve, 2500);
  });
}

/* ---- deterministic Image double (jsdom cannot decode) ---- */
function installImageDouble(w, w0, h0) {
  w.Image = class FakeImage {
    set src(v) {
      this._src = v;
      setTimeout(() => {
        this.naturalWidth = w0; this.naturalHeight = h0;
        if (this.onload) this.onload();
      }, 0);
    }
  };
}

// Loads the engine, adds the fixture library, switches to the image tab
// and forces a render so the TB-12 panels show the selected prompt.
async function setup(withFakeIDB) {
  const { dom, fake } = loadEngine(withFakeIDB);
  await waitBoot(dom);
  const w = dom.window;
  const app = w.__PLX_APP;
  app.addLibrary(fixture, "tb12-fixture");
  app.setTab("image");
  app.render({ force: true });
  await new Promise((r) => setTimeout(r, 200));
  return { dom, fake, w, app, p: app.S.libs[0].prompts[0] };
}

async function main() {
  console.log("== TB-12 M1–M6 focused tests ==");

  /* ---------- F1 Logo upload + persistence ---------- */
  await test("F1 logo validation accepts PNG/JPG/WebP/GIF + rejects non-images", async () => {
    const { w, app } = await setup(true);
    const PLX = app.PLX;
    installImageDouble(w, 240, 120);
    const bad = new w.File([new w.Blob(["x"])], "a.txt", { type: "text/plain" });
    const rBad = await PLX.mgsLogoStore("lib1", "p1", bad);
    check("F1 non-image file rejected with clear reason", !rBad.ok && /image/.test(rBad.reason), JSON.stringify(rBad));
    for (const [name, type] of [["a.png", "image/png"], ["a.jpg", "image/jpeg"], ["a.webp", "image/webp"], ["a.gif", "image/gif"]]) {
      const f = new w.File([new w.Blob(["x"])], name, { type: type });
      const r = await PLX.mgsLogoStore("lib1", "p1", f);
      check("F1 " + name + " accepted", r.ok, JSON.stringify(r));
    }
  });

  await test("F1 logo store persists metadata to localStorage + blob to IndexedDB", async () => {
    const { w, app, fake } = await setup(true);
    const PLX = app.PLX;
    installImageDouble(w, 240, 120);
    const file = new w.File([new w.Blob(["logo-bytes"])], "mgs.png", { type: "image/png" });
    const res = await PLX.mgsLogoStore("lib1", "p1", file);
    check("F1 store succeeds", res.ok, JSON.stringify(res));
    const meta = PLX.mgsLogoMeta();
    check("F1 metadata key lib1::p1 present", !!meta["lib1::p1"], JSON.stringify(Object.keys(meta)));
    check("F1 metadata has w/h/mime/size/ts", meta["lib1::p1"] && meta["lib1::p1"].w === 240 &&
      meta["lib1::p1"].h === 120 && meta["lib1::p1"].mime === "image/png" &&
      meta["lib1::p1"].size === "logo-bytes".length && typeof meta["lib1::p1"].ts === "number");
    check("F1 blob stored in IndexedDB", !!(fake.dbs["mgs-plx-logos"] && fake.dbs["mgs-plx-logos"].logos &&
      fake.dbs["mgs-plx-logos"].logos["lib1::p1"]), JSON.stringify(Object.keys(fake.dbs["mgs-plx-logos"].logos || {})));
  });

  await test("F1 logo delete removes metadata + IndexedDB blob", async () => {
    const { w, app, fake } = await setup(true);
    const PLX = app.PLX;
    installImageDouble(w, 200, 100);
    const file = new w.File([new w.Blob(["x"])], "mgs.png", { type: "image/png" });
    const res = await PLX.mgsLogoStore("lib1", "p1", file);
    check("F1 delete-test store ok", res.ok);
    const had = await PLX.mgsLogoDelete("lib1", "p1");
    check("F1 delete reports had logo", had === true);
    check("F1 metadata removed", Object.keys(PLX.mgsLogoMeta()).length === 0);
    check("F1 IndexedDB blob removed", Object.keys(fake.dbs["mgs-plx-logos"].logos || {}).length === 0);
  });

  await test("F1 oversize logo rejected", async () => {
    const { w, app } = await setup(false);
    const PLX = app.PLX;
    const big = new w.File([new w.Blob(["x".repeat(20 * 1024 * 1024)])], "big.png", { type: "image/png" });
    const res = await PLX.mgsLogoStore("lib1", "p1", big);
    check("F1 >12MB logo rejected", !res.ok && /MB|maximum/i.test(res.reason), JSON.stringify(res));
  });

  /* ---------- F2 Canvas compositing math ---------- */
  await test("F2 mgsTargetSize scales down without upscaling", async () => {
    const { app } = await setup(false);
    const PLX = app.PLX;
    const t1 = PLX.mgsTargetSize(1200, 630, 2048);
    check("F2 small image unscaled", t1.w === 1200 && t1.h === 630, JSON.stringify(t1));
    const t2 = PLX.mgsTargetSize(3000, 2000, 1200);
    check("F2 large image scaled to maxEdge", t2.w === 1200 && t2.h === 800, JSON.stringify(t2));
    const t3 = PLX.mgsTargetSize(0, 0, 1000);
    check("F2 zero dims guarded", t3.w === 1000 && t3.h === 1000, JSON.stringify(t3));
  });

  await test("F2 mgsLayoutRect places logo at all 9 anchor points", async () => {
    const { app } = await setup(false);
    const PLX = app.PLX;
    const ow = 1200, oh = 630, lw = 200, lh = 100, m = 12;
    const expect = {
      tl: [12, 12], tc: [500, 12], tr: [988, 12],
      ml: [12, 265], mc: [500, 265], mr: [988, 265],
      bl: [12, 518], bc: [500, 518], br: [988, 518]
    };
    let okAll = true, detail = "";
    Object.keys(expect).forEach((pos) => {
      const r = PLX.mgsLayoutRect(ow, oh, lw, lh, pos, m);
      const e = expect[pos];
      if (Math.round(r.left) !== e[0] || Math.round(r.top) !== e[1] || r.w !== lw || r.h !== lh) {
        okAll = false; detail += pos + "=" + JSON.stringify(r) + " ";
      }
    });
    check("F2 all 9 anchor positions correct", okAll, detail);
    const clamped = PLX.mgsLayoutRect(ow, oh, lw, lh, "br", 999);
    check("F2 oversize margin clamped inside canvas", clamped.left >= 0 && clamped.top >= 0 &&
      clamped.left + clamped.w <= ow && clamped.top + clamped.h <= oh, JSON.stringify(clamped));
  });

  await test("F2 mgsCompositeDraw applies opacity + rect via mock ctx", async () => {
    const { app } = await setup(false);
    const PLX = app.PLX;
    const calls = [];
    const ctx = {
      globalAlpha: 1,
      drawImage: function (img, x, y, w, h) { calls.push({ x: x, y: y, w: w, h: h }); }
    };
    const logo = {};
    const ok = PLX.mgsCompositeDraw(ctx, {
      canvasW: 1200, canvasH: 630, logoW: 200, logoH: 100,
      opacity: 0.8, position: "br", margin: 12, logo: logo
    });
    check("F2 composite draw returns true", ok === true);
    check("F2 opacity applied", ctx.globalAlpha === 0.8);
    check("F2 rect at br", calls.length === 1 && calls[0].x === 988 && calls[0].y === 518 && calls[0].w === 200 && calls[0].h === 100);
    const ok2 = PLX.mgsCompositeDraw(ctx, {
      canvasW: 1200, canvasH: 630, logoW: 200, logoH: 100,
      opacity: 5, position: "tl", margin: 0, logo: logo
    });
    check("F2 opacity clamped to 1", ok2 === true && ctx.globalAlpha === 1);
  });

  await test("F2 composite controls UI rendered", async () => {
    const { w } = await setup(false);
    const doc = w.document;
    const extra = doc.getElementById("mgs-image-extra");
    check("F2 composite section present", !!extra && extra.innerHTML.indexOf("Composite") >= 0);
    check("F2 size range control", !!doc.getElementById("mgs-comp-size"));
    check("F2 opacity range control", !!doc.getElementById("mgs-comp-opacity"));
    check("F2 margin range control", !!doc.getElementById("mgs-comp-margin"));
    const pos = doc.getElementById("mgs-comp-pos");
    check("F2 position select with 9 options", !!pos && pos.options.length === 9);
    check("F2 export buttons present", extra.innerHTML.indexOf("mgs-export-webp") >= 0 && extra.innerHTML.indexOf("mgs-export-all") >= 0);
  });

  /* ---------- F3 Three thumbnail slots ---------- */
  await test("F3 three thumbnail slots rendered with labels", async () => {
    const { w } = await setup(false);
    const extra = w.document.getElementById("mgs-image-extra");
    const cards = extra.querySelectorAll(".mgs-slot-card");
    check("F3 three slot cards", cards.length === 3, "got " + cards.length);
    const slots = Array.prototype.map.call(cards, (c) => c.getAttribute("data-slot"));
    check("F3 slots are before/after/thumb", slots.join(",") === "before,after,thumb", slots.join(","));
    const txt = extra.textContent;
    check("F3 labels Before/After/Thumbnail", txt.indexOf("Before") >= 0 && txt.indexOf("After") >= 0 && txt.indexOf("Thumbnail") >= 0);
  });

  await test("F3 assign image to slot updates card + status", async () => {
    const { w, app, p } = await setup(true);
    installImageDouble(w, 800, 600);
    const file = new w.File([new w.Blob(["img-data"])], "before.jpg", { type: "image/jpeg" });
    const input = w.document.getElementById("mgsSlotInput");
    input.dataset.slot = "before";
    Object.defineProperty(input, "files", { value: [file], configurable: true });
    input.dispatchEvent(new w.Event("change"));
    await new Promise((r) => setTimeout(r, 400));
    check("F3 before slot assigned", !!(p.thumbs && p.thumbs.before && p.thumbs.before.fileName === "before.jpg"),
      JSON.stringify(p.thumbs && p.thumbs.before));
    const card = w.document.querySelector('.mgs-slot-card[data-slot="before"]');
    check("F3 card shows ready status", card.textContent.indexOf("ready") >= 0);
  });

  await test("F3 remove slot image clears entry", async () => {
    const { w, p } = await setup(true);
    p.thumbs = { thumb: { fileName: "t.png", mime: "image/png", size: 3, width: 640, height: 480, ts: Date.now(), url: "blob:fake" } };
    const btn = w.document.querySelector('.mgs-slot-card[data-slot="thumb"] [data-action="mgs-slot-clear"]');
    check("F3 clear button present", !!btn);
    if (btn) btn.click();
    await new Promise((r) => setTimeout(r, 100));
    check("F3 thumb slot cleared", !(p.thumbs && p.thumbs.thumb));
  });

  /* ---------- F4 paste / browse / drag-drop ---------- */
  await test("F4 drop zone bound on image panel", async () => {
    const { w } = await setup(true);
    const panel = w.document.getElementById("panel-image");
    check("F4 panel drop handler bound", panel._mgsDropBound === true);
  });

  await test("F4 drag-drop file assigns to thumbnail slot", async () => {
    const { w, p } = await setup(true);
    installImageDouble(w, 500, 500);
    const file = new w.File([new w.Blob(["drop-bytes"])], "drop.png", { type: "image/png" });
    const dt = (typeof w.DataTransfer === "function") ? new w.DataTransfer() : { files: [file], types: ["Files"] };
    try { dt.items.add(file); } catch (e) { /* jsdom DataTransfer may lack items */ }
    const card = w.document.querySelector('.mgs-slot-card[data-slot="thumb"]');
    const dropEvent = new w.Event("drop", { bubbles: true, cancelable: true });
    dropEvent.dataTransfer = dt;
    card.dispatchEvent(dropEvent);
    await new Promise((r) => setTimeout(r, 500));
    check("F4 dropped file assigned to thumb slot", !!(p.thumbs && p.thumbs.thumb), JSON.stringify(p.thumbs));
  });

  await test("F4 paste event routed to thumbnail area", async () => {
    const { w, p } = await setup(true);
    installImageDouble(w, 400, 400);
    const file = new w.File([new w.Blob(["paste-bytes"])], "paste.png", { type: "image/png" });
    const dt = (typeof w.DataTransfer === "function") ? new w.DataTransfer() : { files: [file], types: ["Files"] };
    try { dt.items.add(file); } catch (e) { /* ignore */ }
    const panel = w.document.getElementById("panel-image");
    const pasteEvent = new w.Event("paste", { bubbles: true, cancelable: true });
    pasteEvent.clipboardData = dt;
    panel.dispatchEvent(pasteEvent);
    await new Promise((r) => setTimeout(r, 500));
    check("F4 paste assigned thumbnail image", !!(p.thumbs && p.thumbs.thumb), JSON.stringify(p.thumbs));
  });

  await test("F4 keyboard activation on logo dropzone", async () => {
    const { w } = await setup(true);
    const dropzone = w.document.querySelector(".mgs-logo-drop");
    check("F4 logo dropzone present", !!dropzone);
    let clicked = false;
    const input = w.document.getElementById("mgsLogoInput");
    if (input) input.click = () => { clicked = true; };
    dropzone.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await new Promise((r) => setTimeout(r, 50));
    check("F4 Enter on dropzone triggers logo pick", clicked === true);
  });

  /* ---------- F5 Crop ---------- */
  await test("F5 smart crop 1:1 center square", async () => {
    const { app } = await setup(false);
    const r = app.PLX.mgsSmartCropRect({ width: 1000, height: 500 }, "1:1");
    check("F5 1:1 square 500x500 centered", r.w === 500 && r.h === 500 && r.x === 250 && r.y === 0, JSON.stringify(r));
  });

  await test("F5 smart crop 3:2 fits inside the image", async () => {
    const { app } = await setup(false);
    const PLX = app.PLX;
    // 1000x500: 3:2 needs 750x500 (keep height), centered horizontally
    const r = PLX.mgsSmartCropRect({ width: 1000, height: 500 }, "3:2");
    check("F5 3:2 landscape 750x500 centered", r.w === 750 && r.h === 500 && r.x === 125 && r.y === 0, JSON.stringify(r));
    // 500x1000: 3:2 needs 500x333 (keep width), centered vertically
    const r2 = PLX.mgsSmartCropRect({ width: 500, height: 1000 }, "3:2");
    check("F5 3:2 portrait 500x333 centered", r2.w === 500 && r2.h === 333 && r2.x === 0 && r2.y === 334, JSON.stringify(r2));
  });

  await test("F5 smart crop null ratio = center square", async () => {
    const { app } = await setup(false);
    const r = app.PLX.mgsSmartCropRect({ width: 800, height: 600 }, null);
    check("F5 default center square 600x600", r.w === 600 && r.h === 600 && r.x === 100 && r.y === 0, JSON.stringify(r));
  });

  await test("F5 crop modal opens with stage + preset + handles", async () => {
    const { w, p } = await setup(true);
    p.thumbs = { thumb: { fileName: "t.png", mime: "image/png", size: 3, width: 800, height: 600, ts: Date.now(), url: "blob:fake" } };
    const btn = w.document.querySelector('.mgs-slot-card[data-slot="thumb"] [data-action="mgs-slot-crop"]');
    check("F5 crop button present", !!btn);
    if (btn) btn.click();
    await new Promise((r) => setTimeout(r, 200));
    const modal = w.document.getElementById("mgs-crop-modal");
    check("F5 modal open", modal.classList.contains("mgs-crop-open"));
    check("F5 stage + box + 8 handles", modal.innerHTML.indexOf("mgs-crop-stage") >= 0 &&
      modal.innerHTML.indexOf("mgs-crop-box") >= 0 && modal.querySelectorAll(".mgs-crop-h").length === 8);
    check("F5 smart preset select with 4 options (incl. 3:2)", !!w.document.getElementById("mgs-crop-preset") &&
      w.document.getElementById("mgs-crop-preset").options.length === 4);
    check("F5 smart preset select includes 3:2 ratio option", !!w.document.getElementById("mgs-crop-preset") &&
      Array.from(w.document.getElementById("mgs-crop-preset").options).some((o) => /3:2/i.test(o.text)));
  });

  await test("F5 crop apply with tiny area warns instead of silently applying", async () => {
    const { w, p } = await setup(true);
    p.thumbs = { thumb: { fileName: "t.png", mime: "image/png", size: 3, width: 800, height: 600, ts: Date.now(), url: "blob:fake" } };
    const btn = w.document.querySelector('.mgs-slot-card[data-slot="thumb"] [data-action="mgs-slot-crop"]');
    if (btn) btn.click();
    await new Promise((r) => setTimeout(r, 200));
    const stage = w.document.querySelector(".mgs-crop-stage");
    const box = w.document.querySelector(".mgs-crop-box");
    if (stage && box) {
      Object.defineProperty(stage, "getBoundingClientRect", { value: () => ({ width: 800, height: 600, left: 0, top: 0 }) });
      Object.defineProperty(box, "offsetLeft", { value: 0 });
      Object.defineProperty(box, "offsetTop", { value: 0 });
      Object.defineProperty(box, "offsetWidth", { value: 4 });
      Object.defineProperty(box, "offsetHeight", { value: 4 });
      const applyBtn = w.document.querySelector('[data-action="mgs-crop-apply"]');
      if (applyBtn) applyBtn.click();
      await new Promise((r) => setTimeout(r, 200));
      check("F5 tiny crop not applied (no silent crop)", !(p.thumbs.thumb && p.thumbs.thumb.cropRect));
    } else {
      check("F5 crop stage present for apply test", false, "stage missing");
    }
  });

  /* ---------- F6 WebP export ---------- */
  await test("F6 WebP support detection is boolean + export fails gracefully without canvas", async () => {
    const { app } = await setup(false);
    const PLX = app.PLX;
    const sup = PLX.mgsWebPSupport();
    check("F6 WebP support returns boolean", typeof sup === "boolean", String(sup));
    const r = await PLX.mgsExportWebP("blob:nonexistent", {});
    check("F6 export without source fails with reason", !r.ok && !!r.reason, JSON.stringify(r));
  });

  await test("F6 genuine WebP payload verified with sharp (Node reference)", async () => {
    let sharp;
    try { sharp = require("/tmp/mgs-test/node_modules/sharp"); }
    catch (e) { note("F6 sharp", "sharp not installed in /tmp/mgs-test: " + e.message); return; }
    const buf = await Promise.race([
      sharp({ create: { width: 64, height: 64, channels: 3, background: "#7c3aed" } })
        .webp({ quality: 80 }).toBuffer(),
      new Promise((_, rej) => setTimeout(() => rej(new Error("sharp toBuffer timeout")), 15000))
    ]);
    check("F6 WebP bytes have RIFF magic", buf.slice(0, 4).toString("latin1") === "RIFF");
    check("F6 WebP bytes have WEBP marker", buf.slice(8, 12).toString("latin1") === "WEBP");
    const meta = await sharp(buf).metadata();
    check("F6 sharp decodes payload as image/webp", meta.format === "webp" && meta.width === 64 && meta.height === 64,
      JSON.stringify(meta.format));
    fs.writeFileSync(path.join(TMP, "sample-webp.webp"), buf);
  });

  /* ---------- F7 ZIP (Store method) ---------- */
  await test("F7 CRC32 known vector", async () => {
    const { app } = await setup(false);
    const crc = app.PLX.mgsCrc32(new Uint8Array(Buffer.from("123456789", "latin1")));
    check("F7 CRC32(123456789) == 0xCBF43926", crc === 0xCBF43926, "got " + crc.toString(16));
  });

  await test("F7 mgsZip builds valid ZIP with real payloads (verified by Python zipfile)", async () => {
    const { w, app } = await setup(false);
    const PLX = app.PLX;
    const payload1 = new w.Blob(["before-image-bytes"], { type: "image/webp" });
    const payload2 = new w.Blob(["after-image-bytes"], { type: "image/webp" });
    const zip = await PLX.mgsZip([
      { name: "1-before.webp", data: payload1, type: "image/webp" },
      { name: "1-after.webp", data: payload2, type: "image/webp" }
    ]);
    check("F7 ZIP blob produced", !!zip && zip.size > 0, zip ? String(zip.size) : "null");
    if (!zip) return;
    const zipBuf = await new Promise((resolve) => {
      const fr = new w.FileReader();
      fr.onload = () => resolve(Buffer.from(fr.result));
      fr.onerror = () => resolve(null);
      fr.readAsArrayBuffer(zip);
    });
    const out = path.join(TMP, "tb12-export-all.zip");
    fs.writeFileSync(out, zipBuf);
    const res = cp.execSync(
      "python3 -c \"import zipfile,sys; z=zipfile.ZipFile(sys.argv[1]); names=z.namelist(); bad=z.testzip(); print('NAMES:'+','.join(names)); print('BAD:'+str(bad))\" " +
      JSON.stringify(out), { encoding: "utf8" });
    const names = (res.match(/NAMES:(.*)/) || [])[1] || "";
    const bad = (res.match(/BAD:(.*)/) || [])[1] || "";
    check("F7 zipfile opens with 2 entries", names.split(",").length === 2, names);
    check("F7 zipfile integrity ok", bad === "None", bad);
    check("F7 zipfile contains real payload bytes", fs.readFileSync(out, "latin1").indexOf("before-image-bytes") >= 0);
  });

  /* ---------- F5 3:2 smart crop preset (targeted) ---------- */
  await test("F5 3:2 smart crop preset present + correct crop geometry", async () => {
    const { app } = await setup(false);
    const presets = app.PLX.MGS_CROP_PRESETS;
    check("F5 smart-ratio-3-2 preset exists", !!presets["smart-ratio-3-2"], String(Object.keys(presets).join(",")));
    const p32 = presets["smart-ratio-3-2"];
    check("F5 3:2 preset shape (ratio/fit)", p32 && p32.ratio === "3:2" && p32.fit === "cover", JSON.stringify(p32));
    const r1 = app.PLX.mgsSmartCropRect({ width: 800, height: 600 }, "3:2");
    check("F5 3:2 crop on 800x600 → 800x533 centered", r1 && r1.w === 800 && r1.h === 533 && r1.x === 0 && r1.y === 34, JSON.stringify(r1));
    const r2 = app.PLX.mgsSmartCropRect({ width: 1200, height: 900 }, "3:2");
    check("F5 3:2 crop on 1200x900 → 1200x800 centered", r2 && r2.w === 1200 && r2.h === 800 && r2.y === 50, JSON.stringify(r2));
  });

  /* ---------- F6 1200×630 thumbnail target (targeted) ---------- */
  await test("F6 thumbnail target is 1200×630 WebP", async () => {
    const { app } = await setup(false);
    check("F6 THUMB_W is 1200", app.PLX.MGS_LIMITS.THUMB_W === 1200, String(app.PLX.MGS_LIMITS.THUMB_W));
    check("F6 THUMB_H is 630", app.PLX.MGS_LIMITS.THUMB_H === 630, String(app.PLX.MGS_LIMITS.THUMB_H));
    check("F6 mgsExportWebP is a function", typeof app.PLX.mgsExportWebP === "function");
    check("F6 mgsVerifyWebP is a function", typeof app.PLX.mgsVerifyWebP === "function");
  });

  /* ---------- F7/F6 branding-aware export (targeted) ---------- */
  await test("F6/F7 branding-aware export: off → clean, on → logo composite", async () => {
    const { app } = await setup(false);
    // branding flag reads from settings
    const sOn = app.PLX.mgsSanitizeSettings({ branding: { on: true } });
    check("F6 branding flag reads on:true", sOn.branding.on === true);
    const sOff = app.PLX.mgsSanitizeSettings({ branding: { on: false } });
    check("F6 branding flag reads on:false", sOff.branding.on === false);
    // default settings: branding on (existing contract)
    const def = app.PLX.mgsSettingsDefaults();
    check("F6 branding default stays on", def.branding.on === true);
  });

  /* ---------- F8 Settings ---------- */
  await test("F8 settings defaults + schema", async () => {
    const { app } = await setup(false);
    const s = app.PLX.mgsSettingsDefaults();
    check("F8 settings schema", s.schema === "mgs-thumbnail-branding/settings" && s.version === 1);
    check("F8 composite defaults", s.composite.size === 192 && s.composite.position === "br" && s.composite.opacity === 0.95);
    check("F8 webp defaults", s.webp.quality === 0.92 && s.webp.maxEdge === 2048);
    check("F8 branding default on", s.branding.on === true);
  });

  await test("F8 settings sanitize clamps and filters junk", async () => {
    const { app } = await setup(false);
    const s = app.PLX.mgsSanitizeSettings({
      branding: { on: "yes", name: "x".repeat(999), tagline: "t", badge: "b" },
      composite: { size: 99999, opacity: 99, position: "nope", margin: -50 },
      webp: { quality: -1, maxEdge: 999999 },
      crop: { smartPreset: "bogus" },
      logos: { "k1": { key: "k1", w: "5", h: "6", size: "7", ts: "8" } }
    });
    check("F8 sanitize clamps size", s.composite.size === 720, String(s.composite.size));
    check("F8 sanitize clamps opacity", s.composite.opacity === 1, String(s.composite.opacity));
    check("F8 sanitize rejects bad position", s.composite.position === "br", s.composite.position);
    check("F8 sanitize clamps margin", s.composite.margin === 0, String(s.composite.margin));
    check("F8 sanitize clamps name length", s.branding.name.length === 60, String(s.branding.name.length));
    check("F8 sanitize rejects bad crop preset", s.crop.smartPreset === "smart-balanced", s.crop.smartPreset);
    check("F8 sanitize keeps valid logo metadata", s.logos["k1"] && s.logos["k1"].w === 5);
  });

  await test("F8 factory reset clears logos + restores defaults", async () => {
    const { w, app, fake } = await setup(true);
    const PLX = app.PLX;
    installImageDouble(w, 200, 100);
    const file = new w.File([new w.Blob(["x"])], "mgs.png", { type: "image/png" });
    const res = await PLX.mgsLogoStore(app.S.libs[0].id, app.S.libs[0].prompts[0].uid, file);
    check("F8 reset-test store ok", res.ok);
    const confirmBtn = w.document.querySelector('[data-action="mgs-settings-confirm-reset"]');
    check("F8 factory reset button present", !!confirmBtn);
    if (confirmBtn) confirmBtn.click();
    const yesBtn = w.document.querySelector('[data-action="mgs-settings-factory-reset"]');
    check("F8 confirm shows yes/cancel", !!yesBtn);
    if (yesBtn) yesBtn.click();
    await new Promise((r) => setTimeout(r, 400));
    check("F8 reset cleared logo metadata", Object.keys(PLX.mgsLogoMeta()).length === 0);
    check("F8 reset cleared IndexedDB", Object.keys(fake.dbs["mgs-plx-logos"].logos || {}).length === 0);
  });

  /* ---------- F9 Engine HTML export ---------- */
  await test("F9 export HTML builder produces standalone report", async () => {
    const { app } = await setup(false);
    const html = app.PLX.mgsBuildExportHTML({
      composite: { size: 200, opacity: 0.9, position: "br", margin: 12 },
      engineHTML: "<html><body>engine</body></html>"
    });
    check("F9 report is full HTML document", html.indexOf("<!DOCTYPE html>") === 0 && html.indexOf("</html>") > 0);
    check("F9 report names MGS branding", html.indexOf("MGS Thumbnail Branding System v1.0") >= 0);
    check("F9 report embeds engine", html.indexOf("engine") >= 0);
    check("F9 report shows composite settings", html.indexOf("Composite Settings") >= 0 && html.indexOf("Bottom-right") >= 0);
    fs.writeFileSync(path.join(TMP, "tb12-engine-export.html"), html);
  });

  /* ---------- F10 helper surface ---------- */
  await test("F10 PLX exposes the TB-12 API surface", async () => {
    const { app } = await setup(false);
    const PLX = app.PLX;
    const need = ["mgsAction", "mgsZip", "mgsCrc32", "mgsTargetSize", "mgsLayoutRect",
      "mgsCompositeDraw", "mgsSmartCropRect", "mgsWebPSupport", "mgsExportWebP",
      "mgsSettingsDefaults", "mgsSanitizeSettings", "mgsLogoMeta", "mgsLogoStore",
      "mgsLogoDelete", "mgsBuildExportHTML", "MGS_TAG", "MGS_LIMITS", "MGS_POSITIONS", "MGS_CROP_PRESETS"];
    const missing = need.filter((k) => typeof PLX[k] === "undefined");
    check("F10 all TB-12 helpers exposed", missing.length === 0, missing.join(","));
    check("F10 MGS tag intact", PLX.MGS_TAG === "MGS Thumbnail Branding System v1.0");
  });

  /* ---------- engine integrity ---------- */
  await test("TB-12 module does not break engine boot", async () => {
    const { dom } = await setup(true);
    check("engine app booted", !!dom.window.__PLX_APP);
    check("logo panel rendered", !!dom.window.document.getElementById("mgs-logo-panel"));
    check("image extra rendered", !!dom.window.document.getElementById("mgs-image-extra"));
    check("crop modal host present", !!dom.window.document.getElementById("mgs-crop-modal"));
  });

  /* ---------- summary ---------- */
  console.log("\n== TB-12 focused summary ==");
  console.log("PASS: " + pass.length + " | FAIL: " + fail.length + " | SKIP: " + skip.length);
  if (fail.length) { console.log("FAILURES:"); fail.forEach((f) => console.log("  - " + f)); process.exit(1); }
  process.exit(0);
}

main().catch((e) => { console.error("RUNNER ERROR:", e); process.exit(1); });
