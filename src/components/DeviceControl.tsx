import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
} from 'react-native';

const COLORS = {
  glassEmissive: 'rgba(255, 255, 255, 0.03)',
  borderLuminous: 'rgba(255, 255, 255, 0.08)',
  white: '#ffffff',
  black: '#000000',
};

interface DeviceControlProps {
  id: string;
  title: string;
  icon: string;
  isActive: boolean;
  onPress: () => void;
}

const DeviceControl: React.FC<DeviceControlProps> = ({
  id,
  title,
  icon,
  isActive,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.tile,
        isActive && styles.tileActive,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View
        style={[
          styles.iconHub,
          isActive && styles.iconHubActive,
        ]}
      >
        <Text style={styles.icon}>{icon}</Text>
      </View>

      <View style={styles.content}>
        <Text style={[styles.title, isActive && styles.titleActive]}>
          {title}
        </Text>
        <Text
          style={[
            styles.status,
            isActive && styles.statusActive,
          ]}
        >
          {isActive ? 'Engaged' : 'Available'}
        </Text>
      </View>

      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  tile: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderRadius: 24,
    backgroundColor: COLORS.glassEmissive,
    borderWidth: 1,
    borderColor: COLORS.borderLuminous,
    marginBottom: 12,
    gap: 16,
  },
  tileActive: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.white,
    shadowColor: COLORS.white,
    shadowOpacity: 0.25,
    shadowRadius: 30,
    elevation: 8,
  },
  iconHub: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconHubActive: {
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
  icon: {
    fontSize: 24,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.8)',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  titleActive: {
    color: COLORS.black,
  },
  status: {
    fontSize: 9,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.3)',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  statusActive: {
    color: 'rgba(0, 0, 0, 0.5)',
  },
  chevron: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.1)',
  },
});

export default DeviceControl;
