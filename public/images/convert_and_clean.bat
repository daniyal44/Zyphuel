@echo off
rem ============================================================================
rem  convert_and_clean.bat
rem  Converts images (recursively) to WebP using Pillow while preserving each
rem  image's original name. If two images share the same name (or a .webp with
rem  that name already exists), nothing is overwritten - the extra image gets
rem  a unique suffix (e.g. name_1.webp, name_2.webp).
rem  Only successfully converted source images are deleted. Existing .webp,
rem  .bat, .py, and other non-image files are kept. Sub-folders are NOT deleted.
rem ============================================================================

setlocal DisableDelayedExpansion
chcp 65001 >nul
set "PYTHONUTF8=1"

set "TARGET_FOLDER=%~dp0"
if not exist "%TARGET_FOLDER%" (
    echo Target folder not found: "%TARGET_FOLDER%"
    pause
    exit /b 1
)

if not exist "%TARGET_FOLDER%convert_and_clean.py" (
    echo Script not found: "%TARGET_FOLDER%convert_and_clean.py"
    pause
    exit /b 1
)

cd /d "%TARGET_FOLDER%"

echo.
echo ======================== Converting to WebP ========================
echo.

where python >nul 2>nul
if not errorlevel 1 goto run_python

where py >nul 2>nul
if not errorlevel 1 goto run_py

echo Error: Python is not installed or not in PATH.
pause
exit /b 1

:run_python
python "%TARGET_FOLDER%convert_and_clean.py" "%TARGET_FOLDER%."
goto finish

:run_py
py "%TARGET_FOLDER%convert_and_clean.py" "%TARGET_FOLDER%."
goto finish

:finish
set "EXIT_CODE=%errorlevel%"
echo.
if %EXIT_CODE%==0 goto done_ok
echo ==================== Finished with errors (code %EXIT_CODE%) ====================
goto done_end

:done_ok
echo ========================  All done! ========================

:done_end
echo.
pause
exit /b %EXIT_CODE%
