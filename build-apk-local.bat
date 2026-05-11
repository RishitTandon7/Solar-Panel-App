@echo off
REM SolarPulse Elite APK Build Script - LOCAL BUILD (No Expo Cloud)
REM This script builds APK locally on your machine

echo.
echo ============================================
echo   SolarPulse Elite - LOCAL APK Build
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

echo [1/6] Checking Node.js...
node --version

echo.
echo [2/6] Installing EAS CLI...
call npm install -g eas-cli >nul 2>nul

echo.
echo [3/6] Installing project dependencies...
call npm install

echo.
echo ============================================
echo   Build Method Selection
echo ============================================
echo.
echo [1] EAS Local Build (Recommended)
echo     - Uses Expo's Android build system locally
echo     - Requires: Android SDK (easier to setup)
echo     - Time: 10-20 minutes
echo.
echo [2] React Native CLI (Advanced)
echo     - Direct native build
echo     - Requires: Android SDK + JDK + full setup
echo     - Time: 15-30 minutes
echo.
set /p BUILD_METHOD="Enter choice [1-2]: "

if "%BUILD_METHOD%"=="1" (
    echo.
    echo ============================================
    echo   EAS LOCAL BUILD
    echo ============================================
    echo.
    echo Checking Android SDK...
    
    REM Check for Android SDK
    if exist "%ANDROID_HOME%" (
        echo Android SDK found: %ANDROID_HOME%
    ) else (
        echo WARNING: Android SDK not found in ANDROID_HOME
        echo Please set ANDROID_HOME environment variable
        echo Example: setx ANDROID_HOME "C:\Users\%USERNAME%\AppData\Local\Android\sdk"
        echo.
    )
    
    echo.
    echo [4/6] Building with EAS Local...
    echo This will create APK locally without using Expo cloud
    echo.
    call eas build --platform android --local --wait
    
    echo.
    echo ============================================
    echo   BUILD COMPLETE!
    echo ============================================
    echo.
    echo APK Location: dist\
    echo.
    echo Next steps:
    echo   1. Find APK in dist\ folder
    echo   2. Transfer to Android device via USB
    echo   3. Install using: adb install solarpulse-elite.apk
    echo.
    
) else if "%BUILD_METHOD%"=="2" (
    echo.
    echo ============================================
    echo   REACT NATIVE CLI BUILD
    echo ============================================
    echo.
    echo Checking Android SDK setup...
    
    if exist "%ANDROID_HOME%" (
        echo Android SDK found: %ANDROID_HOME%
    ) else (
        echo ERROR: Android SDK not found!
        echo Please install Android SDK from:
        echo https://developer.android.com/studio
        echo.
        echo Then set ANDROID_HOME:
        echo setx ANDROID_HOME "C:\Users\%USERNAME%\AppData\Local\Android\sdk"
        pause
        exit /b 1
    )
    
    echo.
    echo [4/6] Installing dependencies...
    call npm install
    
    echo.
    echo [5/6] Building APK...
    cd android
    call gradlew assembleRelease
    cd ..
    
    echo.
    echo ============================================
    echo   BUILD COMPLETE!
    echo ============================================
    echo.
    echo APK Location: android\app\build\outputs\apk\release\
    echo.
    
) else (
    echo Invalid choice! Using EAS Local Build...
    call eas build --platform android --local --wait
)

echo.
pause
