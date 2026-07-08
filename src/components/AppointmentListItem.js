import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { formatDateDisplay } from '../utils/dateUtils';


export default function AppointmentListItem({ appointment, carLabel, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.date}>{formatDateDisplay(appointment.datum)}</Text>
        <Text style={styles.status}>{appointment.status}</Text>
      </View>
      <Text style={styles.car}>{carLabel}</Text>
      <Text style={styles.type}>{appointment.tipServisa} — {appointment.nazivServisa}</Text>
      {!!appointment.napomena && <Text style={styles.note}>Napomena: {appointment.napomena}</Text>}
      <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
        <Text style={styles.deleteText}>Otkaži termin</Text>
      </TouchableOpacity>
    </View>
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
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  date: { fontSize: 15, fontWeight: '700', color: '#1a2331' },
  status: { fontSize: 12, color: '#1e824c', fontWeight: '600', textTransform: 'uppercase' },
  car: { fontSize: 14, color: '#33475b', marginTop: 4 },
  type: { fontSize: 13, color: '#6b7a90', marginTop: 2 },
  note: { fontSize: 12, color: '#6b7a90', marginTop: 4, fontStyle: 'italic' },
  deleteButton: { marginTop: 8, alignSelf: 'flex-end' },
  deleteText: { color: '#c0392b', fontWeight: '600', fontSize: 13 },
});
