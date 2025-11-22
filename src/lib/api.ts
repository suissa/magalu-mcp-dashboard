import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://sandbox.api.magalu.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('magalu_token');
  const sellerId = localStorage.getItem('magalu_seller_id');
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  if (sellerId) {
    config.headers['X-Seller-Id'] = sellerId;
  }
  
  return config;
});

export default api;
