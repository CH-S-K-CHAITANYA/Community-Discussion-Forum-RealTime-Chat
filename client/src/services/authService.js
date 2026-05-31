import axios from 'axios';

const API_URL = '/api/auth';

/**
 * Auth Service
 * Handles all authentication-related API calls
 */
const authService = {
  // Register new user
  register: async (userData) => {
    const response = await axios.post(`${API_URL}/register`, userData);
    return response.data;
  },

  // Login user
  login: async (credentials) => {
    const response = await axios.post(`${API_URL}/login`, credentials);
    return response.data;
  },

  // Logout user
  logout: async () => {
    const response = await axios.post(`${API_URL}/logout`);
    return response.data;
  },

  // Get current user
  getMe: async () => {
    const response = await axios.get(`${API_URL}/me`);
    return response.data;
  },

  // Update profile
  updateProfile: async (profileData) => {
    const response = await axios.put(`${API_URL}/profile`, profileData);
    return response.data;
  },

  // Change password
  changePassword: async (passwordData) => {
    const response = await axios.put(`${API_URL}/change-password`, passwordData);
    return response.data;
  },
};

export default authService;