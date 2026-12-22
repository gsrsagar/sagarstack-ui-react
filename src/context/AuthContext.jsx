import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api/services';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('sagarstack_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem('sagarstack_token'));

  useEffect(() => {
    if (user) {
      localStorage.setItem('sagarstack_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('sagarstack_user');
    }
  }, [user]);

  const login = async (email, password) => {
    const res = await authApi.login({ email, password });
    const data = res.data;
    const accessToken = data.accessToken || data.token || data.jwt;
    const refreshToken = data.refreshToken;
    if (accessToken) {
      localStorage.setItem('sagarstack_token', accessToken);
      setToken(accessToken);
    }
    if (refreshToken) {
      localStorage.setItem('sagarstack_refresh_token', refreshToken);
    }
    const userObj = data.user || {
      email,
      fullName: data.fullName || email.split('@')[0],
      role: data.role || 'ADMIN',
    };
    setUser(userObj);
    return userObj;
  };

  const register = async ({ email, password, fullName, role = 'ADMIN' }) => {
    const res = await authApi.register({ email, password, fullName, role });
    const data = res.data;
    const accessToken = data.accessToken || data.token || data.jwt;
    if (accessToken) {
      localStorage.setItem('sagarstack_token', accessToken);
      setToken(accessToken);
    }
    const userObj = data.user || { email, fullName, role };
    setUser(userObj);
    return userObj;
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch {
      // ignore logout API errors
    }
    localStorage.removeItem('sagarstack_token');
    localStorage.removeItem('sagarstack_refresh_token');
    localStorage.removeItem('sagarstack_user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
