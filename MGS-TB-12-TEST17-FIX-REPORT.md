# MGS-TB-12 — Test 17 Settings Import/Export: Root-Cause Fix Report

**Branch:** `arena/3617d3bb-mgs-intelligent-prompt-system`
**Prev HEAD:** `b837b533896ddc9826240a060c79700bed364e02`
**New HEAD:** `73a38d6ec9445e4ebf7cee3651a2e95ea2cb1038` (pushed, verified via `git ls-remote`)
**Date:** 2026-12-31

## 1. Exact root cause

**The failure is at the EXPORT assertion, not the import assertion.**

The test (`08-settings.spec.js:42`) is:
```js
expect(exported.composite.opacity).toBe(0.7);
```
This is line 42 — the **export** check. The import assertions are at lines
62–64, which the test never reached because it failed at line 42.

**Root cause:** `mgsExportSettingsJSON()` returned `mgsDefaultSettings()`
(the static defaults, opacity 0.95) instead of the current live state
`S.mgsSettings` (which the test had set to opacity 0.7). The export action
(`mgs-settings-export`) called `mgsExportSettingsJSON()`, so the exported
JSON always contained defaults — never the mutated values. Hence:
- Exported `opacity` = 0.95 (default), not 0.7 → **assertion at line 42 fails**.
- The test stopped at the export assertion and never executed the import
  step, so the prior import-handler fix was never exercised.

**Secondary issue (would block import once export is fixed):** `#mgs-settings-input`
was created only inside the `mgs-settings-import` action. The test calls
`page.setInputFiles("#mgs-settings-input", dlPath)` **directly** (line 51),
without clicking the import button first — so the input did not exist when
`setInputFiles` ran.

### jsdom reproduction (before fix)
```
EXPORT opacity: 0.95   (expected 0.7)   ← confirms export returns defaults
#mgs-settings-input exists at boot: false  ← confirms input missing at boot
```

## 2. The fix (production code, smallest correct change)

| # | Location | Before | After |
|---|----------|--------|-------|
| 1 | `mgsExportSettingsJSON()` | `return JSON.stringify(mgsDefaultSettings(), null, 2);` | `return JSON.stringify(mgsSanitizeSettings(S.mgsSettings), null, 2);` |
| 2 | `mgsAttachMgsInputs()` | Only created `mgsLogoInput`, `mgsSlotInput` | Also creates `mgs-settings-input` at boot and wires its `change` handler (reads file, `JSON.parse`, `mgsApplySettings`, warn on invalid JSON) |
| 3 | `mgs-settings-import` action | Created input + attached handler inline | Simplified to `mgsAttachMgsInputs()` (ensures input + wiring) then clear value + click |

**Why this is correct:**
- Export now reflects the live `S.mgsSettings` through the existing
  `mgsSanitizeSettings()` (same validation path used by import/apply), so no
  sanitization is weakened and valid values are preserved.
- The factory default 0.95 is unchanged; the import sanitizer still validates
  and clamps (opacity clamped to `[MGS.LOGO_MIN_OPACITY, MGS.LOGO_MAX_OPACITY]`).
- The input exists at boot, so both the UI button flow and the test's direct
  `setInputFiles` work; the `_mgsWired` guard prevents duplicate handlers.

## 3. Verification (jsdom — NOT real Chrome)

**Test 17 full flow (export + import), after fix:**
```
EXPORT opacity: 0.7 (expect 0.7)          → PASS
EXPORT position: tl (expect tl)           → PASS
EXPORT name: Import Export Probe (expect)  → PASS
#mgs-settings-input exists at boot: true  | wired: true
IMPORT opacity: 0.7 (expect 0.7)          → PASS
IMPORT position: tl (expect tl)           → PASS
IMPORT name: Import Export Probe (expect) → PASS
=== OVERALL TEST 17: PASS ===
```

**Test 18 (Factory Reset) — no regression:**
```
after factory reset (async), opacity: 0.95  (expect 0.95) → PASS
after factory reset (async), position: br   (expect br)   → PASS
after factory reset (async), branding.on: false           → PASS
after factory reset (async), branding.name: (empty)       → PASS
TEST 18 factory reset: PASS
```

**Automated regression suites (all 166):**
| Suite | Result |
|-------|--------|
| TB-12 (tb12-branding.test.js) | 98 PASS / 0 FAIL |
| TB-11 (tb11-branding.test.js) | 26 PASS |
| Shared Contract | 23 PASS |
| UP-17A regression | 19 PASS |
| **Total** | **166/166 PASS** |

**Syntax:** `node --check` clean on the spliced script.
**Engine:** SHA-256 `a6b9afcf2d8f876e065fb8ec3b682e443ed9c1a878c620a07ae24dddf81ea9c3`.
**Engine copies:** repo root and packaged copy byte-identical (MATCH).

## 4. Files changed

| File | Change |
|------|--------|
| `Prompt Library Engine v2.5.6 - Test.html` (root + `tb12-chrome-tests/` copy) | Fix 1 (export), Fix 2 (boot input wiring), Fix 3 (import action simplification) |
| `backups/mgs-tb12-pre-test17-engine-v2.5.6.html` | Backup of pre-fix Engine (SHA `9cf107bc…`) |
| `MGS-TB-12-Windows-Chrome-Test-Package-FIXED.zip` | Rebuilt with the fixed Engine |

## 5. Windows package (rebuilt)

| Item | Value |
|------|-------|
| **File** | `MGS-TB-12-Windows-Chrome-Test-Package-FIXED.zip` |
| **Size** | 140,394 bytes (30 files) |
| **SHA-256** | `73f3c6d165e8b6162458288d412ab1bb5f8d9ea35e2746826b525431edbf0b08` |
| **Download URL** | `https://github.com/drm442001/MGS-Intelligent-Prompt-System/raw/arena/3617d3bb-mgs-intelligent-prompt-system/MGS-TB-12-Windows-Chrome-Test-Package-FIXED.zip` |
| **Engine SHA-256** | `a6b9afcf2d8f876e065fb8ec3b682e443ed9c1a878c620a07ae24dddf81ea9c3` |

**Package contents verified:** 30 files, SETUP.bat + RUN-TESTS.bat present
(CRLF, ASCII, no BOM), Engine present, all stale `test-output/` artifacts
excluded (only `.gitkeep` retained). Extraction + jsdom boot test PASS.

## 6. Git delivery

- **Branch:** `arena/3617d3bb-mgs-intelligent-prompt-system`
- **Prev HEAD:** `b837b53` → **New HEAD:** `73a38d6` (pushed, `git ls-remote` verified)
- **Working tree:** clean
- **Commit:** `TB-12 v1.0.4: fix Test 17 settings import/export root cause`

## 7. Browser acceptance status

**PENDING — real Windows Chrome re-run required on the owner's PC.**

This sandbox has no Chrome/Chromium binary and the Playwright browser CDN is
unreachable, so the 20 real-browser scenarios **cannot be executed here**.
Per the acceptance gate, **no 20/20 PASS claim is made**. The jsdom
verification above confirms the root cause is fixed and the full Test 17
flow (export + import) restores all three values, and Test 18 is not
regressed — but this is **not** a substitute for real-browser acceptance.

**Required final result (pending owner's run):** 20/20 PASS — 0 FAIL —
0 SKIPPED — 0 TIMEOUT.
