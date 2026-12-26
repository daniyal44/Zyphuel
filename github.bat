@echo off
setlocal EnableExtensions EnableDelayedExpansion
set "GIT_TERMINAL_PROMPT=0"
title Zyphuel Web Push to GitHub

:: Always work from the folder that contains this script.
cd /d "%~dp0"

set "OUTPUT_FILE=github_push_log.txt"
set "REMOTE_NAME=origin"
set "TARGET_BRANCH=main"
set "DRY_RUN=0"
if /i "%~1"=="--dry-run" set "DRY_RUN=1"
if /i "%~1"=="/dry-run" set "DRY_RUN=1"

set "EXIT_CODE=0"
set "HAS_CHANGES=0"
set "REMOTE_AHEAD=0"
set "LOCAL_AHEAD=0"

echo ==============================================================
echo          ZYPHUEL WEB 1-CLICK PUSH TO GITHUB
echo ==============================================================
echo.

call :log "Script started (dry-run=%DRY_RUN%)"

where git >nul 2>nul
if errorlevel 1 (
    call :log "[ERROR] Git is not installed or not in PATH."
    set "EXIT_CODE=1"
    goto :cleanup
)

git rev-parse --is-inside-work-tree >nul 2>nul
if errorlevel 1 (
    call :log "[ERROR] Current folder is not a Git repository."
    set "EXIT_CODE=1"
    goto :cleanup
)

:: Lock files are checked below. They are never deleted while another operation may use them.
if exist "%CD%\.git\index.lock" (
    call :log "[ERROR] .git\index.lock exists. Remove it only if no Git operation is running."
    set "EXIT_CODE=1"
    goto :cleanup
)
if exist "%CD%\.git\HEAD.lock" (
    call :log "[ERROR] .git\HEAD.lock exists. Resolve it before pushing."
    set "EXIT_CODE=1"
    goto :cleanup
)

:: Recover from an interrupted rebase/merge only when it is safe to abort.
if exist "%CD%\.git\rebase-merge" (
    call :log "[!] Incomplete rebase detected. Aborting it..."
    git rebase --abort >nul 2>&1
)
if exist "%CD%\.git\rebase-apply" (
    call :log "[!] Incomplete rebase-apply detected. Aborting it..."
    git rebase --abort >nul 2>&1
)
if exist "%CD%\.git\MERGE_HEAD" (
    call :log "[!] Incomplete merge detected. Aborting it..."
    git merge --abort >nul 2>&1
)

:: The requested target is main. Switch safely when needed.
for /f "usebackq delims=" %%b in (`git symbolic-ref --short -q HEAD`) do set "CURRENT_BRANCH=%%b"
if not defined CURRENT_BRANCH set "CURRENT_BRANCH=HEAD"
if /i "%CURRENT_BRANCH%"=="HEAD" (
    call :log "[i] HEAD is detached; switching to %TARGET_BRANCH%..."
    git switch "%TARGET_BRANCH%" >nul 2>&1
    if errorlevel 1 git checkout "%TARGET_BRANCH%" >nul 2>&1
    if errorlevel 1 (
        call :log "[ERROR] Could not switch to %TARGET_BRANCH%. Commit or stash your work first."
        set "EXIT_CODE=1"
        goto :cleanup
    )
)
if /i not "%CURRENT_BRANCH%"=="%TARGET_BRANCH%" (
    call :log "[i] Current branch is %CURRENT_BRANCH%; switching to %TARGET_BRANCH%..."
    git switch "%TARGET_BRANCH%" >nul 2>&1
    if errorlevel 1 git checkout "%TARGET_BRANCH%" >nul 2>&1
    if errorlevel 1 (
        call :log "[ERROR] Could not switch to %TARGET_BRANCH%. Commit or stash your work first."
        set "EXIT_CODE=1"
        goto :cleanup
    )
)

call :log "[i] Repository : %CD%"
call :log "[i] Target     : %TARGET_BRANCH%"

:: Fetch first so the ahead/behind check is meaningful.
call :log "[1/5] Fetching %REMOTE_NAME%/%TARGET_BRANCH%..."
git fetch "%REMOTE_NAME%" "%TARGET_BRANCH%"
if errorlevel 1 (
    call :log "[ERROR] Fetch failed. Check your network or GitHub access."
    set "EXIT_CODE=1"
    goto :cleanup
)

:: Stage changes (skip staging entirely in dry-run mode).
call :log "[2/5] Checking working tree..."
if "%DRY_RUN%"=="1" (
    git diff --quiet || set "HAS_CHANGES=1"
    git diff --cached --quiet || set "HAS_CHANGES=1"
    set "UNTRACKED="
        for /f "usebackq delims=" %%u in (`git ls-files --others --exclude-standard`) do (
            if /i not "%%u"=="nul" set "UNTRACKED=1"
        )
        if defined UNTRACKED set "HAS_CHANGES=1"
) else (
    :: Stage tracked modifications/deletions first, then add untracked files
    :: individually. This avoids git add -A failing on Windows reserved-name
    :: artifacts such as a stray "nul" file.
    git add -u
    if errorlevel 1 (
        call :log "[ERROR] Staging tracked changes failed. Check file permissions."
        set "EXIT_CODE=1"
        goto :cleanup
    )
    for /f "usebackq delims=" %%f in (`git ls-files --others --exclude-standard`) do (
            if /i not "%%f"=="nul" (
                git add -- "%%f"
                if errorlevel 1 (
                    call :log "[ERROR] Could not stage untracked file: %%f"
                    set "EXIT_CODE=1"
                    goto :cleanup
                )
            )
        )
        git diff --staged --quiet || set "HAS_CHANGES=1"
)

if "%HAS_CHANGES%"=="1" (
    if "%DRY_RUN%"=="1" (
        call :log "[DRY RUN] Would commit working-tree changes."
    ) else (
        set "COMMIT_MSG=feat(update): automated 1-click push on %DATE% at %TIME%"
                set "CUSTOM_MSG=%~1"
                if /i "!CUSTOM_MSG!"=="--dry-run" set "CUSTOM_MSG="
                if /i "!CUSTOM_MSG!"=="/dry-run" set "CUSTOM_MSG="
                if defined CUSTOM_MSG set "COMMIT_MSG=!CUSTOM_MSG!"
                call :log "[3/5] Committing: !COMMIT_MSG!"
                git commit -m "!COMMIT_MSG!"
        if errorlevel 1 (
            call :log "[ERROR] Commit failed. Check git config user.name/user.email and any merge state."
            set "EXIT_CODE=1"
            goto :cleanup
        )
    )
) else (
    call :log "[i] No new changes to commit."
)

:: Compare local and remote before deciding whether a merge is required.
for /f "usebackq delims=" %%c in (`git rev-list --count HEAD.."%REMOTE_NAME%/%TARGET_BRANCH%" 2^>nul`) do set "REMOTE_AHEAD=%%c"
for /f "usebackq delims=" %%c in (`git rev-list --count "%REMOTE_NAME%/%TARGET_BRANCH%"..HEAD 2^>nul`) do set "LOCAL_AHEAD=%%c"
if not defined REMOTE_AHEAD set "REMOTE_AHEAD=0"
if not defined LOCAL_AHEAD set "LOCAL_AHEAD=0"
call :log "[i] Local-only commits: %LOCAL_AHEAD% / remote-only commits: %REMOTE_AHEAD%."

if "%REMOTE_AHEAD%" gtr "0" (
    call :log "[i] Remote is %REMOTE_AHEAD% commit(s) ahead; integrating before push..."
    if "%DRY_RUN%"=="1" (
        call :log "[DRY RUN] Would merge %REMOTE_NAME%/%TARGET_BRANCH% into %TARGET_BRANCH%."
    ) else (
        git merge --no-edit "%REMOTE_NAME%/%TARGET_BRANCH%"
        if errorlevel 1 (
            call :log "[ERROR] Merge failed. Resolve the conflicts, then run the script again."
            git merge --abort >nul 2>&1
            set "EXIT_CODE=1"
            goto :cleanup
        )
    )
) else (
    call :log "[i] No remote commits to merge."
)

if "%DRY_RUN%"=="1" (
    call :log "[DRY RUN] Would push %TARGET_BRANCH% to %REMOTE_NAME%/%TARGET_BRANCH%."
    set "EXIT_CODE=0"
    goto :cleanup
)

call :log "[4/5] Pushing %TARGET_BRANCH%..."
git push "%REMOTE_NAME%" "%TARGET_BRANCH%"
if errorlevel 1 (
    call :log "[!] Push rejected. Checking whether the remote moved..."
    git fetch "%REMOTE_NAME%" "%TARGET_BRANCH%"
    for /f "usebackq delims=" %%c in (`git rev-list --count HEAD.."%REMOTE_NAME%/%TARGET_BRANCH%" 2^>nul`) do set "REMOTE_AHEAD=%%c"
    if not defined REMOTE_AHEAD set "REMOTE_AHEAD=0"
    if "%REMOTE_AHEAD%" gtr "0" (
        call :log "[i] Remote moved; merging and retrying once..."
        git merge --no-edit "%REMOTE_NAME%/%TARGET_BRANCH%"
        if errorlevel 1 (
            call :log "[ERROR] Merge during push retry failed. Resolve conflicts manually."
            git merge --abort >nul 2>&1
            set "EXIT_CODE=1"
            goto :cleanup
        )
        git push "%REMOTE_NAME%" "%TARGET_BRANCH%"
        if errorlevel 1 (
            call :log "[ERROR] Push still failed after retry. Check permissions, protected-branch rules and network."
            set "EXIT_CODE=1"
            goto :cleanup
        )
    ) else (
        call :log "[ERROR] Push failed for another reason (authentication, protected branch, or remote rejection)."
        set "EXIT_CODE=1"
        goto :cleanup
    )
)

:push_success
for /f "usebackq delims=" %%s in (`git rev-parse --short HEAD`) do set "SHORT_SHA=%%s"
call :log "[SUCCESS] Pushed to %REMOTE_NAME%/%TARGET_BRANCH% at %SHORT_SHA%"
echo.
echo ==============================================================
echo  [SUCCESS] Code successfully pushed to GitHub!
echo ==============================================================
echo Branch : %TARGET_BRANCH%
echo Commit : %SHORT_SHA%
goto :cleanup

:cleanup
echo.
call :log "Script finished with exit code %EXIT_CODE%."
echo.
echo ==============================================================
echo  Script complete. Press any key to close...
echo ==============================================================
pause >nul
endlocal & exit /b %EXIT_CODE%

:log
echo %~1
if not "%DRY_RUN%"=="1" echo [%DATE% %TIME%] %~1 >> "%OUTPUT_FILE%"
exit /b 0
