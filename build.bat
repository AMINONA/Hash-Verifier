@echo off
echo Cleaning old build...

timeout /t 1 >nul
if exist build rmdir /s /q build
if exist dist rmdir /s /q dist
if exist *.spec del *.spec

echo.
echo Building HashVerifier...

python -m PyInstaller --onefile --windowed --name "HashVerifierV1.1" --icon=assets/icon.ico --add-data "web;web" main.py

echo.
echo Build finished!
echo Cleaning /build...

timeout /t 1 >nul
if exist build rmdir /s /q build

echo.
echo /build cleaned!