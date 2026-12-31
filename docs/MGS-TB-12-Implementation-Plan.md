# MGS-TB-12 — Remaining Branding Features: Focused Implementation Plan

**Scope:** Focused implementation plan for the remaining approved MGS Thumbnail Branding System v1.0 features on top of the MGS-TB-11 build (`Prompt Library Engine v2.5.6 - Test.html`, commit `fea4e65`).
**Status:** Plan prepared. Implementation awaits explicit authorization (Part D boundaries apply).
**Preserve:** Engine v2.5.6 functionality · Template v5.2 · Section 14 · existing regression protections · current TB-11 branding functionality. Do not rewrite the Engine unnecessarily.

---

## 0. Guiding constraints

1. **Append, don't rewrite.** All new features are additive modules inside the existing Engine IIFE structure (PLX pure layer + app layer), following the existing patterns: config in `CFG`, state in `S`, UI rendered via existing `secBlock`/`out.push` helpers, events via the delegated `data-action` router.
2. **Branding prompt instructions ≠ image compositing.** TB-11 added prompt-text branding only. The features below add *actual image handling* (upload, canvas, crop, export). They must not change the TB-11 prompt-branding behavior or the v2.5.6 copy payloads.
3. **Preservation gates.** After every feature: run `tests/shared-contract.test.js` (23), `tests/up17a-regression.test.js` (19), `tests/tb11-branding.test.js` (26) — all must stay green (68 checks). New features get their own focused test file (`tests/tb12-*.test.js`).
4. **No Blogger XML / live posts / deploy / publish.** No overwrite of the original Engine. Real-browser acceptance requires actual browser evidence.

## 1. Feature-by-feature plan

### F1. Official Logo Upload and persistence
- **Current state:** Not implemented. No logo field, no upload UI, no persistence.
- **Approach:**
  - Add `CFG.logo` config (accepted formats png/jpg/webp/svg-data-URL, max size) and `S.logo` state (`{ name, type, dataUrl, width, height }` or `null`).
  - Add a **Logo** section to the Thumbnail Branding panel (Image Studio): file picker (`<input type="file" accept="image/...">`) + drag-and-drop dropzone + **Remove logo** button. Validate via the existing `isSafeImageFile`/`SAFE_IMAGE_EXTENSIONS` helpers; convert to a data URL via `FileReader` (cap size, e.g. 2 MB, with a clear error toast on oversize).
  - Persist under a new localStorage key (e.g. `mgs.plx.v25.logo`) via the existing `LS` helper; load in `boot()` next to `loadBrand()`.
  - The logo is stored as a data URL only (no upload to any server).
- **Acceptance:** upload → preview thumbnail of the logo → reload page → logo restored; oversize/unsafe file rejected with a toast; removal clears state and storage.
- **Tests:** `tests/tb12-logo.test.js` — state transitions, persistence, validation (jsdom FileReader/Blob mocks).

### F2. Actual Canvas logo overlay
- **Current state:** Not implemented. No `<canvas>` exists in the Engine.
- **Approach:**
  - Add a **thumbnail composition preview** canvas (1200×630 backing store, CSS-scaled to fit) in the Thumbnail Controls area, drawn **only for local preview** (never auto-exported).
  - Render pipeline (pure function `composeThumbnail(state, opts)` in a new `TB-COMPOSE` module so it is testable without DOM): draw the Before image (left) and After image (right) from the attached slot images, then overlay the logo (scaled to a configurable % of canvas width, position: configurable corner/center/bottom) with optional opacity.
  - Canvas drawing uses `drawImage` with `imageSmoothingQuality`; images drawn from the existing `createImagePreviewURL` object URLs (same source as current previews). Handle missing before/after/logo gracefully (placeholder text on canvas, matching the existing "UNVERIFIED PAIR" logic).
  - The composed result is **preview-only**; export is F6. Branding prompt text (TB-11) is unaffected.
- **Acceptance:** with Before+After+logo attached, the canvas shows the composed thumbnail with the logo overlay; missing slots show a clear placeholder; toggle logo position/size updates the canvas.
- **Tests:** `tests/tb12-compose.test.js` — `composeThumbnail` is a pure function of (images, logo, opts); deterministic output descriptor; missing-input handling. Canvas pixel tests in a real browser (documented in the real-browser verification doc).

### F3. Before / After / Thumbnail image upload workflows
- **Current state:** **Partially implemented.** Before/After upload exists (file picker, role detection, preview, swap/clear). Thumbnail slot exists in state (`imgState.thumb`, `assignFiles` maps thumb-role files, `clearimages` clears it) but there is **no UI** to view/assign/replace a thumbnail image.
- **Approach:**
  - Add a **Thumbnail image** slot card to the Image Studio Thumbnail Controls (mirroring the Before/After slot cards: Choose/Replace button, filename, preview, Remove). Reuse `setSlot(p, 'thumb', file)` and `PLX.detectRole` (thumb/cover/hero suffixes).
  - Wire `data-action="assign" data-slot="thumb"` through the existing delegated router (the `assign` handler already supports any slot via `fi2.dataset.slot`).
  - Keep role detection strict: a file is accepted into the thumb slot if its role is `thumb` (or explicitly chosen via the slot button); duplicate/conflicting roles keep the existing error banners.
  - Update the pair-verification banner logic to also reflect the thumb slot status without breaking the existing Before/After VERIFIED/UNVERIFIED states.
- **Acceptance:** assign a `*_cover.jpg`/`*thumb.jpg` file to the thumbnail slot; preview shows; remove clears; role conflicts show the existing error style.
- **Tests:** extend `tests/tb12-logo.test.js` or new `tests/tb12-thumbslot.test.js` — `setSlot` thumb path, UI rendering, conflict handling.

### F4. Clipboard paste, file browsing and drag-and-drop (images)
- **Current state:** **Partially implemented.** Markdown paste/browse/drag-drop exist. Image file browsing exists (image picker). **Image clipboard paste and image drag-and-drop are not implemented.**
- **Approach:**
  - **Clipboard paste:** document-level `paste` listener; extract `e.clipboardData.items` image files; route them through the existing `assignFiles()` (role detection assigns Before/After/Thumb automatically). Show a toast summarizing placement/conflicts (reuse the `assignFiles` conflict messaging).
  - **Drag-and-drop:** extend the existing drop handling so image files dropped anywhere on the Image Studio panel (or the app root) are routed to `assignFiles()`; markdown drops keep the current dropzone behavior. Prevent default on dragover to allow drop.
  - **File browsing:** the existing image picker already covers this; ensure the accept list includes the existing `SAFE_IMAGE_EXTENSIONS` and that multi-file selection routes through `assignFiles()`.
  - Safety: reuse `isSafeImageFile` and the data-URL guard (`safeData` regex already exists) — never execute or render unsafe content.
- **Acceptance:** paste an image from the clipboard → placed into the correct role slot; drag an image file onto Image Studio → placed; markdown drag-drop still works.
- **Tests:** `tests/tb12-input.test.js` — dispatch synthetic paste/drop events in jsdom; assert `assignFiles` routing and conflict messages.

### F5. Smart Crop and manual crop positioning
- **Current state:** Not implemented. No crop UI or logic.
- **Approach:**
  - **Smart Crop:** a pure helper `smartCropRect(imgW, imgH, targetW, targetH)` implementing a deterministic center/subject-weighted crop (center-weighted by default; keep it simple and deterministic — no ML). Used to compute the default crop rectangle for the thumbnail composition.
  - **Manual crop positioning:** an interactive crop overlay on the composition canvas (drag to move, wheel/handles to resize — implement with pointer events on an overlay `<div>`; keep the implementation compact). The crop rectangle is stored in `S.crop` per prompt and feeds F2/F6.
  - Default: crop matches the 1200×630 thumbnail frame; the crop rectangle is clamped to image bounds.
- **Acceptance:** smart crop produces a valid rect for arbitrary image sizes; manual drag/resize updates the rect; clamped to bounds; reset restores the smart-crop default.
- **Tests:** `tests/tb12-crop.test.js` — `smartCropRect` pure-function tests (aspect ratios, clamping, determinism); crop state persistence per prompt.

### F6. WebP export and quality settings
- **Current state:** Not implemented. `webp` appears only as prompt/config text; no `toBlob`/`toDataURL`/export exists.
- **Approach:**
  - Add an **Export** section in Thumbnail Controls: **Export Thumbnail (WebP)** button + **Quality** slider (e.g. 0.6–1.0, default 0.92) + optional **Scale** (e.g. 1×/2× of the 1200×630 frame).
  - Export pipeline: render the composition (F2) to an offscreen canvas at the chosen scale, then `canvas.toBlob(blob, 'image/webp', quality)`; download via the existing `download()` helper (`a.href = URL.createObjectURL(blob)`), filename from the existing `filenames(p).thumb` convention (`{n} {title}_cover.webp`).
  - Fallback: if `toBlob` WebP is unsupported in the browser, show a clear toast and offer PNG fallback (never silently downgrade).
  - Quality/scale state persisted per prompt or globally (config), with the existing LS pattern.
- **Acceptance:** export produces a WebP file at the chosen quality/scale; unsupported-WebP path is explicit; filename matches convention.
- **Tests:** jsdom cannot encode real pixels — test the export *decision* logic (filename, quality clamping, unsupported-fallback branch) as pure functions; pixel correctness verified in the real-browser procedure.

### F7. Export All ZIP
- **Current state:** Not implemented. No ZIP code.
- **Approach:**
  - **No external dependency** (offline single-file Engine): implement a minimal **STORE-mode ZIP writer** (no compression — `compression method 0`) in a small pure module `zipStore(files)` producing a `Uint8Array`. STORE-mode ZIP is valid, widely supported, and keeps the Engine dependency-free. (If a compression library were added, it would break the offline single-file constraint — avoided.)
  - **Export All ZIP** button (Library tab export row / a new Export section): collects, for every prompt in the active library, the composed thumbnail WebP (F6, current settings) plus the Before/After source previews (as-is copies via object URLs → blobs) into a ZIP named `{library-name}-thumbnails.zip`; download via the existing `download()` helper.
  - Large libraries: process prompt-by-prompt with a progress toast; cap total size with a clear error if exceeded.
  - ZIP correctness: local header + central directory + EOCD; CRC-32 computed in pure JS.
- **Acceptance:** ZIP downloads; opens in Windows Explorer/Chrome; contains one WebP per prompt (plus optional source previews); CRC valid.
- **Tests:** `tests/tb12-zip.test.js` — `zipStore` produces a valid archive: parse back the central directory in Node (`zlib`/manual parser), verify entry names, sizes, CRC-32 against known values.

### F8. Settings JSON import/export
- **Current state:** Not implemented. No settings surface beyond per-item localStorage keys.
- **Approach:**
  - Define a **settings bundle schema** (versioned): `{ version, preset, brand: {on, profile}, logo, cropDefaults, export: {quality, scale}, libraries: [{name, markdown}] }`. Export the *current configuration* (not the original Engine file) as JSON; import applies it with validation and a confirmation step.
  - UI: **Settings** section (Library tab or a small settings panel): **Export Settings (JSON)** / **Import Settings (JSON)** buttons. Import validates schema + version, then applies field-by-field with per-field error reporting (never partially apply invalid data).
  - Export uses the existing `download()` helper; import uses a file picker + `FileReader`.
  - Preserve rule: importing settings never overwrites the original Engine file or Blogger artifacts; it only changes in-memory/local state.
- **Acceptance:** export → import round-trip preserves brand/logo/crop/export settings and libraries; invalid JSON/schema shows a clear error and applies nothing.
- **Tests:** `tests/tb12-settings.test.js` — schema validation, round-trip equality, invalid-input fail-closed behavior.

### F9. Configured Engine HTML export
- **Current state:** Not implemented.
- **Approach:**
  - **Export configured Engine HTML**: serialize the *current Engine document* with the current settings **embedded as the initial state** (brand profile, logo data URL, crop defaults, export settings) into a self-contained HTML file, so the exported copy opens with the same configuration pre-applied.
  - Implementation: build the export from the live DOM/script — take the current HTML, inject a `<script>` block (before the app boot) that pre-seeds the same localStorage keys (or a dedicated `__MGS_TB12_SEED__` object consumed by `boot()`), and offer it via `download('Prompt Library Engine v2.5.6 - Configured.html', html, 'text/html')`.
  - Safety: the seeded state is data only (no code execution beyond the Engine's own boot); validate the seed against the same schema as F8; never include any external URLs or credentials.
  - Preserve rule: the exported file is a *copy*; the original `Prompt Library Engine v2.5.6 - Test.html` is never modified.
- **Acceptance:** exported HTML opens in a browser with branding/logo/settings pre-applied; original file unchanged; seed validation rejects malformed seeds.
- **Tests:** `tests/tb12-engineexport.test.js` — seed generation/validation round-trip; exported HTML contains the seed and no external resource references.

### F10. Factory Reset with required preservation rules
- **Current state:** Not implemented. Only `clearAll()` (clears loaded libraries) exists — not a factory reset.
- **Approach:**
  - Add a **Factory Reset** action (Settings section) with an explicit two-step confirm (type-to-confirm or a confirm dialog) — never accidental.
  - Reset scope (**preserve rules**):
    - **Clear:** all in-memory state (`S.libs`, `S.custom`, `S.overrides`, `S.images`, `S.crop`, brand state, logo, crop/export settings) and their localStorage keys (`mgs.plx.v25.*` — preset, brand, logo, settings, and any new TB-12 keys).
    - **Preserve (never touched):** the Engine file itself, Template v5.2, Blogger XML, live posts, the original Engine backup, and the repository files. Factory reset only affects the *running Engine's local state*.
  - After reset: Engine returns to the clean v2.5.6 default state (branding OFF, no logo, default preset, no libraries) — verified by the existing 68 regression checks.
  - Undo: none (explicit confirmation required); document this in the UI text.
- **Acceptance:** reset returns the Engine to defaults; all local state keys removed; preserved artifacts byte-identical (hash-checked); confirmation required.
- **Tests:** `tests/tb12-reset.test.js` — after reset, brand/logo/libraries are gone; LS keys cleared; regression suites still pass on the reset engine.

## 2. Sequencing and dependencies

| Order | Feature | Depends on |
|---|---|---|
| 1 | F1 Logo upload + persistence | — (foundation for F2) |
| 2 | F3 Thumbnail slot UI | existing `setSlot`/`assignFiles` |
| 3 | F4 Image paste / drag-drop / browse | `assignFiles` (existing) |
| 4 | F5 Smart crop + manual crop | F2 canvas (manual overlay) |
| 5 | F2 Canvas logo overlay | F1 (logo), F3 (thumb/before/after slots) |
| 6 | F6 WebP export + quality | F2 (composition), F5 (crop) |
| 7 | F7 Export All ZIP | F6 (WebP blobs) |
| 8 | F8 Settings JSON import/export | F1, F5, F6 state |
| 9 | F9 Configured Engine HTML export | F8 schema |
| 10 | F10 Factory Reset | all (reset scope) |

Recommended increments: F1→F3→F4 (input layer), F2+F5 (composition layer), F6→F7 (export layer), F8→F9 (settings/portability), F10 (reset) — each increment ends with the full 68-check regression gate.

## 3. Risks and mitigations

- **Canvas in jsdom:** jsdom has no real canvas backend. Composition/export logic is factored as pure functions (`composeThumbnail`, `smartCropRect`, `zipStore`, seed schema) so automated tests cover logic; pixel/export behavior is verified via the real-browser procedure (documented, not claimed without evidence).
- **ZIP without dependencies:** STORE-mode ZIP keeps the Engine a single offline file; correctness verified by parsing the archive back in Node tests.
- **Preservation:** every increment re-runs the three existing suites (68 checks) plus the new focused tests; the original Engine and backups are never written to.
- **Scope discipline:** no Blogger XML, no live posts, no deploy/publish; no overwrite of the original Engine; real-browser acceptance only with actual evidence.

## 4. Definition of done (per increment)

1. Feature implemented additively (no rewrite of existing v2.5.6/TB-11 code paths).
2. Focused automated tests added and passing.
3. Full regression gate green: 23 + 19 + 26 = 68 checks (plus new tests).
4. Diff reviewed — changes confined to the new feature scope.
5. Known limitations updated in the QA report; real-browser verification procedure extended for browser-only behavior.
