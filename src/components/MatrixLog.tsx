import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';

const COLORS = {
  borderLuminous: 'rgba(255, 255, 255, 0.08)',
};

interface LogEntry {
  msg: string;
  time: string;
}

interface MatrixLogProps {
  logs: LogEntry[];
}

const MatrixLog: React.FC<MatrixLogProps> = ({ logs }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Matrix_Log</Text>
        <View style={styles.dot} />
      </View>

      <View style={styles.logContainer}>
        {logs.length === 0 ? (
          <Text style={styles.emptyText}>Awaiting system activity...</Text>
        ) : (
          logs.map((entry, index) => (
            <View key={index} style={styles.logEntry}>
              <Text style={styles.logMsg}>{entry.msg}</Text>
              <Text style={styles.logTime}>{entry.time}</Text>
            </View>
          ))
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 9,
    fontWeight: '900',
    color: 'rgba(255, 255, 255, 0.1)',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  logContainer: {
    gap: 16,
  },
  logEntry: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logMsg: {
    fontSize: 10,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.1)',
    textTransform: 'uppercase',
    letterSpacing: 1,
    flex: 1,
  },
  logTime: {
    fontSize: 10,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.1)',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  emptyText: {
    fontSize: 10,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.1)',
    textTransform: 'uppercase',
    letterSpacing: 1,
    textAlign: 'center',
    paddingVertical: 12,
  },
});

export default MatrixLog;
