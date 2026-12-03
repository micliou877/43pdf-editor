@echo off
chcp 65001 >nul
setlocal
set "SRC=%~dp043pdf_acrobat.js"
set "DST_DIR=%APPDATA%\Adobe\Acrobat\Privileged\DC\JavaScripts"
set "OLD_FILE=%APPDATA%\Adobe\Acrobat\DC\JavaScripts\43pdf_acrobat.js"

if not exist "%SRC%" (
  echo [錯誤] 找不到 43pdf_acrobat.js，請確認與本安裝檔在同一個資料夾！
  pause
  exit /b 1
)

if exist "%OLD_FILE%" del /F /Q "%OLD_FILE%" >nul 2>nul
if not exist "%DST_DIR%" mkdir "%DST_DIR%"
copy /Y "%SRC%" "%DST_DIR%\43pdf_acrobat.js" >nul
if errorlevel 1 (
  echo [錯誤] 複製失敗，請確認 Acrobat 是否鎖定檔案或權限設定。
  pause
  exit /b 1
)

echo.
echo ============================================================
echo  43PDF Acrobat Pro DC 外掛已安裝完成！
echo  安裝路徑：%DST_DIR%\43pdf_acrobat.js
echo ============================================================
echo.
echo 請完全關閉並重新開啟 Adobe Acrobat Pro DC：
echo  1. 上方選單會出現：編輯 -^> 43PDF 工具
echo  2. 右側「增效工具（Add-on Tools）」會出現 43PDF 快捷按鈕
echo     （可右鍵釘選到最上方快速工具列！）
echo.
pause
