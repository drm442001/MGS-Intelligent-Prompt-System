@echo off
REM =====================================================================
REM  MGS-TB-12 Windows Chrome Test Package - SETUP
REM  Installs Node.js dependencies and prepares fixtures.
REM
REM  Requirements:
REM    - Windows 10/11 (64-bit)
REM    - Google Chrome installed (preferred browser for the tests)
REM      https://www.google.com/chrome/
REM    - Node.js 18+ (https://nodejs.org/) - or let this script check
REM
REM  Run this once before RUN-TESTS.bat.
REM =====================================================================
setlocal
cd /d "%~dp0"

echo.
echo ============================================
echo   MGS-TB-12 Chrome Test Package - SETUP
echo ============================================
echo.

REM --- 1. Check Node.js -------------------------------------------------
where node >nul 2>nul
if errorlevel 1 (
  echo [X] Node.js was not found in PATH.
  echo.
  echo     Install Node.js 18 or newer from: https://nodejs.org/
  echo     Then re-run SETUP.bat.
  echo.
  pause
  exit /b 1
)
for /f "delims=" %%v in ('node --version') do set NODE_VER=%%v
echo [OK] Node.js found: %NODE_VER%

REM --- 2. Check Google Chrome (preferred browser) ----------------------
where chrome >nul 2>nul
if errorlevel 1 (
  echo [!] Google Chrome was not found on this machine.
  echo.
  echo     The tests are configured to prefer installed Google Chrome
  echo     ("channel: chrome"). Either:
  echo       1. Install Google Chrome from https://www.google.com/chrome/
  echo          and re-run SETUP.bat, OR
  echo       2. Use Playwright's bundled Chromium:
  echo              set MGS_CHROME_CHANNEL=chromium
  echo              npx playwright install chromium
  echo.
) else (
  echo [OK] Google Chrome found - tests will run in real Chrome.
)

REM --- 3. Install dependencies ----------------------------------------
echo.
echo [*] Installing npm dependencies ^(playwright, sharp^)...
call npm install --no-audit --no-fund
if errorlevel 1 (
  echo [X] npm install failed. Check your network/proxy and re-run SETUP.bat.
  pause
  exit /b 1
)

REM --- 4. Generate logo fixtures (regenerates deterministic PNGs) -------
echo.
echo [*] Generating test fixtures ^(sample logo PNGs^)...
node lib\make-fixtures.js
if errorlevel 1 (
  echo [X] Fixture generation failed.
  pause
  exit /b 1
)

REM --- 5. Create output directory --------------------------------------
if not exist "test-output\screenshots" mkdir "test-output\screenshots"
if not exist "test-output\downloads" mkdir "test-output\downloads"

echo.
echo ============================================
echo   SETUP COMPLETE
echo ============================================
echo.
echo   Next step: run  RUN-TESTS.bat
echo   Report will be written to: test-output\TB12-CHROME-TEST-REPORT.md
echo.
pause
endlocal
