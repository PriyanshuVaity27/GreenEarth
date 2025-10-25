// client/src/api/leads/leads.api.js
import apiClient from '../client';

const BASE_URL = '/leads';

/**
 * @desc Get all leads visible to the current user (RBAC filtering is done on the backend).
 */
export const fetchLeads = async () => {
  const response = await apiClient.get(BASE_URL);
  return response.data.data; // Assuming responseHandler wraps data in a 'data' property
};

/**
 * @desc Create a new lead.
 */
export const createLead = async (leadData) => {
  const response = await apiClient.post(BASE_URL, leadData);
  return response.data.data;
};

/**
 * @desc Update a lead (Admin: direct, Employee: pending action).
 */
export const updateLead = async ({ id, data }) => {
  const response = await apiClient.put(`${BASE_URL}/${id}`, data);
  return response.data;
};

/**
 * @desc Delete a lead (Admin: direct, Employee: pending action).
 */
export const deleteLead = async (id) => {
  const response = await apiClient.delete(`${BASE_URL}/${id}`);
  return response.data;
};