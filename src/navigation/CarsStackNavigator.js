import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CarListScreen from '../screens/Cars/CarListScreen';
import CarDetailScreen from '../screens/Cars/CarDetailScreen';
import CarFormScreen from '../screens/Cars/CarFormScreen';
import ServiceFormScreen from '../screens/Services/ServiceFormScreen';
import AppointmentFormScreen from '../screens/Appointments/AppointmentFormScreen';

const Stack = createNativeStackNavigator();


export default function CarsStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#1e3a5f' }, headerTintColor: '#fff' }}>
      <Stack.Screen name="CarList" component={CarListScreen} options={{ title: 'Moji automobili' }} />
      <Stack.Screen name="CarDetail" component={CarDetailScreen} options={{ title: 'Detalji automobila' }} />
      <Stack.Screen name="CarForm" component={CarFormScreen} options={{ title: 'Automobil' }} />
      <Stack.Screen name="ServiceForm" component={ServiceFormScreen} options={{ title: 'Servis' }} />
      <Stack.Screen name="AppointmentForm" component={AppointmentFormScreen} options={{ title: 'Zakazivanje servisa' }} />
    </Stack.Navigator>
  );
}
