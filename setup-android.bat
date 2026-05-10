@echo off
REM Setup Android SDK for local builds
REM Run this first to configure your environment

echo.
echo ========================================
echo   Android SDK Setup Helper
echo ========================================
echo.

echo Checking current environment...
echo.

if defined ANDROID_HOME (
    echo [OK] ANDROID_HOME is set: %ANDROID_HOME%
) else (
    echo [WARNING] ANDROID_HOME is not set
    echo.
    echo Please find your Android SDK location:
    echo Typical locations:
    echo   - C:\Users\%USERNAME%\AppData\Local\Android\sdk
    echo   - C:\Android\sdk
    echo   - C:\Program Files\Android\sdk
    echo.
    set /p SDK_PATH="Enter Android SDK path: "
    
    echo.
    echo Setting ANDROID_HOME...
    setx ANDROID_HOME "!SDK_PATH!"
    set ANDROID_HOME=!SDK_PATH!
    
    echo Done! ANDROID_HOME set to: !SDK_PATH!
    echo.
)

if defined JAVA_HOME (
    echo [OK] JAVA_HOME is set: %JAVA_HOME%
) else (
    echo [WARNING] JAVA_HOME is not set (optional for EAS builds)
    echo.
    echo If you have Java installed, you can set it:
    echo   setx JAVA_HOME "C:\Program Files\Java\jdk-17"
    echo.
)

echo.
echo Verifying Android SDK...
adb version >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [OK] Android SDK tools found!
    adb version
) else (
    echo [WARNING] Android SDK tools not found in PATH
    echo You may need to add Android SDK tools to PATH:
    echo   setx PATH "%PATH%;%ANDROID_HOME%\tools;%ANDROID_HOME%\platform-tools"
)

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo You can now run: build-local.bat
echo.
pause
