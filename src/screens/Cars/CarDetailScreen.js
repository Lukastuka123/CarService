import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import useAuth from '../../hooks/useAuth';
import useServices from '../../hooks/useServices';
import carService from '../../services/carService';
import ScreenLoader from '../../components/ScreenLoader';
import ErrorMessage from '../../components/ErrorMessage';
import ServiceListItem from '../../components/ServiceListItem';
import PrimaryButton from '../../components/PrimaryButton';
import { SERVICE_TYPES } from '../../utils/constants';


export default function CarDetailScreen({ route, navigation }) {
  const { carId } = route.params;
  const { user } = useAuth();

  const [car, setCar] = useState(null);
  const [carLoading, setCarLoading] = useState(true);
  const [carError, setCarError] = useState(null);
  const [typeFilter, setTypeFilter] = useState('SVI');

  const {
    services,
    loading: servicesLoading,
    error: servicesError,
    reload: reloadServices,
    removeService,
  } = useServices(carId);

  const loadCar = useCallback(async () => {
    setCarLoading(true);
    setCarError(null);
    try {
      const data = await carService.getCarById(user.idToken, carId);
      setCar(data);
    } catch (e) {
      setCarError('Neuspešno učitavanje automobila.');
    } finally {
      setCarLoading(false);
    }
  }, [user, carId]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadCar();
      reloadServices();
    });
    return unsubscribe;
  }, [navigation, loadCar, reloadServices]);

  const filteredServices = useMemo(() => {
    const sorted = [...services].sort((a, b) => (a.datum < b.datum ? 1 : -1));
    if (typeFilter === 'SVI') return sorted;
    return sorted.filter((s) => s.tipServisa === typeFilter);
  }, [services, typeFilter]);

  const handleDeleteCar = () => {
    Alert.alert('Brisanje automobila', 'Da li ste sigurni da želite da obrišete ovaj automobil?', [
      { text: 'Otkaži', style: 'cancel' },
      {
        text: 'Obriši',
        style: 'destructive',
        onPress: async () => {
          await carService.deleteCar(user.idToken, carId);
          navigation.goBack();
        },
      },
    ]);
  };

  const handleDeleteService = (serviceId) => {
    Alert.alert('Brisanje servisa', 'Da li ste sigurni da želite da obrišete ovaj servisni zapis?', [
      { text: 'Otkaži', style: 'cancel' },
      { text: 'Obriši', style: 'destructive', onPress: () => removeService(serviceId) },
    ]);
  };

  if (carLoading) return <ScreenLoader />;
  if (!car) return <ErrorMessage message={carError || 'Automobil nije pronađen.'} />;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <ErrorMessage message={carError} />

      <View style={styles.headerCard}>
        <Text style={styles.title}>{car.marka} {car.model} ({car.godina})</Text>
        <Text style={styles.meta}>Registracija: {car.registracija}</Text>
        <Text style={styles.meta}>Kilometraža: {Number(car.kilometraza).toLocaleString('sr-RS')} km</Text>

        <View style={styles.headerActions}>
          <PrimaryButton
            title="Izmeni"
            variant="secondary"
            style={styles.headerButton}
            onPress={() => navigation.navigate('CarForm', { car })}
          />
          <PrimaryButton
            title="Obriši"
            variant="danger"
            style={styles.headerButton}
            onPress={handleDeleteCar}
          />
        </View>

        <PrimaryButton
          title="Zakaži servis za ovaj automobil"
          style={{ marginTop: 10 }}
          onPress={() => navigation.navigate('AppointmentForm', { presetCarId: carId })}
        />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Istorija servisa</Text>
          <PrimaryButton
            title="+ Dodaj servis"
            variant="secondary"
            style={styles.addServiceButton}
            onPress={() => navigation.navigate('ServiceForm', { carId })}
          />
        </View>

        <View style={styles.filterWrapper}>
          <Text style={styles.filterLabel}>Filter po tipu servisa:</Text>
          <View style={styles.pickerBorder}>
            <Picker selectedValue={typeFilter} onValueChange={setTypeFilter}>
              <Picker.Item label="Svi tipovi" value="SVI" />
              {SERVICE_TYPES.map((type) => (
                <Picker.Item key={type} label={type} value={type} />
              ))}
            </Picker>
          </View>
        </View>

        <ErrorMessage message={servicesError} />
        {servicesLoading ? (
          <ScreenLoader />
        ) : filteredServices.length === 0 ? (
          <Text style={styles.empty}>Nema servisnih zapisa za izabrani filter.</Text>
        ) : (
          filteredServices.map((service) => (
            <ServiceListItem
              key={service.id}
              service={service}
              onEdit={() => navigation.navigate('ServiceForm', { carId, service })}
              onDelete={() => handleDeleteService(service.id)}
            />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f9' },
  headerCard: { backgroundColor: '#fff', margin: 16, padding: 16, borderRadius: 10, borderWidth: 1, borderColor: '#e5eaf0' },
  title: { fontSize: 20, fontWeight: '800', color: '#1a2331', marginBottom: 6 },
  meta: { fontSize: 14, color: '#6b7a90', marginBottom: 2 },
  headerActions: { flexDirection: 'row', gap: 10, marginTop: 12 },
  headerButton: { flex: 1 },
  section: { paddingHorizontal: 16 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#1a2331' },
  addServiceButton: { paddingHorizontal: 4 },
  filterWrapper: { marginBottom: 10 },
  filterLabel: { fontSize: 13, color: '#33475b', marginBottom: 4, fontWeight: '600' },
  pickerBorder: { borderWidth: 1, borderColor: '#d3dce6', borderRadius: 8, backgroundColor: '#fff' },
  empty: { textAlign: 'center', color: '#6b7a90', marginTop: 20 },
});
