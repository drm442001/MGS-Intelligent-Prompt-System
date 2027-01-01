@echo off
REM =====================================================================
REM  MGS-TB-12 Windows Chrome Test Package - SETUP
REM  Installs Node.js dependency checks, detects Google Chrome,
REM  installs npm dependencies and prepares test fixtures.
REM
REM  Requirements:
REM    - Windows 10/11
REM    - Node.js 18+ (https://nodejs.org/)
REM    - Google Chrome (https://www.google.com/chrome/)
REM
REM  Safe to run repeatedly. Keeps the window open on errors.
REM =====================================================================
setlocal enabledelayedexpansion
cd /d "%~dp0"

echo.
echo ============================================
echo   MGS-TB-12 Chrome Test Package - SETUP
echo ============================================
echo.

REM --- 1. Node.js check ------------------------------------------------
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
for /f "tokens=1 delims=v." %%m in ('node --version') do set "NODE_MAJOR=%%m"
if "!NODE_MAJOR!"=="" (
  echo [X] Could not determine the Node.js version.
  echo     Reinstall Node.js from: https://nodejs.org/
  echo.
  pause
  exit /b 1
)
if !NODE_MAJOR! LSS 18 (
  echo [X] Node.js 18 or newer is required. Found major version !NODE_MAJOR!.
  echo     Install or update Node.js from: https://nodejs.org/
  echo     Then re-run SETUP.bat.
  echo.
  pause
  exit /b 1
)
echo [OK] Node.js found - major version !NODE_MAJOR!

REM --- 2. npm check ---------------------------------------------------
where npm >nul 2>nul
if errorlevel 1 (
  echo [X] npm was not found. It is included with the Node.js installer.
  echo     Reinstall Node.js from: https://nodejs.org/
  echo.
  pause
  exit /b 1
)
echo [OK] npm found.

REM --- 3. Google Chrome detection -------------------------------------
REM Checks the three standard install locations, PATH, and the registry.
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
if defined CHROME_EXE (
  if "!CHROME_EXE!"=="chrome" (
    echo [OK] Google Chrome found on PATH.
  ) else if exist "!CHROME_EXE!" (
    echo [OK] Google Chrome found: !CHROME_EXE!
  ) else (
    echo [X] Chrome path was detected but the file is missing: !CHROME_EXE!
    echo     Reinstall Google Chrome from: https://www.google.com/chrome/
    set "CHROME_EXE="
  )
)
if not defined CHROME_EXE (
  echo [!] Google Chrome was NOT found on this computer.
  echo.
  echo     The browser tests require Google Chrome. Please:
  echo       1. Install Google Chrome from: https://www.google.com/chrome/
  echo       2. Close this window, then run SETUP.bat again.
  echo.
  echo     After Chrome is installed, SETUP.bat will detect it automatically.
  echo.
)

REM --- 4. Install dependencies -----------------------------------------
echo.
echo [*] Installing npm dependencies ^(playwright, sharp^)...
call npm install --no-audit --no-fund
if errorlevel 1 (
  echo [X] npm install failed.
  echo     Check your network or proxy settings, then re-run SETUP.bat.
  echo.
  pause
  exit /b 1
)
echo [OK] Dependencies installed.

REM --- 5. Generate fixtures -------------------------------------------
echo.
echo [*] Generating test fixtures ^(sample logo PNGs^)...
node lib\make-fixtures.js
if errorlevel 1 (
  echo [X] Fixture generation failed.
  echo     Re-run SETUP.bat after confirming dependencies installed.
  echo.
  pause
  exit /b 1
)
echo [OK] Fixtures ready.

REM --- 6. Output directories ------------------------------------------
if not exist "test-output\screenshots" mkdir "test-output\screenshots"
if not exist "test-output\downloads" mkdir "test-output\downloads"

echo.
echo ============================================
echo   SETUP COMPLETE
echo ============================================
echo.
if defined CHROME_EXE (
  echo   Google Chrome: detected - ready for RUN-TESTS.bat
) else (
  echo   Google Chrome: NOT installed yet - follow the steps above.
  echo   Install Chrome, run SETUP.bat again, then run RUN-TESTS.bat.
)
echo.
echo   Next step: run  RUN-TESTS.bat
echo   Report will be written to: test-output\TB12-CHROME-TEST-REPORT.md
echo.
pause
endlocal
