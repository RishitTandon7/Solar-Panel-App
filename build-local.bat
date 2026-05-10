@echo off
REM SolarPulse Elite - QUICK LOCAL APK BUILD
REM No Expo Cloud - Builds on your machine

setlocal enabledelayedexpansion

echo.
echo ========================================
echo   SolarPulse Elite - LOCAL APK BUILD
echo ========================================
echo.
echo This will build APK without uploading to Expo cloud
echo.

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js not installed!
    echo Download: https://nodejs.org/
    pause
    exit /b 1
)

echo [1/4] Checking dependencies...
call npm install -g eas-cli >nul 2>nul

echo [2/4] Installing project dependencies...
call npm install

REM Check Android SDK
echo.
echo [3/4] Checking Android SDK...

if defined ANDROID_HOME (
    echo Android SDK found: %ANDROID_HOME%
    echo.
) else (
    echo WARNING: ANDROID_HOME not set!
    echo.
    echo You need to install Android SDK:
    echo 1. Download Android Studio: https://developer.android.com/studio
    echo 2. Install Android SDK in Android Studio
    echo 3. Set ANDROID_HOME environment variable:
    echo.
    echo    PowerShell:
    echo    [Environment]::SetEnvironmentVariable('ANDROID_HOME', 'C:\Users\%%USERNAME%%\AppData\Local\Android\sdk', 'User')
    echo.
    echo    Then restart this script
    echo.
    pause
    exit /b 1
)

echo.
echo [4/4] Building APK locally...
echo This may take 10-20 minutes
echo.

call eas build --platform android --local --wait

echo.
echo ========================================
echo   BUILD COMPLETE!
echo ========================================
echo.
echo Your APK is in: dist\
echo.
echo Next step - Install on device:
echo   1. Connect Android phone via USB
echo   2. Run: adb install dist\solarpulse-elite-preview.apk
echo   3. Or transfer APK file to phone manually
echo.
pause
