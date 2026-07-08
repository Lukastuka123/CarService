import React, { useEffect, useMemo, useState } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import useCars from '../../hooks/useCars';
import CarListItem from '../../components/CarListItem';
import FormInput from '../../components/FormInput';
import ScreenLoader from '../../components/ScreenLoader';
import ErrorMessage from '../../components/ErrorMessage';

export default function CarListScreen({ navigation }) {
  const { cars, loading, error, reload } = useCars();
  const [query, setQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', reload);
    return unsubscribe;
  }, [navigation, reload]);

  const filteredCars = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return cars;
    return cars.filter(
      (car) =>
        car.marka?.toLowerCase().includes(term) ||
        car.model?.toLowerCase().includes(term) ||
        car.registracija?.toLowerCase().includes(term)
    );
  }, [cars, query]);

  const onRefresh = async () => {
    setRefreshing(true);
    await reload();
    setRefreshing(false);
  };

  if (loading) return <ScreenLoader />;

  return (
    <View style={styles.container}>
      <View style={styles.searchWrapper}>
        <FormInput
          placeholder="Pretraga po marki, modelu ili registraciji..."
          value={query}
          onChangeText={setQuery}
          style={{ marginBottom: 0 }}
        />
      </View>

      <ErrorMessage message={error} />

      <FlatList
        data={filteredCars}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarListItem car={item} onPress={() => navigation.navigate('CarDetail', { carId: item.id })} />
        )}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {query ? 'Nema automobila koji odgovaraju pretrazi.' : 'Nemate dodatih automobila.'}
          </Text>
        }
        contentContainerStyle={{ paddingBottom: 90 }}
      />

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('CarForm')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f9' },
  searchWrapper: { paddingHorizontal: 16, paddingTop: 12 },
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
