import axios from 'axios';
import { FIREBASE_DATABASE_URL } from '../config/firebaseConfig';



const appointmentsUrl = (path = '') => `${FIREBASE_DATABASE_URL}/appointments${path}.json`;

const toArray = (data) => {
  if (!data) return [];
  return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
};


const getAppointmentsByCar = async (idToken, carId) => {
  const url = `${appointmentsUrl()}?auth=${idToken}&orderBy="carId"&equalTo="${carId}"`;
  const response = await axios.get(url);
  return toArray(response.data);
};


const getAppointmentsByOwner = async (idToken, ownerId) => {
  const url = `${appointmentsUrl()}?auth=${idToken}&orderBy="ownerId"&equalTo="${ownerId}"`;
  const response = await axios.get(url);
  return toArray(response.data);
};


const addAppointment = async (idToken, appointment) => {
  const url = `${appointmentsUrl()}?auth=${idToken}`;
  const response = await axios.post(url, appointment);
  return { id: response.data.name, ...appointment };
};


const updateAppointment = async (idToken, appointmentId, appointment) => {
  const url = `${appointmentsUrl(`/${appointmentId}`)}?auth=${idToken}`;
  await axios.patch(url, appointment);
  return { id: appointmentId, ...appointment };
};


const deleteAppointment = async (idToken, appointmentId) => {
  const url = `${appointmentsUrl(`/${appointmentId}`)}?auth=${idToken}`;
  await axios.delete(url);
};

export default {
  getAppointmentsByCar,
  getAppointmentsByOwner,
  addAppointment,
  updateAppointment,
  deleteAppointment,
};
