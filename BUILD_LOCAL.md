# Build APK Locally (Without Expo Cloud)

## ✅ Option 1: EAS Local Build (RECOMMENDED)

**Best for:** Quick local builds, minimal setup  
**Build Time:** 10-20 minutes  
**Difficulty:** ⭐⭐ Medium  
**Requirements:** Android SDK only

### Prerequisites

#### Step 1: Install Android SDK
```bash
# Windows: Download Android Studio
https://developer.android.com/studio

# Or use standalone SDK (minimal)
https://developer.android.com/studio#downloads
# Download "Command line tools only"
```

#### Step 2: Set ANDROID_HOME Environment Variable

**Windows (PowerShell):**
```powershell
# Find your Android SDK location (usually):
# C:\Users\YourName\AppData\Local\Android\sdk

# Set environment variable
[Environment]::SetEnvironmentVariable(
    'ANDROID_HOME',
    'C:\Users\Rishit\AppData\Local\Android\sdk',
    'User'
)

# Refresh environment
$env:ANDROID_HOME = 'C:\Users\Rishit\AppData\Local\Android\sdk'

# Verify
echo $env:ANDROID_HOME
```

**Windows (Command Prompt):**
```cmd
setx ANDROID_HOME "C:\Users\Rishit\AppData\Local\Android\sdk"
# Restart Command Prompt after this
```

#### Step 3: Verify Setup
```bash
# Check if Android SDK is found
adb version

# Should output Android Debug Bridge version
# If not found, ANDROID_HOME is not set correctly
```

### Build Command

```bash
# Navigate to project
cd "solar pannel app"

# Install EAS CLI
npm install -g eas-cli

# Build locally (no cloud upload)
eas build --platform android --local --wait
```

### What Happens
1. ✅ Checks your Android SDK
2. ✅ Prepares build files
3. ✅ Compiles React Native code
4. ✅ Creates APK locally
5. ✅ Saves to `dist/` folder

### APK Location
```
solar pannel app/dist/solarpulse-elite-preview.apk
```

### Install on Device
```bash
# Connect Android device via USB

# Install APK
adb install dist/solarpulse-elite-preview.apk

# Or manually transfer and install
```

---

## ⚙️ Option 2: React Native CLI (Advanced)

**Best for:** Full control, custom native modules  
**Build Time:** 15-30 minutes  
**Difficulty:** ⭐⭐⭐ Hard  
**Requirements:** Android SDK + JDK + Gradle

### Prerequisites

#### Step 1: Install Java JDK
```bash
# Download JDK 17 or later
https://www.oracle.com/java/technologies/downloads/

# Or use OpenJDK
choco install openjdk
```

#### Step 2: Set JAVA_HOME
```powershell
# Find Java installation (usually):
# C:\Program Files\Java\jdk-17

[Environment]::SetEnvironmentVariable(
    'JAVA_HOME',
    'C:\Program Files\Java\jdk-17',
    'User'
)

# Verify
java -version
```

#### Step 3: Install Android SDK & Tools
```bash
# Use Android Studio SDK Manager
# Or command line:
sdkmanager "platforms;android-34"
sdkmanager "build-tools;34.0.0"
sdkmanager "ndk;26.1.10909125"
```

#### Step 4: Set Environment Variables
```powershell
# Set ANDROID_HOME
[Environment]::SetEnvironmentVariable(
    'ANDROID_HOME',
    'C:\Users\Rishit\AppData\Local\Android\sdk',
    'User'
)

# Set JAVA_HOME
[Environment]::SetEnvironmentVariable(
    'JAVA_HOME',
    'C:\Program Files\Java\jdk-17',
    'User'
)

# Refresh environment
$env:ANDROID_HOME = 'C:\Users\Rishit\AppData\Local\Android\sdk'
$env:JAVA_HOME = 'C:\Program Files\Java\jdk-17'
```

#### Step 5: Verify Setup
```bash
# Check Java
java -version

# Check Android SDK
adb version

# Check Gradle
gradle --version
```

### Build Steps

```bash
# Navigate to project
cd "solar pannel app"

# Install dependencies
npm install

# Navigate to Android folder
cd android

# Make Gradle executable
chmod +x ./gradlew  # (Unix/Mac)

# Build APK
./gradlew assembleRelease  # (Mac/Linux)
gradlew.bat assembleRelease  # (Windows)

# Navigate back
cd ..
```

### APK Location
```
solar pannel app/android/app/build/outputs/apk/release/app-release.apk
```

### Issues & Fixes

```bash
# If build fails: "SDK location not found"
cd android
./gradlew --project-dir .
# Create local.properties if needed:
# echo sdk.dir=C:\\Users\\Rishit\\AppData\\Local\\Android\\sdk > local.properties

# If build fails: "Java not found"
# Make sure JAVA_HOME is set correctly

# If build fails: "gradle wrapper not executable"
chmod +x ./gradlew

# Clean and rebuild
./gradlew clean
./gradlew assembleRelease
```

---

## 📊 Comparison

| Feature | EAS Local | React Native CLI |
|---------|-----------|------------------|
| Setup Time | 5 min | 30 min |
| Build Time | 10-20 min | 15-30 min |
| Difficulty | ⭐⭐ | ⭐⭐⭐ |
| Cloud Needed | No | No |
| Control | Medium | High |
| Dependencies | Android SDK | SDK + JDK |
| Best For | Quick builds | Custom setup |

**Recommendation:** Start with **EAS Local Build** ⬆️

---

## 🚀 Quick Start (EAS Local)

```bash
# 1. Setup Android SDK (one-time)
# - Download Android Studio or SDK tools
# - Set ANDROID_HOME environment variable

# 2. Build
cd "solar pannel app"
npm install -g eas-cli
eas build --platform android --local --wait

# 3. Install
adb install dist/solarpulse-elite-preview.apk

# Done! ✅
```

---

## 🔍 Troubleshooting

### "Android SDK not found"
```bash
# Set ANDROID_HOME correctly
setx ANDROID_HOME "C:\Users\Rishit\AppData\Local\Android\sdk"

# Restart terminal and verify
echo %ANDROID_HOME%
```

### "Java not found"
```bash
# Install JDK 17+
# https://www.oracle.com/java/technologies/downloads/

# Set JAVA_HOME
setx JAVA_HOME "C:\Program Files\Java\jdk-17"
```

### "Build takes too long"
- First build is slower (compilation)
- Subsequent builds are faster (cached)
- Consider increasing RAM in Gradle settings

### "APK installation fails"
```bash
# Ensure device is connected
adb devices

# Clear previous install
adb uninstall com.solarpulse.elite

# Reinstall
adb install dist/solarpulse-elite-preview.apk
```

### "Port already in use"
```bash
# Kill existing process
lsof -i :8081  # (Mac/Linux)
netstat -ano | findstr :8081  # (Windows)

# Then kill the process
kill -9 [PID]  # (Mac/Linux)
taskkill /PID [PID] /F  # (Windows)
```

---

## 📱 ADB Commands

```bash
# List connected devices
adb devices

# Install APK
adb install path/to/apk

# Uninstall app
adb uninstall com.solarpulse.elite

# View device logs
adb logcat

# Push file to device
adb push file.txt /sdcard/

# Pull file from device
adb pull /sdcard/file.txt
```

---

## 💾 Environment Variables Cheat Sheet

### Windows PowerShell
```powershell
# View current
$env:ANDROID_HOME
$env:JAVA_HOME

# Set temporarily
$env:ANDROID_HOME = "C:\path\to\sdk"

# Set permanently
[Environment]::SetEnvironmentVariable('ANDROID_HOME', 'C:\path\to\sdk', 'User')
```

### Windows Command Prompt
```cmd
# View current
echo %ANDROID_HOME%

# Set permanently
setx ANDROID_HOME "C:\path\to\sdk"
```

---

## 🎯 Recommended Setup

1. **EAS Local Build** (90% of cases)
   - Easiest setup
   - Good performance
   - Perfect for testing and distribution

2. **React Native CLI** (10% of cases)
   - Need custom native modules
   - Want maximum control
   - Advanced configurations

---

## 📚 Resources

- Android SDK: https://developer.android.com/studio
- Java JDK: https://www.oracle.com/java/technologies/downloads/
- EAS Documentation: https://docs.expo.dev/build/setup/
- React Native: https://reactnative.dev/docs/environment-setup

---

**No Expo Cloud Account Needed** ✅  
**Build Completely Local** ✅  
**Full Control Over APK** ✅

Ready to build locally? Start with **EAS Local Build** or run `build-apk-local.bat`! 🚀
