import api from './api';

const commentService = {
  /**
   * Get all comments with optional status filtering (Editor+ only)
   * @param {Object} params - Query parameters (status)
   * @returns {Promise} Response with comments array
   */
  getAllComments: async (params = {}) => {
    const response = await api.get('/comments', { params });
    return response.data;
  },

  /**
   * Get comments for a specific post
   * @param {number} postId - Post ID
   * @param {Object} params - Query parameters (status)
   * @returns {Promise} Response with comments array
   */
  getCommentsByPost: async (postId, params = {}) => {
    const response = await api.get(`/comments/post/${postId}`, { params });
    return response.data;
  },

  /**
   * Create a new comment
   * @param {Object} commentData - Comment data (postId, content)
   * @returns {Promise} Response with created comment
   */
  createComment: async (commentData) => {
    const response = await api.post('/comments', commentData);
    return response.data;
  },

  /**
   * Update comment status (approve/reject)
   * @param {number} id - Comment ID
   * @param {string} status - New status (pending, approved, rejected)
   * @returns {Promise} Response with updated comment
   */
  updateCommentStatus: async (id, status) => {
    const response = await api.patch(`/comments/${id}/status`, { status });
    return response.data;
  },

  /**
   * Delete a comment
   * @param {number} id - Comment ID
   * @returns {Promise} Response with success message
   */
  deleteComment: async (id) => {
    const response = await api.delete(`/comments/${id}`);
    return response.data;
  },
};

export default commentService;
