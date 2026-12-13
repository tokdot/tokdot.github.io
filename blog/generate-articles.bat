@echo off
setlocal

powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0generate-articles.ps1"
if errorlevel 1 goto failed

echo.
echo Article list generated successfully.
echo Heading markers: # major, ## medium, ### small. Separate headings with blank lines.
pause
exit /b 0

:failed
echo.
echo Article list generation failed. See the error above.
pause
exit /b 1
