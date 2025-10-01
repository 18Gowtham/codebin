// src/context/AuthContext.tsx
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '../services/api';

// Get the initial token from localStorage
const initialToken = localStorage.getItem('token');

// If a token exists on initial load, set it on the axios instance immediately
if (initialToken) {
  api.defaults.headers.common['Authorization'] = `Bearer ${initialToken}`;
}

interface AuthContextType {
  token: string | null;
  isAuthenticated: boolean;
  login: (data: any) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(initialToken);

  useEffect(() => {
    // This effect now only syncs localStorage when the token state changes
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
      delete api.defaults.headers.common['Authorization'];
    }
  }, [token]);
  
  const register = async (data: any) => {
    await api.post('/auth/register', data);
  };

  const login = async (data: any) => {
    const response = await api.post('/auth/login', data);
    const receivedToken = response.data.token;
    if (receivedToken) {
      // --- THIS IS THE KEY FIX ---
      // Set the header IMMEDIATELY upon login
      api.defaults.headers.common['Authorization'] = `Bearer ${receivedToken}`;
      // -------------------------

      // Then set the state, which triggers the useEffect to save to localStorage
      setToken(receivedToken);
    }
  };

  const logout = () => {
    setToken(null);
  };

  const value = {
    token,
    isAuthenticated: !!token,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};