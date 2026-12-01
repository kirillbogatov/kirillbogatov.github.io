@echo off
setlocal
cd /d "%~dp0"

if not defined ITSASHA_COPY_PORT set "ITSASHA_COPY_PORT=8010"
set "PORT=%ITSASHA_COPY_PORT%"

where python >nul 2>nul
if %errorlevel%==0 (
  set "PY=python"
) else (
  where py >nul 2>nul
  if errorlevel 1 (
    echo Python not found. Install Python and try again.
    pause
    exit /b 1
  )
  set "PY=py"
)

echo Portfolio: http://localhost:%PORT%/
echo Press Ctrl+C to stop the server.
if not "%OPEN_BROWSER%"=="0" start "" "http://localhost:%PORT%/"
"%PY%" -m http.server %PORT% --bind 127.0.0.1

