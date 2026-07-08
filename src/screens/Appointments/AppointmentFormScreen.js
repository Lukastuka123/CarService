import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View, Text, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import useAuth from '../../hooks/useAuth';
import useCars from '../../hooks/useCars';
import useAppointments from '../../hooks/useAppointments';
import appointmentService from '../../services/appointmentService';
import FormInput from '../../components/FormInput';
import PrimaryButton from '../../components/PrimaryButton';
import ErrorMessage from '../../components/ErrorMessage';
import ScreenLoader from '../../components/ScreenLoader';
import { SERVICE_TYPES, APPOINTMENT_STATUS } from '../../utils/constants';
import { todayISO } from '../../utils/dateUtils';
import {
  isValidDateFormat,
  isDateInPast,
  isMileageGreaterThanLast,
  hasAppointmentOnSameDay,
  isPositiveNumber,
} from '../../utils/validators';

export default function AppointmentFormScreen({ route, navigation }) {
  const presetCarId = route.params?.presetCarId || null;
  const { user } = useAuth();
  const { cars, loading: carsLoading } = useCars();
  const { appointments, reload: reloadAppointments } = useAppointments();

  const [carId, setCarId] = useState(presetCarId || '');
  const [datum, setDatum] = useState(todayISO());
  const [tipServisa, setTipServisa] = useState(SERVICE_TYPES[0]);
  const [nazivServisa, setNazivServisa] = useState('');
  const [kilometraza, setKilometraza] = useState('');
  const [napomena, setNapomena] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const selectedCar = useMemo(() => cars.find((c) => c.id === carId), [cars, carId]);

  const handleSave = async () => {
    setError(null);

    if (!carId) {
      setError('Izaberite automobil za koji se zakazuje servis.');
      return;
    }
    if (!isValidDateFormat(datum)) {
      setError('Datum mora biti u formatu GGGG-MM-DD.');
      return;
    }
    if (!nazivServisa.trim()) {
      setError('Naziv servisa je obavezno polje.');
      return;
    }
    if (!isPositiveNumber(kilometraza)) {
      setError('Kilometraža mora biti pozitivan broj.');
      return;
    }

    if (isDateInPast(datum)) {
      setError('Datum zakazivanja ne sme biti u prošlosti.');
      return;
    }

    if (!selectedCar || !isMileageGreaterThanLast(kilometraza, selectedCar.kilometraza)) {
      setError(
        `Kilometraža mora biti veća od poslednje evidentirane (${Number(
          selectedCar?.kilometraza || 0
        ).toLocaleString('sr-RS')} km).`
      );
      return;
    }

    if (hasAppointmentOnSameDay(appointments, carId, datum)) {
      setError('Ovaj automobil već ima zakazan servis za izabrani datum.');
      return;
    }

    setLoading(true);
    try {
      await appointmentService.addAppointment(user.idToken, {
        carId,
        datum,
        tipServisa,
        nazivServisa: nazivServisa.trim(),
        kilometraza: Number(kilometraza),
        napomena: napomena.trim(),
        ownerId: user.uid,
        status: APPOINTMENT_STATUS.ZAKAZANO,
      });
      await reloadAppointments();

      Alert.alert('Uspešno zakazano', 'Servis je uspešno zakazan.', [
        { text: 'U redu', onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      setError('Zakazivanje nije uspelo. Proverite konekciju i pokušajte ponovo.');
    } finally {
      setLoading(false);
    }
  };

  if (carsLoading) return <ScreenLoader />;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ErrorMessage message={error} />

      {cars.length === 0 ? (
        <Text style={styles.empty}>
          Nemate dodatih automobila. Prvo dodajte automobil da biste mogli da zakažete servis.
        </Text>
      ) : (
        <>
          <View style={styles.field}>
            <Text style={styles.label}>Automobil</Text>
            <View style={styles.pickerBorder}>
              <Picker selectedValue={carId} onValueChange={setCarId}>
                <Picker.Item label="Izaberite automobil..." value="" />
                {cars.map((car) => (
                  <Picker.Item
                    key={car.id}
                    label={`${car.marka} ${car.model} (${car.registracija})`}
                    value={car.id}
                  />
                ))}
              </Picker>
            </View>
            {selectedCar && (
              <Text style={styles.hint}>
                Poslednja evidentirana kilometraža: {Number(selectedCar.kilometraza).toLocaleString('sr-RS')} km
              </Text>
            )}
          </View>

          <FormInput
            label="Datum zakazivanja (GGGG-MM-DD)"
            placeholder={todayISO()}
            value={datum}
            onChangeText={setDatum}
          />

          <View style={styles.field}>
            <Text style={styles.label}>Tip servisa</Text>
            <View style={styles.pickerBorder}>
              <Picker selectedValue={tipServisa} onValueChange={setTipServisa}>
                {SERVICE_TYPES.map((type) => (
                  <Picker.Item key={type} label={type} value={type} />
                ))}
              </Picker>
            </View>
          </View>

          <FormInput
            label="Naziv servisa"
            placeholder="npr. Auto servis 'Zoran'"
            value={nazivServisa}
            onChangeText={setNazivServisa}
          />
          <FormInput
            label="Trenutna kilometraža"
            placeholder="npr. 130500"
            value={kilometraza}
            onChangeText={setKilometraza}
            keyboardType="numeric"
          />
          <FormInput
            label="Napomena"
            placeholder="Opciona napomena..."
            value={napomena}
            onChangeText={setNapomena}
            multiline
          />

          <View style={{ height: 8 }} />
          <PrimaryButton title="Zakaži servis" onPress={handleSave} loading={loading} />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f4f6f9', flexGrow: 1 },
  field: { marginBottom: 14 },
  label: { fontSize: 14, fontWeight: '600', color: '#33475b', marginBottom: 6 },
  pickerBorder: { borderWidth: 1, borderColor: '#d3dce6', borderRadius: 8, backgroundColor: '#fff' },
  hint: { fontSize: 12, color: '#6b7a90', marginTop: 4 },
  empty: { textAlign: 'center', color: '#6b7a90', marginTop: 20 },
});
