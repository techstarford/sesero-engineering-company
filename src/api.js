import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Projects
export const getProjects = (category = '') => axios.get(`${API_URL}/projects${category ? `?category=${category}` : ''}`);
export const getProjectDetails = (id) => axios.get(`${API_URL}/projects/${id}`);

// Services
export const getServices = () => axios.get(`${API_URL}/services`);

// Contact
export const submitContact = (contactData) => axios.post(`${API_URL}/contact`, contactData);

// Auth
export const login = (email, password) => axios.post(`${API_URL}/users/login`, { email, password });
export const register = (name, email, password) => axios.post(`${API_URL}/users/register`, { name, email, password });
export const getProfile = (token) => axios.get(`${API_URL}/users/profile`, {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

// Admin functions
export const createProject = (projectData, token) => axios.post(`${API_URL}/projects`, projectData, {
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'multipart/form-data',
  },
});