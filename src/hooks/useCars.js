import { useCallback, useEffect, useState } from 'react';
import carService from '../services/carService';
import useAuth from './useAuth';


export default function useCars() {
  const { user } = useAuth();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadCars = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const data = await carService.getCarsByOwner(user.idToken, user.uid);
      setCars(data);
    } catch (e) {
      setError('Neuspešno učitavanje automobila.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadCars();
  }, [loadCars]);

  const addCar = async (carData) => {
    const newCar = await carService.addCar(user.idToken, { ...carData, ownerId: user.uid });
    setCars((prev) => [...prev, newCar]);
    return newCar;
  };

  const updateCar = async (carId, carData) => {
    const updated = await carService.updateCar(user.idToken, carId, { ...carData, ownerId: user.uid });
    setCars((prev) => prev.map((c) => (c.id === carId ? updated : c)));
    return updated;
  };

  const removeCar = async (carId) => {
    await carService.deleteCar(user.idToken, carId);
    setCars((prev) => prev.filter((c) => c.id !== carId));
  };

  return { cars, loading, error, reload: loadCars, addCar, updateCar, removeCar };
}
