// client/src/api/auth.api.js
import apiClient from './client';

// @desc Authenticate user & get token
export const login = async (credentials) => {
  const response = await apiClient.post('/auth/login', credentials);
  return response.data;
};

// --- Admin Only Functions ---

// @desc Admin adds a new employee
export const registerEmployee = async (employeeData) => {
  // Requires Admin token in the interceptor
  const response = await apiClient.post('/auth/employees', employeeData);
  return response.data;
};

// @desc Admin deletes an employee
export const deleteEmployee = async (employeeId) => {
  // Requires Admin token in the interceptor
  const response = await apiClient.delete(`/auth/employees/${employeeId}`);
  return response.data;
};

// @desc Admin fetches all employees (For user management list)
export const getEmployees = async () => {
    // Requires Admin token in the interceptor
    // NOTE: This endpoint needs to be created on the backend (auth.controller)
    const response = await apiClient.get('/auth/employees');
    return response.data;
};