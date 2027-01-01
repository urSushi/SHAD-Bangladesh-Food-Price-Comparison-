@echo off
title SHAD - PostgreSQL Database Connection
cls
echo ====================================================================
echo             SHAD - PostgreSQL Database Setup ^& Connect
echo ====================================================================
echo.
echo Checking if Docker is available to launch PostgreSQL...
where docker >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [1/3] Launching PostgreSQL container via docker-compose...
    docker compose up -d
    echo [2/3] Waiting 4 seconds for PostgreSQL to initialize...
    timeout /t 4 /nobreak >nul
    echo [3/3] Running schema creation and seeding data...
    call pnpm run db:check
) else (
    echo [Notice] Docker is not in PATH. Checking local PostgreSQL service...
    call pnpm run db:check
)

echo.
echo ====================================================================
echo Connection check complete.
echo ====================================================================
pause
