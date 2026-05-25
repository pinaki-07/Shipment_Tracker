import axios from 'axios';

const BASE_URL = 'http://localhost:8080';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/api/auth/register', data),
  login: (data) => api.post('/api/auth/login', data),
};

export const shipmentAPI = {
  create: (data) => api.post('/api/shipments/create', data),
  getOpen: () => api.get('/api/shipments/open'),
  getMine: () => api.get('/api/shipments/mine'),
  updateStatus: (id, status) => api.put(`/api/shipments/${id}/status?status=${status}`),
  track: (trackingId) => api.get(`/api/track/${trackingId}`),
};

export const bidAPI = {
  place: (data) => api.post('/api/bids/place', data),
  getForShipment: (shipmentId) => api.get(`/api/bids/shipment/${shipmentId}`),
  accept: (bidId) => api.put(`/api/bids/${bidId}/accept`),
};

export const trackingAPI = {
  sendLocation: (data) => api.post('/api/track/location', data),
  getLastLocation: (shipmentId) => api.get(`/api/track/location/${shipmentId}`),
};

export default api;