import axios from 'axios';
import { LoginCredentials, RegisterData, AuthResponse, Invoice, Transaction, Contract, DashboardStats } from '../types';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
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

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials: LoginCredentials): Promise<AuthResponse> =>
    api.post('/auth/login', credentials).then((res) => res.data),
  register: (data: RegisterData): Promise<AuthResponse> =>
    api.post('/auth/register', data).then((res) => res.data),
  getMe: (): Promise<User> =>
    api.get('/auth/me').then((res) => res.data),
};

export const invoiceAPI = {
  getAll: (): Promise<Invoice[]> =>
    api.get('/invoices').then((res) => res.data),
  getById: (id: string): Promise<Invoice> =>
    api.get(`/invoices/${id}`).then((res) => res.data),
  create: (data: Omit<Invoice, 'id' | 'createdAt' | 'updatedAt' | 'userId'>): Promise<Invoice> =>
    api.post('/invoices', data).then((res) => res.data),
  update: (id: string, data: Partial<Invoice>): Promise<Invoice> =>
    api.put(`/invoices/${id}`, data).then((res) => res.data),
  delete: (id: string): Promise<void> =>
    api.delete(`/invoices/${id}`).then((res) => res.data),
};

export const transactionAPI = {
  getAll: (): Promise<Transaction[]> =>
    api.get('/transactions').then((res) => res.data),
  getById: (id: string): Promise<Transaction> =>
    api.get(`/transactions/${id}`).then((res) => res.data),
  create: (data: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt' | 'userId'>): Promise<Transaction> =>
    api.post('/transactions', data).then((res) => res.data),
  update: (id: string, data: Partial<Transaction>): Promise<Transaction> =>
    api.put(`/transactions/${id}`, data).then((res) => res.data),
  delete: (id: string): Promise<void> =>
    api.delete(`/transactions/${id}`).then((res) => res.data),
};

export const contractAPI = {
  getAll: (): Promise<Contract[]> =>
    api.get('/contracts').then((res) => res.data),
  getById: (id: string): Promise<Contract> =>
    api.get(`/contracts/${id}`).then((res) => res.data),
  create: (data: Omit<Contract, 'id' | 'createdAt' | 'updatedAt' | 'userId'>): Promise<Contract> =>
    api.post('/contracts', data).then((res) => res.data),
  update: (id: string, data: Partial<Contract>): Promise<Contract> =>
    api.put(`/contracts/${id}`, data).then((res) => res.data),
  delete: (id: string): Promise<void> =>
    api.delete(`/contracts/${id}`).then((res) => res.data),
};

export const dashboardAPI = {
  getStats: (): Promise<DashboardStats> =>
    api.get('/dashboard/stats').then((res) => res.data),
};

export default api;