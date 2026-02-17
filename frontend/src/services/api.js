import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (name, email, password) => api.post('/auth/register', { name, email, password })
};

// News API
export const newsAPI = {
  analyze: (content, url) => api.post('/news/analyze', { content, url }),
  getHistory: () => api.get('/news/history')
};

// Admin API
export const adminAPI = {
  getAnalytics: () => api.get('/admin/analytics'),
  addBlacklist: (domain, reason) => api.post('/admin/blacklist', { domain, reason }),
  getBlacklist: () => api.get('/admin/blacklist'),
  removeBlacklist: (id) => api.delete(`/admin/blacklist/${id}`),
  getUsers: () => api.get('/admin/users')
};

export default api;
