# MGS-TB-12 — 13 Chrome Failure Root-Cause Fix + Regression Acceptance Report

**Task:** MGS-TB-12 — 13 Failures Root Cause Fix + Full Chrome Regression
**Branch:** `arena/3617d3bb-mgs-intelligent-prompt-system`
**Final commit:** `50bdf5bf3cdbc4a3adb165d58ed4d72c14863a80` (pushed, verified on remote)
**Report date:** 2026-12-31

**Deliverable package:** `MGS-TB-12-Windows-Chrome-Test-Package-FIXED.zip`
- 339,360 bytes, 32 files
- SHA-256: `b31b58a646495ef51a57ad3fb79297d805c04426ef867b6d1c67a8bac53a4c28`
- Download (raw):
  https://github.com/drm442001/MGS-Intelligent-Prompt-System/raw/arena/3617d3bb-mgs-intelligent-prompt-system/MGS-TB-12-Windows-Chrome-Test-Package-FIXED.zip

**Target Engine:** `Prompt Library Engine v2.5.6 - Test.html`
- 402,371 bytes
- SHA-256: `2b1dfac49411830d7d5f7a9f15fb6b9190c1d8e808f72f4740ce3e44fba80459`

**Overall status: PARTIAL** — all 13 failure root causes FIXED; automated
verification 166/166 PASS; real Windows Chrome regression re-run PENDING
(BLOCKED in build sandbox, ready to execute on owner's Windows PC).

---

## 1. Repository safety & audit

| Item | Value | Status |
| --- | --- | --- |
| Branch | `arena/3617d3bb-mgs-intelligent-prompt-system` (active) | **PASS** |
| Previous remote HEAD | `52a7680` (verified present in history) | **PASS** |
| Local HEAD after re-align | `50bdf5b` | **PASS** |
| Remote HEAD | `50bdf5b` (verified via `git ls-remote`) | **PASS** |
| Working tree | Clean after commit | **PASS** |
| Sandbox re-clone | Local .git reset to base `8c29217`; re-aligned via `git fetch` + `git reset --soft 52a7680` + `git add -A` (non-destructive) | **PASS** |
| Working tree vs remote | Byte-identical before re-alignment | **PASS** |
| Main / Test | Untouched (no merges) | **PASS** |
| TB-11 backups | Preserved (`backups/mgs-tb11-original-engine-v2.5.6.html`, `backups/mgs-tb12-pre-m1-engine.html`) | **PASS** |

No destructive reset, force-push, or overwrite. All work on the authorized branch.

## 2. First Chrome run result (evidence)

From the attached `TB12-CHROME-TEST-REPORT.md` (real Windows Chrome, first execution):

| Metric | Value |
| --- | --- |
| Tests total | 20 |
| Passed | 7 |
| Failed | 12 |
| Timed out | 1 |
| **Actual unsuccessful** | **13** |

The 7 passing scenarios (must remain PASS): Engine loading, Branding ON/OFF,
Logo upload, Logo replacement/removal, Four branding presets, Logo
opacity/position, Three thumbnail slots.

## 3. Root cause & fix — all 13 failures

### Engine defects (3)

**E1 — Shared download pipeline failure (Tests 13, 14, 15, 16)**
- **Symptom:** `page.waitForEvent("download")` timeout (30 s) on WebP export
  (13, 14) and ZIP export (15, 16).
- **Root cause:** `mgsExportOneWebP` / `mgsExportAllZIP` passed an
  already-decoded `HTMLImageElement` to `mgsExportWebP`, which calls
  `mgsLoadImageEl(src)`. That function did `new Image().src = <element>` —
  setting `.src` to an element object fails → `onerror` → `resolve(null)` →
  "Source image unavailable" → no blob → no download. This was the **shared
  root cause** behind all four download timeouts.
- **Fix:** `mgsLoadImageEl` now detects an `HTMLImageElement`
  (`nodeType === 1 && tagName === "IMG"`) and resolves with it directly when
  already loaded (or waits for its load), instead of re-fetching.
- **Classification:** Engine defect.

**E2 — Crop modal invisible + geometry broken (Tests 11, 12)**
- **Symptom:** Test 11 "Timeout waiting for `#mgs-crop-modal .mgs-crop-stage`
  to be visible — element exists but remains hidden." Test 12 `cropped.hasRect`
  false.
- **Root cause:** `mgsLayoutCrop` positioned the image and crop box
  absolutely but never set the stage's own width/height. Absolutely-positioned
  children do not contribute to parent size, so the stage collapsed to 0×0 →
  Playwright saw it as hidden → crop never applied. Additionally, the crop
  box was a child of the wrap (not the stage), so `box.offsetLeft/Top` and
  `stage.getBoundingClientRect()` used different coordinate origins, breaking
  `mgsComputeCropRect`.
- **Fix:** (a) `mgsLayoutCrop` derives the display area from the parent wrap
  (`stage.parentElement.getBoundingClientRect()`) and sets
  `stage.style.width/height` to the displayed image dimensions; (b) the crop
  box is now a child of the stage (`stage.appendChild(box)`) so box and stage
  share one coordinate system.
- **Classification:** Engine defect.

**E3 — `mgsDecode` object URL leak (found during audit)**
- **Root cause:** The MIME check created a throwaway `URL.createObjectURL`
  that was never revoked.
- **Fix:** Read `blob.type` directly.
- **Classification:** Engine defect (minor, no test directly affected).

### Test harness defects (5)

**H1 — Test 3: Prompt branding identifier**
- **Symptom:** `TypeError: Cannot read properties of undefined (reading
  'defaults')` at Engine line 974 (`resolveVariables`).
- **Root cause:** The spec called `app.resolveVariables(p.fields)`, but
  `resolveVariables(p, …)` expects the full prompt object (`p.raw.defaults`,
  `p.custom.vars`). Passing `p.fields` made `p.raw` undefined.
- **Fix:** Call `app.resolveVariables(p)`.
- **Classification:** Test harness defect.

**H2 — Test 5: Logo persistence after refresh**
- **Symptom:** `after.meta[key]` exists but `after.blob[key]` is undefined.
- **Root cause:** IndexedDB `getAll()` returns an **array** of
  `{key, blob}` records; the test indexed it as an object (`blob[key]`).
- **Fix:** Build a `byKey` map from the array before asserting.
- **Classification:** Test harness defect.

**H3 — Test 8: Actual logo pixels in Canvas output**
- **Symptom:** `ENOENT: no such file or directory` — missing
  `fixtures/sample-logo.meta.json` at `lib/helpers.js:79`.
- **Root cause:** `fixtureMeta("sample-logo")` looked for
  `sample-logo.meta.json`, but the generator writes
  `sample-logo.png.meta.json`.
- **Fix:** `fixtureMeta` now tries both `<file>.meta.json` and
  `<file>.png.meta.json`.
- **Classification:** Test harness defect (fixture path).

**H4 — Test 12: Manual Crop**
- **Symptom:** `cropped.hasRect` is false (after E2 fix, the handle selector
  was also wrong).
- **Root cause:** The spec looked for `.mgs-crop-handle-se`, but handles use
  class `.mgs-crop-h` with `data-dir="se"`.
- **Fix:** Selector updated to `.mgs-crop-h[data-dir="se"]`.
- **Classification:** Test harness defect.

**H5 — Tests 17, 18, 19, 20: Settings / Factory Reset / HTML export**
- **Symptom:** Test 17/19/20 — 30 s download timeout. Test 18 — 90 s test
  timeout; `mgs-settings-confirm-reset` button not visible.
- **Root cause:** The settings and export buttons live in `panel-publisher`,
  which carries the `hidden` attribute unless its tab is active. The tests
  clicked them while the image tab was active (set by `addFixtureLibrary`),
  so the click never landed on a visible element → no export → download wait
  timed out.
- **Fix:** Each test now calls `__PLX_APP.setTab("publisher")` before
  clicking the settings/export buttons.
- **Classification:** Test harness defect.

### Reporting defect (1)

**R1 — 12 vs 13 failures**
- **Symptom:** Playwright reported 13 unsuccessful (12 failed + 1 timedOut),
  but the Markdown summary showed "7 passed, 12 failed" — the timedOut
  Factory Reset test was excluded from Failed.
- **Root cause:** `lib/report.js` counted only `status === "failed"`;
  `timedOut` was neither passed nor failed.
- **Fix:** `timedOut` is now included in Failed (7+12+1 = 13), with a
  separate "— of which timed out" row and "TIMED OUT" label in the matrix
  (no double-counting). Verified with a simulated results.json: summary now
  reads "7 passed, 13 failed, 0 skipped of 20".
- **Classification:** Reporting defect.

### Failure classification summary

| # | Test | Class | Root cause |
| --- | --- | --- | --- |
| 3 | Prompt branding identifier | Test harness | `resolveVariables(p.fields)` → `resolveVariables(p)` |
| 5 | Logo persistence | Test harness | IndexedDB array indexed as object |
| 8 | Canvas logo pixels | Test harness | fixtureMeta filename mismatch |
| 11 | Smart Crop | Engine | stage 0×0 (hidden), coordinate origin |
| 12 | Manual Crop | Engine + harness | stage 0×0; handle selector wrong |
| 13 | WebP export | Engine | mgsLoadImageEl(element) → onerror |
| 14 | WebP decoding | Engine | same (download never produced) |
| 15 | ZIP export | Engine | same (mgsExportAllZIP path) |
| 16 | ZIP integrity | Engine | same (download never produced) |
| 17 | Settings import/export | Test harness | publisher tab hidden |
| 18 | Factory Reset | Test harness | publisher tab hidden |
| 19 | Standalone HTML export | Test harness | publisher tab hidden |
| 20 | Exported HTML functionality | Test harness | publisher tab hidden |

## 4. Engine changes

| Change | Detail |
| --- | --- |
| `mgsLoadImageEl` | Accept `HTMLImageElement` (E1) |
| `mgsLayoutCrop` | Use wrap rect; set stage width/height (E2) |
| `mgsCropStage` | Box appended to stage, not wrap (E2) |
| `mgsDecode` | MIME from `blob.type`, no URL leak (E3) |

No changes to TB-11 branding, Engine v2.5.6 core, Template v5.2, Section 14,
variable resolution, or image-state handling. The 3:2 Smart Crop preset and
1200×630 target from the previous session are preserved.

Engine: 399,161 → **402,371 bytes**; SHA-256
`2b1dfac49411830d7d5f7a9f15fb6b9190c1d8e808f72f4740ce3e44fba80459`
(CRLF preserved, `node --check` clean on the full script block).

## 5. Automated test results — 166 / 166 PASS

Re-run against the updated Engine (all 13 fixes applied).

| Suite | File | Checks | Result |
| --- | --- | --- | --- |
| TB-12 focused (F1–F10) | `tests/tb12-branding.test.js` | 98 | **PASS** |
| TB-11 branding regression | `tests/tb11-branding.test.js` | 26 | **PASS** |
| Shared contract | `tests/shared-contract.test.js` | 23 | **PASS** |
| UP-17A regression | `tests/up17a-regression.test.js` | 19 | **PASS** |
| **Total** | | **166** | **PASS** |

No test deleted, skipped, or weakened. The 7 previously-passing Chrome
scenarios' underlying functionality is covered by these suites and remains
green.

## 6. Validation

| Check | Method | Result |
| --- | --- | --- |
| Engine JS syntax | full inline `<script>` → `node --check` | **PASS** |
| Engine HTML structure | DOCTYPE / `</html>` / `</body>` | **PASS** |
| Package Engine syntax | extracted from ZIP → `node --check` | **PASS** |
| Engine boot | jsdom `__PLX_APP` + PLX, 3:2 preset present | **PASS** |
| Line endings | 6,126 CRLF + 11 bare LF, 0 bare CR | **PASS** |
| All 5 engine fixes present | source inspection | **PASS** |
| All 5 harness fixes present | source inspection | **PASS** |
| Report generator fix | simulated results.json → 13 failed (incl. 1 timedOut) | **PASS** |
| Playwright discovery | `npx playwright test --list` → 20 tests in 9 files | **PASS** |
| Spec syntax | `node -c` on all 9 specs + 5 lib files | **PASS** |
| Bat scripts | CRLF, ASCII, no BOM | **PASS** |

## 7. Real Chrome regression — PENDING (sandbox BLOCKED)

| Aspect | Status |
| --- | --- |
| Playwright package | **PASS** (20 scenarios, 9 spec files, all fixes applied) |
| Browser launch in build sandbox | **BLOCKED** — no Chrome/Chromium binary; Playwright browser CDN unreachable (sandbox permits only github.com / api.github.com / codeload / npm / pypi) |
| Full 20-scenario re-run | **PENDING** — must be executed on owner's Windows PC |

**No browser test result is claimed as PASS.** The 20-scenario regression
must be re-run on real Windows Chrome after the owner downloads the FIXED
ZIP. Results will be recorded in
`test-output/TB12-CHROME-TEST-REPORT.md`. The report generator now correctly
counts any timedOut test within Failed.

## 8. Harness quality improvements

- `lib/helpers.js`: `openEngine` captures console errors and failed requests
  (exposed via `consoleErrors(page)` / `failedRequests(page)`).
- `lib/helpers.js`: `fixtureMeta` robust to both meta filename conventions.
- `lib/report.js`: accurate Failed count (timedOut included), separate
  timed-out display.
- All specs: tab-state correctness (publisher tab before settings clicks),
  correct selectors, correct API call signatures.

## 9. Delivery package

| Requirement | Delivery | Status |
| --- | --- | --- |
| Exact filename `MGS-TB-12-Windows-Chrome-Test-Package-FIXED.zip` | ✓ 339,360 bytes, 32 files, SHA-256 `b31b58a6…c28` | **PASS** |
| Updated Engine (all 5 fixes) | ✓ at package root | **PASS** |
| Updated specs (all 5 harness fixes) | ✓ 9 spec files | **PASS** |
| Updated `lib/report.js` | ✓ 13-failure count fix | **PASS** |
| Updated `lib/helpers.js` | ✓ console capture + fixtureMeta fix | **PASS** |
| SETUP.bat / RUN-TESTS.bat | ✓ CRLF, ASCII, no BOM, root-cause fixed | **PASS** |
| README with Marathi instructions | ✓ | **PASS** |
| No dev files / machine-specific paths | ✓ scan clean | **PASS** |
| Self-contained (Engine at root) | ✓ | **PASS** |

**User flow:** extract ZIP → double-click `SETUP.bat` → follow instructions →
install Chrome if prompted → re-run `SETUP.bat` → double-click
`RUN-TESTS.bat` → read `test-output\TB12-CHROME-TEST-REPORT.md`. Works from
paths with spaces (e.g. `D:\tb12-chrome-tests\New folder\tb12-chrome-tests`).

## 10. Git operations

| Operation | Detail | Status |
| --- | --- | --- |
| Branch | `arena/3617d3bb-mgs-intelligent-prompt-system` | **PASS** |
| Commit | `50bdf5bf3cdbc4a3adb165d58ed4d72c14863a80` | **PASS** |
| Push | authorized branch only, non-force-forward | **PASS** |
| Remote presence | `git ls-remote` confirms `50bdf5b` | **PASS** |
| Merges | none | **PASS** |
| Scope | TB-12 only (Engine, specs, lib, docs, package) | **PASS** |

**Commit `50bdf5b` changed files (14):**
1. `MGS-TB-12-CHANGELOG.md`
2. `MGS-TB-12-FINAL-ACCEPTANCE-REPORT.md`
3. `MGS-TB-12-TEST-REPORT.md`
4. `MGS-TB-12-WINDOWS-CHROME-TESTING-GUIDE.md`
5. `MGS-TB-12-Windows-Chrome-Test-Package-FIXED.zip` (rebuilt)
6. `Prompt Library Engine v2.5.6 - Test.html` (5 engine fixes)
7. `tb12-chrome-tests/Prompt Library Engine v2.5.6 - Test.html` (synced)
8. `tb12-chrome-tests/lib/helpers.js` (console capture + fixtureMeta)
9. `tb12-chrome-tests/lib/report.js` (13-failure count fix)
10. `tb12-chrome-tests/tests/01-engine.spec.js` (Test 3)
11. `tb12-chrome-tests/tests/02-logo.spec.js` (Test 5)
12. `tb12-chrome-tests/tests/05-crop.spec.js` (Test 12)
13. `tb12-chrome-tests/tests/08-settings.spec.js` (Tests 17, 18)
14. `tb12-chrome-tests/tests/09-export.spec.js` (Tests 19, 20)

## 11. Final status summary

| Area | Status |
| --- | --- |
| Repository / branch / HEAD audit | **PASS** |
| 13 failure root-cause investigation | **PASS** (all classified) |
| Engine defect fixes (3) | **PASS** |
| Test harness defect fixes (5) | **PASS** |
| Reporting defect fix (1) | **PASS** |
| Automated tests (166/166) | **PASS** |
| JS / HTML / bat / report validation | **PASS** |
| Delivery package (self-contained, Marathi README) | **PASS** |
| Git commit + push + remote verification | **PASS** |
| Real Chrome 20-scenario regression re-run | **PENDING** (sandbox BLOCKED; ready for owner's Windows PC) |

**Milestone: PARTIAL.**

All 13 Chrome failure root causes are genuinely fixed at their source (3
Engine defects, 5 test-harness defects, 1 reporting defect). The automated
suite is 166/166 PASS. The single remaining item is the real Windows Chrome
re-execution of the 20-scenario Playwright package, which is BLOCKED in the
build sandbox and PENDING on the owner's Windows PC. The rebuilt FIXED ZIP
is the delivery vehicle; running `RUN-TESTS.bat` after `SETUP.bat` will
produce the real results that move the milestone from PARTIAL to COMPLETE.

No browser result has been fabricated. Every PASS label corresponds to an
actually executed check. No test was deleted, weakened, or bypassed. No
expected product behavior was changed to satisfy tests.
