# MGS-TB-12 — Windows Chrome Testing Guide

**Purpose:** Execute the 20 real-browser verification scenarios for the MGS
Thumbnail Branding System v1.0 (TB-12, F1–F10) on a Windows machine with
Google Chrome, and produce the evidence that moves the milestone from
**PARTIAL** to **COMPLETE**.

**Test package location:** `tb12-chrome-tests/` (repository root)
**Test package ZIP:** `MGS-TB-12-Windows-Chrome-Test-Package-FIXED.zip`
**Package SHA-256:** `6ff74543a800e5df1b8d3ae47153997154d44e0d9c3d0dc7352c554531f98d5e`
**Target Engine:** `Prompt Library Engine v2.5.6 - Test.html`
**Engine SHA-256:** `c9696a39d221888a89951d81336f312504f5ed0aaeb81d32c74c7e7f23e2369d`

> **Status:** All browser tests are **PENDING** until executed. The milestone
> must not be marked complete until `test-output/TB12-CHROME-TEST-REPORT.md`
> shows **PASS**.

## 1. Prerequisites

| Requirement | Details |
| --- | --- |
| Windows | Windows 10/11, 64-bit |
| Node.js | 18 or newer — install from https://nodejs.org/ (check "Add to PATH" during install) |
| Google Chrome | **Preferred browser.** Install from https://www.google.com/chrome/ |
| Internet | One-time access to the npm registry for `npm install` |

**Browser installation requirement (explicit):** the tests are configured to
run in the installed **Google Chrome** (`channel: 'chrome'` in
`playwright.config.js`). If Google Chrome is not installed, either install it
(recommended) or fall back to Playwright's bundled Chromium with
`set MGS_CHROME_CHANNEL=chromium` + `npx playwright install chromium`. The
acceptance criteria target real Windows Chrome, so Chrome is the default.

Verify both after installation:

```bat
node --version
chrome --version
```

**Chrome auto-detection (v1.0.1):** `SETUP.bat` and `RUN-TESTS.bat` detect
Chrome automatically by checking, in order:

1. `%ProgramFiles%\Google\Chrome\Application\chrome.exe`
2. `%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe`
3. `%LocalAppData%\Google\Chrome\Application\chrome.exe`
4. `chrome` on `PATH`
5. Registry lookups: `HKLM` and `HKCU` →
   `SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\chrome.exe`

If Chrome is not found, the scripts display a clear message with the official
install URL (https://www.google.com/chrome/) and never report Chrome as
installed. After installing Chrome, simply run `SETUP.bat` again — it is safe
to run repeatedly. Paths containing spaces (e.g.
`C:\Users\Laxmi Flex\Desktop\tb12-chrome-tests`) are handled automatically.

## 2. Package file list

```
tb12-chrome-tests/
├── SETUP.bat                     one-time setup (dependencies + fixtures)
├── RUN-TESTS.bat                 runs all 20 scenarios + generates report
├── README.md                     quick start + package documentation
├── package.json                  npm manifest (playwright + sharp)
├── playwright.config.js          Chrome channel, static server, reporters
├── chrome-config/
│   ├── README.md                 Chrome install + flags guidance
│   └── chrome-flags.txt          recommended flags
├── fixtures/
│   ├── prompt-library.md         contract fixture library (v5.2)
│   ├── sample-logo.png           320x120 magenta/cyan logo (pixel checks)
│   ├── sample-logo.png.meta.json expected colors
│   ├── alt-logo.png              240x90 emerald/orange logo (replace test)
│   └── alt-logo.png.meta.json
├── lib/
│   ├── server.js                 zero-dependency static server (port 8765)
│   ├── helpers.js                boot/fixture/screenshot helpers
│   ├── zipInspect.js             pure-JS ZIP integrity verifier
│   ├── report.js                 results.json → Markdown report
│   └── make-fixtures.js          deterministic logo generator
├── tests/                        9 spec files, 20 scenarios
│   ├── 01-engine.spec.js         scenarios 1-3
│   ├── 02-logo.spec.js           scenarios 4-6
│   ├── 03-branding.spec.js       scenarios 7-9
│   ├── 04-slots.spec.js          scenario 10
│   ├── 05-crop.spec.js           scenarios 11-12
│   ├── 06-webp.spec.js           scenarios 13-14
│   ├── 07-zip.spec.js            scenarios 15-16
│   ├── 08-settings.spec.js       scenarios 17-18
│   └── 09-export.spec.js         scenarios 19-20
└── test-output/                  created by runs (gitignored artifacts)
    ├── screenshots/              PNG captures of key results
    ├── downloads/                exported WebP/ZIP/JSON/HTML files
    ├── results.json              Playwright raw results
    ├── html-report/              Playwright HTML report
    └── TB12-CHROME-TEST-REPORT.md   auto-generated Markdown report
```

## 3. Setup (one time)

1. Open File Explorer, navigate to `tb12-chrome-tests`.
2. Double-click **`SETUP.bat`**.
   - It checks Node.js, checks Google Chrome, runs `npm install`
     (playwright + sharp), generates the logo fixtures and creates the output
     directories.
3. Wait for "SETUP COMPLETE" and press Enter to close.

If `SETUP.bat` reports missing Chrome, install Google Chrome from
https://www.google.com/chrome/ and re-run `SETUP.bat`.

## 4. Running the tests

Double-click **`RUN-TESTS.bat`**. The script:

1. Starts a local static server (`lib/server.js`, http://127.0.0.1:8765)
   so the Engine runs with real localStorage/IndexedDB/download behavior.
2. Runs all 20 Playwright scenarios in Google Chrome (headless by default).
3. Generates `test-output/TB12-CHROME-TEST-REPORT.md` and exits with the
   test result code (0 = all passed).

### Optional settings

```bat
REM Visible browser window (manual observation)
set MGS_HEADED=1
RUN-TESTS.bat

REM Use Playwright bundled Chromium instead of installed Chrome
set MGS_CHROME_CHANNEL=chromium
npx playwright install chromium
RUN-TESTS.bat

REM Change the local server port
set MGS_PORT=9000
RUN-TESTS.bat
```

### Manual run (command line equivalent)

```bat
cd tb12-chrome-tests
npm install
node lib\make-fixtures.js
npx playwright test
node lib\report.js
```

## 5. What the tests verify (20 scenarios)

1. **Engine loading** — Engine boots, PLX namespace present, all engine + TB-12 panels rendered.
2. **Branding ON/OFF** — `setBrand(true/false)` toggles and persists.
3. **Prompt branding identifier** — brand block contains the MGS tag and profile name.
4. **Logo upload** — UI file chooser stores logo; metadata w/h/mime correct.
5. **Logo persistence after refresh** — metadata (localStorage) and blob (IndexedDB) survive a page reload.
6. **Logo replacement/removal** — replace with alt logo updates metadata; remove clears it.
7. **All four branding presets** — each preset applies and renders.
8. **Actual logo pixels in Canvas output** — real `getImageData` samples magenta logo pixels after `mgsCompositeDraw`.
9. **Logo opacity and position** — alpha 0.5 blend over white; logo appears in all four corners.
10. **All three thumbnail slots** — before/after/thumb assigned via UI, DOM images present.
11. **Smart Crop** — preset select → apply → valid cropRect, modal closes.
12. **Manual Crop** — mouse drag on handles → apply → valid cropRect.
13. **Genuine WebP export from browser Canvas** — downloaded file has RIFF/WEBP signature, produced by Chrome's `canvas.toBlob`.
14. **Downloaded WebP decoding** — the downloaded file decodes back in Chrome; canvas has non-empty pixels.
15. **Single ZIP export** — UI Export All downloads a ZIP starting with `PK\x03\x04`; PLX `mgsZip` size sane.
16. **ZIP integrity** — dependency-free verifier: EOCD, central directory, CRC32, payload sizes on the downloaded file.
17. **Settings import/export** — export JSON → reset → import back → settings restored.
18. **Factory Reset** — two-step confirm → logos metadata + IndexedDB + thumbnails cleared, defaults restored.
19. **Standalone HTML export** — downloaded HTML is a full document containing the MGS branding report.
20. **Exported HTML functionality** — the exported HTML renders correctly in a fresh page (branding report visible).

## 6. Results and evidence

After `RUN-TESTS.bat`:

- **Report:** `tb12-chrome-tests/test-output/TB12-CHROME-TEST-REPORT.md`
  — summary counts, 20-scenario matrix, per-test details.
- **Screenshots:** `tb12-chrome-tests/test-output/screenshots/` — one or
  more PNGs per scenario (e.g. `08-canvas-pixels.png`, `18-after-reset.png`).
- **Downloads:** `tb12-chrome-tests/test-output/downloads/` — the exported
  WebP/ZIP/JSON/HTML artifacts produced during the run.
- **HTML report:** `tb12-chrome-tests/test-output/html-report/index.html` —
  open in any browser for the interactive Playwright view.

## 7. Reporting back to the owner

1. Confirm `TB12-CHROME-TEST-REPORT.md` shows **PASS** (all 20 scenarios).
2. Attach or summarize the report plus key screenshots.
3. Note the browser actually used (Google Chrome vs bundled Chromium) and
   the Chrome version (`chrome --version`).
4. Only after a full PASS may the TB-12 milestone be marked **COMPLETE**.
   Until then it remains **PARTIAL**.

## 8. Troubleshooting

| Symptom | Fix |
| --- | --- |
| `SETUP.bat` says Node.js not found | Install Node.js 18+ from https://nodejs.org/ and re-run |
| `SETUP.bat` says Chrome not found | Install Google Chrome from https://www.google.com/chrome/ and re-run, or use `MGS_CHROME_CHANNEL=chromium` |
| `npm install` fails | Check network/proxy; re-run `SETUP.bat` |
| Tests fail with browser launch error | Confirm Chrome installed; check `chrome --version`; re-run `SETUP.bat` |
| Report missing after run | Confirm `RUN-TESTS.bat` reached the report step; check `test-output/results.json` exists |
| Manual visual check desired | `node lib/server.js`, open `http://127.0.0.1:8765/Prompt%20Library%20Engine%20v2.5.6%20-%20Test.html` |
