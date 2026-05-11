# 🚀 APK Export - Step-by-Step Instructions

## Prerequisites
- Node.js 18+ installed
- Internet connection
- ~30 minutes for first build
- Free Expo account (optional, can use `--local` for local builds)

---

## ⚡ Quick Build (5 minutes)

### For Testing (No Account Needed)

```bash
# 1. Open PowerShell in project folder
cd "solar pannel app"

# 2. Install/update EAS CLI
npm install -g eas-cli

# 3. Build APK (local build, requires Android SDK)
eas build --platform android --local
```

❌ **Problem?** Android SDK not installed? Use Cloud Build instead ↓

---

## ☁️ Cloud Build (Recommended - Easiest)

### Step 1: Create Free Expo Account
Go to: https://expo.dev/signup (takes 2 minutes)

### Step 2: Login & Initialize

```bash
# Open PowerShell in: c:\Users\Rishit\Desktop\solar pannel app

# Install EAS CLI globally
npm install -g eas-cli

# Login to your Expo account
eas login
# Enter your email and password

# Configure project for builds
eas build:configure
# Select "Android" when prompted
```

### Step 3: Build APK

```bash
# Build for testing (development APK)
npm run build:apk:preview

# OR build for release (production APK)
npm run build:apk:production

# Monitor the build
# Terminal will show progress
# Or visit: https://expo.dev/builds
```

### Step 4: Download APK

Once build completes (5-15 minutes):
- ✅ Click download link in terminal
- ✅ Or go to https://expo.dev/projects and download
- ✅ APK file will be: `solarpulse-elite-preview.apk`

---

## 📱 Install on Android Device

### Option A: ADB (Android Debug Bridge)
```bash
# Connect Android device via USB
# Enable USB Debugging on device

# Install APK
adb install solarpulse-elite-preview.apk

# App will appear on home screen
```

### Option B: Direct Transfer
1. Copy `solarpulse-elite-preview.apk` to Android device
2. Open file manager on device
3. Find APK file
4. Tap to install
5. Grant permissions

### Option C: Email/Share
1. Go to Expo build dashboard
2. Right-click download link → Copy
3. Share link via email/messaging
4. Open link on Android device
5. Tap Install

---

## 🔧 Troubleshooting

### Issue: "Command not found: eas"
```bash
npm install -g eas-cli
# Then try again
```

### Issue: "Not logged in"
```bash
eas login
# Create account at https://expo.dev if needed
```

### Issue: "Build failed"
```bash
# Clear cache and retry
npm install
npm run build:apk:preview
```

### Issue: "APK won't install"
- ✅ Ensure Android 11+ on device
- ✅ Uninstall previous version first
- ✅ Check 'Unknown Sources' is enabled
- ✅ Try a different APK

---

## 📊 Build Profiles

### Preview (Testing) ⚡
```bash
npm run build:apk:preview
```
- Faster build
- Includes debug info
- Good for testing

### Production (Release) 🚀
```bash
npm run build:apk:production
```
- Optimized
- Smaller size
- For app store/release

---

## 📦 APK Details

```
App Name:        SolarPulse Elite
Package ID:      com.solarpulse.elite
Min Android:     API 30 (Android 11)
Target Android:  API 34 (Android 14)
APK Size:        ~60-80 MB
Architectures:   ARM64, ARMv7
```

---

## 🎯 What's Next?

### After Successful Build:

1. ✅ Download APK from Expo dashboard
2. ✅ Install on Android device
3. ✅ Test all features:
   - Boot animation
   - Settings panel
   - Device control
   - Energy monitoring
4. ✅ Set backend IP in app
5. ✅ Verify API connection

### For Release:

1. Build with `npm run build:apk:production`
2. Create Google Play Developer account ($25)
3. Set up app store listing
4. Upload APK
5. Submit for review
6. Launch app

---

## 💡 Pro Tips

- 📲 Test on real device, not just emulator
- 🔄 Enable auto-update in Expo
- 🔐 Use production build for release
- 💾 Keep APK backup after build
- 🌐 Ensure backend server is configured
- ✅ Update app version in app.json for updates

---

## 🆘 Quick Command Reference

| Command | Purpose |
|---------|---------|
| `eas login` | Login to Expo |
| `npm run build:apk:preview` | Build test APK |
| `npm run build:apk:production` | Build release APK |
| `eas build:list` | View all builds |
| `eas build:cancel [ID]` | Cancel build |
| `adb install app.apk` | Install via ADB |

---

## 📞 Need Help?

1. **Build Issues?** → Check BUILD_APK.md
2. **Installation Issues?** → Check Android device settings
3. **App Issues?** → Check backend IP configuration
4. **Expo Issues?** → Visit docs.expo.dev

---

**Ready?** Open PowerShell and run:
```bash
cd "solar pannel app"
npm install -g eas-cli
eas login
npm run build:apk:preview
```

Then download and install! 🎉
