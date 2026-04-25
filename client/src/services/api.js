import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api'
});

API.interceptors.request.use((req) => {
    const token = localStorage.getItem('token');
    if (token) {
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);
export const submitComplaint = (data) => API.post('/complaints', data);
export const getMyComplaints = () => API.get('/complaints/my');
export const getAllComplaints = () => API.get('/complaints/all');
export const updateComplaint = (id, data) => API.put(`/complaints/${id}`, data);
export const getSchemes = () => API.get('/schemes');
export const addScheme = (data) => API.post('/schemes', data);
export const getAnnouncements = () => API.get('/announcements');
export const addAnnouncement = (data) => API.post('/announcements', data);