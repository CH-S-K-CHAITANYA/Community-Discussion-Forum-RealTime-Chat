import axios from 'axios';

const API_URL = '/api/messages';

const messageService = {
  getMessages: async (discussionId, params = {}) => {
    const response = await axios.get(`${API_URL}/${discussionId}`, { params });
    return response.data;
  },

  sendMessage: async (messageData) => {
    const response = await axios.post(API_URL, messageData);
    return response.data;
  },

  deleteMessage: async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  },

  markAsRead: async (discussionId) => {
    const response = await axios.put(`${API_URL}/read/${discussionId}`);
    return response.data;
  },
};

export default messageService;
