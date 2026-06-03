@echo off
cd /d "%~dp0"
echo Starting Ashritha Aura React website...
echo Keep this window open while using the website.
npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort
pause
