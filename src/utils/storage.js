import AsyncStorage from '@react-native-async-storage/async-storage';

const AUTH_STORAGE_KEY = '@carservice_auth_data';

export const saveAuthData = async (authData) => {
  await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authData));
};

export const getAuthData = async () => {
  const raw = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
};

export const clearAuthData = async () => {
  await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
};
