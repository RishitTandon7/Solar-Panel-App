# Quick Start Guide for SolarPulse Elite Mobile App

## Step 1: Install Expo CLI
```bash
npm install -g expo-cli
```

## Step 2: Install Project Dependencies
Navigate to the project folder and run:
```bash
cd "solar pannel app"
npm install
```

## Step 3: Start Development Server
```bash
npm start
```

You'll see output like:
```
Starting Expo server...
✔ Expo server is running
Scan the QR code above with Expo Go or press:
  i   - Open iOS simulator
  a   - Open Android emulator
  w   - Open web version
```

## Step 4: Choose Your Platform

### Option A: Physical Device
1. Install **Expo Go** app from App Store (iOS) or Google Play (Android)
2. Scan the QR code shown in terminal with Expo Go
3. App will load on your device

### Option B: iOS Simulator (Mac only)
1. Press `i` in terminal
2. Xcode simulator will open automatically
3. App will load in simulator

### Option C: Android Emulator
1. Open Android Studio and start an emulator
2. Press `a` in terminal
3. App will load in emulator

## Step 5: Configure Backend IP
1. Once app is open, tap the settings button (⚙️) in bottom right corner
2. Enter your solar system's IP address (e.g., `192.168.1.1`)
3. Tap "Sync_Matrix" to save and connect

## Step 6: Build for Production

### iOS
```bash
npm install -g eas-cli
eas build --platform ios
```

### Android
```bash
eas build --platform android
```

## Useful Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start dev server |
| `npm run ios` | Open iOS simulator |
| `npm run android` | Open Android emulator |
| `npm run web` | Open web preview |
| `expo start -c` | Clear cache and restart |

## Common Issues & Solutions

**"Cannot find module 'react-native-svg'"**
- Run: `npm install react-native-svg`

**"Connection refused at 192.168.1.1"**
- Check backend server is running
- Verify IP address is correct
- Ensure device is on same network

**"Expo Go app keeps crashing"**
- Press `Ctrl+C` to stop server
- Run: `npm install`
- Run: `expo start -c` (clear cache)
- Restart Expo Go app

**"Simulator won't open"**
- Ensure Xcode is installed: `xcode-select --install`
- Run: `npm run ios` (instead of pressing 'i')

## Next Steps

✅ App is running locally  
📱 Time to test on device  
🚀 Ready to build and deploy  

For full documentation, see README.md
