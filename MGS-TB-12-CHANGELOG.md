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

### Status

- **Milestone: PARTIAL** — implementation and automated verification
  complete (154/154); real Windows Chrome verification PENDING per the
  acceptance criteria.
