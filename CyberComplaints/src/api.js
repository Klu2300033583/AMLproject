import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:5000' });

export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const getComplaints = (token) => API.get('/complaints', { headers: { Authorization: `Bearer ${token}` }});
export const fileComplaint = (data, token) => API.post('/complaints', data, { headers: { Authorization: `Bearer ${token}` }});
export const updateStatus = (id, status, token) => API.put(`/complaints/${id}/status`, { status }, { headers: { Authorization: `Bearer ${token}` }});
