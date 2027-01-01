# MGS-TB-12 — Windows Chrome Test Package

Real-browser verification package for the **MGS Thumbnail Branding System v1.0**
(TB-12, F1–F10) implemented in `Prompt Library Engine v2.5.6 - Test.html`.

This package runs **20 real-browser scenarios** in Google Chrome against the
frozen Engine build. It complements (and does not replace) the automated
jsdom suite (`tests/tb12-branding.test.js`, 86/86) — the milestone remains
**PARTIAL** until these browser tests pass on the owner's machine.

## Requirements

| Item | Requirement |
| --- | --- |
| OS | Windows 10/11 (64-bit) |
| Node.js | 18 or newer (https://nodejs.org/) |
| Browser | **Google Chrome** (preferred, auto-detected) — https://www.google.com/chrome/ |
| Network | npm registry access for the one-time `npm install` |

> **Browser note:** the tests are configured with `channel: 'chrome'`, so they
> use the installed Google Chrome. If Chrome is absent you can fall back to
> Playwright's bundled Chromium: `set MGS_CHROME_CHANNEL=chromium` then
> `npx playwright install chromium`. Google Chrome is the recommended path
> because the acceptance criteria target a real Windows Chrome environment.

## Quick start (beginner-friendly)

1. Install Node.js 18+ from https://nodejs.org/ (check "Add to PATH").
2. Install Google Chrome from https://www.google.com/chrome/.
3. Double-click **`SETUP.bat`** — installs dependencies, generates fixtures.
4. Double-click **`RUN-TESTS.bat`** — runs all tests, writes the report.
5. Read **`test-output\TB12-CHROME-TEST-REPORT.md`** for results.

## What is tested (20 scenarios)

1. Engine loading · 2. Branding ON/OFF · 3. Prompt branding identifier ·
4. Logo upload · 5. Logo persistence after refresh · 6. Logo replacement/removal ·
7. All four branding presets · 8. Actual logo pixels in Canvas output ·
9. Logo opacity and position · 10. All three thumbnail slots ·
11. Smart Crop · 12. Manual Crop · 13. Genuine WebP export from browser Canvas ·
14. Downloaded WebP decoding · 15. Single ZIP export · 16. ZIP integrity ·
17. Settings import/export · 18. Factory Reset · 19. Standalone HTML export ·
20. Exported HTML functionality.

Pixel checks (8/9) read real `getImageData()` values from Chrome canvases after
drawing the actual logo PNG — no mocked canvas. WebP checks (13/14) verify a
`RIFF…WEBP` file produced by Chrome's own `canvas.toBlob("image/webp")` and
decode the downloaded file back in the browser. ZIP integrity (16) verifies the
downloaded archive with a dependency-free Node ZIP inspector (EOCD, central
directory, CRC32, payload sizes).

## Package layout

The package is **fully self-contained**: it includes the Engine itself, so no
repository checkout or manual file placement is needed.

```
tb12-chrome-tests/
├── Prompt Library Engine v2.5.6 - Test.html   <-- THE ENGINE (self-contained)
├── SETUP.bat                one-time setup (deps + fixtures)
├── RUN-TESTS.bat            run all 20 scenarios + report
├── README.md                this file
├── package.json             npm manifest (playwright, sharp)
├── playwright.config.js     Chrome channel, webServer, reporters
├── chrome-config/
│   ├── README.md            Chrome install + flags guidance
│   └── chrome-flags.txt     recommended flags for reproducible runs
├── fixtures/
│   ├── prompt-library.md    contract fixture library (v5.2, 14 sections)
│   ├── sample-logo.png      320x120 magenta+cyan logo (pixel checks)
│   ├── sample-logo.png.meta.json   expected colors
│   ├── alt-logo.png         240x90 emerald+orange logo (replace test)
│   └── alt-logo.png.meta.json
├── lib/
│   ├── server.js            zero-dep static server serving THIS folder
│   ├── helpers.js           test helpers (boot, fixtures, screenshots)
│   ├── zipInspect.js        pure-JS ZIP integrity verifier
│   ├── report.js            results.json → Markdown report
│   └── make-fixtures.js     deterministic logo generator (sharp)
├── tests/                   9 spec files, 20 scenarios (01-09)
└── test-output/             created by runs:
    ├── screenshots/         PNG captures of key results
    ├── downloads/           exported WebP/ZIP/JSON/HTML artifacts
    ├── results.json         Playwright raw results
    ├── html-report/         Playwright HTML report
    └── TB12-CHROME-TEST-REPORT.md   auto-generated Markdown report
```

## Optional settings

| Variable | Default | Meaning |
| --- | --- | --- |
| `MGS_HEADED` | (unset) | `1` shows the browser window |
| `MGS_CHROME_CHANNEL` | `chrome` | `chromium` → bundled Chromium |
| `MGS_PORT` | `8765` | local static server port |

Example (visible browser): open `Run` → `cmd` → `set MGS_HEADED=1` then run
`RUN-TESTS.bat`.

## After the run

- Copy `test-output/TB12-CHROME-TEST-REPORT.md` into the delivery and attach
  key screenshots from `test-output/screenshots/` to the owner's verification.
- Until that report shows **PASS**, browser-only functionality is **PENDING**
  and the TB-12 milestone remains **PARTIAL**.
