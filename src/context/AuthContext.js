import React, { createContext, useEffect, useState } from 'react';
import authService from '../services/authService';
import { saveAuthData, getAuthData, clearAuthData } from '../utils/storage';
import { getFirebaseErrorMessage } from '../utils/firebaseErrorMessages';


export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    tryAutoLogin();
  }, []);


  const tryAutoLogin = async () => {
    try {
      const stored = await getAuthData();
      if (stored?.refreshToken) {
        const refreshed = await authService.refreshIdToken(stored.refreshToken);
        const authData = {
          uid: stored.uid,
          email: stored.email,
          idToken: refreshed.idToken,
          refreshToken: refreshed.refreshToken,
        };
        await saveAuthData(authData);
        setUser(authData);
      }
    } catch (e) {
      await clearAuthData();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const register = async (email, password) => {
    setAuthError(null);
    try {
      const data = await authService.register(email, password);
      const authData = {
        uid: data.localId,
        email: data.email,
        idToken: data.idToken,
        refreshToken: data.refreshToken,
      };
      await saveAuthData(authData);
      setUser(authData);
      return true;
    } catch (e) {
      setAuthError(getFirebaseErrorMessage(e));
      return false;
    }
  };

  const login = async (email, password) => {
    setAuthError(null);
    try {
      const data = await authService.login(email, password);
      const authData = {
        uid: data.localId,
        email: data.email,
        idToken: data.idToken,
        refreshToken: data.refreshToken,
      };
      await saveAuthData(authData);
      setUser(authData);
      return true;
    } catch (e) {
      setAuthError(getFirebaseErrorMessage(e));
      return false;
    }
  };

  const logout = async () => {
    await clearAuthData();
    setUser(null);
  };

  const forceLogout = async () => {
    await clearAuthData();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, authError, setAuthError, register, login, logout, forceLogout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
