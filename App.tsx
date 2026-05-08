import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  Animated,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import BootScreen from './src/components/BootScreen';
import PowerCore from './src/components/PowerCore';
import DeviceControl from './src/components/DeviceControl';
import MatrixLog from './src/components/MatrixLog';
import SettingsPanel from './src/components/SettingsPanel';
import VoidProtocol from './src/components/VoidProtocol';

const { width, height } = Dimensions.get('window');

const COLORS = {
  obsidian: '#020305',
  accentCyan: '#00f2ff',
  accentBlue: '#3b82f6',
  glassEmissive: 'rgba(255, 255, 255, 0.03)',
  borderLuminous: 'rgba(255, 255, 255, 0.08)',
  white: '#ffffff',
  black: '#000000',
};

interface AppState {
  ip: string;
  connected: boolean;
  data: {
    light: number;
    led1: boolean;
    led2: boolean;
  };
}

export default function App() {
  const [state, setState] = useState<AppState>({
    ip: '192.168.1.1',
    connected: false,
    data: { light: 0, led1: false, led2: false },
  });
  const [booted, setBooted] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [logs, setLogs] = useState<Array<{ msg: string; time: string }>>([]);
  const pollIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    const saved = await AsyncStorage.getItem('sp_ultra_ip');
    if (saved) {
      setState((prev) => ({
        ...prev,
        ip: saved,
      }));
    }
    
    // Boot animation completes after 2.4 seconds
    setTimeout(() => {
      setBooted(true);
      startPolling(saved || '192.168.1.1');
      addLog('Neural handshake success...');
    }, 2400);
  };

  const startPolling = (ip: string) => {
    if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);

    pollIntervalRef.current = setInterval(async () => {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 1500);

        const response = await fetch(`http://${ip}/status`, {
          signal: controller.signal as any,
        });
        const data = await response.json();
        clearTimeout(timeoutId);

        setState((prev) => ({
          ...prev,
          connected: true,
          data,
        }));
      } catch (error) {
        setState((prev) => ({
          ...prev,
          connected: false,
        }));
      }
    }, 2000);
  };

  const toggleDevice = async (id: 'led1' | 'led2') => {
    if (!state.connected) return;

    const roomName = id === 'led1' ? 'Bed Room' : 'Living Room';
    const action = state.data[id] ? 'off' : 'on';

    try {
      // Optimistic UI update
      setState((prev) => ({
        ...prev,
        data: {
          ...prev.data,
          [id]: !prev.data[id],
        },
      }));

      // Actual API call
      await fetch(`http://${state.ip}/${id}/${action}`);
      addLog(`${roomName} → ${action.toUpperCase()}`);
    } catch (error) {
      addLog(`Command failed: ${roomName}`);
      // Revert
      setState((prev) => ({
        ...prev,
        data: {
          ...prev.data,
          [id]: !prev.data[id],
        },
      }));
    }
  };

  const saveSettings = async (ip: string) => {
    if (ip) {
      setState((prev) => ({
        ...prev,
        ip,
      }));
      await AsyncStorage.setItem('sp_ultra_ip', ip);
      setShowSettings(false);
      addLog(`Handshake rebinded: ${ip}`);
      startPolling(ip);
    }
  };

  const addLog = (msg: string) => {
    const time = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    setLogs((prev) => [{ msg, time }, ...prev.slice(0, 3)]);
  };

  const getModeLabel = () => {
    const { light, led1, led2 } = state.data;
    if (light > 75) return 'Radiance';
    if (led1 || led2) return 'Active';
    return 'Standby';
  };

  const getModeDesc = () => {
    const { light, led1, led2 } = state.data;
    if (light > 75) return 'Peak solar photon harvest phase';
    if (led1 || led2) return 'Reserves powering load modules';
    return 'Energy matrix in sleep state';
  };

  if (!booted) {
    return <BootScreen />;
  }

  return (
    <LinearGradient colors={[COLORS.obsidian, COLORS.obsidian]} style={styles.container}>
      <ExpoStatusBar barStyle="light-content" />
      <StatusBar barStyle="light-content" backgroundColor={COLORS.obsidian} />

      {!state.connected ? (
        <VoidProtocol
          ip={state.ip}
          onRestore={() => setShowSettings(true)}
        />
      ) : (
        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>SolarPulse</Text>
              <Text style={styles.subtitle}>Elite_Management_Sys</Text>
            </View>
            <View style={styles.statusPill}>
              <View style={styles.glowDot} />
              <Text style={styles.statusText}>Aura_Synced</Text>
            </View>
          </View>

          {/* Power Core */}
          <PowerCore lightValue={state.data.light} />

          {/* Mode Display */}
          <View style={styles.modeSection}>
            <Text style={styles.modeLabel}>{getModeLabel()}</Text>
            <Text style={styles.modeDesc}>{getModeDesc()}</Text>
          </View>

          {/* Device Controls */}
          <View style={styles.controlArray}>
            <View style={styles.arrayHeader}>
              <Text style={styles.arrayTitle}>Control_Array</Text>
              <Text style={styles.arraySubtitle}>Haptic_Secure</Text>
            </View>

            <DeviceControl
              id="led1"
              title="Bed Room"
              icon="🛏️"
              isActive={state.data.led1}
              onPress={() => toggleDevice('led1')}
            />

            <DeviceControl
              id="led2"
              title="Living Room"
              icon="🛋️"
              isActive={state.data.led2}
              onPress={() => toggleDevice('led2')}
            />
          </View>

          {/* Matrix Log */}
          <MatrixLog logs={logs} />
        </ScrollView>
      )}

      {/* FAB Settings Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setShowSettings(true)}
        activeOpacity={0.7}
      >
        <Text style={styles.fabIcon}>⚙️</Text>
      </TouchableOpacity>

      {/* Settings Panel */}
      <SettingsPanel
        visible={showSettings}
        initialIp={state.ip}
        onClose={() => setShowSettings(false)}
        onSave={saveSettings}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.obsidian,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 24,
    paddingTop: 40,
    paddingBottom: 120,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 48,
    paddingHorizontal: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.white,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 8,
    fontWeight: '900',
    color: 'rgba(255, 255, 255, 0.2)',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginTop: 8,
  },
  statusPill: {
    backgroundColor: COLORS.glassEmissive,
    borderWidth: 1,
    borderColor: COLORS.borderLuminous,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  glowDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.white,
    shadowColor: COLORS.white,
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 5,
  },
  statusText: {
    fontSize: 9,
    fontWeight: '800',
    color: 'rgba(255, 255, 255, 0.3)',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  modeSection: {
    alignItems: 'center',
    marginBottom: 48,
  },
  modeLabel: {
    fontSize: 32,
    fontWeight: '900',
    color: COLORS.white,
    textTransform: 'uppercase',
    marginBottom: 8,
    letterSpacing: 1,
  },
  modeDesc: {
    fontSize: 10,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.2)',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  controlArray: {
    marginBottom: 48,
  },
  arrayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  arrayTitle: {
    fontSize: 10,
    fontWeight: '900',
    color: 'rgba(255, 255, 255, 0.1)',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  arraySubtitle: {
    fontSize: 8,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.05)',
    textTransform: 'uppercase',
  },
  fab: {
    position: 'absolute',
    bottom: 34,
    right: 34,
    width: 68,
    height: 68,
    borderRadius: 20,
    backgroundColor: COLORS.glassEmissive,
    borderWidth: 1,
    borderColor: COLORS.borderLuminous,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.black,
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
  },
  fabIcon: {
    fontSize: 28,
  },
});
