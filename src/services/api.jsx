import axios from 'axios';


const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


export const adminAPI = {
  login: (password) => API.post('/admin/login', { password }),
  getTeam: () => API.get('/admin/team')
};
export const employeeAPI = {

  getAll: () => API.get('/employees'),
 
  getById: (id) => API.get(`/employees/${id}`),
  

  create: (employeeData) => API.post('/employees', employeeData),

  update: (id, employeeData) => API.put(`/employees/${id}`, employeeData),
  
  delete: (id) => API.delete(`/employees/${id}`)
};

export const contactAPI = {

  submit: (contactData) => API.post('/contact', contactData),
  

  getAll: () => API.get('/contacts')
};


export const teamAPI = {

  getTeam: () => API.get('/team'),
  
  adminGetTeam: () => API.get('/admin/team'),
  
  
  addMember: (formData) => API.post('/team', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  
  updateMember: (id, formData) => API.put(`/team/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  

  deleteMember: (id) => API.delete(`/team/${id}`)
};

export const healthAPI = {
  check: () => API.get('/health')
};

export default API;