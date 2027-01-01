# Chrome configuration for MGS-TB-12 browser tests

The tests prefer the **installed Google Chrome** via Playwright's
`channel: 'chrome'` (see `playwright.config.js`). This folder documents the
browser setup and recommended flags.

## 1. Install Google Chrome (preferred)

1. Download the stable installer: https://www.google.com/chrome/
2. Run the installer with default options (installs per-user, no admin needed).
3. Verify: open a command prompt and run `chrome --version` (or check
   `Settings → Apps → Google Chrome`). Playwright finds Chrome automatically
   once it is installed; no extra configuration is required.

## 2. Fallback: Playwright bundled Chromium

If Google Chrome cannot be installed on the test machine:

```bat
set MGS_CHROME_CHANNEL=chromium
npx playwright install chromium
```

Playwright then launches its own Chromium build. This still satisfies
"real browser" verification but is not Windows Google Chrome — record which
browser was used in the final report.

## 3. Recommended flags (`chrome-flags.txt`)

The listed flags make runs reproducible and reduce noise. They are applied
automatically by Playwright where supported; the file documents them and can
be used manually when opening Chrome by hand for manual checks:

```
--disable-extensions
--disable-background-networking
--no-first-run
--no-default-browser-check
--disable-sync
--metrics-recording-only
--disable-default-apps
```

Playwright already launches with a clean temporary profile, so manual flag
duplication is optional — `chrome-flags.txt` exists so the owner can see and
reuse the exact same configuration for manual visual verification.

## 4. Headed vs headless

- Default: **headless** (fast, screenshots still captured).
- Visual verification: `set MGS_HEADED=1` before `RUN-TESTS.bat`.

## 5. Manual visual check (optional)

Open the Engine directly in Chrome to inspect the UI:

1. Serve the repository: `node tb12-chrome-tests/lib/server.js`
2. Open: `http://127.0.0.1:8765/Prompt%20Library%20Engine%20v2.5.6%20-%20Test.html`
3. Use the Image tab: choose logo, paste, drag-and-drop, slots, crop,
   composite, export WebP / Export All / Factory Reset — all visible in the UI.
