import axios from 'axios';
import { FIREBASE_DATABASE_URL } from '../config/firebaseConfig';

const servicesUrl = (path = '') => `${FIREBASE_DATABASE_URL}/services${path}.json`;

const toArray = (data) => {
  if (!data) return [];
  return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
};

const getServicesByCar = async (idToken, carId) => {
  const url = `${servicesUrl()}?auth=${idToken}&orderBy="carId"&equalTo="${carId}"`;
  const response = await axios.get(url);
  return toArray(response.data);
};

const getServicesByOwner = async (idToken, ownerId) => {
  const url = `${servicesUrl()}?auth=${idToken}&orderBy="ownerId"&equalTo="${ownerId}"`;
  const response = await axios.get(url);
  return toArray(response.data);
};

const addService = async (idToken, service) => {
  const url = `${servicesUrl()}?auth=${idToken}`;
  const response = await axios.post(url, service);
  return { id: response.data.name, ...service };
};

const updateService = async (idToken, serviceId, service) => {
  const url = `${servicesUrl(`/${serviceId}`)}?auth=${idToken}`;
  await axios.patch(url, service);
  return { id: serviceId, ...service };
};

const deleteService = async (idToken, serviceId) => {
  const url = `${servicesUrl(`/${serviceId}`)}?auth=${idToken}`;
  await axios.delete(url);
};

export default {
  getServicesByCar,
  getServicesByOwner,
  addService,
  updateService,
  deleteService,
};
