@echo off
setlocal
cd /d "%~dp0"
title BIRD WAR - Island Assault
if not exist "public\index.html" (
  echo HIBA: Eloszor csomagold ki a teljes ZIP fajlt!
  pause
  exit /b 1
)
set "NODE=%~dp0runtime\node.exe"
if exist "%NODE%" goto run
where node.exe >nul 2>nul
if not errorlevel 1 (
  set "NODE=node.exe"
  goto run
)
echo Elso inditas: hordozhato Node.js letoltese.
echo Nem telepit semmit a Windowsba es nem ker admin jelszot.
echo Internetkapcsolat szukseges az elso inditashoz.
call "%~dp0GET_RUNTIME.bat"
if not exist "%NODE%" (
  echo.
  echo Automatikus letoltes nem sikerult.
  echo A LEIRAS.txt fajlban talalod a kezi megoldast.
  pause
  exit /b 1
)
:run
echo.
echo Szerver inditasa - a megnyilo bongeszoben lehet jatszani.
"%NODE%" "%~dp0server.js" --open
if errorlevel 1 (
  echo.
  echo A szerver nem indult el. Ellenorizd, hogy a 3000-es port szabad-e.
)
pause
