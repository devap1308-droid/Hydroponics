
@echo off
setlocal EnableExtensions EnableDelayedExpansion

REM ==================================================
REM Configuration
REM ==================================================

cd /d "%~dp0"

set "SERVICE=node26"

REM ==================================================
REM Usage
REM ==================================================

if "%~1"=="" (
    echo Usage: pkg start
    echo        pkg stop
    echo        pkg down
    echo        pkg create
    echo        pkg install ^<package-name^> [flags]
    echo        pkg uninstall ^<package-name^>
    echo        pkg audit [flags]
    echo        pkg audit fix [flags]
    exit /b 1
)

REM ==================================================
REM Docker availability
REM ==================================================

docker info >nul 2>&1

if errorlevel 1 (
    echo ERROR: Docker daemon is unavailable.
    exit /b 1
)

REM ==================================================
REM Start
REM ==================================================

if /I "%~1"=="start" (
    echo Starting %SERVICE% container with file watch...
    docker compose watch
    exit /b !ERRORLEVEL!
)

REM ==================================================
REM Stop
REM ==================================================

if /I "%~1"=="stop" (
    echo Stopping containers...
    docker compose stop
    exit /b !ERRORLEVEL!
)

REM ==================================================
REM Down
REM ==================================================

if /I "%~1"=="down" (
    echo Removing %SERVICE% container and Compose network...
    docker compose down
    exit /b !ERRORLEVEL!
)
REM ==================================================
REM Create Vite project
REM ==================================================

if /I "%~1"=="create" (

    echo Creating Vite project in /app...

    docker compose exec %SERVICE% npm create vite@latest .

    if errorlevel 1 (
        echo ERROR: Vite project creation failed.
        exit /b 1
    )

    echo Syncing generated project to host...

    docker compose cp %SERVICE%:/app/package.json ./package.json

    if errorlevel 1 (
        echo ERROR: Failed to sync package.json.
        exit /b 1
    )

    docker compose cp %SERVICE%:/app/package-lock.json ./package-lock.json

    if errorlevel 1 (
        echo ERROR: Failed to sync package-lock.json.
        exit /b 1
    )

    echo Vite project created successfully!
    exit /b 0
)

REM ==================================================
REM Container status check
REM ==================================================

docker compose ps --status running --services | findstr /I "%SERVICE%" >nul

if errorlevel 1 (
    echo ERROR: %SERVICE% container is not running.
    echo Start it using: pkg start
    exit /b 1
)

REM ==================================================
REM npm commands
REM ==================================================

echo Running npm %* inside %SERVICE% container...

docker compose exec %SERVICE% npm %*
set "NPM_ERROR=!ERRORLEVEL!"

REM ==================================================
REM Audit handling
REM ==================================================

if /I "%~1"=="audit" (
    if /I not "%~2"=="fix" (
        if not "!NPM_ERROR!"=="0" (
            echo WARNING: npm audit reported vulnerabilities or encountered an error.
        ) else (
            echo npm audit completed successfully.
        )

        exit /b !NPM_ERROR!
    )
)

REM ==================================================
REM Standard npm error handling
REM ==================================================

if not "!NPM_ERROR!"=="0" (
    echo ERROR: npm command failed.
    echo Skipping file sync.
    exit /b !NPM_ERROR!
)

REM ==================================================
REM Package synchronization
REM ==================================================

if /I "%~1"=="install" goto sync_packages
if /I "%~1"=="uninstall" goto sync_packages
if /I "%~1"=="audit" if /I "%~2"=="fix" goto sync_packages
if /I "%~1"=="update" goto sync_packages

echo Done!
exit /b 0

REM ==================================================
REM Synchronization
REM ==================================================

:sync_packages

echo Syncing package.json back to host...

docker compose cp %SERVICE%:/app/package.json ./package.json

if errorlevel 1 (
    echo ERROR: Failed to sync package.json.
    exit /b 1
)

echo Syncing package-lock.json back to host...

docker compose cp %SERVICE%:/app/package-lock.json ./package-lock.json

if errorlevel 1 (
    echo ERROR: Failed to sync package-lock.json.
    exit /b 1
)

echo Package synchronization complete!
exit /b 0
