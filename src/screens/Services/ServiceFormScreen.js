import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Text } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import useServices from '../../hooks/useServices';
import FormInput from '../../components/FormInput';
import PrimaryButton from '../../components/PrimaryButton';
import ErrorMessage from '../../components/ErrorMessage';
import { validateServiceForm } from '../../utils/validators';
import { todayISO } from '../../utils/dateUtils';
import { SERVICE_TYPES } from '../../utils/constants';

export default function ServiceFormScreen({ route, navigation }) {
  const { carId, service: editingService } = route.params;
  const { addService, updateService } = useServices(carId);

  const [datum, setDatum] = useState(editingService?.datum || todayISO());
  const [tipServisa, setTipServisa] = useState(editingService?.tipServisa || SERVICE_TYPES[0]);
  const [opis, setOpis] = useState(editingService?.opis || '');
  const [kilometraza, setKilometraza] = useState(editingService ? String(editingService.kilometraza) : '');
  const [cena, setCena] = useState(editingService ? String(editingService.cena) : '');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    const formData = { datum, tipServisa, kilometraza, cena };
    const validationError = validateServiceForm(formData);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const payload = {
        datum,
        tipServisa,
        opis: opis.trim(),
        kilometraza: Number(kilometraza),
        cena: Number(cena),
      };
      if (editingService) {
        await updateService(editingService.id, payload);
      } else {
        await addService(payload);
      }
      navigation.goBack();
    } catch (e) {
      setError('Čuvanje servisa nije uspelo. Proverite konekciju.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ErrorMessage message={error} />

      <FormInput
        label="Datum servisa (GGGG-MM-DD)"
        placeholder="2026-07-04"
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
        label="Opis"
        placeholder="Kratak opis izvršenih radova"
        value={opis}
        onChangeText={setOpis}
        multiline
      />
      <FormInput
        label="Kilometraža"
        placeholder="npr. 128000"
        value={kilometraza}
        onChangeText={setKilometraza}
        keyboardType="numeric"
      />
      <FormInput
        label="Cena (RSD)"
        placeholder="npr. 4500"
        value={cena}
        onChangeText={setCena}
        keyboardType="numeric"
      />

      <View style={{ height: 8 }} />
      <PrimaryButton title={editingService ? 'Sačuvaj izmene' : 'Dodaj servis'} onPress={handleSave} loading={loading} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f4f6f9', flexGrow: 1 },
  field: { marginBottom: 14 },
  label: { fontSize: 14, fontWeight: '600', color: '#33475b', marginBottom: 6 },
  pickerBorder: { borderWidth: 1, borderColor: '#d3dce6', borderRadius: 8, backgroundColor: '#fff' },
});
