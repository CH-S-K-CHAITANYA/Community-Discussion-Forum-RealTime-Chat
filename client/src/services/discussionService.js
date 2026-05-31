import axios from 'axios';

const API_URL = '/api/discussions';

/**
 * Discussion Service
 * Handles all discussion-related API calls
 */
const discussionService = {
  // Get all discussions with filters
  getDiscussions: async (params = {}) => {
    const response = await axios.get(API_URL, { params });
    return response.data;
  },

  // Get single discussion
  getDiscussion: async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },

  // Create discussion
  createDiscussion: async (discussionData) => {
    const response = await axios.post(API_URL, discussionData);
    return response.data;
  },

  // Update discussion
  updateDiscussion: async (id, discussionData) => {
    const response = await axios.put(`${API_URL}/${id}`, discussionData);
    return response.data;
  },

  // Delete discussion
  deleteDiscussion: async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  },

  // Join discussion
  joinDiscussion: async (id) => {
    const response = await axios.post(`${API_URL}/${id}/join`);
    return response.data;
  },

  // Like/unlike discussion
  likeDiscussion: async (id) => {
    const response = await axios.post(`${API_URL}/${id}/like`);
    return response.data;
  },

  // Get user's discussions
  getMyDiscussions: async () => {
    const response = await axios.get(`${API_URL}/user/my-discussions`);
    return response.data;
  },
};

export default discussionService;