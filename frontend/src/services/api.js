import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

export const companiesAPI = {
  getAll: (params) => api.get('/companies', { params }),
  getById: (id) => api.get(`/companies/${id}`),
  create: (data) => api.post('/companies', data),
};

export const jobFairsAPI = {
  getAll: () => api.get('/jobfairs'),
  getById: (id) => api.get(`/jobfairs/${id}`),
  create: (data) => api.post('/jobfairs', data),
};

export const jobsAPI = {
  getAll: (params) => api.get('/jobs', { params }),
  getById: (id) => api.get(`/jobs/${id}`),
  getByFair: (jobFairId) => api.get('/jobs', { params: { jobFairId } }),
  create: (data) => api.post('/jobs', data),
};

export const meetingsAPI = {
  getAll: () => api.get('/meetings'),
  create: (data) => api.post('/meetings', data),
  updateStatus: (id, status) => api.patch(`/meetings/${id}/status`, { status }),
};

export const applicationsAPI = {
  apply: (data) => api.post('/applications', data),
  getAll: () => api.get('/applications'),
  getMyJobIds: () => api.get('/applications/my-job-ids'),
};

export const meetingSlotsAPI = {
  getByCompany: (companyId) => api.get('/meeting-slots', { params: { companyId } }),
};

export default api;
