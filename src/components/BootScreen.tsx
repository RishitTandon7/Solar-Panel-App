import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';

const COLORS = {
  obsidian: '#020305',
  accentCyan: '#00f2ff',
  white: '#ffffff',
};

const BootScreen = () => {
  const [bootPhase, setBootPhase] = useState(0);
  const progressAnim = React.useRef(new Animated.Value(0)).current;

  const phases = ['Mapping_Grid', 'Establishing_Link', 'Syncing_Matrix', 'Ultra_Elite_Active'];

  useEffect(() => {
    const timer = setInterval(() => {
      setBootPhase((prev) => {
        if (prev < 3) {
          Animated.timing(progressAnim, {
            toValue: (prev + 1) * 25,
            duration: 600,
            useNativeDriver: false,
          }).start();
          return prev + 1;
        }
        clearInterval(timer);
        return prev;
      });
    }, 600);

    return () => clearInterval(timer);
  }, [progressAnim]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>⚛️</Text>

      <View style={styles.bootLoader}>
        <Animated.View
          style={[
            styles.bootProgress,
            { width: progressWidth },
          ]}
        />
      </View>

      <Text style={styles.bootMsg}>{phases[bootPhase]}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.obsidian,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 56,
    marginBottom: 40,
    opacity: 0.2,
  },
  bootLoader: {
    width: 100,
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 100,
    overflow: 'hidden',
    marginBottom: 20,
  },
  bootProgress: {
    height: '100%',
    backgroundColor: COLORS.accentCyan,
    shadowColor: COLORS.accentCyan,
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 5,
  },
  bootMsg: {
    fontSize: 10,
    fontWeight: '900',
    color: 'rgba(255, 255, 255, 0.2)',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginTop: 20,
  },
});

export default BootScreen;
