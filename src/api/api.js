import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor: Automatically attach Authorization token if it exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); 
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle global API errors (like 401 Unauthorized or 500 Server Errors)
api.interceptors.response.use(
  (response) => response, 
  (error) => {
    if (error.response) {
      // Token expired or user is unauthorized
      if (error.response.status === 401) {
        console.warn("Unauthorized or Session Expired! Evicting credentials...");
        
        // 1. Wipe BOTH session keys out of storage safely
        localStorage.removeItem("token");
        localStorage.removeItem("user"); 
        
        // 2. Un-commented and added the expired flag parameter to alert the user
        window.location.href = "/login?expired=true";
      }
      
      // Server-side errors
      if (error.response.status === 500) {
        console.error("Internal Server Error. Please try again later.");
      }
    } else if (error.request) {
      // Request was made but no response was received (Network issues)
      console.error("Network error. Please check your internet connection.");
    }
    
    return Promise.reject(error);
  }
);

export default api;