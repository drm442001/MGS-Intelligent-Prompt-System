@echo off
REM =====================================================================
REM  MGS-TB-12 Windows Chrome Test Package - RUN-TESTS
REM  Detects Google Chrome, runs all 20 real-browser scenarios and
REM  generates the detailed Markdown test report.
REM
REM  Optional environment variables (set before running):
REM    MGS_HEADED=1                - run with a visible browser window
REM    MGS_CHROME_CHANNEL=chromium - use Playwright bundled Chromium
REM                                  (requires: npx playwright install chromium)
REM    MGS_PORT=9000               - change the local static server port
REM
REM  Keeps the window open on errors and shows the actual error.
REM =====================================================================
setlocal enabledelayedexpansion
cd /d "%~dp0"

echo.
echo ============================================
echo   MGS-TB-12 Chrome Tests - RUN
echo ============================================
echo.

REM --- 1. Dependencies -------------------------------------------------
if not exist "node_modules\@playwright\test" (
  echo [X] Dependencies are not installed. Run SETUP.bat first.
  echo.
  pause
  exit /b 1
)

REM --- 2. Google Chrome detection (same logic as SETUP.bat) ----------
set "CHROME_EXE="
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" set "CHROME_EXE=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" set "CHROME_EXE=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if exist "%LocalAppData%\Google\Chrome\Application\chrome.exe" set "CHROME_EXE=%LocalAppData%\Google\Chrome\Application\chrome.exe"
if not defined CHROME_EXE (
  where chrome >nul 2>nul
  if not errorlevel 1 set "CHROME_EXE=chrome"
)
if not defined CHROME_EXE (
  for /f "tokens=2" %%a in ('reg query "HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\chrome.exe" /ve 2^>nul') do set "CHROME_EXE=%%a"
)
if not defined CHROME_EXE (
  for /f "tokens=2" %%a in ('reg query "HKCU\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\chrome.exe" /ve 2^>nul') do set "CHROME_EXE=%%a"
)
if not defined CHROME_EXE (
  echo [X] Google Chrome was NOT found on this computer.
  echo.
  echo     Install Google Chrome from: https://www.google.com/chrome/
  echo     Then run SETUP.bat, and run RUN-TESTS.bat again.
  echo.
  pause
  exit /b 1
)
if "!CHROME_EXE!"=="chrome" (
  echo [OK] Google Chrome found on PATH.
) else if exist "!CHROME_EXE!" (
  echo [OK] Google Chrome found: !CHROME_EXE!
) else (
  echo [X] Chrome path was detected but the file is missing: !CHROME_EXE!
  echo     Reinstall Google Chrome from: https://www.google.com/chrome/
  echo.
  pause
  exit /b 1
)

REM --- 3. Run the Playwright suite -------------------------------------
echo.
echo [*] Running real-browser tests in Google Chrome...
call npx playwright test
set "TEST_EXIT=%ERRORLEVEL%"

echo.
echo [*] Generating detailed Markdown report...
node lib\report.js
set "REPORT_EXIT=%ERRORLEVEL%"

echo.
echo ============================================
if "%TEST_EXIT%"=="0" (
  echo   TEST RUN: PASS
) else (
  echo   TEST RUN: FAIL - exit code %TEST_EXIT%
)
echo ============================================
echo.
echo   Report:       test-output\TB12-CHROME-TEST-REPORT.md
echo   Screenshots:  test-output\screenshots\
echo   Downloads:    test-output\downloads\
echo   HTML report:  test-output\html-report\index.html
echo.

if "%TEST_EXIT%"=="0" (
  endlocal
  exit /b 0
) else (
  endlocal
  exit /b %TEST_EXIT%
)
