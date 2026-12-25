@echo off
cd /d %~dp0
where python >nul 2>nul && (start /b python -m http.server 8000) || (start /b py -m http.server 8000)
timeout /t 1 >nul
start http://localhost:8000
echo Railway Museum: http://localhost:8000
echo Close this window to stop the server.
pause >nul
