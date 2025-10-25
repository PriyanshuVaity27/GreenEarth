// client/src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { AUTH_TOKEN_KEY, USER_INFO_KEY } from '../lib/constants';
import * as authApi from '../api/auth.api'; // To be created next

const AuthContext = createContext();

const initialUser = localStorage.getItem(USER_INFO_KEY) 
  ? JSON.parse(localStorage.getItem(USER_INFO_KEY)) 
  : null;

const initialToken = localStorage.getItem(AUTH_TOKEN_KEY) || null;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(initialUser);
  const [token, setToken] = useState(initialToken);
  const isAuthenticated = !!user;

  // Login function
  const login = async (username, password) => {
    const data = await authApi.login({ username, password });
    
    // Save token and user info
    localStorage.setItem(AUTH_TOKEN_KEY, data.token);
    localStorage.setItem(USER_INFO_KEY, JSON.stringify(data));
    
    setUser(data);
    setToken(data.token);
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(USER_INFO_KEY);
    setUser(null);
    setToken(null);
  };

  const isAdmin = user && user.role === 'admin';
  const isEmployee = user && user.role === 'employee';

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, login, logout, isAdmin, isEmployee }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);