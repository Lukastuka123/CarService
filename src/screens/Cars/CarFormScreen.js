import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import useCars from '../../hooks/useCars';
import FormInput from '../../components/FormInput';
import PrimaryButton from '../../components/PrimaryButton';
import ErrorMessage from '../../components/ErrorMessage';
import { validateCarForm } from '../../utils/validators';

export default function CarFormScreen({ route, navigation }) {
  const editingCar = route.params?.car || null;
  const { addCar, updateCar } = useCars();

  const [marka, setMarka] = useState(editingCar?.marka || '');
  const [model, setModel] = useState(editingCar?.model || '');
  const [godina, setGodina] = useState(editingCar ? String(editingCar.godina) : '');
  const [registracija, setRegistracija] = useState(editingCar?.registracija || '');
  const [kilometraza, setKilometraza] = useState(editingCar ? String(editingCar.kilometraza) : '');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    const formData = { marka, model, godina, registracija, kilometraza };
    const validationError = validateCarForm(formData);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const payload = {
        marka: marka.trim(),
        model: model.trim(),
        godina: Number(godina),
        registracija: registracija.trim().toUpperCase(),
        kilometraza: Number(kilometraza),
      };
      if (editingCar) {
        await updateCar(editingCar.id, payload);
      } else {
        await addCar(payload);
      }
      navigation.goBack();
    } catch (e) {
      setError('Čuvanje automobila nije uspelo. Proverite konekciju.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ErrorMessage message={error} />

      <FormInput label="Marka" placeholder="npr. Volkswagen" value={marka} onChangeText={setMarka} />
      <FormInput label="Model" placeholder="npr. Golf 7" value={model} onChangeText={setModel} />
      <FormInput
        label="Godina proizvodnje"
        placeholder="npr. 2018"
        value={godina}
        onChangeText={setGodina}
        keyboardType="numeric"
      />
      <FormInput
        label="Registracija"
        placeholder="npr. BG-123-AB"
        value={registracija}
        onChangeText={setRegistracija}
        autoCapitalize="characters"
      />
      <FormInput
        label="Kilometraža"
        placeholder="npr. 125000"
        value={kilometraza}
        onChangeText={setKilometraza}
        keyboardType="numeric"
      />

      <View style={{ height: 8 }} />
      <PrimaryButton title={editingCar ? 'Sačuvaj izmene' : 'Dodaj automobil'} onPress={handleSave} loading={loading} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f4f6f9', flexGrow: 1 },
});
