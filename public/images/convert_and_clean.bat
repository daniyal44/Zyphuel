@echo off
rem ============================================================================
rem  convert_and_clean.bat
rem  Converts images (recursively) to WebP using Pillow, then deletes all files
rem  that are not .webp (keeps .bat and .py). Sub-folders are NOT deleted.
rem
rem  Permanent fix: ALL logic runs in convert_and_clean.py (no fragile cmd
rem  for/r loops). Handles spaces, unicode, and special characters.
rem ============================================================================

setlocal

set "TARGET_FOLDER=%~dp0"
if not exist "%TARGET_FOLDER%" (
    echo Target folder not found: %TARGET_FOLDER%
    pause
    exit /b
)

cd /d "%TARGET_FOLDER%"

echo.
echo ======================== Converting to WebP ========================
echo.

python "%~dp0convert_and_clean.py" "%TARGET_FOLDER%"

echo.
echo ========================  All done! ========================
echo.
pause