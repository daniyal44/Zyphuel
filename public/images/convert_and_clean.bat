@echo off
rem ============================================================================
rem  convert_and_clean.bat
rem  Converts images (recursively, in this folder and all sub-folders) to WebP
rem  using Pillow, then deletes all files that are not .webp (keeps the .bat
rem  itself). Sub-folders are NOT deleted.
rem ============================================================================

setlocal enabledelayedexpansion

rem Folder containing this .bat file
set "TARGET_FOLDER=%~dp0"
if not exist "%TARGET_FOLDER%" (
    echo Target folder not found: %TARGET_FOLDER%
    pause
    exit /b
)
cd /d "%TARGET_FOLDER%"

rem Python needs the path without trailing backslash
set "PY_FOLDER=%TARGET_FOLDER:~0,-1%"

echo.
echo ======================== 1. Converting to WebP ========================
echo.

(
echo import os, sys
echo from PIL import Image
echo def conv(root):
echo     for dp, _, fs in os.walk(root):
echo         for f in fs:
echo             e = os.path.splitext(f)[1].lower()
echo             if e in {'.jpg','.jpeg','.png','.bmp','.tiff','.tif'}:
echo                 p = os.path.join(dp, f)
echo                 try:
echo                     with Image.open(p) as im:
echo                         if im.mode in ('RGBA','LA') or (im.mode == 'P' and 'transparency' in im.info):
echo                             im = im.convert('RGBA')
echo                         else:
echo                             im = im.convert('RGB')
echo                         im.save(os.path.splitext(p)[0] + '.webp', 'WEBP', quality=85)
echo                     os.remove(p)
echo                     print('Converted:', p)
echo                 except Exception as ex:
echo                     print('ERR', p, ex)
echo conv(sys.argv[1])
) | python - "%PY_FOLDER%"

echo Python done

echo.
echo ====================== 2. Cleaning non-WebP files ======================
echo.

rem Delete every file (recursively) that is NOT .webp and NOT .bat
for /r "%TARGET_FOLDER%" %%F in (*) do (
    set "EXT=%%~xF"
    if /i not "!EXT!"==".webp" (
        if /i not "!EXT!"==".bat" (
            echo Deleting: %%F
            del /f /q "%%F"
        )
    )
)

echo.
echo ========================  All done! ========================
echo  * All supported images converted to .webp (sub-folders kept).
echo  * Non-webp files deleted.
echo.
pause
