@echo off
title R Review Local Server
cd /d "%~dp0"
echo.
echo  Starting local server for R review site...
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0start-server.ps1" -Port 8080
echo.
echo  Server stopped.
pause
