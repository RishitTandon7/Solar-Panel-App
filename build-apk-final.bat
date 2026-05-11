@echo off
setlocal enabledelayedexpansion

set "JAVA_HOME=C:\Java\jdk-21"
set "PATH=!JAVA_HOME!\bin;!PATH!"

echo JAVA_HOME: %JAVA_HOME%
echo Testing Java...
"%JAVA_HOME%\bin\java.exe" -version

echo.
echo Building APK...
cd /d "C:\Users\Rishit\Desktop\solar pannel app\android"
call gradlew.bat assembleRelease

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo SUCCESS! APK BUILD COMPLETE
    echo ========================================
    echo.
    echo APK Location:
    echo   app\build\outputs\apk\release\app-release.apk
    echo.
) else (
    echo Build failed with error code: %ERRORLEVEL%
)

pause
