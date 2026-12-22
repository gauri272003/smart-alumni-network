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

export default API;
