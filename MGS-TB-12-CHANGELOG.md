# MGS-TB-12 — Changelog

**Project:** MGS Thumbnail Branding System v1.0 (TB-12) on Prompt Library
Engine v2.5.6
**Branch:** `arena/3617d3bb-mgs-intelligent-prompt-system`
**Base:** `Test` @ `8c29217e4aef67744a8abdd164e710fb01f8907c` (TB-11 merge, PR #3)

## [1.0.0] — 2026-12-31 — Implementation frozen + finalization

### Added — TB-12 module (F1–F10)

Injected into `Prompt Library Engine v2.5.6 - Test.html` (CSS + JS before the
engine IIFE tail). Engine: 306,539 → **399,161 bytes**; SHA-256
`505261e2abdfed189038aafd3803d80647a1f1e8644f72f53d49c796a7979488`.

- **F1 Logo engine:** per-prompt logo upload (PNG/JPG/WebP/GIF, ≤12 MB,
  ≤3840 px, aspect 0.2–5), IndexedDB blob storage, localStorage metadata
  (`mgs:plx:v25:logos`, keyed `libId::uid`), replace/remove.
- **F2 Composite:** size / opacity / corner position / margin compositing via
  `mgsCompositeDraw` + `mgsLayoutRect`, persisted composite state.
- **F3/F4 Thumbnail slots:** three slots (before / after / thumb) with
  browse / paste / drag-and-drop assignment, clear and crop entry; card
  ready-status labels.
- **F5 Crop:** crop modal with Smart presets (center-crop rule) and Manual
  drag-handle croping; tiny-crop guard (<8 px rejected).
- **F6 WebP export:** browser `canvas.toBlob("image/webp")` with in-browser
  decode verification (`mgsExportWebP` / `mgsVerifyWebP`).
- **F7 ZIP export:** dependency-free ZIP writer with CRC32, local headers,
  central directory and EOCD (`mgsZip`); `mgs-export-all` packs all populated
  slots into one ZIP.
- **F8 Settings:** defaults + sanitization (clamps size/opacity/margin/name,
  validates position/preset), settings panel with JSON import/export,
  two-step **Factory Reset** (clears IndexedDB, metadata, thumbnails;
  restores defaults).
- **F9 Standalone HTML export:** `mgsBuildExportHTML` emits a full
  `<!DOCTYPE html>` branding report embedding the Engine.
- **F10 API surface:** 19 `PLX.mgs*` exports + `MGS_TAG` / `MGS_LIMITS` /
  `MGS_POSITIONS` / `MGS_CROP_PRESETS`; TB-11 Branding ON/OFF integration via
  `__PLX_APP.setBrand` / `brandState`.

### Fixed — implementation bugs found during verification

- **ZIP writer corruption (F7):** `Array.concat` does not spread
  `Uint8Array`s; replaced with `mgsZipBytes()` length-precomputed assembler.
  Python `zipfile` now opens exported archives, `testzip()` clean.
- **Settings panel never rendered (F8):** module created its other panel
  hosts but not `#mgs-settings-panel`; added host creation and re-render.
- **`setBrand` scope error (F8):** reset applied settings via a
  non-existent local `setBrand`; now calls `PLX.setBrand(on, profile)`.
- **imgInput wiring (F1/F3):** engine's own `mkInput` change handler consumed
  the shared `#imgInput` and stripped `data-mode`/`data-slot` before module
  handlers; replaced with dedicated hidden `#mgsLogoInput` / `#mgsSlotInput`.
- **Click routing (all):** engine click handler inlines actions and never
  calls `dispatchAction`; module now registers its own `document` click
  listener for `mgs-*` actions.
- **Image-load hangs:** added 8 s timeout fallbacks in `mgsLoadImageEl`,
  `mgsReadLogoDims`, `mgsReadImageDims` (undecorarable sources no longer
  stall the UI or test runner).
- **`URL.createObjectURL` absence (jsdom):** `mgsObjectURL`/`mgsImageURL`
  FileReader `readAsDataURL` fallbacks added.
- **Prompt field mismatch:** engine prompts use `libId`/`uid`; module uses
  `mgsCurrentPrompt()` (engine `selectedPrompt()`) and renamed all
  `libraryId`/`id` references.

### Added — tests

- `tests/tb12-branding.test.js` — 86-check jsdom suite for F1–F10 (logo
  round-trips, slots, crop, settings, ZIP with Python `zipfile` integrity,
  WebP with genuine sharp payload, export, API surface, boot).
- Regression: TB-11 26, shared-contract 23, UP-17A 19 — all PASS
  (**154/154 total**).

### Added — Windows Chrome test package

- `tb12-chrome-tests/` — Playwright package, 20 real-browser scenarios in 9
  spec files; `SETUP.bat` / `RUN-TESTS.bat`; zero-dependency static server;
  dependency-free ZIP integrity inspector; auto-report generator; sample logo
  fixtures; Chrome configuration guidance. Validated for syntax and
  discovery (20 tests listed). **Execution PENDING on owner's Windows Chrome.**

### Added — documentation

- `MGS-TB-12-INITIAL-AUDIT.md` — pre-implementation audit.
- `MGS-TB-12-IMPLEMENTATION-REPORT.md` — F1–F10 evidence matrix, frozen
  architecture decisions.
- `MGS-TB-12-TEST-REPORT.md` — 154/154 automated results, browser matrix
  marked PENDING, mocked-vs-real distinctions.
- `MGS-TB-12-WINDOWS-CHROME-TESTING-GUIDE.md` — setup/run instructions,
  package file list, troubleshooting.
- `MGS-TB-12-CHANGELOG.md` — this file.

### Added — recovery point

- `backups/mgs-tb12-pre-m1-engine.html` — pre-insertion Engine backup,
  SHA-256 `9107e0b24c896d9330776c09e32f5d36586ec93e15100c26e6ddc1a8b0a434de`
  (306,539 bytes), preserving the TB-11 recovery point.

### Changed

- `Prompt Library Engine v2.5.6 - Test.html` — TB-12 CSS + module injected
  (frozen, verified; no other engine changes).

### Compatibility

- No changes to existing engine behavior. TB-11 branding prompt layer,
  template export, variable resolution and all prior functionality remain
  intact (68/68 regression checks PASS).

### [1.0.1] — 2026-12-31 — Windows batch fix + Chrome detection + F5/F6/F7 module completion

### Fixed — Windows batch scripts (root cause)

- **`SETUP.bat` CMD parse error** (`. was unexpected at this time`): an
  unescaped `(` inside an `echo` line within a parenthesized `if` block
  (`echo     ("channel: chrome"). Either:`) broke block parsing. Both
  `SETUP.bat` and `RUN-TESTS.bat` were rewritten: no raw parentheses in
  `echo` text inside blocks, balanced block structure, ASCII-only, CRLF
  line endings, no BOM.
- **Chrome detection rewritten**: checks `%ProgramFiles%`,
  `%ProgramFiles(x86)%`, `%LocalAppData%` Chrome paths, `PATH`
  (`where chrome`), and registry lookups (`HKLM`/`HKCU` App Paths).
  Reports the exact executable found; if missing, shows a clear actionable
  message with https://www.google.com/chrome/ and never falsely reports
  Chrome as installed.
- **Node.js check**: verifies presence and major version >= 18; npm
  presence checked; `npm install` uses `call` so the script continues.
- **Safe re-runs**: setup is idempotent; output directories created as
  needed; window stays open on errors with the actual error shown.
- **Spaces in paths supported**: `cd /d "%~dp0"` handles paths such as
  `C:\Users\Laxmi Flex\Desktop\tb12-chrome-tests`.
- **Marathi Windows instructions** added to the package README.

### Fixed — package self-containment

- Engine HTML included at the package root with the exact helper filename
  `Prompt Library Engine v2.5.6 - Test.html`; `lib/server.js` serves the
  package directory so the extracted package runs standalone.

### Added — F5/F6/F7 module completion (authorized gaps closed)

Three gaps found during the final audit were closed in the TB-12 MGS module
(six surgical edits; no other engine changes):

- **F5 Smart Crop 3:2 preset**: added `smart-ratio-3-2` to
  `MGS_CROP_PRESETS` (`{ name:"Smart · 3:2 Ratio", mode:"smart",
  target:"subject", ratio:"3:2", fit:"cover", focus:"center" }`).
  `mgsSmartCropRect` already handled arbitrary `"3:2"` ratio strings.
- **F6 1200×630 thumbnail target**: added `MGS.THUMB_W = 1200` /
  `MGS.THUMB_H = 630` constants and an `mgsTargetBox()` helper (scale-to-fit
  inside the exact box, never upscales); `mgsExportWebP` now honors
  `opts.targetBox` (falls back to `mgsTargetSize`/`maxEdge`).
- **F6/F7 branding-aware exports**: added `mgsBrandingEnabled()` (reads the
  engine `S.brandOn` toggle, falling back to the settings flag).
  `mgsExportOneWebP` and `mgsExportAllZIP` rewritten: branding **off** →
  clean 1200×630 WebP export with no logo required; branding **on** → logo
  compositing as before (no silent unbranded export). Export toast now
  states whether branding was on or off.
- Engine size: 399,161 → **401,305 bytes**; new SHA-256
  `c9696a39d221888a89951d81336f312504f5ed0aaeb81d32c74c7e7f23e2369d`
  (CRLF preserved, `node --check` clean on the full script block).

### Changed — test suite

- `tests/tb12-branding.test.js`: the F5 smart-preset assertion updated to
  the legitimately expanded 4-option count (new 3:2 preset) **and** split
  into two checks (option count + 3:2 option presence). Added 11 targeted
  assertions covering the new F5 3:2 preset shape and crop geometry, the
  F6 1200×630 target constants, and the F6/F7 branding-aware flag.
- **tb12: 86 → 98 checks** (87 after the F5 split + 11 targeted); totals:
  **166/166 PASS** (tb12 98 + tb11 26 + shared-contract 23 + UP-17A 19).
  No test deleted, skipped, or weakened.

### [1.0.2] — 2026-12-31 — 13 Chrome failure root-cause fixes + report generator fix

Real Windows Chrome run (first execution): 7 passed, 13 unsuccessful
(12 failed + 1 timed out). All 13 root causes fixed.

### Fixed — Engine defects (3)

- **Download pipeline (Tests 13–16, shared root cause):**
  `mgsExportWebP` was called with an already-decoded `HTMLImageElement`, but
  `mgsLoadImageEl(src)` did `new Image().src = <element>` → `onerror` →
  `resolve(null)` → "Source image unavailable" → no blob → no download.
  **Fix:** `mgsLoadImageEl` now accepts an `HTMLImageElement` directly
  (detects `nodeType === 1 && tagName === "IMG"`, resolves with the element
  if already loaded). This was the shared cause behind all WebP/ZIP download
  timeouts (Tests 13, 14, 15, 16).
- **Crop modal visibility + geometry (Tests 11–12):** `mgsLayoutCrop`
  positioned the image and crop box absolutely but never set the stage's own
  width/height — the stage collapsed to 0×0 (absolutely-positioned children
  do not contribute to parent size), so Playwright saw it as hidden and the
  crop never applied. **Fix:** (a) `mgsLayoutCrop` now derives the display
  area from the parent wrap (`stage.parentElement.getBoundingClientRect()`)
  and sets `stage.style.width/height` to the displayed image dimensions;
  (b) the crop box is now a child of the stage (`stage.appendChild(box)`) so
  `box.offsetLeft/Top` and `stage.getBoundingClientRect()` share one
  coordinate system for correct `mgsComputeCropRect` math.
- **`mgsDecode` object URL leak:** the MIME check created a throwaway
  `URL.createObjectURL` (never revoked). **Fix:** reads `blob.type` directly.

### Fixed — Test harness defects (5)

- **Test 3 (Prompt branding identifier):** called
  `app.resolveVariables(p.fields)` but `resolveVariables(p,…)` expects the
  full prompt object (`p.raw.defaults`, `p.custom.vars`). **Fix:** call
  `app.resolveVariables(p)`.
- **Test 5 (Logo persistence):** IndexedDB `getAll()` returns an array of
  `{key, blob}` records; the test indexed it as an object (`blob[key]`).
  **Fix:** build a `byKey` map from the array before asserting.
- **Test 8 (Canvas pixels):** `fixtureMeta("sample-logo")` looked for
  `sample-logo.meta.json` but the generator writes
  `sample-logo.png.meta.json`. **Fix:** `fixtureMeta` now tries both
  `<file>.meta.json` and `<file>.png.meta.json`.
- **Test 12 (Manual Crop):** looked for `.mgs-crop-handle-se` but handles
  use class `.mgs-crop-h` with `data-dir="se"`. **Fix:** selector updated to
  `.mgs-crop-h[data-dir="se"]`.
- **Tests 17–20 (Settings/HTML export):** the settings and export buttons
  live in `panel-publisher`, which is `hidden` unless its tab is active. The
  tests clicked them while the image tab was active, so the click never
  landed and the download wait timed out. **Fix:** each test now calls
  `__PLX_APP.setTab("publisher")` before clicking.

### Fixed — Reporting defect (1)

- **`lib/report.js` (12 vs 13):** the summary counted only `status ===
  "failed"`; the `timedOut` Factory Reset test was excluded from Failed.
  **Fix:** `timedOut` is now included in Failed (7+12+1 → 13), with a
  separate "— of which timed out" row and "TIMED OUT" label in the matrix —
  no double-counting.

### Added — harness quality improvements

- `lib/helpers.js`: `openEngine` now captures console errors and failed
  requests (exposed via `consoleErrors(page)` / `failedRequests(page)`) so
  real browser-side JS problems surface in test output.

### Engine

- Size: 399,161 → **402,371 bytes**; SHA-256
  `2b1dfac49411830d7d5f7a9f15fb6b9190c1d8e808f72f4740ce3e44fba80459`
  (CRLF preserved, `node --check` clean).

### [1.0.3] — 2026-12-31 — 5 remaining Chrome failure root-cause fixes

Second real Windows Chrome run: 15 passed, 5 failed (Tests 11, 12, 15, 17, 18).
All 5 root causes fixed.

### Fixed — Engine defects (2)

- **Crop modal slot context (Tests 11, 12):** The crop modal's "Apply Smart
  Crop", "Apply crop", and "Reset to full image" buttons do not carry
  `data-slot` attributes, so `mgsAction` received `slot = null` →
  `p.thumbs[null]` was undefined → the actions could not find the thumbnail
  entry → crop never applied (status showed "Add an image to this slot
  first."). **Fix:** Added a `mgsCropSlot` state variable, set when the modal
  opens and cleared when it closes; the three crop action handlers now read
  `mgsCropSlot || slot || "thumb"`.
- **Settings import did nothing (Test 17):** The `mgs-settings-import` action
  created the hidden file input and clicked it, but no `change` event handler
  existed to read the selected file. `page.setInputFiles` set the file but
  the import never executed → imported values were silently ignored → the
  test saw defaults (0.95) instead of the imported 0.7. **Fix:** Added a
  `change` listener on `#mgs-settings-input` that reads the file via
  `FileReader`, parses the JSON, and calls `mgsApplySettings(o)` (with a
  clear warning on invalid JSON).

### Fixed — Test harness defects (2)

- **Test 15 (Single ZIP Export):** The hex signature check used
  `b.toString(16)` without padding, so `03` → `"3"` and `04` → `"4"`,
  producing `"504b34"` instead of `"504b0304"`. The ZIP itself was valid
  (Test 16 passes). **Fix:** Pad each byte to 2 hex digits
  (`b.toString(16).padStart(2, "0")`).
- **Test 18 (Factory Reset):** The test expected `settings.opacity` to be
  `1` after reset, but the authoritative default is `0.95` (from
  `mgsDefaultSettings()`, the UI slider default, and all documentation).
  **Fix:** Updated the test expectation to `0.95` — the test assumption was
  obsolete, not the Engine default.

### Engine

- Size: 402,371 → **403,274 bytes**; SHA-256
  `9cf107bc64e10a75f97c8302e5d3856b6ae90b768eae58b9b152c7ce116e7834`
  (CRLF preserved, `node --check` clean).

### Status

- **Milestone: PARTIAL** — all 5 remaining Chrome failure root causes fixed;
  automated verification complete (166/166); real Windows Chrome regression
  re-run PENDING on owner's PC. Real-browser launch is BLOCKED in the build
  sandbox — the rebuilt FIXED ZIP is the delivery vehicle.
