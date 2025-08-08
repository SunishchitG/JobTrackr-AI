import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      // Optionally load user info here from backend if you have an endpoint
      setUser({}); // Minimal placeholder for logged-in state, or fetch real user data
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      localStorage.removeItem('token');
      setUser(null);
      delete api.defaults.headers.common['Authorization'];
    }
  }, [token]);

  async function login(email, password) {
    try {
      const { data } = await api.post('/api/auth/login', { email, password });
      setToken(data.token);
      toast.success('Login successful');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
      return false;
    }
  }

  async function register(email, password) {
    try {
      await api.post('/api/auth/register', { email, password });
      toast.success('Registration successful, please login');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
      return false;
    }
  }

  function logout() {
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register, token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

