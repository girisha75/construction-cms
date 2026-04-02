import axios from 'axios';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.trim() || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// CMS Service
export const cmsService = {
  getSettings: () => api.get('/cms'),
  updateSettings: (data) => api.put('/cms', data),
};

// User Service  
export const userService = {
  getAll: () => api.get('/users'),
  create: (data) => api.post('/users', data),
};


// Interceptor for Auth Token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  signup: (userData) => api.post('/auth/signup', userData),
  getMe: () => api.get('/auth/me'),
};

export const ownerAuthService = {
  login: (payload) => api.post('/auth/owner/login', payload),
  mfaInitiate: (payload) => api.post('/auth/owner/mfa/initiate', payload),
  mfaVerify: (payload) => api.post('/auth/owner/mfa/verify', payload),
};

export const projectService = {
  getAll: () => api.get('/projects/'),
  getOne: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post('/projects/', data),
  getGlobalSummary: () => api.get('/projects/global-summary'),
};

export const securityService = {
  getDevices: () => api.get('/security/devices'),
  revokeDevice: (id) => api.post(`/security/devices/${id}/revoke`),
};

export const engineerService = {
  getAll: (location) =>
    api.get('/engineers/', {
      params: location ? { location } : undefined,
    }),
  create: (data) => api.post('/engineers/', data),
};

export const ownerService = {
  listPendingApprovals: () => api.get('/owner/approvals/pending'),
  listApprovalHistory: () => api.get('/owner/approvals/history'),
  approve: (approvalId, signature) => api.post(`/owner/approvals/${approvalId}/approve`, { signature }),
  reject: (approvalId, signature, remarks) =>
    api.post(`/owner/approvals/${approvalId}/reject`, { signature, remarks }),

  getPaymentLockStatus: () => api.get('/owner/payment-lock/status'),
  activatePaymentLock: (reason) => api.post('/owner/payment-lock/activate', { reason }),
  releasePaymentLock: (signature) => api.post('/owner/payment-lock/release', { signature }),

  listActiveOverrides: () => api.get('/owner/emergency-overrides/active'),
  createOverride: (payload) => api.post('/owner/emergency-overrides', payload),
  terminateOverride: (overrideId) => api.post(`/owner/emergency-overrides/${overrideId}/terminate`),

  listAudit: () => api.get('/owner/audit'),
};

export const aiService = {
  houseDemo: (data) => api.post('/ai/house-demo', data),
};

export default api;
