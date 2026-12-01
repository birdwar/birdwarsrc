@echo off
setlocal
cd /d "%~dp0"
set "BIRD_BIND=127.0.0.1"
call "%~dp0START.bat"
