# SolarPulse Elite - React Native App

A premium solar panel management system converted to React Native for iOS and Android.

## Features

- **Real-time Energy Monitoring**: Animated power core display showing solar yield
- **Device Control**: Control multiple rooms/devices remotely
- **API Polling**: Continuous sync with your solar system backend
- **Beautiful UI**: Premium glass-morphic design with animations
- **Cross-platform**: Works on iOS and Android via Expo
- **Offline Detection**: Shows connection status when system is unavailable

## Prerequisites

- **Node.js** 18+ and npm/yarn installed
- **Expo CLI**: Install globally with `npm install -g expo-cli`
- **Physical device or emulator** for testing:
  - iOS: Xcode simulator or physical iPhone
  - Android: Android Studio emulator or physical device with Expo Go app

## Installation

1. **Navigate to project directory:**
   ```bash
   cd "solar pannel app"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

## Running the App

### Start Expo Development Server
```bash
npm start
```

This will show a menu with options:
- Press `i` to open iOS simulator
- Press `a` to open Android emulator
- Press `w` to open web version (limited functionality)
- Scan QR code with Expo Go app on physical device

### Direct Commands
```bash
# iOS
npm run ios

# Android
npm run android

# Web (preview only)
npm run web
```

## Configuration

### API Configuration
The app polls your solar system backend at `http://{IP}/status`

1. **Set IP Address:**
   - Tap the settings button (⚙️) in bottom right
   - Enter your system's IP address (e.g., `192.168.1.1`)
   - Tap "Sync_Matrix" to save

2. **API Endpoints Required:**
   - `GET /status` - Returns: `{ light: 0-100, led1: boolean, led2: boolean }`
   - `GET /{led1|led2}/on` - Turn on device
   - `GET /{led1|led2}/off` - Turn off device

## Build & Deployment

### iOS Build (Mac required)
```bash
eas build --platform ios
```

### Android Build
```bash
eas build --platform android
```

### Web Export
```bash
npm run web
```

## Project Structure

```
solar pannel app/
├── App.tsx                  # Main application component
├── app.json                # Expo configuration
├── package.json            # Dependencies
├── app.html               # Original web version
└── src/
    └── components/
        ├── BootScreen.tsx     # Startup animation
        ├── PowerCore.tsx      # Energy display
        ├── DeviceControl.tsx  # Device controls
        ├── MatrixLog.tsx      # Activity log
        ├── SettingsPanel.tsx  # Settings modal
        └── VoidProtocol.tsx   # Offline state
```

## Key Technologies

- **React Native**: Cross-platform mobile framework
- **Expo**: Managed React Native platform
- **TypeScript**: Type-safe development
- **React Native SVG**: Vector graphics for power core
- **AsyncStorage**: Local data persistence

## Troubleshooting

### App won't connect to backend
- Verify backend server is running on the configured IP
- Check device is on same network as server
- Ensure backend endpoints return correct JSON format

### Build errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear Expo cache: `expo start -c`
- Check Node.js version: `node --version` (needs 18+)

### Emulator issues
- Android: Start emulator before running `npm run android`
- iOS: Ensure Xcode is installed and updated

## Status Colors

- **White glow dot**: Connected to system
- **Blue glow dot**: Disconnected from system
- **Cyan text**: Radiance mode (75%+ solar yield)
- **White text**: Active mode (devices in use)
- **Gray text**: Standby mode

## License

This is a custom solar panel management interface. Adapt IP addresses and API endpoints as needed for your system.
