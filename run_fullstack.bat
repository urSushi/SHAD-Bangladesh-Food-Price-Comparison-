@echo off
title SHAD - Bangladesh Food Price Comparison (Fullstack)
cls
echo ====================================================================
echo             SHAD - Bangladesh Food Price Comparison Engine
echo                     (Trivago for Food Delivery)
echo ====================================================================
echo.
echo [1/2] Initializing Backend API (Port 5000)...
echo [2/2] Launching Frontend Preview (Port 8443)...
echo.
echo Loading website in your default browser...
echo.

:: Automatically open browser once server initializes
start "" cmd /c "timeout /t 3 /nobreak >nul && start http://localhost:8443"

:: Start fullstack concurrently
call pnpm run run_fullstack
pause
