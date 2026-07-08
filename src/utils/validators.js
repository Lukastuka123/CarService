export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());

export const isValidDateFormat = (dateString) => /^\d{4}-\d{2}-\d{2}$/.test(dateString);

export const isDateInPast = (dateString) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(`${dateString}T00:00:00`);
  return date.getTime() < today.getTime();
};

export const isPositiveNumber = (value) => value !== '' && !isNaN(value) && Number(value) >= 0;

export const isMileageGreaterThanLast = (newMileage, lastMileage) =>
  Number(newMileage) > Number(lastMileage);

export const hasAppointmentOnSameDay = (appointments, carId, date, excludeAppointmentId = null) =>
  appointments.some(
    (appointment) =>
      appointment.carId === carId &&
      appointment.datum === date &&
      appointment.id !== excludeAppointmentId
  );

export const validateCarForm = ({ marka, model, godina, registracija, kilometraza }) => {
  if (!marka.trim()) return 'Marka je obavezno polje.';
  if (!model.trim()) return 'Model je obavezno polje.';
  if (!registracija.trim()) return 'Registracija je obavezno polje.';
  const yearNumber = Number(godina);
  const currentYear = new Date().getFullYear();
  if (!godina || isNaN(yearNumber) || yearNumber < 1950 || yearNumber > currentYear + 1) {
    return `Godina mora biti broj između 1950 i ${currentYear + 1}.`;
  }
  if (!isPositiveNumber(kilometraza)) return 'Kilometraža mora biti pozitivan broj.';
  return null;
};

export const validateServiceForm = ({ datum, tipServisa, kilometraza, cena }) => {
  if (!isValidDateFormat(datum)) return 'Datum mora biti u formatu GGGG-MM-DD.';
  if (!tipServisa) return 'Tip servisa je obavezno polje.';
  if (!isPositiveNumber(kilometraza)) return 'Kilometraža mora biti pozitivan broj.';
  if (!isPositiveNumber(cena)) return 'Cena mora biti pozitivan broj.';
  return null;
};
