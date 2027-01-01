# MGS-TB-12 — Implementation Report

**Task:** MGS Thumbnail Branding System v1.0 — full feature implementation (F1–F10)
**Repository:** `drm442001/MGS-Intelligent-Prompt-System`
**Implementation branch:** `arena/3617d3bb-mgs-intelligent-prompt-system`
**Base:** `Test` @ `8c29217e4aef67744a8abdd164e710fb01f8907c` (TB-11 merge, PR #3)
**Frozen Engine:** `Prompt Library Engine v2.5.6 - Test.html`
**Engine size:** 399,161 bytes
**Engine SHA-256:** `505261e2abdfed189038aafd3803d80647a1f1e8644f72f53d49c796a7979488` (64 hex chars, verified with `sha256sum`)
**Status:** Implementation FROZEN and verified at the automated level. **Windows Chrome verification PENDING** — milestone remains PARTIAL.

## 1. Implementation summary

The TB-12 module (~700 lines of JS + CSS) is injected into the Engine's single
inline script, immediately before the final `})();` of the engine IIFE. It adds
a complete thumbnail-branding subsystem on top of the TB-11 branding prompt
layer, without altering any existing engine behavior:

- **F1 Logo engine** — per-prompt logo upload, validation, IndexedDB blob
  storage, localStorage metadata, replace/remove.
- **F2 Composite** — logo compositing onto thumbnail images with configurable
  size, opacity, corner position and margin.
- **F3/F4 Thumbnail slots** — three slots (before / after / thumb) with
  browse / paste / drag-and-drop assignment, clear, and crop entry.
- **F5 Crop** — Smart presets (center-crop rule) and Manual drag-handle crop.
- **F6 WebP export** — browser `canvas.toBlob("image/webp")` with in-browser
  decode verification.
- **F7 ZIP export** — dependency-free ZIP writer (local headers, central
  directory, EOCD, CRC32).
- **F8 Settings** — schema, sanitization, import/export, Factory Reset.
- **F9 Standalone HTML export** — branding report wrapping the Engine.
- **F10 API surface** — `PLX.mgs*` helpers exposed on the engine's PLX namespace.

## 2. F1–F10 evidence matrix

> **Conventions:** "jsdom" evidence = automated Node/jsdom suite
> (`tests/tb12-branding.test.js`, 86/86). jsdom cannot decode images, render
> canvases or produce real WebP; pixel/codec behavior there is simulated with
> deterministic doubles and is **not** treated as pixel-level proof.
> "Browser" status = the prepared Playwright package
> (`tb12-chrome-tests/`, 20 scenarios) — **PENDING** until executed on the
> owner's Windows Chrome.

### F1 — Logo upload and persistence
- **Implementation evidence:** `mgsLogoStore()` validates type/size/dimensions
  (PNG/JPG/WebP/GIF, ≤12 MB, ≤3840 px, aspect 0.2–5), stores the blob in
  IndexedDB `mgs-plx-logos/logos` keyed `libId::uid`, metadata (w/h/mime/size/ts)
  in localStorage `mgs:plx:v25:logos`. `mgsLogoDelete()` clears both.
  Replace/remove wired through `mgs-logo-replace` / `mgs-logo-remove` UI actions.
- **Test evidence (jsdom):** round-trip store → LS + IDB metadata keyed
  `lib1::p1`; delete clears both; PNG/JPG/WebP/GIF accepted; non-image rejected
  with a clear reason; >12 MB rejected. All PASS.
- **Actual limitations:** jsdom uses a fake Image double (fixed
  naturalWidth/naturalHeight) — real image decoding is not exercised there.
  IndexedDB is a jsdom fake in tests.
- **Browser verification status:** **PENDING** — scenarios 4, 5, 6 prepared
  (UI picker upload, reload persistence incl. IDB blob read, replace/remove).
- **Remaining work:** none at implementation level; browser execution only.

### F2 — Composite
- **Implementation evidence:** `mgsCompositeDraw(ctx, opts)` applies
  globalAlpha opacity, `mgsLayoutRect()` corner placement (tl/tr/bl/br + margin)
  and `drawImage` scaling; state persisted via composite controls
  (`#mgs-comp-size/opacity/pos/margin`).
- **Test evidence (jsdom):** composite draw returns boolean, clamps opacity,
  valid positions accepted, bad position rejected (F8 sanitize). PASS.
- **Actual limitations:** jsdom has no canvas — draw verification is
  logic-level (clamp/rect math), not pixel output.
- **Browser verification status:** **PENDING** — scenario 9 (opacity blend +
  four corner positions, real `getImageData`) prepared.
- **Remaining work:** none at implementation level.

### F3/F4 — Thumbnail slots + assignment methods
- **Implementation evidence:** three slots `before`/`after`/`thumb`;
  `mgsAssignThumb()` validates and stores per-slot entries; UI actions
  `mgs-slot-add` (with dedicated hidden `#mgsSlotInput`), `mgs-slot-clear`,
  `mgs-slot-crop`; paste handler and drop zones on the image panel.
- **Test evidence (jsdom):** assign/clear for all three slots; card status
  labels (ready state); DataTransfer-free paste simulation; drop zone click
  routing. PASS.
- **Actual limitations:** real drag-and-drop and clipboard events are not
  fully exercisable in jsdom (synthetic events only).
- **Browser verification status:** **PENDING** — scenario 10 (three slots via
  real UI file chooser) prepared.
- **Remaining work:** none at implementation level.

### F5 — Crop
- **Implementation evidence:** crop modal with stage/box/handles;
  `mgsSmartCropRect()` center-crop presets (`mgs-crop-smart`), manual handle
  dragging (`mgsApplyCropDrag`), `mgsComputeCropRect` + `mgsApplyCropToEntry`
  apply the crop; tiny-crop guard (<8 px rejected).
- **Test evidence (jsdom):** preset math valid, crop button + modal DOM,
  stage/handles present, presets list, tiny-crop guard. PASS.
- **Actual limitations:** jsdom cannot perform real pointer dragging — the
  manual-crop drag path is only logic-verified there.
- **Browser verification status:** **PENDING** — scenarios 11 (Smart) and 12
  (Manual, real mouse drag) prepared.
- **Remaining work:** none at implementation level.

### F6 — WebP export
- **Implementation evidence:** `mgsExportWebP()` draws to a canvas and encodes
  via the browser's own `canvas.toBlob("image/webp")`, then verifies by
  decoding the blob back with an `Image` element; returns
  `{ok, blob, width, height, mime}`.
- **Test evidence (jsdom):** detection returns boolean; sharp-encoded genuine
  WebP payload verified as a real codec file (Node sharp, not a mock).
  **This is NOT browser Canvas WebP verification** — sharp runs in Node.
- **Actual limitations:** jsdom has no canvas codec; the browser `toBlob`
  path cannot run there.
- **Browser verification status:** **PENDING** — scenarios 13 (genuine
  browser-Canvas WebP + RIFF/WEBP signature) and 14 (downloaded WebP decoded
  back in Chrome) prepared.
- **Remaining work:** none at implementation level; browser execution only.

### F7 — ZIP export
- **Implementation evidence:** `mgsZip()` Promise-based writer with per-entry
  CRC32, local headers, central directory and EOCD records; `mgs-export-all`
  packs all populated slots into one ZIP and downloads it.
- **Test evidence (jsdom):** CRC32 vector; **Python `zipfile` opens the
  exported archive, both entries decode byte-identically and `testzip()` is
  clean** — verified on the actual artifact, not a mock.
- **Actual limitations:** jsdom Blob/FileReader path is exercised; a real
  browser download trigger is untested there.
- **Browser verification status:** **PENDING** — scenarios 15 (single ZIP via
  UI + PLX) and 16 (integrity: EOCD/central/CRC32 on the Chrome-downloaded
  file) prepared.
- **Remaining work:** none at implementation level.

### F8 — Settings + Factory Reset
- **Implementation evidence:** `mgsSettingsDefaults()`,
  `mgsSanitizeSettings()` (clamps size/opacity/margin/name, validates position
  and crop preset), settings panel (`#mgs-settings-panel`) with export/import
  (`mgs-settings-input`), Factory Reset two-step confirm
  (`mgs-settings-confirm-reset` → `mgs-settings-factory-reset`) clearing
  IndexedDB, metadata, thumbnails and restoring defaults.
- **Test evidence (jsdom):** schema + defaults, all sanitize clamps/rejections,
  reset button present, confirm yes/cancel, metadata cleared, IndexedDB
  cleared. PASS.
- **Actual limitations:** settings import/export file round-trip is tested
  via the hidden input with a synthetic File in jsdom; a real download →
  re-upload cycle is browser-only.
- **Browser verification status:** **PENDING** — scenario 17 (export JSON →
  import back) and 18 (Factory Reset with real IDB read-back) prepared.
- **Remaining work:** none at implementation level.

### F9 — Standalone HTML export
- **Implementation evidence:** `mgsBuildExportHTML({composite, engineHTML})`
  emits a full `<!DOCTYPE html>` document embedding the Engine and a branding
  report (composite settings, MGS tag); `mgs-export-html` downloads it.
- **Test evidence (jsdom):** DOCTYPE-first full document, MGS branding named,
  engine embedded, composite settings present. PASS.
- **Actual limitations:** rendered-document behavior is not verified in jsdom.
- **Browser verification status:** **PENDING** — scenarios 19 (download +
  structure) and 20 (open exported HTML in a second page, verify rendering)
  prepared.
- **Remaining work:** none at implementation level.

### F10 — API surface + TB-11 integration
- **Implementation evidence:** 19 `PLX.mgs*` exports (`mgsAction`, `mgsZip`,
  `mgsCrc32`, `mgsTargetSize`, `mgsLayoutRect`, `mgsCompositeDraw`,
  `mgsSmartCropRect`, `mgsWebPSupport`, `mgsExportWebP`, `mgsVerifyWebP`,
  `mgsSettingsDefaults`, `mgsSanitizeSettings`, `mgsLogoMeta`, `mgsLogoStore`,
  `mgsLogoDelete`, `mgsBuildExportHTML`, `mgsAssignThumb`, `mgsValidateImage`,
  `mgsReadImageDims`) plus `MGS_TAG`, `MGS_LIMITS`, `MGS_POSITIONS`,
  `MGS_CROP_PRESETS`. Branding ON/OFF uses the engine's existing
  `__PLX_APP.setBrand()` / `brandState()` (TB-11).
- **Test evidence (jsdom):** all 19 helpers exposed; MGS tag intact; TB-11
  branding integration (`setBrand` via `__PLX_APP`) exercised. PASS.
- **Actual limitations:** none at the API level.
- **Browser verification status:** **PENDING** — scenarios 2 (branding
  ON/OFF), 3 (branding identifier), 7 (four presets) prepared.
- **Remaining work:** none at implementation level.

## 3. Architecture decisions (frozen, no further refactoring)

- **Dedicated hidden inputs** `#mgsLogoInput` / `#mgsSlotInput` instead of the
  engine's shared `#imgInput`: the engine's own `mkInput` change handler
  consumes shared-input files and strips `data-mode`/`data-slot` before module
  handlers run, which silently broke MGS file flows.
- **Own `document` click listener** for `mgs-*` actions: the engine's click
  handler inlines all actions and never calls `dispatchAction`, so the module
  router had to register independently.
- **Per-prompt logos only** (no library-scope logo pick).
- **Promise-based image helpers with 8 s timeouts**: jsdom/browsers can stall
  on undecodable sources; fallbacks keep the UI responsive.
- **`mgsZipBytes()` byte assembler**: `Array.concat` does not spread
  `Uint8Array`s — the ZIP writer was rewritten to a length-precomputed
  `out.set()` builder after the initial concat-based version produced
  corrupt archives (missing EOCD).

## 4. Frozen implementation

The Engine and module are **frozen** as of this report. No rewrites or
refactors will be performed. The working implementation preserves:

- Logo upload and persistence (F1)
- Canvas compositing logic (F2)
- Three thumbnail slots (F3/F4)
- Browse / Paste / Drag-and-Drop
- Smart and Manual Crop (F5)
- WebP export (F6)
- ZIP export (F7)
- Settings import/export (F8)
- Factory Reset (F8)
- Standalone Engine HTML export (F9)
- TB-11 Branding ON/OFF integration (F10)

**Milestone status: PARTIAL** — pending real Windows Chrome verification
(see `MGS-TB-12-TEST-REPORT.md` and `MGS-TB-12-WINDOWS-CHROME-TESTING-GUIDE.md`).
