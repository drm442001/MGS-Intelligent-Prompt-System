# MGS-TB-12 — Test 17 Final Root-Cause Fix Report (v1.0.5)

**Branch:** `arena/3617d3bb-mgs-intelligent-prompt-system`
**Prev HEAD:** `0783915267ccaf6d62b5efcf1053afcfd85477c7`
**New HEAD:** `f6687e7817909785b650480503500eba1a6d3131` (pushed, verified via `git ls-remote`)
**Date:** 2026-12-31

## 1. Exact root cause (with file/line references)

**The previous `mgsExportSettingsJSON()` fix was correct but insufficient.**
The state itself was being clobbered *before* export, so exporting the live
state still produced 0.95.

**Root cause:** `mgs-comp-preview` → `mgsSaveCompositeState()` reads the
composite **UI control values** and writes them back into `S.mgsSettings`,
overwriting the test's programmatic state change.

The composite controls (`#mgs-comp-opacity` slider, `#mgs-comp-pos` select)
have **no `input`/`change` event listeners** — user drags are only captured
when an action handler calls `mgsSaveCompositeState()`. The flow:

1. Test sets `S.mgsSettings.composite.opacity = 0.7` programmatically.
2. The UI slider `#mgs-comp-opacity` still shows the default `95` (→ 0.95),
   because nothing synced the UI from the new state.
3. Test calls `mgsAction("mgs-comp-preview")`.
4. `mgs-comp-preview` (line ~5139) calls `mgsSaveCompositeState()`.
5. `mgsSaveCompositeState()` (line ~4977) reads `opEl.value` (= 95) and
   writes `c.opacity = mgsClamp(95 / 100, ...) = 0.95`, **overwriting the
   test's 0.7**.
6. Export then reads the overwritten `S.mgsSettings` (0.95) → assertion at
   line 42 fails: `Expected: 0.7, Received: 0.95`.

### Evidence — instrumented jsdom trace (where 0.7 → 0.95)

Before the fix, the clobber happened at **checkpoint 2 (after `mgs-comp-preview`)**:
```
cp1 after assign: opacity= 0.7
cp2 after comp-preview: opacity= 0.95   ← 0.7 became 0.95 HERE
```

After the fix:
```
cp1 after assign: opacity= 0.7
cp2 after comp-preview: opacity= 0.7 | pos= tl   ← preserved
cp3 before export: opacity= 0.7
cp4 exported: opacity= 0.7 | pos= tl | name= Import Export Probe
```

## 2. Engine file verification

| File | SHA-256 | Loaded by |
|------|---------|-----------|
| `Prompt Library Engine v2.5.6 - Test.html` (root) | `861545a4…dc4cb5` | authoritative |
| `tb12-chrome-tests/Prompt Library Engine v2.5.6 - Test.html` | `861545a4…dc4cb5` | `openEngine()` (package) |
| `Prompt Library Engine v2.5.6.html` (non-Test) | different | not the TB-12 test Engine |

All three Test-Engine copies (root, package, ZIP) are byte-identical and
contain the fix. The ZIP the user's previous run used contained the older
Engine (`a6b9afcf…`) — the fix was applied but the ZIP had not yet been
rebuilt with it at that run. This build is rebuilt with the corrected Engine.

## 3. Production fix (smallest correct change)

| # | Location | Change |
|---|----------|--------|
| 1 | `mgsSyncCompUI()` (new) | Syncs UI control values (`#mgs-comp-size/opacity/pos/margin`) **from** `S.mgsSettings.composite` |
| 2 | `mgsSaveCompositeState()` | Calls `mgsSyncCompUI()` first, so programmatic state changes propagate to the UI before reading back — no stale-UI overwrite |
| 3 | `mgsWireCompControls()` (new) | Attaches `input`/`change` listeners to the composite controls; wired in `mgsRenderImageExtra()` after `innerHTML` |
| 4 | `mgsReadCompUI()` (new) | Extracted UI→state read logic for the listeners, so user drags update state immediately (preserves the real user workflow) |

**Why correct:**
- Programmatic state changes now propagate to UI before any read-back.
- User drags still update state (via the new listeners), preserving the real
  interactive workflow — no bypass of `mgs-comp-preview`.
- Sanitizer/validation, factory default 0.95, factory reset, import
  malformed-JSON handling, and export schema all preserved unchanged.
- No test-specific workaround, no hardcoded 0.7.

## 4. Verification

### Test 17 (export + import) — jsdom, with instrumentation
- EXPORT: opacity=0.7, position="tl", name="Import Export Probe" → **PASS**
- IMPORT (reset + `setInputFiles` + change): opacity=0.7, position="tl",
  name="Import Export Probe" → **PASS**

### Test 18 (Factory Reset) — jsdom
- After reset: opacity=0.95, position="br", branding.on=false, name="" → **PASS**

### Automated regression — 166/166 PASS
| Suite | Result |
|-------|--------|
| TB-12 | 98 PASS / 0 FAIL |
| TB-11 | 26 PASS |
| Shared Contract | 23 PASS |
| UP-17A | 19 PASS |

### Syntax & package
- `node --check` clean.
- Extracted-ZIP boot + Test 17 export: **PASS** (opacity 0.7).
- SETUP.bat / RUN-TESTS.bat: CRLF, ASCII, no BOM.
- No stale `test-output/` artifacts in ZIP (only `.gitkeep`).

## 5. Files changed

| File | Change |
|------|--------|
| `Prompt Library Engine v2.5.6 - Test.html` (root + `tb12-chrome-tests/` copy) | `mgsSyncCompUI`, `mgsSaveCompositeState` update, `mgsWireCompControls`, `mgsReadCompUI` |
| `backups/mgs-tb12-pre-test17r2-engine-v2.5.6.html` | Pre-fix Engine backup (SHA `a6b9afcf…`) |
| `MGS-TB-12-Windows-Chrome-Test-Package-FIXED.zip` | Rebuilt with corrected Engine |

## 6. Git delivery

- **Prev HEAD:** `0783915` → **New HEAD:** `f6687e7` (pushed, `git ls-remote` verified)
- **Commit:** `TB-12 v1.0.5: fix Test 17 root cause - mgs-comp-preview overwrites state from stale UI`
- **Working tree:** clean

## 7. Windows package

| Item | Value |
|------|-------|
| **File** | `MGS-TB-12-Windows-Chrome-Test-Package-FIXED.zip` |
| **Size** | 140,641 bytes (30 files) |
| **SHA-256** | `05d2e3cf02246d671184dfab4840967048878909134f11251bf609f69fb6a5df` |
| **Download URL** | `https://github.com/drm442001/MGS-Intelligent-Prompt-System/raw/arena/3617d3bb-mgs-intelligent-prompt-system/MGS-TB-12-Windows-Chrome-Test-Package-FIXED.zip` |
| **Engine SHA-256** | `861545a4083a8e509ff237e172e9d66f4f80cd34b50f2e61997418fbefdc4cb5` |

## 8. Remaining limitations

**Real Windows Chrome acceptance: PENDING.**

This sandbox has no Chrome/Chromium binary and the Playwright browser CDN is
unreachable, so the 20 real-browser scenarios **cannot be executed here**.
The jsdom instrumentation above proves the root cause (0.7 → 0.95 at
`mgs-comp-preview`) is fixed and the full Test 17 flow restores all three
values, and Test 18 is not regressed — but this is **not** a substitute for
real-browser acceptance.

**Required final result (pending owner's run):** 20/20 PASS — 0 FAIL —
0 SKIPPED — 0 TIMEOUT.
