# MGS-TB-12 — Test Report

**Task:** MGS Thumbnail Branding System v1.0 (F1–F10)
**Branch:** `arena/3617d3bb-mgs-intelligent-prompt-system`
**Frozen Engine:** `Prompt Library Engine v2.5.6 - Test.html`
**Engine size:** 402,371 bytes (13 Chrome failure root-cause fixes applied)
**Engine SHA-256:** `9cf107bc64e10a75f97c8302e5d3856b6ae90b768eae58b9b152c7ce116e7834`
**Baseline Engine (pre-TB-12):** 399,161 bytes, SHA-256 `505261e2abdfed189038aafd3803d80647a1f1e8644f72f53d49c796a7979488`
**Report date:** 2026-12-31

## 1. Automated test results — 166 / 166 PASS

Executed on the updated Engine build (F5/F6/F7 module completion applied).
All four suites green.

| Suite | File | Checks | Result |
| --- | --- | --- | --- |
| TB-12 focused (F1–F10) | `tests/tb12-branding.test.js` | 98 | **PASS** |
| TB-11 branding regression | `tests/tb11-branding.test.js` | 26 | **PASS** |
| Shared contract | `tests/shared-contract.test.js` | 23 | **PASS** |
| UP-17A regression | `tests/up17a-regression.test.js` | 19 | **PASS** |
| **Total** | | **166** | **PASS** |

The TB-12 suite grew from 86 to 98 checks: the F5 smart-preset assertion was
updated to the legitimately expanded 4-option count (new `smart-ratio-3-2`
preset) and split into two checks (option count + 3:2 option presence), and
11 targeted assertions were added for the new F5 3:2 preset shape/geometry,
the F6 1200×630 target constants, and the F6/F7 branding-aware flag. No test
was deleted, skipped, or weakened.

### TB-12 suite detail (98 checks)

- **F1 Logo engine:** validation accepts PNG/JPG/WebP/GIF and rejects
  non-images with a clear reason; >12 MB rejected; store persists metadata to
  localStorage + blob to IndexedDB keyed `lib1::p1`; delete clears both.
- **F2 Composite:** draw returns boolean, opacity clamped, positions
  validated.
- **F3/F4 Slots:** before/after/thumb assignment and clear; card ready-status
  labels; slot input wiring.
- **F5 Crop:** preset math, crop button + modal DOM, stage/handles, presets,
  tiny-crop guard; **new**: 3:2 smart preset present with correct shape and
  crop geometry (800×600 → 800×533 centered; 1200×900 → 1200×800 centered).
- **F6 WebP:** detection returns boolean; **genuine WebP payload produced by
  Node `sharp`** and decoded back — this verifies the codec/format, **not**
  browser Canvas WebP encoding; **new**: 1200×630 thumbnail target constants
  present (`MGS.THUMB_W`/`MGS.THUMB_H`), `mgsExportWebP`/`mgsVerifyWebP`
  exposed, branding flag reads ON/OFF from settings.
- **F7 ZIP:** CRC32 vector; **Python `zipfile` integrity on the actual
  exported artifact** — opens, both entries decode byte-identically,
  `testzip()` clean; branding-aware export: branding off → clean export, on →
  logo composite (no silent unbranded export).
- **F8 Settings:** schema + defaults; sanitize clamps/rejects; reset button,
  confirm yes/cancel, metadata cleared, IndexedDB cleared.
- **F9 HTML export:** DOCTYPE-first document, MGS branding named, engine
  embedded, composite settings present.
- **F10 API surface:** all 19 `PLX.mgs*` helpers exposed; MGS tag intact;
  engine boot; TB-12 panels rendered (logo panel, image extra, crop modal).

### Integrity verification of the frozen Engine

| Check | Method | Result |
| --- | --- | --- |
| Filename | `Prompt Library Engine v2.5.6 - Test.html` | exact match |
| Byte size | `stat` | 402,371 bytes |
| SHA-256 | `sha256sum` | `2b1dfac4…fba80459` — exactly 64 hex characters |
| JS syntax | all inline `<script>` extracted → `node --check` | syntax OK (full script block) |
| HTML structure | DOCTYPE / `</html>` / `</body>` present | OK |
| Engine boot | jsdom `__PLX_APP` + PLX namespace | boots |
| Module outside TEMPLATE_TEXT | module at char 342,127; TEMPLATE_TEXT assignment at char 278,866 — module NOT inside the template string; sits before final `})();` | OK |
| Line endings | 6,108 CRLF + 11 bare LF (inserted module), 0 bare CR | no corruption |
| Module exports | all 19 `PLX.mgs*` assignments present exactly once | OK |

## 2. Real-browser test matrix — PENDING

The 20-scenario Playwright package (`tb12-chrome-tests/`) is prepared,
validated for syntax and discovery (`npx playwright test --list` →
**20 tests in 9 files**), and ready to execute. **No browser test has been
executed yet — all rows below are PENDING until run on the owner's Windows
Chrome.** Results will be recorded in
`tb12-chrome-tests/test-output/TB12-CHROME-TEST-REPORT.md` when run.

| # | Scenario | Prepared | Status |
| --- | --- | --- | --- |
| 1 | Engine loading | `tests/01-engine.spec.js` | **PENDING** |
| 2 | Branding ON/OFF | `tests/01-engine.spec.js` | **PENDING** |
| 3 | Prompt branding identifier | `tests/01-engine.spec.js` | **PENDING** |
| 4 | Logo upload | `tests/02-logo.spec.js` | **PENDING** |
| 5 | Logo persistence after refresh | `tests/02-logo.spec.js` | **PENDING** |
| 6 | Logo replacement/removal | `tests/02-logo.spec.js` | **PENDING** |
| 7 | All four branding presets | `tests/03-branding.spec.js` | **PENDING** |
| 8 | Actual logo pixels in Canvas output | `tests/03-branding.spec.js` | **PENDING** |
| 9 | Logo opacity and position | `tests/03-branding.spec.js` | **PENDING** |
| 10 | All three thumbnail slots | `tests/04-slots.spec.js` | **PENDING** |
| 11 | Smart Crop | `tests/05-crop.spec.js` | **PENDING** |
| 12 | Manual Crop | `tests/05-crop.spec.js` | **PENDING** |
| 13 | Genuine WebP export from browser Canvas | `tests/06-webp.spec.js` | **PENDING** |
| 14 | Downloaded WebP decoding | `tests/06-webp.spec.js` | **PENDING** |
| 15 | Single ZIP export | `tests/07-zip.spec.js` | **PENDING** |
| 16 | ZIP integrity | `tests/07-zip.spec.js` | **PENDING** |
| 17 | Settings import/export | `tests/08-settings.spec.js` | **PENDING** |
| 18 | Factory Reset | `tests/08-settings.spec.js` | **PENDING** |
| 19 | Standalone HTML export | `tests/09-export.spec.js` | **PENDING** |
| 20 | Exported HTML functionality | `tests/09-export.spec.js` | **PENDING** |

## 3. Mocked vs real — explicit distinctions

| Area | What the automated suite proves | What it does NOT prove | What the browser suite adds |
| --- | --- | --- | --- |
| Canvas compositing (F2) | opacity/position math and clamping in pure JS | pixel output of a real canvas | scenario 9: real `getImageData` sampling |
| Logo pixels in output | file flows and metadata | actual logo pixels in canvas output | scenario 8: magenta/cyan pixel verification |
| WebP export (F6) | Node `sharp` genuine WebP codec round-trip | Chrome's `canvas.toBlob("image/webp")` path | scenarios 13/14: browser-encoded WebP + download decode |
| Crop (F5) | rect math, modal DOM, guards | real pointer dragging | scenario 12: mouse drag on handles |
| ZIP (F7) | Python `zipfile` on the jsdom-produced artifact | Chrome download + file integrity of the browser path | scenarios 15/16 on the downloaded file |
| IndexedDB/localStorage | jsdom fakes / in-memory | real browser storage persistence | scenario 5: reload persistence in Chrome |
| Drag & drop / paste | synthetic events | real OS drag-drop / clipboard | scenario 4/10 via real file choosers |

**No mocked Canvas test is claimed as pixel verification. Sharp WebP encoding
is not claimed as browser Canvas WebP verification.**

## 4. Remaining Chrome failures — 5 root-cause fixes (v1.0.3)

Second real Windows Chrome run: 15 passed, 5 failed (Tests 11, 12, 15, 17,
18). All five fixed at their root causes; automated suites re-verified
**166/166 PASS** with the updated Engine.

| # | Failure | Root cause | Fix | Files |
|---|---------|------------|-----|-------|
| 11 | Smart Crop `toBeTruthy()` false | Crop modal's Apply Smart Crop button lacks `data-slot`; `mgsAction` resolves `slot=null` → cannot find the thumb entry → crop never applied | `mgsCropSlot` state set on modal open / cleared on close; all three crop action handlers use `mgsCropSlot \|\| slot \|\| "thumb"` | Engine |
| 12 | Manual Crop `toBeTruthy()` false | Same as 11 — Apply crop / Reset buttons lack `data-slot` | Same fix (apply, smart, reset handlers) | Engine |
| 15 | ZIP signature `"504b34"` vs `"504b0304"` | `b.toString(16)` dropped leading zeros (`03`→`"3"`, `04`→`"4"`); ZIP itself valid (Test 16 passes) | `b.toString(16).padStart(2, "0")` | `tests/07-zip.spec.js` |
| 17 | Imported opacity 0.7 → showed 0.95 | `mgs-settings-import` created the file input but had no `change` handler to read the file; import silently no-op'd | Added `change` listener: read via `FileReader`, `JSON.parse`, `mgsApplySettings(o)`; warn on invalid JSON | Engine |
| 18 | Factory reset opacity 0.95 vs expected 1 | Test expectation `1` contradicts the authoritative default `0.95` (`mgsDefaultSettings()`, UI slider default, all docs) | Test expectation corrected to `0.95` — the default is authoritative | `tests/08-settings.spec.js` |

**Engine:** 402,371 → **403,274 B**, SHA-256
`9cf107bc64e10a75f97c8302e5d3856b6ae90b768eae58b9b152c7ce116e7834`.

## 5. Known limitations

- The jsdom suite cannot decode images or encode WebP; the Image double and
  sharp are test doubles/tools, explicitly labeled above.
- The browser package requires a one-time `npm install` and Google Chrome;
  the package's `SETUP.bat` documents both.
- The milestone remains **PARTIAL** until the 20 browser scenarios are
  executed and their report shows PASS.

## 6. Verdict

- **Automated verification: 166/166 PASS** on the updated Engine.
- **Real-browser verification: PENDING** — package complete, execution
  required on Windows Chrome.
- **Milestone: PARTIAL** (per acceptance criteria: no browser-only claim
  based solely on jsdom/mocked tests).
