import { useCallback, useEffect, useState } from 'react';
import appointmentService from '../services/appointmentService';
import useAuth from './useAuth';


export default function useAppointments() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadAppointments = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const data = await appointmentService.getAppointmentsByOwner(user.idToken, user.uid);
      data.sort((a, b) => (a.datum < b.datum ? -1 : 1));
      setAppointments(data);
    } catch (e) {
      setError('Neuspešno učitavanje zakazivanja.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const removeAppointment = async (appointmentId) => {
    await appointmentService.deleteAppointment(user.idToken, appointmentId);
    setAppointments((prev) => prev.filter((a) => a.id !== appointmentId));
  };

  return { appointments, loading, error, reload: loadAppointments, removeAppointment };
}
