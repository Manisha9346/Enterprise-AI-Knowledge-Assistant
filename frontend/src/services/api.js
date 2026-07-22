import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to automatically attach JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export const authAPI = {
  login: (email, password) => api.post('/api/auth/login', { email, password }),
  register: (email, password, full_name, role = 'user') => api.post('/api/auth/register', { email, password, full_name, role }),
  getMe: () => api.get('/api/auth/me'),
};

export const workspacesAPI = {
  getAll: () => api.get('/api/workspaces'),
  create: (name, description, color) => api.post('/api/workspaces', { name, description, color }),
  delete: (id) => api.delete(`/api/workspaces/${id}`),
};

export const documentsAPI = {
  getAll: (workspaceId) => api.get('/api/documents', { params: { workspace_id: workspaceId } }),
  upload: (formData) => api.post('/api/documents/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  delete: (id) => api.delete(`/api/documents/${id}`),
  compare: (documentIds) => api.post('/api/documents/compare', { document_ids: documentIds }),
};

export const chatAPI = {
  query: (query, workspaceId, sessionId) => api.post('/api/chat/query', { query, workspace_id: workspaceId, session_id: sessionId }),
  getSessions: () => api.get('/api/chat/sessions'),
  getSessionHistory: (sessionId) => api.get(`/api/chat/sessions/${sessionId}`),
  submitFeedback: (messageId, rating, comment) => api.post('/api/chat/feedback', { message_id: messageId, rating, comment }),
};

export const analyticsAPI = {
  getDashboard: () => api.get('/api/analytics/dashboard'),
};

export default api;
