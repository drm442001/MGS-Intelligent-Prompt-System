# MGS-TB-12 — 5 Remaining Chrome Failures: Root-Cause Fix Report

**Branch:** `arena/3617d3bb-mgs-intelligent-prompt-system`
**Prev HEAD:** `e18ba97190932241b4f5ceedf6be4a1669074818`
**New HEAD:** `9857ff0fbb1119c9fc305ff454578b544b052604` (pushed, verified via `git ls-remote`)
**Date:** 2026-12-31

## 1. Summary

The second real Windows Chrome run showed **15 passed / 5 failed**
(Tests 11, 12, 15, 17, 18 — 0 timedOut, 0 skipped). This report documents
the root cause, classification, fix, and evidence for all five.

| # | Test | Error | Classification | Root cause | Fix |
|---|------|-------|----------------|------------|-----|
| 11 | Smart Crop | `toBeTruthy()` false | **Engine** | Crop modal "Apply Smart Crop" button lacks `data-slot`; `mgsAction` resolves `slot=null` → cannot find thumb entry → crop never applied | `mgsCropSlot` state + handler slot fallback |
| 12 | Manual Crop | `toBeTruthy()` false | **Engine** | Same root cause — Apply/Reset buttons lack `data-slot` | Same fix (apply, smart, reset) |
| 15 | Single ZIP Export | `"504b34"` ≠ `"504b0304"` | **Test harness** | `b.toString(16)` drops leading zeros (`03`→`"3"`, `04`→`"4"`) | `b.toString(16).padStart(2,"0")` |
| 17 | Settings Import/Export | expected 0.7, got 0.95 | **Engine** | `mgs-settings-import` created the file input but had **no change handler** to read the file; import silently no-op'd | `change` listener → `FileReader` → `mgsApplySettings` |
| 18 | Factory Reset | expected 1, got 0.95 | **Test harness** | Test expectation `1` contradicts the authoritative default `0.95` (`mgsDefaultSettings()`, UI slider default, all docs) | Test expectation corrected to `0.95` |

## 2. Root-cause detail

### Test 11 / 12 — Crop modal slot context (Engine)

The crop modal's HTML buttons ("Apply Smart Crop" `e206`, "Apply crop"
`e223`, "Reset to full image" `e224` in the error-context snapshot) carry
`data-action` but **no `data-slot`**. In `mgsAction(a, target)`, `slot`
comes from `target.closest("[data-slot]")`. With no slot on the button,
`slot = null`, so the handlers compute `p.thumbs[null] = undefined` and
bail out with `mgsWarn("Add an image to this slot first.")`. The error-context
status confirms this exactly.

**Fix:** Added module state `var mgsCropSlot = null`. `mgsOpenCropModal(slot)`
now sets `mgsCropSlot = slot`; `mgsCloseCropModal()` clears it. The
`mgs-crop-smart`, `mgs-crop-apply`, and `mgs-crop-reset` handlers resolve
`var cropSlot = mgsCropSlot || slot || "thumb"` (and similarly
`cropSlot2` / `cropSlot3`) and use it for entry lookup and
`mgsApplyCropToEntry(p, cropSlot)`.

### Test 15 — ZIP signature hex padding (Test harness)

`07-zip.spec.js` line 39 read the download's first 4 bytes and joined
`b.toString(16)`. `0x03.toString(16)` = `"3"`, `0x04.toString(16)` = `"4"`,
yielding `"504b34"`. The ZIP itself is valid — Test 16's integrity check
passes. **Fix:** pad each byte to 2 hex digits with
`b.toString(16).padStart(2, "0")`. The expected signature `504b0304` is
unchanged (the ZIP magic number PK\x03\x04).

### Test 17 — Settings import no-op (Engine)

`mgs-settings-import` action creates a hidden `<input type="file">` and
calls `imp.click()`, but **no `change` event listener was attached**. When
the test used `page.setInputFiles(...)`, the file was set but nothing read
it — the import silently did nothing, and the UI kept showing default
values (opacity 0.95). **Fix:** attached a `change` listener on
`#mgs-settings-input` that reads the file via `FileReader`, `JSON.parse`s
the text, calls `mgsApplySettings(o)`, and shows
`mgsWarn("Settings import failed: invalid JSON.")` on parse failure.

### Test 18 — Factory reset opacity (Test harness)

The test asserted `settings.opacity === 1` after factory reset. The
**authoritative default** is `0.95`, as returned by `mgsDefaultSettings()`
(`composite: { opacity: 0.95, ... }`), matching the Engine's UI slider
default and all product documentation. The Engine behavior is correct; the
test expectation was obsolete. **Fix:** corrected the test expectation to
`0.95`. The Engine product default was **not** changed.

## 3. Verification

- **Automated suites: 166/166 PASS**
  - `tb12-branding.test.js`: 98 PASS / 0 FAIL
  - `tb11-branding.test.js`: 26 PASS
  - `shared-contract.test.js`: 23 PASS
  - `up17a-regression.test.js`: 19 PASS
- `node --check` clean on the spliced script.
- Engine: **403,274 B**, SHA-256
  `9cf107bc64e10a75f97c8302e5d3856b6ae90b768eae58b9b152c7ce116e7834`,
  CRLF preserved (6148 CRLF / 11 bare LF).
- All 7 fix markers present in the Engine (crop-slot state/set/clear,
  smart/apply/reset slot usage, import change handler).
- jsdom boot of the extracted ZIP: Engine loads, crop slot + import handler
  present, 3:2 preset + THUMB 1200×630 intact.
- `npx playwright test --list`: 20 tests in 9 files (unchanged).
- SETUP.bat / RUN-TESTS.bat: CRLF, ASCII, no BOM.

## 4. Files changed

| File | Change |
|------|--------|
| `Prompt Library Engine v2.5.6 - Test.html` (root + `tb12-chrome-tests/` copy) | Crop slot state + handlers; settings import change handler |
| `tb12-chrome-tests/tests/07-zip.spec.js` | Hex signature padding |
| `tb12-chrome-tests/tests/08-settings.spec.js` | Factory reset opacity expectation 1 → 0.95 |
| `MGS-TB-12-CHANGELOG.md` | v1.0.3 entry |
| `MGS-TB-12-TEST-REPORT.md` | Engine SHA + 5-failure fix section |
| `MGS-TB-12-Windows-Chrome-Test-Package-FIXED.zip` | Rebuilt (32 files, 339,741 B) |

## 5. Windows package

- **ZIP:** `MGS-TB-12-Windows-Chrome-Test-Package-FIXED.zip`
- **Size:** 339,741 B (32 files)
- **SHA-256:** `d454333bfe48f76580f56611fd1a413caf599699efafa6775a1ccda6e5398cbf`
- **Setup:** extract ZIP → run `SETUP.bat` (installs deps, detects Chrome) →
  run `RUN-TESTS.bat`. The package is self-contained, works from any
  directory including paths with spaces.

## 6. Browser verification status

**PARTIAL — real Windows Chrome re-run REQUIRED on the owner's PC.**

This sandbox has no Chrome/Chromium binary and the Playwright browser CDN
is unreachable, so the 20 real-browser scenarios **cannot be executed
here**. Per the acceptance gate, **no 20/20 PASS claim is made**. The
rebuilt ZIP + `RUN-TESTS.bat` are the delivery vehicle for the owner's
next Windows Chrome run, which will produce the final screenshots, logs,
and report that move the milestone from PARTIAL to complete.
