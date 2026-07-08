import React from 'react';
import { View, Text, StyleSheet, Alert, SafeAreaView } from 'react-native';
import useAuth from '../../hooks/useAuth';
import PrimaryButton from '../../components/PrimaryButton';

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert('Odjava', 'Da li želite da se odjavite?', [
      { text: 'Otkaži', style: 'cancel' },
      { text: 'Odjavi se', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.avatar}>👤</Text>
        <Text style={styles.email}>{user?.email}</Text>
        <Text style={styles.uid}>ID korisnika: {user?.uid}</Text>
      </View>

      <PrimaryButton title="Odjavi se" variant="danger" onPress={handleLogout} style={{ marginTop: 20 }} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f9', padding: 20 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5eaf0',
  },
  avatar: { fontSize: 48, marginBottom: 10 },
  email: { fontSize: 17, fontWeight: '700', color: '#1a2331' },
  uid: { fontSize: 12, color: '#6b7a90', marginTop: 6 },
});
