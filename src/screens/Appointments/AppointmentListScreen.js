import React, { useEffect } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import useAppointments from '../../hooks/useAppointments';
import useCars from '../../hooks/useCars';
import AppointmentListItem from '../../components/AppointmentListItem';
import ScreenLoader from '../../components/ScreenLoader';
import ErrorMessage from '../../components/ErrorMessage';

export default function AppointmentListScreen({ navigation }) {
  const { appointments, loading, error, reload, removeAppointment } = useAppointments();
  const { cars } = useCars();

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', reload);
    return unsubscribe;
  }, [navigation, reload]);

  const getCarLabel = (carId) => {
    const car = cars.find((c) => c.id === carId);
    return car ? `${car.marka} ${car.model} (${car.registracija})` : 'Automobil obrisan';
  };

  const handleDelete = (appointmentId) => {
    Alert.alert('Otkazivanje termina', 'Da li ste sigurni da želite da otkažete ovaj termin?', [
      { text: 'Ne', style: 'cancel' },
      { text: 'Da, otkaži', style: 'destructive', onPress: () => removeAppointment(appointmentId) },
    ]);
  };

  if (loading) return <ScreenLoader />;

  return (
    <View style={styles.container}>
      <ErrorMessage message={error} />
      <FlatList
        data={appointments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AppointmentListItem
            appointment={item}
            carLabel={getCarLabel(item.carId)}
            onDelete={() => handleDelete(item.id)}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nemate zakazanih servisa.</Text>}
        contentContainerStyle={{ paddingBottom: 90 }}
      />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AppointmentForm')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f9' },
  empty: { textAlign: 'center', color: '#6b7a90', marginTop: 40 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1e3a5f',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  fabText: { color: '#fff', fontSize: 28, lineHeight: 30 },
});
