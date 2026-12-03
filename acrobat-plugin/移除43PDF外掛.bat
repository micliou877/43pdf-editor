@echo off
chcp 65001 >nul
setlocal
set "TARGET=%APPDATA%\Adobe\Acrobat\DC\JavaScripts\43pdf_acrobat.js"

if exist "%TARGET%" (
  del /F /Q "%TARGET%"
  echo 已成功移除 43PDF Acrobat 外掛，重新開啟 Acrobat Pro DC 後即生效。
) else (
  echo 找不到已安裝的 43PDF 外掛（%TARGET%）。
)
echo.
pause
