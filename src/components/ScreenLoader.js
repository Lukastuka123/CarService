import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

export default function ScreenLoader() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#1e3a5f" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
