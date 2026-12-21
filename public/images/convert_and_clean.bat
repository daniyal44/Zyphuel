@echo off
rem ============================================================================
rem  convert_and_clean.bat
rem  Converts images in the folder where this .bat lives to WebP using Pillow,
rem  then deletes all files that are not .webp (keeps the .bat itself) and
rem  removes now-empty sub-folders.
rem ============================================================================

setlocal enabledelayedexpansion

rem Folder containing this .bat file (with trailing backslash)
set "TARGET_FOLDER=%~dp0"
if not exist "%TARGET_FOLDER%" (
    echo Target folder not found: %TARGET_FOLDER%
    pause
    exit /b
)
cd "%TARGET_FOLDER%"

rem Python needs the path without trailing backslash
set "PY_FOLDER=%TARGET_FOLDER:~0,-1%"

echo.
echo ======================== 1. Converting to WebP ========================
echo.

python -c "import os,sys; from PIL import Image; [Image.open(os.path.join(sys.argv[1],f)).save(os.path.splitext(os.path.join(sys.argv[1],f))[0]+'.webp','WEBP') for f in os.listdir(sys.argv[1]) if os.path.splitext(f)[1].lower() in {'.jpg','.jpeg','.png','.bmp','.tiff','.tif'} and os.path.isfile(os.path.join(sys.argv[1],f))]" "%PY_FOLDER%"

echo Python done

echo.
echo ====================== 2. Cleaning non-WebP files ======================
echo.

rem Delete every file that is NOT .webp and NOT .bat
for %%F in ("%TARGET_FOLDER%*") do (
    set "EXT=%%~xF"
    if /i not "!EXT!"==".webp" (
        if /i not "!EXT!"==".bat" (
            echo Deleting: %%F
            del /f /q "%%F"
        )
    )
)

echo.
echo Removing empty sub-folders...
for /d /r "%TARGET_FOLDER%" %%d in (*) do (
    if /i not "%%~d"=="%TARGET_FOLDER%" (
        rmdir /s /q "%%d" 2>nul
        if !errorlevel! equ 0 echo Removed empty: %%d
    )
)

echo.
echo ========================  All done! ========================
echo  • All supported images converted to .webp.
echo  • Non-webp files and empty folders deleted.
echo.
pause