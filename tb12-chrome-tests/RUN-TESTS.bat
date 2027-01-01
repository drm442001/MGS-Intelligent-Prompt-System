@echo off
REM =====================================================================
REM  MGS-TB-12 Windows Chrome Test Package - RUN-TESTS
REM  Runs all 20 real-browser scenarios in Google Chrome (headless by
REM  default) and generates the detailed Markdown test report.
REM
REM  Optional environment variables (set before running):
REM    MGS_HEADED=1              - run with visible browser window
REM    MGS_CHROME_CHANNEL=chromium - use Playwright bundled Chromium
REM                                   (requires: npx playwright install chromium)
REM    MGS_PORT=9000            - change the local static server port
REM =====================================================================
setlocal
cd /d "%~dp0"

echo.
echo ============================================
echo   MGS-TB-12 Chrome Tests - RUN
echo ============================================
echo.

if not exist "node_modules\@playwright\test" (
  echo [X] Dependencies are not installed. Run SETUP.bat first.
  pause
  exit /b 1
)

REM --- 1. Run the Playwright suite (20 scenarios across 9 spec files) ---
echo [*] Running real-browser tests in Chrome...
call npx playwright test
set TEST_EXIT=%ERRORLEVEL%

echo.
echo [*] Generating detailed Markdown report...
node lib\report.js
set REPORT_EXIT=%ERRORLEVEL%

echo.
echo ============================================
if "%TEST_EXIT%"=="0" (
  echo   TEST RUN: PASS
) else (
  echo   TEST RUN: FAIL ^(exit code %TEST_EXIT%^)
)
echo ============================================
echo.
echo   Report:  test-output\TB12-CHROME-TEST-REPORT.md
echo   Screenshots:  test-output\screenshots\
echo   Downloads:    test-output\downloads\
echo   HTML report:  test-output\html-report\index.html
echo.

if "%TEST_EXIT%"=="0" ( endlocal & exit /b 0 ) else ( endlocal & exit /b %TEST_EXIT% )
