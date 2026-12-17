@echo off
setlocal enabledelayedexpansion
title Zyphuel GitHub Push - Running...

echo ==============================================================
echo          ZYPHUEL WEB - GITHUB PUSH SCRIPT
echo ==============================================================
echo.
echo Script is running...
echo.

:: Run the actual github.bat in the same window
call github.bat

echo.
echo ==============================================================
echo Script finished. Press any key to close this window...
echo ==============================================================
pause >nul
