import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

// Request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle common errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear token if expired or unauthorized
      if (localStorage.getItem('token')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    return Promise.reject(error);
  }
);

// Auth Services
export const authService = {
  login: async (credentials) => {
    const res = await api.post('/auth/login', credentials);
    return res.data;
  },
  signup: async (userData) => {
    const res = await api.post('/auth/signup', userData);
    return res.data;
  },
  getCurrentUser: async () => {
    const res = await api.get('/auth/me');
    return res.data;
  },
};

// Listing Services
export const listingService = {
  getAll: async (params = {}) => {
    const res = await api.get('/listings', { params });
    return res.data;
  },
  getById: async (id) => {
    const res = await api.get(`/listings/${id}`);
    return res.data;
  },
  create: async (data) => {
    const isFormData = data instanceof FormData;
    const res = await api.post('/listings', data, {
      headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : { 'Content-Type': 'application/json' },
    });
    return res.data;
  },
  update: async (id, data) => {
    const isFormData = data instanceof FormData;
    const res = await api.put(`/listings/${id}`, data, {
      headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : { 'Content-Type': 'application/json' },
    });
    return res.data;
  },
  delete: async (id) => {
    const res = await api.delete(`/listings/${id}`);
    return res.data;
  },
};

// Review Services
export const reviewService = {
  create: async (listingId, reviewData) => {
    const res = await api.post(`/listings/${listingId}/reviews`, { review: reviewData });
    return res.data;
  },
  delete: async (listingId, reviewId) => {
    const res = await api.delete(`/listings/${listingId}/reviews/${reviewId}`);
    return res.data;
  },
};

export default api;
