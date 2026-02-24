import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Add a request interceptor to attach token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // MUST have "Bearer "
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;