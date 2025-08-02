import React, { createContext, useContext, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const login = async (username, password) => {
    try {
      const response = await axios.post('/api/auth/login', { username, password });
      setUser(response.data.user);
      return { success: true, message: response.data.message };
    } catch (err) {
      setError(err.response.data.message);
      return { success: false, message: err.response.data.message };
    }
  };

  const register = async (username, password, email, fullName) => {
    try {
      const response = await axios.post('/api/auth/register', { username, password, email, full_name: fullName });
      return { success: true, message: response.data.message };
    } catch (err) {
      setError(err.response.data.message);
      return { success: false, message: err.response.data.message };
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};