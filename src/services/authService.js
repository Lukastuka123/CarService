import axios from 'axios';
import {
  AUTH_SIGN_UP_URL,
  AUTH_SIGN_IN_URL,
  AUTH_REFRESH_TOKEN_URL,
} from '../config/firebaseConfig';

const register = async (email, password) => {
  const response = await axios.post(AUTH_SIGN_UP_URL, {
    email,
    password,
    returnSecureToken: true,
  });
  return response.data;
};

const login = async (email, password) => {
  const response = await axios.post(AUTH_SIGN_IN_URL, {
    email,
    password,
    returnSecureToken: true,
  });
  return response.data;
};

const refreshIdToken = async (refreshToken) => {
  const response = await axios.post(
    AUTH_REFRESH_TOKEN_URL,
    `grant_type=refresh_token&refresh_token=${refreshToken}`,
    { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
  );
  return {
    idToken: response.data.id_token,
    refreshToken: response.data.refresh_token,
    userId: response.data.user_id,
    expiresIn: response.data.expires_in,
  };
};

export default { register, login, refreshIdToken };
