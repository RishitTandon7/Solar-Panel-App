# 🚀 Build APK Without Expo Cloud

**Yes! You can build locally without uploading to Expo's servers.**

---

## 🎯 Quick Summary

| Method | Setup Time | Build Time | Cloud? |
|--------|-----------|-----------|--------|
| **EAS Local** | 10 min | 10-20 min | ❌ No |
| **React Native** | 30 min | 15-30 min | ❌ No |
| **Expo Cloud** | 1 min | 5-15 min | ✅ Yes |

---

## ⚡ FASTEST: EAS Local Build (Recommended)

**Best for:** Most users, simple setup, no account needed

### Step 1: Setup (One-Time)

```bash
# 1a. Download Android SDK
# Go to: https://developer.android.com/studio
# Download "Android Studio" or "Command line tools only"
# Install it

# 1b. Set ANDROID_HOME environment variable
# PowerShell:
[Environment]::SetEnvironmentVariable(
    'ANDROID_HOME',
    'C:\Users\Rishit\AppData\Local\Android\sdk',
    'User'
)

# Restart PowerShell
# Verify:
echo $env:ANDROID_HOME
# Should output: C:\Users\Rishit\AppData\Local\Android\sdk
```

### Step 2: Build APK

```bash
# Navigate to project
cd "solar pannel app"

# Install EAS CLI
npm install -g eas-cli

# Build locally (no Expo cloud)
eas build --platform android --local --wait
```

### Step 3: Done!

APK will be in: `dist/solarpulse-elite-preview.apk`

```bash
# Install on device
adb install dist/solarpulse-elite-preview.apk
```

---

## 🎓 FULL CONTROL: React Native CLI

**Best for:** Advanced users, maximum control, custom modifications

### Requirements
- Android SDK ✅
- Java JDK 17+ ✅
- Gradle (comes with Android SDK) ✅

### Setup (30 minutes)

```bash
# 1. Install Java JDK
# Download: https://www.oracle.com/java/technologies/downloads/
# Or: choco install openjdk

# 2. Set JAVA_HOME
[Environment]::SetEnvironmentVariable(
    'JAVA_HOME',
    'C:\Program Files\Java\jdk-17',
    'User'
)

# 3. Set ANDROID_HOME (same as EAS)
[Environment]::SetEnvironmentVariable(
    'ANDROID_HOME',
    'C:\Users\Rishit\AppData\Local\Android\sdk',
    'User'
)

# 4. Restart PowerShell and verify
java -version
adb version
```

### Build (15-30 minutes)

```bash
# Navigate to project
cd "solar pannel app"

# Install dependencies
npm install

# Build APK
cd android
gradlew.bat assembleRelease
cd ..
```

APK location: `android/app/build/outputs/apk/release/app-release.apk`

---

## 🔧 Automated Setup

We've created helper scripts for you:

### 1. `setup-android.bat` (First Time Only)
```bash
# Double-click or run:
.\setup-android.bat

# This will:
# ✅ Check Android SDK
# ✅ Set ANDROID_HOME
# ✅ Verify tools
```

### 2. `build-local.bat` (Build APK)
```bash
# Double-click or run:
.\build-local.bat

# This will:
# ✅ Install dependencies
# ✅ Build APK locally
# ✅ Save to dist/ folder
```

---

## 📋 Installation Guide

### Option A: ADB (Command Line)
```bash
# Connect device via USB
adb devices
# Should list your device

# Install APK
adb install dist/solarpulse-elite-preview.apk
```

### Option B: Manual Transfer
1. Copy APK to phone via USB cable
2. Open file manager on phone
3. Find APK file
4. Tap to install
5. Grant permissions

### Option C: Email Yourself
1. Email APK to yourself
2. Open email on phone
3. Download APK
4. Tap to install

---

## 🆘 Common Issues

### "ANDROID_HOME not found"
```powershell
# Check if set correctly
echo $env:ANDROID_HOME

# If empty, set it:
[Environment]::SetEnvironmentVariable(
    'ANDROID_HOME',
    'C:\Users\Rishit\AppData\Local\Android\sdk',
    'User'
)

# Restart PowerShell
```

### "adb not found"
```bash
# Android SDK not installed properly
# Download from: https://developer.android.com/studio

# Or add to PATH:
setx PATH "%PATH%;C:\Users\Rishit\AppData\Local\Android\sdk\platform-tools"
```

### "Build fails - disk space"
- Requires ~10 GB for Android SDK + build
- Clean old builds: `gradle clean`

### "Build fails - Java not found"
```bash
# Install JDK: https://www.oracle.com/java/technologies/downloads/
# Set JAVA_HOME as shown above
```

### "APK won't install on device"
- Device needs Android 11+
- Uninstall previous version first
- Check file isn't corrupted: `du dist/solarpulse-elite-preview.apk`

---

## 🚀 Recommended Workflow

### First Time (Setup)
```bash
1. Run: .\setup-android.bat
2. Wait for setup
3. Restart PowerShell
```

### Every Build (After Setup)
```bash
1. Run: .\build-local.bat
2. Wait 10-20 minutes
3. APK is in dist/ folder
4. Install with adb or manual transfer
```

---

## 📊 Local Build Advantages

✅ **No cloud upload** - Keep APK private  
✅ **Faster for small changes** - Cache helps  
✅ **No account needed** - EAS local requires no login  
✅ **Full control** - See all build steps  
✅ **Offline capable** - Once dependencies cached  

---

## 📊 Local Build Trade-offs

⚠️ **Initial setup** - 10-30 minutes first time  
⚠️ **Disk space** - Needs ~10GB for SDK  
⚠️ **Build time** - Takes 10-20 minutes  
⚠️ **Maintenance** - Keep Android SDK updated  

---

## 🎯 My Recommendation

**Start with: EAS Local Build** (`build-local.bat`)

Why?
- Only 10 min setup
- Works perfectly
- No account needed
- Fast enough for testing
- Uses Expo's optimized build system

Only use React Native CLI if you need:
- Custom native code
- Advanced customization
- Maximum control

---

## 📚 Files Created

| File | Purpose |
|------|---------|
| `build-local.bat` | Simple EAS local build |
| `setup-android.bat` | Configure Android SDK |
| `BUILD_LOCAL.md` | Full documentation |
| `build-apk-local.bat` | Advanced build options |

---

## ✅ Quick Start (3 Steps)

```bash
# Step 1: Setup Android SDK (one time)
.\setup-android.bat

# Step 2: Build APK locally
.\build-local.bat

# Step 3: Install on device
adb install dist/solarpulse-elite-preview.apk
```

**That's it!** No Expo cloud needed. 🎉

---

**Build Completely Local** ✅  
**No Cloud Account Required** ✅  
**Complete Control Over APK** ✅

Ready? Run `.\build-local.bat` or read `BUILD_LOCAL.md` for detailed steps!
