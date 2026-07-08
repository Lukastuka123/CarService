export const FIREBASE_API_KEY = 'AIzaSyBR0j_qpaUqiqR5ipqZOA7ettlgKb8dAk0';

export const FIREBASE_DATABASE_URL =
  'https://carservice-dd38f-default-rtdb.firebaseio.com';

export const AUTH_SIGN_UP_URL = `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${FIREBASE_API_KEY}`;
export const AUTH_SIGN_IN_URL = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FIREBASE_API_KEY}`;
export const AUTH_REFRESH_TOKEN_URL = `https://securetoken.googleapis.com/v1/token?key=${FIREBASE_API_KEY}`;
