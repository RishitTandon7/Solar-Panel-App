# Build APK - Complete Guide

## Option 1: Quick Build (Recommended - No Account Required)

### Using Local Android Build

If you have Android Studio installed:

```bash
# 1. Install Expo CLI
npm install -g expo-cli

# 2. Navigate to project
cd "solar pannel app"

# 3. Install dependencies
npm install

# 4. Build APK locally
eas build --platform android --local

# APK will be created in dist/ folder
```

---

## Option 2: Cloud Build (Using Expo EAS)

### Prerequisites
- Expo CLI installed: `npm install -g eas-cli`
- Expo account (free): https://expo.dev/signup

### Step-by-Step Build

#### Step 1: Install EAS CLI
```bash
npm install -g eas-cli
```

#### Step 2: Login to Expo
```bash
eas login
# You'll be prompted to enter credentials
# If you don't have an account, create one at https://expo.dev
```

#### Step 3: Configure Project (One-time setup)
```bash
cd "solar pannel app"
eas build:configure
# Select Android when prompted
```

#### Step 4: Build APK
```bash
# Development APK (for testing)
eas build --platform android --profile preview

# Or production APK (for release)
eas build --platform android --profile production
```

#### Step 5: Monitor Build
```bash
# View build status in terminal, or visit:
# https://expo.dev/projects/[your-project]/builds
```

#### Step 6: Download APK
- Once build completes, you'll get a download link
- Or download from Expo dashboard at https://expo.dev
- APK will be: `solarpulse-elite-preview.apk` (or production variant)

---

## Step 3: Install APK on Device

### Method A: Direct Installation
```bash
# If you have Android SDK tools installed
adb install path/to/solarpulse-elite-preview.apk
```

### Method B: Transfer & Install
1. Download APK to your computer
2. Transfer APK file to Android device (via email, file share, etc.)
3. Open file manager on device
4. Tap APK file to install
5. Grant permissions when prompted
6. App will appear on home screen

### Method C: Share Link
1. After build, copy the download link
2. Share link via email or messaging
3. Open link on Android device
4. Tap "Install"

---

## APK File Information

| Property | Value |
|----------|-------|
| App Name | SolarPulse Elite |
| Package ID | com.solarpulse.elite |
| Min Android | 11 (API 30) |
| Target Android | 34 (Latest) |
| APK Size | ~60-80 MB |
| Architectures | ARM64, ARMv7 |

---

## Troubleshooting

### "eas-cli not found"
```bash
npm install -g eas-cli
```

### "Build failed"
- Check internet connection
- Clear cache: `npm install && expo start -c`
- Verify app.json is valid: `eas build:configure`

### "APK won't install on device"
- Check Android version (needs 11+)
- Try older APK version
- Clear Play Store cache on device
- Uninstall previous version

### "Build stuck"
- Wait 5-10 minutes (cloud builds take time)
- Check status at https://expo.dev/projects
- Cancel and retry: `eas build --platform android --clear-cache`

---

## Managing Multiple Builds

### View All Builds
```bash
eas build:list
```

### Cancel Build
```bash
eas build:cancel [BUILD_ID]
```

### Delete Build Artifact
Go to https://expo.dev/projects and delete from dashboard

---

## Distribution Options

### Option A: Direct Distribution
- Share APK file directly
- Users install manually
- No app store review needed

### Option B: Google Play Store
- Requires Google Play account ($25 one-time)
- Create release with AAB (App Bundle)
- Build: `eas build --platform android --profile production`

### Option C: Private Enterprise
- Host APK on private server
- Distribute to employees/testers
- Manage updates manually

---

## Next Steps

1. **Immediate**: Run `eas build --platform android --profile preview`
2. **Monitor**: Watch build progress in terminal or web dashboard
3. **Download**: Get APK link when complete
4. **Test**: Install on Android device and test all features
5. **Configure**: Set backend IP in app settings

---

## Quick Command Reference

```bash
# One-time setup
npm install -g eas-cli
eas login
eas build:configure

# Build commands
eas build --platform android --profile preview    # Test APK
eas build --platform android --profile production # Release APK
eas build --platform android --local              # Local build

# Utilities
eas build:list                                     # View all builds
eas build:view [BUILD_ID]                          # View build details
eas build:cancel [BUILD_ID]                        # Cancel build

# APK Installation
adb install solarpulse-elite-preview.apk           # Install via ADB
```

---

**Build Time**: 5-15 minutes on cloud  
**APK Size**: 60-80 MB  
**Android Support**: 11+ (API 30+)

Ready to build? Start with: `eas login` then `eas build --platform android --profile preview`
