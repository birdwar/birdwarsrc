@echo off
setlocal
cd /d "%~dp0"
set "ARCH=x64"
if /i "%PROCESSOR_ARCHITECTURE%"=="x86" set "ARCH=x86"
if /i "%PROCESSOR_ARCHITECTURE%"=="ARM64" set "ARCH=arm64"
if /i "%PROCESSOR_ARCHITEW6432%"=="AMD64" set "ARCH=x64"
if /i "%PROCESSOR_ARCHITEW6432%"=="ARM64" set "ARCH=arm64"
set "BASE=https://nodejs.org/dist/latest-v22.x"
if not exist runtime mkdir runtime
where curl.exe >nul 2>nul || exit /b 1
where tar.exe >nul 2>nul || exit /b 1
curl.exe --fail --location --retry 2 --output "runtime\SHASUMS256.txt" "%BASE%/SHASUMS256.txt" || exit /b 1
set "FILE="
set "EXPECTED="
for /f "tokens=1,2" %%A in ('findstr /r /c:"-win-%ARCH%\.zip$" "runtime\SHASUMS256.txt"') do (
  set "EXPECTED=%%A"
  set "FILE=%%B"
)
if not defined FILE exit /b 1
echo Letoltes: %FILE%
curl.exe --fail --location --retry 2 --output "runtime\node-download.zip" "%BASE%/%FILE%" || exit /b 1
powershell.exe -NoLogo -NoProfile -Command "if ((Get-FileHash -Algorithm SHA256 -LiteralPath 'runtime\node-download.zip').Hash -ne '%EXPECTED%') { exit 1 }" || exit /b 1
if not exist "runtime\extract" mkdir "runtime\extract"
tar.exe -xf "runtime\node-download.zip" -C "runtime\extract" || exit /b 1
set "DIR=%FILE:~0,-4%"
copy /y "runtime\extract\%DIR%\node.exe" "runtime\node.exe" >nul || exit /b 1
rmdir /s /q "runtime\extract"
del /q "runtime\node-download.zip" "runtime\SHASUMS256.txt"
echo Hordozhato Node.js keszen all.
exit /b 0
