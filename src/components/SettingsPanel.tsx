import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';

const COLORS = {
  obsidian: '#020305',
  white: '#ffffff',
  black: '#000000',
};

interface SettingsPanelProps {
  visible: boolean;
  initialIp: string;
  onClose: () => void;
  onSave: (ip: string) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  visible,
  initialIp,
  onClose,
  onSave,
}) => {
  const [ip, setIp] = useState(initialIp);

  const handleSave = () => {
    Keyboard.dismiss();
    onSave(ip);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>

      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Socket_Binding</Text>

          <TextInput
            style={styles.input}
            placeholder="192.168.x.x"
            placeholderTextColor="rgba(255, 255, 255, 0.2)"
            value={ip}
            onChangeText={setIp}
            keyboardType="decimal-pad"
            editable
          />

          <TouchableOpacity
            style={styles.button}
            onPress={handleSave}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Sync_Matrix</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  content: {
    width: '100%',
    alignItems: 'center',
    zIndex: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.white,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 40,
  },
  input: {
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 16,
    fontSize: 18,
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: 48,
    fontFamily: 'monospace',
    letterSpacing: 1,
  },
  button: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingVertical: 16,
    borderRadius: 24,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 11,
    fontWeight: '900',
    color: COLORS.black,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});

export default SettingsPanel;
