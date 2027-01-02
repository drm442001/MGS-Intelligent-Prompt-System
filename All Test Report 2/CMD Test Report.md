Microsoft Windows [Version 10.0.22621.4317]
(c) Microsoft Corporation. All rights reserved.

D:\tb12-chrome-tests\New folder (6)\tb12-chrome-tests>setup.bat

============================================
  MGS-TB-12 Chrome Test Package - SETUP
============================================

[OK] Node.js found - major version 26
[OK] npm found.
[OK] Google Chrome found: C:\Program Files\Google\Chrome\Application\chrome.exe

[*] Installing npm dependencies (playwright, sharp)...

added 13 packages in 2s
npm warn install-scripts 1 package has install scripts not yet covered by allowScripts:
npm warn install-scripts   sharp@0.33.5 (install: node install/check)
npm warn install-scripts
npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
[OK] Dependencies installed.

[*] Generating test fixtures (sample logo PNGs)...
wrote D:\tb12-chrome-tests\New folder (6)\tb12-chrome-tests\fixtures\sample-logo.png 320x120 png
wrote D:\tb12-chrome-tests\New folder (6)\tb12-chrome-tests\fixtures\alt-logo.png 240x90 png
[OK] Fixtures ready.

============================================
  SETUP COMPLETE
============================================

  Google Chrome: detected - ready for RUN-TESTS.bat

  Next step: run  RUN-TESTS.bat
  Report will be written to: test-output\TB12-CHROME-TEST-REPORT.md

Press any key to continue . . .

D:\tb12-chrome-tests\New folder (6)\tb12-chrome-tests>run-test.bat
'run-test.bat' is not recognized as an internal or external command,
operable program or batch file.

D:\tb12-chrome-tests\New folder (6)\tb12-chrome-tests>RUN-TESTS.bat

============================================
  MGS-TB-12 Chrome Tests - RUN
============================================

[OK] Google Chrome found: C:\Program Files\Google\Chrome\Application\chrome.exe

[*] Running real-browser tests in Google Chrome...

Running 20 tests using 1 worker

  ok  1 tests\01-engine.spec.js:12:3 › TB-12 engine + branding › 1. Engine loading (1.3s)
  ok  2 tests\01-engine.spec.js:46:3 › TB-12 engine + branding › 2. Branding ON/OFF (2.7s)
  ok  3 tests\01-engine.spec.js:68:3 › TB-12 engine + branding › 3. Prompt branding identifier (2.1s)
  ok  4 tests\02-logo.spec.js:18:3 › TB-12 logo lifecycle › 4. Logo upload (UI file chooser + metadata) (2.4s)
  ok  5 tests\02-logo.spec.js:36:3 › TB-12 logo lifecycle › 5. Logo persistence after refresh (2.5s)
  ok  6 tests\02-logo.spec.js:76:3 › TB-12 logo lifecycle › 6. Logo replacement and removal (3.7s)
  ok  7 tests\03-branding.spec.js:20:3 › TB-12 branding presets + canvas pixels › 7. All four branding presets (3.8s)
  ok  8 …-branding.spec.js:45:3 › TB-12 branding presets + canvas pixels › 8. Actual logo pixels in Canvas output (2.4s)  ok  9 tests\03-branding.spec.js:86:3 › TB-12 branding presets + canvas pixels › 9. Logo opacity and position (2.3s)
  ok 10 tests\04-slots.spec.js:15:3 › TB-12 thumbnail slots › 10. All three thumbnail slots (3.5s)
  ok 11 tests\05-crop.spec.js:16:3 › TB-12 crop › 11. Smart Crop (3.8s)
  ok 12 tests\05-crop.spec.js:54:3 › TB-12 crop › 12. Manual Crop (3.5s)
  ok 13 tests\06-webp.spec.js:21:3 › TB-12 WebP export › 13. Genuine WebP export from browser Canvas (2.7s)
  ok 14 tests\06-webp.spec.js:45:3 › TB-12 WebP export › 14. Downloaded WebP decoding (2.8s)
  ok 15 tests\07-zip.spec.js:21:3 › TB-12 ZIP export › 15. Single ZIP export (3.1s)
  ok 16 tests\07-zip.spec.js:66:3 › TB-12 ZIP export › 16. ZIP integrity (3.2s)
  ok 17 tests\08-settings.spec.js:17:3 › TB-12 settings + factory reset › 17. Settings import/export (3.2s)
  ok 18 tests\08-settings.spec.js:68:3 › TB-12 settings + factory reset › 18. Factory Reset (4.0s)
  ok 19 tests\09-export.spec.js:14:3 › TB-12 standalone HTML export › 19. Standalone HTML export (2.2s)
  ok 20 tests\09-export.spec.js:35:3 › TB-12 standalone HTML export › 20. Exported HTML functionality (3.2s)

  20 passed (1.0m)

To open last HTML report run:

  npx playwright show-report test-output\html-report


[*] Generating detailed Markdown report...
report written: D:\tb12-chrome-tests\New folder (6)\tb12-chrome-tests\test-output\TB12-CHROME-TEST-REPORT.md
summary: 20 passed, 0 failed, 0 skipped of 20

============================================
  TEST RUN: PASS
============================================

  Report:       test-output\TB12-CHROME-TEST-REPORT.md
  Screenshots:  test-output\screenshots\
  Downloads:    test-output\downloads\
  HTML report:  test-output\html-report\index.html


D:\tb12-chrome-tests\New folder (6)\tb12-chrome-tests>