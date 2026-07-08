import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppointmentListScreen from '../screens/Appointments/AppointmentListScreen';
import AppointmentFormScreen from '../screens/Appointments/AppointmentFormScreen';

const Stack = createNativeStackNavigator();


export default function AppointmentsStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#1e3a5f' }, headerTintColor: '#fff' }}>
      <Stack.Screen
        name="AppointmentList"
        component={AppointmentListScreen}
        options={{ title: 'Zakazani servisi' }}
      />
      <Stack.Screen
        name="AppointmentForm"
        component={AppointmentFormScreen}
        options={{ title: 'Zakazivanje servisa' }}
      />
    </Stack.Navigator>
  );
}
