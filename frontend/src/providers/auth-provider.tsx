'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '@/lib/api';

interface AuthContextType {
  isAuthenticated: boolean;
  username: string | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  username: null,
  loading: true,
  login: async () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('keeva_token');
    const user = localStorage.getItem('keeva_user');
    if (token && user) {
      setIsAuthenticated(true);
      setUsername(user);
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (user: string, password: string) => {
    const response = await authApi.login(user, password);
    const { token, username: name } = response.data.data;
    localStorage.setItem('keeva_token', token);
    localStorage.setItem('keeva_user', name);
    setIsAuthenticated(true);
    setUsername(name);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('keeva_token');
    localStorage.removeItem('keeva_user');
    setIsAuthenticated(false);
    setUsername(null);
    window.location.href = '/login';
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, username, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
