@echo off
setlocal enabledelayedexpansion
title Zyphuel Web Direct Push to GitHub

set "OUTPUT_FILE=github_push_log.txt"

echo ==============================================================
echo          ZYPHUEL WEB 1-CLICK GIT DIRECT PUSH TO GITHUB
echo ==============================================================
echo.

:: Log output to file as well as console
echo [%TIME%] Script started >> "%OUTPUT_FILE%"

:: 1. Non-interactive Git environment (Never hang waiting for vim/editor)
:: Disable auto-editor to prevent hanging
set "GIT_EDITOR="
set "GIT_MERGE_AUTOEDIT=no"
set "GIT_SEQUENCE_EDITOR="

:: 2. Verify Git availability
where git >nul 2>nul
if !ERRORLEVEL! neq 0 (
    echo [ERROR] Git is not installed or not in system PATH.
    echo.
    pause
    endlocal
    exit /b 1
)
echo [%TIME%] Git verified >> "%OUTPUT_FILE%"

:: 3. Verify git repository
git rev-parse --is-inside-work-tree >nul 2>nul
if !ERRORLEVEL! neq 0 (
    echo [ERROR] Current folder is not a Git repository.
    echo.
    pause
    exit /b 1
)

:: 4. Remove stale lock files if any exist
:: Use cd to ensure proper path handling for lock file deletion
if exist "%CD%\.git\index.lock" del /f /q "%CD%\.git\index.lock" >nul 2>nul
if exist "%CD%\.git\HEAD.lock" del /f /q "%CD%\.git\HEAD.lock" >nul 2>nul
if exist "%CD%\.git\refs\heads\main.lock" del /f /q "%CD%\.git\refs\heads\main.lock" >nul 2>nul
if exist "%CD%\.git\refs\remotes\origin\main.lock" del /f /q "%CD%\.git\refs\remotes\origin\main.lock" >nul 2>nul
if exist "%CD%\.git\config.lock" del /f /q "%CD%\.git\config.lock" >nul 2>nul

:: 5. Auto-recover from any stuck rebase or merge from earlier interruptions
:: Handle incomplete rebase
if exist ".gitebase-merge" (
    echo [!] Incomplete rebase detected. Aborting...
    git rebase --abort 2>nul
)
:: Handle incomplete rebase-apply
if exist ".gitebase-apply" (
    echo [!] Incomplete rebase-apply detected. Aborting...
    git rebase --abort 2>nul
)
:: Handle incomplete merge
if exist ".git\MERGE_HEAD" (
    echo [!] Incomplete merge detected. Aborting...
    git merge --abort 2>nul
)

:: 6. Detect current active branch
set "CURRENT_BRANCH="
for /f "delims=" %%i in ('git branch --show-current 2^>nul') do set "CURRENT_BRANCH=%%i"
if errorlevel 1 set "CURRENT_BRANCH="
if "%CURRENT_BRANCH%"=="" (
    for /f "delims=" %%i in ('git rev-parse --abbrev-ref HEAD 2^>nul') do set "CURRENT_BRANCH=%%i"
)
if /i "%CURRENT_BRANCH%"=="HEAD" set "CURRENT_BRANCH=main"
if "%CURRENT_BRANCH%"=="" set "CURRENT_BRANCH=main"

:: If detached HEAD, switch back to the target branch
git rev-parse --abbrev-ref HEAD 2>nul | findstr /i "^HEAD$" >nul
if errorlevel 1 (
    echo [i] On branch %CURRENT_BRANCH%.
) else (
    echo [i] HEAD was detached. Switching to %CURRENT_BRANCH%...
    git checkout %CURRENT_BRANCH% >nul 2>&1
)

echo [i] Repository    : %CD%
echo [i] Target Branch : %CURRENT_BRANCH%
echo.

:: 7. Fetch remote updates first (in case GitHub Actions bot added daily rates)
echo [1/4] Checking remote status (fetching origin/%CURRENT_BRANCH%)...
git fetch origin %CURRENT_BRANCH% >nul 2>&1

:: 8. Stage all modified and new files
echo [2/4] Staging all files (git add -A)...
git add -A

:: 9. Commit changes if any exist
echo [3/4] Checking for changes to commit...
git diff --staged --quiet
if !ERRORLEVEL! neq 0 (
    set "CUSTOM_MSG=%~1"
    if not "!CUSTOM_MSG!"=="" (
        set "COMMIT_MSG=!CUSTOM_MSG!"
    ) else (
        set "COMMIT_MSG=feat(update): automated 1-click push on %DATE% at %TIME%"
    )
    git commit -m "!COMMIT_MSG!"
    echo [OK] Changes committed successfully.
) else (
    echo [i] No new uncommitted changes detected.
)
echo.

:: 10. Push to GitHub
echo [4/4] Pushing to GitHub (origin/%CURRENT_BRANCH%)..
:: Check if branch is tracking remote
set "HAS_TRACKING=0"
git branch -vv 2>nul | findstr /i "%CURRENT_BRANCH%.*\[origin/%CURRENT_BRANCH%" >nul
if !ERRORLEVEL! equ 0 set "HAS_TRACKING=1"

if %HAS_TRACKING% equ 0 (
    echo [i] Setting upstream tracking for %CURRENT_BRANCH%...
    git push -u origin %CURRENT_BRANCH% >nul 2>&1
) else (
    git push origin %CURRENT_BRANCH% >nul 2>&1
)

if !ERRORLEVEL! equ 0 (
    goto :push_success
) else (
    echo.
    echo [!] Push failed - checking if remote has newer commits...
    echo [%TIME%] Push failed, checking remote >> "%OUTPUT_FILE%"
    :: Fetch and check if we need to pull first
    git fetch origin %CURRENT_BRANCH% >nul 2>&1
    git rev-list --count HEAD..origin/%CURRENT_BRANCH% >nul 2>&1
    if !ERRORLEVEL! equ 0 (
        set "REMOTE_AHEAD=0"
        for /f "delims=" %%i in ('git rev-list --count HEAD..origin/%CURRENT_BRANCH% 2^>nul') do set "REMOTE_AHEAD=%%i"
        if "%REMOTE_AHEAD%" gtr "0" (
            echo [!] Remote has %REMOTE_AHEAD% newer commit(s). Pulling first...
            echo [%TIME%] Pulling remote changes >> "%OUTPUT_FILE%"
            git pull --no-rebase origin %CURRENT_BRANCH% >nul 2>&1
            if !ERRORLEVEL! equ 0 (
                echo [i] Pulled remote changes. Pushing again...
                echo [%TIME%] Pushing after pull >> "%OUTPUT_FILE%"
                git push origin %CURRENT_BRANCH% >nul 2>&1
                if !ERRORLEVEL! equ 0 goto :push_success_synced
            )
        )
    )
    echo.
    echo ==============================================================
    echo  [ERROR] Push failed. Please check your internet or GitHub access.
    echo ==============================================================
    echo [%TIME%] Push failed completely >> "%OUTPUT_FILE%"
    goto :push_end
)

:push_success
echo.
echo ==============================================================
echo  [SUCCESS] Code successfully pushed to GitHub!
echo ==============================================================
echo Commit SHA :
git rev-parse --short HEAD
echo [%TIME%] Push success (no sync needed) >> "%OUTPUT_FILE%"
goto :push_end

:push_success_synced
echo.
echo ==============================================================
echo  [SUCCESS] Code successfully synced and pushed to GitHub!
echo ==============================================================
echo Commit SHA :
git rev-parse --short HEAD
echo [%TIME%] Push success after sync >> "%OUTPUT_FILE%"
goto :push_end

:push_end
echo.
echo ==============================================================
echo  Script complete. Press any key to close...
echo ==============================================================
echo [%TIME%] Script finished >> "%OUTPUT_FILE%"
pause >nul
echo.
endlocal
exit /b 0
