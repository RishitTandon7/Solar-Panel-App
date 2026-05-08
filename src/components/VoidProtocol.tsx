import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const COLORS = {
  obsidian: '#020305',
  white: '#ffffff',
  black: '#000000',
};

interface VoidProtocolProps {
  ip: string;
  onRestore: () => void;
}

const VoidProtocol: React.FC<VoidProtocolProps> = ({ ip, onRestore }) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrapper}>
        <Text style={styles.icon}>🔗</Text>
      </View>

      <Text style={styles.title}>System_Void</Text>

      <Text style={styles.message}>
        Handshake Failure at {'\n'}
        <Text style={styles.ipText}>{ip}</Text>
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onRestore}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Restore_Link</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.obsidian,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  iconWrapper: {
    marginBottom: 48,
    alignItems: 'center',
  },
  icon: {
    fontSize: 56,
    opacity: 0.1,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.white,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 20,
    textAlign: 'center',
  },
  message: {
    fontSize: 10,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.2)',
    textTransform: 'uppercase',
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: 48,
  },
  ipText: {
    color: COLORS.white,
    textDecorationLine: 'underline',
  },
  button: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 24,
  },
  buttonText: {
    fontSize: 11,
    fontWeight: '900',
    color: COLORS.black,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});

export default VoidProtocol;
