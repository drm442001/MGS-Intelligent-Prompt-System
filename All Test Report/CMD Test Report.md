Microsoft Windows [Version 10.0.22621.4317]
(c) Microsoft Corporation. All rights reserved.

D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests>cmd /k RUN-TESTS.bat

============================================
  MGS-TB-12 Chrome Tests - RUN
============================================

[OK] Google Chrome found: C:\Program Files\Google\Chrome\Application\chrome.exe

[*] Running real-browser tests in Google Chrome...

Running 20 tests using 1 worker

  ok  1 tests\01-engine.spec.js:12:3 › TB-12 engine + branding › 1. Engine loading (1.4s)
  ok  2 tests\01-engine.spec.js:46:3 › TB-12 engine + branding › 2. Branding ON/OFF (2.8s)
  ok  3 tests\01-engine.spec.js:68:3 › TB-12 engine + branding › 3. Prompt branding identifier (2.2s)
  ok  4 tests\02-logo.spec.js:18:3 › TB-12 logo lifecycle › 4. Logo upload (UI file chooser + metadata) (2.5s)
  ok  5 tests\02-logo.spec.js:36:3 › TB-12 logo lifecycle › 5. Logo persistence after refresh (2.5s)
  ok  6 tests\02-logo.spec.js:76:3 › TB-12 logo lifecycle › 6. Logo replacement and removal (4.1s)
  ok  7 tests\03-branding.spec.js:20:3 › TB-12 branding presets + canvas pixels › 7. All four branding presets (4.2s)
  ok  8 …-branding.spec.js:45:3 › TB-12 branding presets + canvas pixels › 8. Actual logo pixels in Canvas output (2.5s)  ok  9 tests\03-branding.spec.js:86:3 › TB-12 branding presets + canvas pixels › 9. Logo opacity and position (2.4s)
  ok 10 tests\04-slots.spec.js:15:3 › TB-12 thumbnail slots › 10. All three thumbnail slots (3.4s)
  x  11 tests\05-crop.spec.js:16:3 › TB-12 crop › 11. Smart Crop (3.9s)
  x  12 tests\05-crop.spec.js:54:3 › TB-12 crop › 12. Manual Crop (3.6s)
  ok 13 tests\06-webp.spec.js:21:3 › TB-12 WebP export › 13. Genuine WebP export from browser Canvas (2.9s)
  ok 14 tests\06-webp.spec.js:45:3 › TB-12 WebP export › 14. Downloaded WebP decoding (2.7s)
  x  15 tests\07-zip.spec.js:21:3 › TB-12 ZIP export › 15. Single ZIP export (2.9s)
  ok 16 tests\07-zip.spec.js:64:3 › TB-12 ZIP export › 16. ZIP integrity (3.5s)
  x  17 tests\08-settings.spec.js:17:3 › TB-12 settings + factory reset › 17. Settings import/export (2.4s)
  x  18 tests\08-settings.spec.js:68:3 › TB-12 settings + factory reset › 18. Factory Reset (4.6s)
  ok 19 tests\09-export.spec.js:14:3 › TB-12 standalone HTML export › 19. Standalone HTML export (2.4s)
  ok 20 tests\09-export.spec.js:35:3 › TB-12 standalone HTML export › 20. Exported HTML functionality (3.1s)


  1) tests\05-crop.spec.js:16:3 › TB-12 crop › 11. Smart Crop ──────────────────────────────────────

    Error: expect(received).toBeTruthy()

    Received: false
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\tests\05-crop.spec.js:47:29)
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\node_modules\playwright\lib\worker\workerProcessEntry.js:1647:9)
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\node_modules\playwright\lib\worker\workerProcessEntry.js:1136:11)
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\node_modules\playwright\lib\worker\workerProcessEntry.js:1645:7)

    attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
    test-output\artifacts\05-crop-TB-12-crop-11-Smart-Crop\test-failed-1.png
    ────────────────────────────────────────────────────────────────────────────────────────────────

    attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
    test-output\artifacts\05-crop-TB-12-crop-11-Smart-Crop\video.webm
    ────────────────────────────────────────────────────────────────────────────────────────────────

    Error Context: test-output\artifacts\05-crop-TB-12-crop-11-Smart-Crop\error-context.md

    attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
    test-output\artifacts\05-crop-TB-12-crop-11-Smart-Crop\trace.zip
    Usage:

        npx playwright show-trace test-output\artifacts\05-crop-TB-12-crop-11-Smart-Crop\trace.zip

    ────────────────────────────────────────────────────────────────────────────────────────────────

  2) tests\05-crop.spec.js:54:3 › TB-12 crop › 12. Manual Crop ─────────────────────────────────────

    Error: expect(received).toBeTruthy()

    Received: false
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\tests\05-crop.spec.js:92:29)
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\node_modules\playwright\lib\worker\workerProcessEntry.js:1647:9)
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\node_modules\playwright\lib\worker\workerProcessEntry.js:1136:11)
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\node_modules\playwright\lib\worker\workerProcessEntry.js:1645:7)

    attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
    test-output\artifacts\05-crop-TB-12-crop-12-Manual-Crop\test-failed-1.png
    ────────────────────────────────────────────────────────────────────────────────────────────────

    attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
    test-output\artifacts\05-crop-TB-12-crop-12-Manual-Crop\video.webm
    ────────────────────────────────────────────────────────────────────────────────────────────────

    Error Context: test-output\artifacts\05-crop-TB-12-crop-12-Manual-Crop\error-context.md

    attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
    test-output\artifacts\05-crop-TB-12-crop-12-Manual-Crop\trace.zip
    Usage:

        npx playwright show-trace test-output\artifacts\05-crop-TB-12-crop-12-Manual-Crop\trace.zip

    ────────────────────────────────────────────────────────────────────────────────────────────────

  3) tests\07-zip.spec.js:21:3 › TB-12 ZIP export › 15. Single ZIP export ──────────────────────────

    Error: expect(received).toBe(expected) // Object.is equality

    Expected: "504b0304"
    Received: "504b34"
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\tests\07-zip.spec.js:39:66)
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\node_modules\playwright\lib\worker\workerProcessEntry.js:1647:9)
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\node_modules\playwright\lib\worker\workerProcessEntry.js:1136:11)
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\node_modules\playwright\lib\worker\workerProcessEntry.js:1645:7)

    attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
    test-output\artifacts\07-zip-TB-12-ZIP-export-15-Single-ZIP-export\test-failed-1.png
    ────────────────────────────────────────────────────────────────────────────────────────────────

    attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
    test-output\artifacts\07-zip-TB-12-ZIP-export-15-Single-ZIP-export\video.webm
    ────────────────────────────────────────────────────────────────────────────────────────────────

    Error Context: test-output\artifacts\07-zip-TB-12-ZIP-export-15-Single-ZIP-export\error-context.md

    attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
    test-output\artifacts\07-zip-TB-12-ZIP-export-15-Single-ZIP-export\trace.zip
    Usage:

        npx playwright show-trace test-output\artifacts\07-zip-TB-12-ZIP-export-15-Single-ZIP-export\trace.zip

    ────────────────────────────────────────────────────────────────────────────────────────────────

  4) tests\08-settings.spec.js:17:3 › TB-12 settings + factory reset › 17. Settings import/export ──

    Error: expect(received).toBe(expected) // Object.is equality

    Expected: 0.7
    Received: 0.95
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\tests\08-settings.spec.js:42:40)
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\node_modules\playwright\lib\worker\workerProcessEntry.js:1647:9)
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\node_modules\playwright\lib\worker\workerProcessEntry.js:1136:11)
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\node_modules\playwright\lib\worker\workerProcessEntry.js:1645:7)

    attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
    test-output\artifacts\08-settings-TB-12-settings-a80c6-t-17-Settings-import-export\test-failed-1.png
    ────────────────────────────────────────────────────────────────────────────────────────────────

    attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
    test-output\artifacts\08-settings-TB-12-settings-a80c6-t-17-Settings-import-export\video.webm
    ────────────────────────────────────────────────────────────────────────────────────────────────

    Error Context: test-output\artifacts\08-settings-TB-12-settings-a80c6-t-17-Settings-import-export\error-context.md

    attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
    test-output\artifacts\08-settings-TB-12-settings-a80c6-t-17-Settings-import-export\trace.zip
    Usage:

        npx playwright show-trace test-output\artifacts\08-settings-TB-12-settings-a80c6-t-17-Settings-import-export\trace.zip

    ────────────────────────────────────────────────────────────────────────────────────────────────

  5) tests\08-settings.spec.js:68:3 › TB-12 settings + factory reset › 18. Factory Reset ───────────

    Error: expect(received).toBe(expected) // Object.is equality

    Expected: 1
    Received: 0.95
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\tests\08-settings.spec.js:118:30)
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\node_modules\playwright\lib\worker\workerProcessEntry.js:1647:9)
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\node_modules\playwright\lib\worker\workerProcessEntry.js:1136:11)
        at D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\node_modules\playwright\lib\worker\workerProcessEntry.js:1645:7)

    attachment #1: screenshot (image/png) ──────────────────────────────────────────────────────────
    test-output\artifacts\08-settings-TB-12-settings-factory-reset-18-Factory-Reset\test-failed-1.png
    ────────────────────────────────────────────────────────────────────────────────────────────────

    attachment #2: video (video/webm) ──────────────────────────────────────────────────────────────
    test-output\artifacts\08-settings-TB-12-settings-factory-reset-18-Factory-Reset\video.webm
    ────────────────────────────────────────────────────────────────────────────────────────────────

    Error Context: test-output\artifacts\08-settings-TB-12-settings-factory-reset-18-Factory-Reset\error-context.md

    attachment #4: trace (application/zip) ─────────────────────────────────────────────────────────
    test-output\artifacts\08-settings-TB-12-settings-factory-reset-18-Factory-Reset\trace.zip
    Usage:

        npx playwright show-trace test-output\artifacts\08-settings-TB-12-settings-factory-reset-18-Factory-Reset\trace.zip

    ────────────────────────────────────────────────────────────────────────────────────────────────

  5 failed
    tests\05-crop.spec.js:16:3 › TB-12 crop › 11. Smart Crop ───────────────────────────────────────
    tests\05-crop.spec.js:54:3 › TB-12 crop › 12. Manual Crop ──────────────────────────────────────
    tests\07-zip.spec.js:21:3 › TB-12 ZIP export › 15. Single ZIP export ───────────────────────────
    tests\08-settings.spec.js:17:3 › TB-12 settings + factory reset › 17. Settings import/export ───
    tests\08-settings.spec.js:68:3 › TB-12 settings + factory reset › 18. Factory Reset ────────────
  15 passed (1.1m)

To open last HTML report run:

  npx playwright show-report test-output\html-report


[*] Generating detailed Markdown report...
report written: D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests\test-output\TB12-CHROME-TEST-REPORT.md
summary: 15 passed, 5 failed, 0 skipped of 20

============================================
  TEST RUN: FAIL - exit code 1
============================================

  Report:       test-output\TB12-CHROME-TEST-REPORT.md
  Screenshots:  test-output\screenshots\
  Downloads:    test-output\downloads\
  HTML report:  test-output\html-report\index.html


D:\tb12-chrome-tests\New folder (2)\tb12-chrome-tests>