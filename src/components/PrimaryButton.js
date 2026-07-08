import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';


export default function PrimaryButton({ title, onPress, loading, disabled, variant = 'primary', style }) {
  const isDanger = variant === 'danger';
  const isSecondary = variant === 'secondary';
  return (
    <TouchableOpacity
      style={[
        styles.button,
        isDanger && styles.danger,
        isSecondary && styles.secondary,
        (disabled || loading) && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={isSecondary ? '#1e3a5f' : '#fff'} />
      ) : (
        <Text style={[styles.text, isSecondary && styles.secondaryText]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#1e3a5f',
    borderRadius: 8,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  danger: { backgroundColor: '#c0392b' },
  secondary: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#1e3a5f' },
  disabled: { opacity: 0.5 },
  text: { color: '#fff', fontSize: 15, fontWeight: '700' },
  secondaryText: { color: '#1e3a5f' },
});
