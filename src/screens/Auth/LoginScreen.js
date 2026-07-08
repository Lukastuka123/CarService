import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import useAuth from '../../hooks/useAuth';
import FormInput from '../../components/FormInput';
import PrimaryButton from '../../components/PrimaryButton';
import ErrorMessage from '../../components/ErrorMessage';
import { isValidEmail } from '../../utils/validators';

export default function LoginScreen({ navigation }) {
  const { login, authError, setAuthError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLocalError(null);
    setAuthError(null);
    if (!isValidEmail(email)) {
      setLocalError('Unesite validnu email adresu.');
      return;
    }
    if (!password) {
      setLocalError('Unesite lozinku.');
      return;
    }
    setLoading(true);
    await login(email.trim(), password);
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>CarService</Text>
        <Text style={styles.subtitle}>Prijavite se na svoj nalog</Text>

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
          placeholder="Lozinka"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <PrimaryButton title="Prijavi se" onPress={handleLogin} loading={loading} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Nemate nalog?</Text>
          <Text style={styles.link} onPress={() => navigation.navigate('Register')}>
            {' '}Registrujte se
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 24, backgroundColor: '#f4f6f9' },
  title: { fontSize: 32, fontWeight: '800', color: '#1e3a5f', textAlign: 'center' },
  subtitle: { fontSize: 15, color: '#6b7a90', textAlign: 'center', marginBottom: 28 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 18 },
  footerText: { color: '#6b7a90' },
  link: { color: '#1e3a5f', fontWeight: '700' },
});
