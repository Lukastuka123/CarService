import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';


export default function CarListItem({ car, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.row}>
        <Text style={styles.title}>{car.marka} {car.model}</Text>
        <Text style={styles.year}>{car.godina}</Text>
      </View>
      <Text style={styles.subtitle}>Registracija: {car.registracija}</Text>
      <Text style={styles.subtitle}>Kilometraža: {Number(car.kilometraza).toLocaleString('sr-RS')} km</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#e5eaf0',
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 17, fontWeight: '700', color: '#1a2331' },
  year: { fontSize: 14, color: '#6b7a90' },
  subtitle: { fontSize: 13, color: '#6b7a90', marginTop: 2 },
});
