import axios from 'axios';

export const TOKEN_KEY = 'taskmatrix_token';
export const USER_KEY = 'taskmatrix_user';

const normalizeBaseUrl = (rawUrl) => {
  const fallback = 'http://localhost:5000/api';
  if (!rawUrl || !String(rawUrl).trim()) {
    return fallback;
  }
  const cleaned = String(rawUrl).trim().replace(/\/+$/, '');
  return cleaned.endsWith('/api') ? cleaned : `${cleaned}/api`;
};

const api = axios.create({
  baseURL: normalizeBaseUrl(import.meta.env.VITE_API_URL),
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Attach Bearer token to every outgoing request if present
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401/403 and network errors consistently
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      return Promise.reject(
        new Error('Unable to reach the server. Please check your connection or backend status.')
      );
    }

    const { status, data } = error.response;

    if (status === 401) {
      // Clear stale token/user on unauthorized responses (except login/register attempts)
      const requestUrl = error.config?.url || '';
      if (!requestUrl.includes('/auth/login') && !requestUrl.includes('/auth/register')) {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        window.dispatchEvent(new Event('auth:unauthorized'));
      }
    }

    if (status === 403) {
      return Promise.reject(
        new Error(data?.message || 'You do not have permission to perform this action.')
      );
    }

    return Promise.reject(new Error(data?.message || 'Something went wrong. Please try again.'));
  }
);

export default api;
