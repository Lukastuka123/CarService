import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import useAuth from '../../hooks/useAuth';
import FormInput from '../../components/FormInput';
import PrimaryButton from '../../components/PrimaryButton';
import ErrorMessage from '../../components/ErrorMessage';
import { isValidEmail } from '../../utils/validators';

export default function RegisterScreen({ navigation }) {
  const { register, authError, setAuthError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLocalError(null);
    setAuthError(null);
    if (!isValidEmail(email)) {
      setLocalError('Unesite validnu email adresu.');
      return;
    }
    if (password.length < 6) {
      setLocalError('Lozinka mora imati najmanje 6 karaktera.');
      return;
    }
    if (password !== confirmPassword) {
      setLocalError('Lozinke se ne poklapaju.');
      return;
    }
    setLoading(true);
    await register(email.trim(), password);
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Kreiraj nalog</Text>
        <Text style={styles.subtitle}>Registrujte se za CarService</Text>

        <ErrorMessage message={localError || authError} />

        <FormInput
          label="Email"
          placeholder="primer@email.com"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <FormInput
          label="Lozinka"
          placeholder="Najmanje 6 karaktera"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <FormInput
          label="Potvrda lozinke"
          placeholder="Ponovite lozinku"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        <PrimaryButton title="Registruj se" onPress={handleRegister} loading={loading} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Već imate nalog?</Text>
          <Text style={styles.link} onPress={() => navigation.navigate('Login')}>
            {' '}Prijavite se
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 24, backgroundColor: '#f4f6f9' },
  title: { fontSize: 28, fontWeight: '800', color: '#1e3a5f', textAlign: 'center' },
  subtitle: { fontSize: 15, color: '#6b7a90', textAlign: 'center', marginBottom: 28 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 18 },
  footerText: { color: '#6b7a90' },
  link: { color: '#1e3a5f', fontWeight: '700' },
});
