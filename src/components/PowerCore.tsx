import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import Svg, { Circle } from 'react-native-svg';

const COLORS = {
  accentCyan: '#00f2ff',
  white: '#ffffff',
};

interface PowerCoreProps {
  lightValue: number;
}

const PowerCore: React.FC<PowerCoreProps> = ({ lightValue }) => {
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    const scale = 0.9 + (lightValue || 0) / 250;
    Animated.timing(scaleAnim, {
      toValue: scale,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [lightValue, scaleAnim]);

  const RADIUS = 100;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
  const strokeDashoffset = CIRCUMFERENCE - (CIRCUMFERENCE * (lightValue || 0)) / 100;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <View style={styles.wrapper}>
        <Svg width={200} height={200} viewBox="0 0 300 300">
          <Circle
            cx="150"
            cy="150"
            r={RADIUS}
            stroke="rgba(255, 255, 255, 0.01)"
            strokeWidth="2.5"
            fill="none"
          />
          <Circle
            cx="150"
            cy="150"
            r={RADIUS}
            stroke={lightValue > 75 ? COLORS.accentCyan : 'rgba(255, 255, 255, 0.06)'}
            strokeWidth="3.5"
            fill="none"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              shadowColor: lightValue > 75 ? COLORS.accentCyan : 'transparent',
              shadowOpacity: lightValue > 75 ? 1 : 0,
              shadowRadius: 20,
              elevation: lightValue > 75 ? 10 : 0,
            }}
          />
        </Svg>

        <View style={styles.centerContent}>
          <Text style={styles.solarVal}>
            {lightValue.toString().padStart(2, '0')}
          </Text>
          <Text style={styles.solarLabel}>Yield_Factor</Text>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 48,
  },
  wrapper: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContent: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    width: 200,
    height: 200,
  },
  solarVal: {
    fontSize: 64,
    fontWeight: '900',
    color: COLORS.white,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  solarLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.2)',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginTop: 12,
  },
});

export default PowerCore;
