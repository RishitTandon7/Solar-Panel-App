@echo off
REM SolarPulse Elite APK Build Script
REM This script automates the APK build process

echo.
echo ============================================
echo   SolarPulse Elite - APK Build Script
echo ============================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo [1/5] Checking EAS CLI...
where eas >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [2/5] Installing EAS CLI globally...
    call npm install -g eas-cli
) else (
    echo [1/5] EAS CLI found!
)

echo.
echo [2/5] Installing project dependencies...
call npm install

echo.
echo [3/5] Checking Expo login status...
call eas whoami >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [3/5] Please login to Expo...
    echo Visit: https://expo.dev/signup if you need an account
    call eas login
) else (
    echo [3/5] Already logged in!
)

echo.
echo ============================================
echo   Build Type Selection
echo ============================================
echo.
echo [1] Preview (Testing) - Faster build
echo [2] Production (Release) - Optimized
echo.
set /p BUILD_TYPE="Enter choice [1-2]: "

if "%BUILD_TYPE%"=="1" (
    echo.
    echo [4/5] Building PREVIEW APK...
    call npm run build:apk:preview
) else if "%BUILD_TYPE%"=="2" (
    echo.
    echo [4/5] Building PRODUCTION APK...
    call npm run build:apk:production
) else (
    echo Invalid choice! Using preview...
    call npm run build:apk:preview
)

echo.
echo ============================================
echo   Build Complete!
echo ============================================
echo.
echo [5/5] Download your APK:
echo   1. Open: https://expo.dev/builds
echo   2. Find your build and download
echo   3. Transfer APK to Android device
echo   4. Tap to install
echo.
echo APK Details:
echo   - Min Android: 11 (API 30)
echo   - Size: ~60-80 MB
echo   - Package: com.solarpulse.elite
echo.
pause
