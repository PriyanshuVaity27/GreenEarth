// client/src/api/client.js
import axios from 'axios';
import { AUTH_TOKEN_KEY } from '../lib/constants';

// Create a custom Axios instance
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach the Authorization header
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle token expiration/401 errors globally
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token expired or invalid. Clear storage and redirect to login
      localStorage.removeItem(AUTH_TOKEN_KEY);
      // NOTE: In a real app, you'd trigger a context function to redirect
      console.error("Authentication failed or token expired. Logging out.");
      // window.location.href = '/login'; 
    }
    return Promise.reject(error);
  }
);

export default apiClient;