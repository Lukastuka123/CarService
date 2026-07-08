import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { formatDateDisplay } from '../utils/dateUtils';


export default function ServiceListItem({ service, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.type}>{service.tipServisa}</Text>
        <Text style={styles.date}>{formatDateDisplay(service.datum)}</Text>
      </View>
      {!!service.opis && <Text style={styles.desc}>{service.opis}</Text>}
      <View style={styles.row}>
        <Text style={styles.meta}>{Number(service.kilometraza).toLocaleString('sr-RS')} km</Text>
        <Text style={styles.meta}>{Number(service.cena).toLocaleString('sr-RS')} RSD</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={onEdit}>
          <Text style={styles.actionText}>Izmeni</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onDelete}>
          <Text style={[styles.actionText, styles.deleteText]}>Obriši</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e5eaf0',
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  type: { fontSize: 15, fontWeight: '700', color: '#1a2331' },
  date: { fontSize: 13, color: '#6b7a90' },
  desc: { fontSize: 13, color: '#33475b', marginBottom: 4 },
  meta: { fontSize: 13, color: '#6b7a90' },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 6, gap: 16 },
  actionText: { color: '#1e3a5f', fontWeight: '600', fontSize: 13 },
  deleteText: { color: '#c0392b' },
});
