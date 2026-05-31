import axios from 'axios';

const API_URL = '/api/comments';

/**
 * Comment Service
 * Handles all comment-related API calls
 */
const commentService = {
  // Get comments for a discussion
  getComments: async (discussionId, params = {}) => {
    const response = await axios.get(`${API_URL}/discussion/${discussionId}`, { params });
    return response.data;
  },

  // Create comment
  createComment: async (commentData) => {
    const response = await axios.post(API_URL, commentData);
    return response.data;
  },

  // Update comment
  updateComment: async (id, commentData) => {
    const response = await axios.put(`${API_URL}/${id}`, commentData);
    return response.data;
  },

  // Delete comment
  deleteComment: async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  },

  // Like/unlike comment
  likeComment: async (id) => {
    const response = await axios.post(`${API_URL}/${id}/like`);
    return response.data;
  },
};

export default commentService;