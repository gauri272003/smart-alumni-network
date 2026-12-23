import axios from 'axios';

// Backend address: set REACT_APP_API_URL when deploying (e.g. https://your-backend.onrender.com)
export const SERVER_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Photo address: Cloudinary photos are full links; local ones start with /uploads/
export const imageUrl = path => (!path || /^https?:\/\//.test(path) ? path : `${SERVER_URL}${path}`);

const API = axios.create({ baseURL: `${SERVER_URL}/api` });

API.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// If the saved login has expired (or was removed), sign out and go to the
// right login page instead of showing empty pages.
API.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401 && localStorage.getItem('token')) {
      let role = '';
      try { role = JSON.parse(localStorage.getItem('user'))?.role || ''; } catch {}
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = ['alumni', 'student', 'admin'].includes(role) ? `/${role}/login` : '/';
    }
    return Promise.reject(err);
  }
);

export default API;
