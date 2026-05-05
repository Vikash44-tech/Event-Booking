import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      if (res.data.success) {
        setUser(res.data.user);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        localStorage.setItem('token', res.data.token);
        return { success: true };
      }
      return { success: false, message: 'Login failed' };
    } catch (err) {
      return { 
        success: false, 
        message: err.response?.data?.message || 'Invalid email or password' 
      };
    }
  };

  const signup = async (userData) => {
    try {
      const res = await api.post('/auth/register', userData);
      if (res.data.success) {
        return { success: true };
      }
      return { success: false, message: 'Signup failed' };
    } catch (err) {
      return { 
        success: false, 
        message: err.response?.data?.message || 'User already exists or registration failed' 
      };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
