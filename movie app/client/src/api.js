import axios from 'axios';

const api = axios.create({
  baseURL: '/api/movies',
});

export default api;
