// client/src/api/land/land.api.js
import apiClient from '../client';

const BASE_URL = '/land';

// Note: Axios converts formData to multipart/form-data automatically if it detects it.
export const createLand = async (formData) => {
    // The backend endpoint requires a multipart form for file uploads
    const response = await apiClient.post(BASE_URL, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

// Generic fetch/update/delete hooks will be used for Land, pointing to the base endpoint
export const fetchLand = async () => {
    const response = await apiClient.get(BASE_URL);
    return response.data.data;
};