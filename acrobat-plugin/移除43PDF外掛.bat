@echo off
chcp 65001 >nul
setlocal
set "TARGET1=%APPDATA%\Adobe\Acrobat\Privileged\DC\JavaScripts\43pdf_acrobat.js"
set "TARGET2=%APPDATA%\Adobe\Acrobat\DC\JavaScripts\43pdf_acrobat.js"
set "REMOVED=0"

if exist "%TARGET1%" (
  del /F /Q "%TARGET1%"
  set "REMOVED=1"
)
if exist "%TARGET2%" (
  del /F /Q "%TARGET2%"
  set "REMOVED=1"
)

if "%REMOVED%"=="1" (
  echo 已成功移除 43PDF Acrobat 外掛，重新開啟 Acrobat Pro DC 後即生效。
) else (
  echo 找不到已安裝的 43PDF 外掛（%TARGET1%）。
)
echo.
pause
