import axios from 'axios';

const API_URL = '/api/notifications';

/**
 * Notification Service
 * Handles all notification-related API calls
 */
const notificationService = {
  // Get user notifications
  getNotifications: async (params = {}) => {
    const response = await axios.get(API_URL, { params });
    return response.data;
  },

  // Mark notification as read
  markAsRead: async (id) => {
    const response = await axios.put(`${API_URL}/${id}/read`);
    return response.data;
  },

  // Mark all notifications as read
  markAllAsRead: async () => {
    const response = await axios.put(`${API_URL}/read-all`);
    return response.data;
  },

  // Delete notification
  deleteNotification: async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  },
};

export default notificationService;