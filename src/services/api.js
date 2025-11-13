import axios from "axios";


const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";


const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});


api.interceptors.request.use(async (config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getAllCrops = () => api.get("/crops");


export const getCropById = (id) => api.get(`/crops/${id}`);


export const addCrop = (cropData) => api.post("/crops", cropData);


export const updateCrop = (id, cropData) => api.put(`/crops/${id}`, cropData);


export const deleteCrop = (id) => api.delete(`/crops/${id}`);


export const saveUser = (userData) => api.post("/users", userData);


export const getUserProfile = (uid) => api.get(`/users/${uid}`);


export const updateUserProfile = (uid, data) => api.put(`/users/${uid}`, data);


export const sendInterest = (cropId, interestedUser) =>
  api.post(`/crops/${cropId}/interest`, interestedUser);


export const getUserInterests = (uid) => api.get(`/users/${uid}/interests`);

export default api;
