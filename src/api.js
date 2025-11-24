import axios from 'axios';

export const API_BASE = 'https://backendapptcc-production.up.railway.app/';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 5000,
});

export default api;
