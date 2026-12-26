@echo off
setlocal EnableExtensions
set "GIT_TERMINAL_PROMPT=0"
title Zyphuel Web Push to GitHub

:: Always work from the folder that contains this script.
cd /d "%~dp0"

set "OUTPUT_FILE=github_push.log"
set "REMOTE_NAME=origin"
set "TARGET_BRANCH=main"
set "DRY_RUN=0"
set "NO_PAUSE=0"
set "EXIT_CODE=0"
set "HAS_CHANGES=0"
set "REMOTE_AHEAD=0"
set "LOCAL_AHEAD=0"
set COMMIT_MSG=
set "REMOTE_BRANCH_EXISTS=0"

:: ---------------------------------------------------------------------------
:: Argument parsing.
::   github.bat                        -> auto commit message, commit + push
::   github.bat "fix: my message"      -> custom commit message (all words kept)
::   github.bat --dry-run              -> show what would happen, change nothing
::   github.bat --no-pause             -> do not wait for a keypress (automation)
::   github.bat --help                 -> usage
:: Flags can be mixed with the message in any order.
:: ---------------------------------------------------------------------------
:parse_args
if "%~1"=="" goto args_done
if /i "%~1"=="--dry-run" goto arg_dry_run
if /i "%~1"=="/dry-run" goto arg_dry_run
if /i "%~1"=="--no-pause" goto arg_no_pause
if /i "%~1"=="--help" goto usage
if /i "%~1"=="-h" goto usage
if defined COMMIT_MSG goto msg_append
set "COMMIT_MSG=%~1"
shift
goto parse_args

:arg_dry_run
set "DRY_RUN=1"
shift
goto parse_args

:arg_no_pause
set "NO_PAUSE=1"
shift
goto parse_args

:msg_append
set "COMMIT_MSG=%COMMIT_MSG% %~1"
shift
goto parse_args

:args_done

:: Default commit message when the caller did not supply one.
if not defined COMMIT_MSG set "COMMIT_MSG=feat(update): automated 1-click push on %DATE% at %TIME%"

echo ==============================================================
echo          ZYPHUEL WEB 1-CLICK PUSH TO GITHUB
echo ==============================================================
echo.
if "%DRY_RUN%"=="1" echo [MODE] Dry run - nothing will be committed, merged or pushed.
if "%NO_PAUSE%"=="0" echo [MODE] Interactive - waits for a key at the end.
if defined COMMIT_MSG echo [MSG]  %COMMIT_MSG%
echo.

call :log "Script started (dry-run=%DRY_RUN%, no-pause=%NO_PAUSE%, msg=%COMMIT_MSG%)"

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

:: The remote must exist before any fetch or push.
git remote get-url "%REMOTE_NAME%" >nul 2>nul
if errorlevel 1 (
    call :log "[ERROR] Remote '%REMOTE_NAME%' is not configured in this repository."
        call :log "[ERROR] Add it once with: git remote add %REMOTE_NAME% REPO_URL"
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
if exist "%CD%\.git\Rebase-merge" (
    call :log "[!] Incomplete rebase detected. Aborting it..."
    git rebase --abort >nul 2>&1
)
if exist "%CD%\.git\Rebase-apply" (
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
        call :log "[ERROR] Could not switch to %TARGET_BRANCH%. If your branch is named differently, for example master, rename it with: git branch -M %TARGET_BRANCH%"
        set "EXIT_CODE=1"
        goto :cleanup
    )
)
if /i not "%CURRENT_BRANCH%"=="%TARGET_BRANCH%" (
    call :log "[i] Current branch is %CURRENT_BRANCH%; switching to %TARGET_BRANCH%..."
    git switch "%TARGET_BRANCH%" >nul 2>&1
    if errorlevel 1 git checkout "%TARGET_BRANCH%" >nul 2>&1
    if errorlevel 1 (
        call :log "[ERROR] Could not switch to %TARGET_BRANCH%. If your branch is named differently, for example master, rename it with: git branch -M %TARGET_BRANCH%"
        set "EXIT_CODE=1"
        goto :cleanup
    )
)

call :log "[i] Repository : %CD%"
call :log "[i] Target     : %TARGET_BRANCH%"

:: Does the remote branch exist yet? If not, this is the first push and it must create it.
git ls-remote --exit-code --heads "%REMOTE_NAME%" "%TARGET_BRANCH%" >nul 2>nul
if not errorlevel 1 set "REMOTE_BRANCH_EXISTS=1"

:: Fetch first so the ahead/behind check is meaningful.
if "%REMOTE_BRANCH_EXISTS%"=="1" (
    call :log "[1/5] Fetching %REMOTE_NAME%/%TARGET_BRANCH%..."
    git fetch "%REMOTE_NAME%" "%TARGET_BRANCH%"
    if errorlevel 1 (
        call :log "[ERROR] Fetch failed. Check your network or GitHub access."
        set "EXIT_CODE=1"
        goto :cleanup
    )
) else (
    call :log "[i] Remote branch %TARGET_BRANCH% does not exist yet; it will be created on push."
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

if "%DRY_RUN%"=="1" (
    if "%HAS_CHANGES%"=="1" (
        call :log "[DRY RUN] Would commit the following changes:"
        git status --short
    ) else (
        call :log "[DRY RUN] Working tree is clean."
    )
)

if "%HAS_CHANGES%"=="1" (
    if "%DRY_RUN%"=="1" (
        call :log "[DRY RUN] Would commit with message: %COMMIT_MSG%"
    ) else (
        :: Fail early with a readable message instead of a raw git error when the
        :: developer has never configured an identity.
        set "GIT_EMAIL="
        for /f "usebackq delims=" %%e in (`git config user.email 2^>nul`) do set "GIT_EMAIL=%%e"
        if not defined GIT_EMAIL (
            call :log "[ERROR] Git identity is not configured (user.email is empty)."
            call :log "[ERROR] Set it once with: git config --global user.email \"you@example.com\""
            set "EXIT_CODE=1"
            goto :cleanup
        )
        call :log "[3/5] Committing: %COMMIT_MSG%"
        git commit -m "%COMMIT_MSG%"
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
if "%REMOTE_BRANCH_EXISTS%"=="1" (
    for /f "usebackq delims=" %%c in (`git rev-list --count HEAD.."%REMOTE_NAME%/%TARGET_BRANCH%" 2^>nul`) do set "REMOTE_AHEAD=%%c"
    for /f "usebackq delims=" %%c in (`git rev-list --count "%REMOTE_NAME%/%TARGET_BRANCH%"..HEAD 2^>nul`) do set "LOCAL_AHEAD=%%c"
)
if not defined REMOTE_AHEAD set "REMOTE_AHEAD=0"
if not defined LOCAL_AHEAD set "LOCAL_AHEAD=0"
call :log "[i] Local-only commits: %LOCAL_AHEAD% / remote-only commits: %REMOTE_AHEAD%."

if "%HAS_CHANGES%"=="0" if "%LOCAL_AHEAD%"=="0" (
    call :log "[i] Nothing to commit and no local commits to push. Already up to date."
    set "EXIT_CODE=0"
    goto :cleanup
)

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
if "%REMOTE_BRANCH_EXISTS%"=="1" (
    git push "%REMOTE_NAME%" "%TARGET_BRANCH%"
) else (
    git push --set-upstream "%REMOTE_NAME%" "%TARGET_BRANCH%"
)
if errorlevel 1 (
    call :log "[!] Push rejected. Checking whether the remote moved..."
    if "%REMOTE_BRANCH_EXISTS%"=="1" git fetch "%REMOTE_NAME%" "%TARGET_BRANCH%"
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
        if "%REMOTE_BRANCH_EXISTS%"=="1" (
            git push "%REMOTE_NAME%" "%TARGET_BRANCH%"
        ) else (
            git push --set-upstream "%REMOTE_NAME%" "%TARGET_BRANCH%"
        )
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
if defined COMMIT_MSG echo Message: %COMMIT_MSG%
goto :cleanup

:usage
echo.
echo Usage: github.bat [options] ["commit message"]
echo.
echo   (no options)      Stage everything, commit and push to origin/main
echo   "message"         Custom commit message (quote it if it has spaces)
echo   --dry-run         Show what would change without committing or pushing
echo   --no-pause        Do not wait for a keypress (use in scripts/CI)
echo   --help, -h        Show this help
echo.
goto :cleanup_end

:cleanup
echo.
call :log "Script finished with exit code %EXIT_CODE%."
echo.
if "%NO_PAUSE%"=="0" (
    echo ==============================================================
    echo  Script complete. Press any key to close...
    echo ==============================================================
    pause >nul
)
endlocal & exit /b %EXIT_CODE%

:cleanup_end
endlocal & exit /b 0

:log
echo %~1
if not "%DRY_RUN%"=="1" echo [%DATE% %TIME%] %~1 >> "%OUTPUT_FILE%"
exit /b 0