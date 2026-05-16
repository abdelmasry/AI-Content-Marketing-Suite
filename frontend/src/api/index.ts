import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const generateContent = (data: any) => api.post('/generate', data);
export const generateImage = (data: any) => api.post('/image', data);
export const improveContent = (data: any) => api.post('/improve', data);
export const getHistory = () => api.get('/history');
export const deleteHistoryItem = (id: any) => api.delete(`/history/${id}`);

export default api;
