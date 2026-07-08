import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CarsStackNavigator from './CarsStackNavigator';
import AppointmentsStackNavigator from './AppointmentsStackNavigator';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import Car from '../components/Car';
import Calendar from '../components/Calendar';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const Tab = createBottomTabNavigator();


const TAB_ICONS = {
  Automobili: (props) => <Car width={props.size} height={props.size} />,
  Zakazivanja: (props) => <Calendar width={props.size} height={props.size} fill={props.color} />,
  Profil: (props) => <MaterialCommunityIcons name="face-man" size={props.size} color={props.color} />,
};

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#1e3a5f',
        tabBarInactiveTintColor: '#9aa5b1',
        tabBarLabelStyle: { fontSize: 15, fontWeight: '600' },
        tabBarIcon: ({ color, size, focused }) => {
          const IconComponent = TAB_ICONS[route.name];
          return <IconComponent color={color} size={size} focused={focused} />;
        },
      })}
    >
      <Tab.Screen name="Automobili" component={CarsStackNavigator} />
      <Tab.Screen name="Zakazivanja" component={AppointmentsStackNavigator} />
      <Tab.Screen
        name="Profil"
        component={ProfileScreen}
        options={{
          headerShown: true,
          title: 'Profil',
          headerStyle: { backgroundColor: '#1e3a5f' },
          headerTintColor: '#fff',
        }}
      />
    </Tab.Navigator>
  );
}
