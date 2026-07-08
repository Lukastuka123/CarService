import { useCallback, useEffect, useState } from 'react';
import serviceService from '../services/serviceService';
import useAuth from './useAuth';


export default function useServices(carId) {
  const { user } = useAuth();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadServices = useCallback(async () => {
    if (!user || !carId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await serviceService.getServicesByCar(user.idToken, carId);
      setServices(data);
    } catch (e) {
      setError('Neuspešno učitavanje servisa.');
    } finally {
      setLoading(false);
    }
  }, [user, carId]);

  useEffect(() => {
    loadServices();
  }, [loadServices]);

  const addService = async (serviceData) => {
    const newService = await serviceService.addService(user.idToken, {
      ...serviceData,
      carId,
      ownerId: user.uid,
    });
    setServices((prev) => [...prev, newService]);
    return newService;
  };

  const updateService = async (serviceId, serviceData) => {
    const updated = await serviceService.updateService(user.idToken, serviceId, {
      ...serviceData,
      carId,
      ownerId: user.uid,
    });
    setServices((prev) => prev.map((s) => (s.id === serviceId ? updated : s)));
    return updated;
  };

  const removeService = async (serviceId) => {
    await serviceService.deleteService(user.idToken, serviceId);
    setServices((prev) => prev.filter((s) => s.id !== serviceId));
  };

  return { services, loading, error, reload: loadServices, addService, updateService, removeService };
}
