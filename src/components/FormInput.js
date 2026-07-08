import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';


export default function FormInput({ label, style, ...textInputProps }) {
  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput style={[styles.input, style]} placeholderTextColor="#9aa5b1" {...textInputProps} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 14 },
  label: { fontSize: 14, fontWeight: '600', color: '#33475b', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#d3dce6',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#fff',
    color: '#1a2331',
  },
});
