const ERROR_MESSAGES = {
  EMAIL_EXISTS: 'Nalog sa ovom email adresom već postoji.',
  EMAIL_NOT_FOUND: 'Ne postoji nalog sa ovom email adresom.',
  INVALID_PASSWORD: 'Pogrešna lozinka.',
  INVALID_LOGIN_CREDENTIALS: 'Pogrešan email ili lozinka.',
  USER_DISABLED: 'Ovaj nalog je onemogućen.',
  WEAK_PASSWORD: 'Lozinka mora imati najmanje 6 karaktera.',
  INVALID_EMAIL: 'Email adresa nije validna.',
  MISSING_PASSWORD: 'Lozinka je obavezno polje.',
  TOKEN_EXPIRED: 'Sesija je istekla. Prijavite se ponovo.',
};

export const getFirebaseErrorMessage = (error) => {
  const code = error?.response?.data?.error?.message;
  if (code && ERROR_MESSAGES[code]) return ERROR_MESSAGES[code];
  if (code) return code;
  if (error?.message) return error.message;
  return 'Došlo je do greške. Pokušajte ponovo.';
};
