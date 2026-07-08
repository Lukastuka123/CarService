import axios from 'axios';
import { FIREBASE_DATABASE_URL } from '../config/firebaseConfig';

const carsUrl = (path = '') => `${FIREBASE_DATABASE_URL}/cars${path}.json`;

const toArray = (data) => {
  if (!data) return [];
  return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
};

const getCarsByOwner = async (idToken, ownerId) => {
  const url = `${carsUrl()}?auth=${idToken}&orderBy="ownerId"&equalTo="${ownerId}"`;
  const response = await axios.get(url);
  return toArray(response.data);
};

const getCarById = async (idToken, carId) => {
  const url = `${carsUrl(`/${carId}`)}?auth=${idToken}`;
  const response = await axios.get(url);
  if (!response.data) return null;
  return { id: carId, ...response.data };
};

const addCar = async (idToken, car) => {
  const url = `${carsUrl()}?auth=${idToken}`;
  const response = await axios.post(url, car);
  return { id: response.data.name, ...car };
};

const updateCar = async (idToken, carId, car) => {
  const url = `${carsUrl(`/${carId}`)}?auth=${idToken}`;
  await axios.patch(url, car);
  return { id: carId, ...car };
};

const deleteCar = async (idToken, carId) => {
  const url = `${carsUrl(`/${carId}`)}?auth=${idToken}`;
  await axios.delete(url);
};

export default { getCarsByOwner, getCarById, addCar, updateCar, deleteCar };
