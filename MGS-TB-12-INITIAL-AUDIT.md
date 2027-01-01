# MGS-TB-12 — Initial Audit

**Task:** MGS Thumbnail Branding System v1.0 — remaining implementation (F1–F10)
**Repository:** `drm442001/MGS-Intelligent-Prompt-System`
**Base branch:** `Test` (merge commit `8c29217e4aef67744a8abdd164e710fb01f8907c` — TB-11 PR #3)
**Implementation branch:** `arena/3617d3bb-mgs-intelligent-prompt-system` (active, clean, writable)
**Baseline date:** 2026-12-31
**Baseline verification:** 68/68 regression checks PASS (shared-contract 23, up17a 19, tb11-branding 26)

## 1. Existing implementation (TB-11, merged, verified)

The consolidated Engine `Prompt Library Engine v2.5.6 - Test.html` (306,539 bytes, 4,175 lines, SHA-256
`9107e0b24c896d9330776c09e32f5d36586ec93e15100c26e6ddc1a8b0a434de`) contains a complete **branding prompt
instructions** layer. This is prompt text only — it is **NOT** image logo compositing.

### Branding layer (`PLX` namespace)
- `BRAND_VERSION = '1.0'`, `BRAND_DEFAULTS` (name, tagline, badge), `BRAND_LIMITS`, `BRAND_PRESET_STYLES` (four presets).
- `sanitizeBrandField`, `normalizeBrandProfile`, `buildBrandBlock`, `appendBrand`.
- State: `S.brandOn` (default **OFF**), `S.brandProfile`, `S.brandLayout`, `S.brandPos`.
- Persistence: localStorage key `mgs.plx.v25.brand` (`loadBrand()` / `saveBrand()` in `boot()`).
- Payload-cache signature includes brand state; brand OFF ⇒ byte-identical v2.5.6 output.

### Thumbnail generator prompt integration
- Branding ON appends a deterministic `BRANDING (MGS Thumbnail Branding System v1.0):` block to thumbnail
  generator prompts for all four layout presets (`buildPayloads` `brandResolvedThumb()`).
- Protected-copy ordering: brand block is appended **before** the locked SOURCE IMAGE PROTECTION block.
- Library S10 verbatim; empty S10 falls back to the preset prompt + brand when branding ON.
- Before/After/Full Body/alt payloads untouched by branding.

### UI and public API
- Thumbnail Branding card in the Thumbnail Controls panel (`brandControlsHTML()`): toggle, name/tagline/badge,
  live brand-block preview, status-line chip, preview badge.
- `brandStatusHTML()` on Sections 10 and 4; `setBrand(on, profile)` / `brandState()` public API.

### Existing Engine infrastructure usable for F1–F10
- Image Studio: Before/After upload (file picker, role detection, preview, swap/clear); `imgState.thumb` slot in
  state with `assignFiles()` role mapping and `clearimages`.
- Markdown/file upload: browse, paste, drag-and-drop plumbing (`isSafeImageFile`, `SAFE_IMAGE_EXTENSIONS`,
  `createObjectURL` previews).
- `download(blob, filename)` helper (currently used only for template download).
- `CFG` / `S` state objects, `LS` storage helper, delegated `data-action` router, `boot()` init.

## 2. Already working functionality (must be preserved)

1. Thumbnail Controls card exists with the MGS Thumbnail Branding System v1.0 panel.
2. Branding OFF/ON control is visible and functional.
3. Branding ON adds `BRANDING (MGS Thumbnail Branding System v1.0)` to the Thumbnail Generator Prompt.
4. Branding OFF ⇒ byte-identical payloads to Engine v2.5.6 (verified by parity runs).
5. Brand profile persistence across refresh; sanitization and limits.
6. All four branding layout presets (prompt style notes).
7. All 68 automated regression checks pass against the TB-11 build.

## 3. Missing functionality (gap scan — 0 matches in the TB-11 Engine for each)

| # | Feature | Gap-scan evidence (count) |
|---|---------|---------------------------|
| F1 | Logo upload (Browse/drop/paste), validation, preview, replace/remove, persistence (IndexedDB) | `<canvas` 0, `S.logo`/logo upload 0 |
| F2 | Canvas logo compositing (actual pixel overlay) | `<canvas` 0, `toBlob` 0, `toDataURL` 0 |
| F3 | Three thumbnail slot UI (previews, status, replace/remove/reorder) | Thumb slot exists in state only, no UI |
| F4 | Image clipboard paste + drag-and-drop for thumbnail areas | `clipboardData` 0, image drag-drop 0 |
| F5 | Smart Crop + Manual Crop (position/size, live preview, reset/confirm/cancel) | `cropRect`/`smartCrop` 0 |
| F6 | Genuine WebP export + quality controls + MIME/decode verification | `toBlob` 0 |
| F7 | Export All ⇒ single ZIP download | No ZIP code (JSZip/Store-mode) 0 |
| F8 | Settings JSON export/import + Factory Reset | `exportSettings`/`importSettings` 0 |
| F9 | Configured Engine HTML export | `configuredEngine`/Engine HTML export 0 |
| F10 | Windows Chrome browser test package | No browser automation in sandbox |

**Conclusion:** TB-11 implements prompt-text branding only. F1–F10 are absent and must be built additively.

## 4. Existing bugs / quirks (documented, preserved, not to be changed as a side effect)

- **No-S10 empty prompt (pre-existing v2.5.6 behavior):** libraries without Section 10 produce an empty
  `copyThumbPrompt` when branding is OFF. Branding ON already falls back to the preset prompt + brand. Preserved.
- **Section 10 consistency (pre-existing):** Library tab shows the resolved S10; Image Studio shows the preset
  prompt. Preserved as-is.
- **Recovered from previous session note:** the `/tmp` jsdom dependency is not persisted between sessions; the
  test harness requires jsdom at `/tmp/mgs-test/node_modules/jsdom` (reinstall with `npm install jsdom`).

## 5. Files requiring modification

| File | Action |
|------|--------|
| `Prompt Library Engine v2.5.6 - Test.html` | Additive implementation of F1–F9 (new modules, UI sections, handlers). No rewrite; branding code untouched. |
| `tests/tb12-*.test.js` (new) | Targeted automated tests for each feature. |
| `tests/tb12-browser/` (new) | Windows Chrome browser automation package (F10). |
| `MGS-TB-12-INITIAL-AUDIT.md` | This document. |
| `MGS-TB-12-IMPLEMENTATION-REPORT.md` | Implementation report. |
| `MGS-TB-12-TEST-REPORT.md` | Test report. |
| `MGS-TB-12-WINDOWS-CHROME-TESTING-GUIDE.md` | Windows Chrome testing guide. |
| `MGS-TB-12-CHANGELOG.md` | Changelog. |
| `backups/mgs-tb11-original-engine-v2.5.6.html` | **Preserved — recovery point, not modified.** |

Files explicitly **not** to be touched: `Prompt Library Engine v2.5.6.html` (original), `Blogger XML Theme*.xml`,
`Template v5.2.md`, all TB-11 docs/tests.

## 6. Potential conflicts

- **None with TB-11 branding code** — all F1–F10 additions are new modules/UI sections; the branding functions,
  presets, and `derive()`/`buildPayloads` integration stay untouched.
- **Main risk:** any edit that touches shared state objects (`S`, `CFG`) or the delegated `data-action` router.
  Mitigation: additive keys, new `data-action` values, and a 68-check regression gate after every increment.
- **HTML attribute escaping in Python-based edits:** engine files are CRLF; use Python `io.open(..., newline="")`
  for edits (the `edit_file` tool cannot match CRLF+`§` content). Escape inner `"` inside Python string literals.

## 7. Implementation strategy

Sequencing (approved order): **F1 → F3 → F4 → F2 → F5 → F6 → F7 → F8 → F9 → F10**.

- **F1:** IndexedDB store (`mgs.plx.v25.logo`) with graceful localStorage fallback; logo upload/paste/drop,
  validation (type/size), preview, replace/remove, persistence.
- **F3:** Thumbnail Slots UI — three slots (Before / After / Thumbnail), previews, status, replace/remove,
  wired to the image pipeline.
- **F4:** Unified `mgsHandleImageFiles()` input layer for browse/paste/drop on all thumbnail areas; keyboard
  accessibility; error feedback.
- **F2:** Pure composition function `mgsCompositeImage(srcImg, logoImg, opts)` on a Canvas 2D context;
  configurable size/opacity/position/margin; per-preset positioning; safe error handling; no silent unbranded export.
- **F5:** `mgsSmartCrop(img, targetRatio)` center-weighted crop + interactive manual crop overlay (drag/size,
  live preview, reset/confirm/cancel).
- **F6:** Canvas `toBlob('image/webp', q)` with quality control, MIME + decode verification, clear error/fallback.
- **F7:** Dependency-free STORE-mode ZIP writer; Export All processes all valid slots, one single download.
- **F8:** Settings JSON export/import with validation and version handling; Factory Reset (confirmation,
  Factory Defaults only, preserves unrelated data).
- **F9:** Configured Engine HTML export — full standalone HTML with current branding config serialized in;
  independently openable.
- **F10:** Windows Chrome testing package (SETUP.bat / RUN-TESTS.bat / Puppeteer-style scripts / instructions /
  output directories). Browser tests require execution on the owner's Windows PC; they are **NOT** marked PASS
  from the sandbox.

Each increment is gated on the full 68-check regression suite plus new focused tests. Branding OFF/ON prompt
integration and the four presets are re-verified throughout.

## 8. Locked design decisions (carried over)

1. Smart Crop is the crop approach (center-weighted; no invented AI subject detection).
2. Export All produces one single ZIP download.
3. Branding position is customizable in Advanced Settings.
4. Factory Reset restores Factory Defaults only.
5. The owner may supply the official MGS logo later; no invented logo URL; user-uploaded test logos supported.
6. Existing Branding ON/OFF remains functional; the `BRANDING (MGS Thumbnail Branding System v1.0)` identifier
   is never changed.
