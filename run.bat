@echo off
REM ------------------------------------------------------------
REM  run.bat - serve the portfolio locally and open it in a browser
REM  Usage: double-click, or run `run.bat [port]` from the repo root
REM  Requires: Python 3 (python or the py launcher) on PATH
REM ------------------------------------------------------------
setlocal

set PORT=%1
if "%PORT%"=="" set PORT=8000

set PYCMD=
where python >nul 2>nul && set PYCMD=python
if "%PYCMD%"=="" (where py >nul 2>nul && set PYCMD=py)
if "%PYCMD%"=="" (
    echo [ERROR] Python 3 was not found on PATH.
    echo Install it from https://www.python.org/downloads/ and try again.
    pause
    exit /b 1
)

if not exist "%~dp0src\index.html" (
    echo [ERROR] src\index.html not found. The site has not been generated yet.
    pause
    exit /b 1
)

echo Serving src\ at http://localhost:%PORT%  (bound to 127.0.0.1 only)
echo Press Ctrl+C to stop.
start "" "http://localhost:%PORT%"
%PYCMD% -m http.server %PORT% --bind 127.0.0.1 --directory "%~dp0src"

endlocal
