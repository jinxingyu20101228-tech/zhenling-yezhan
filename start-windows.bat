@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js: https://nodejs.org  ^(需要先安装 / 먼저 설치해 주세요^)
  pause
  exit /b
)
node server.js
pause
