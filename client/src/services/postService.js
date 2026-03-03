import api from './api';

const postService = {
  /**
   * Get all posts with optional filters
   * @param {Object} params - Query parameters (page, limit, status, authorId)
   * @returns {Promise} Response with posts array and pagination info
   */
  getAllPosts: async (params = {}) => {
    const response = await api.get('/posts', { params });
    return response.data;
  },

  /**
   * Get a single post by slug
   * @param {string} slug - Post slug
   * @returns {Promise} Response with post data
   */
  getPostBySlug: async (slug) => {
    const response = await api.get(`/posts/slug/${slug}`);
    return response.data;
  },

  /**
   * Get a single post by ID
   * @param {number} id - Post ID
   * @returns {Promise} Response with post data
   */
  getPostById: async (id) => {
    const response = await api.get(`/posts/${id}`);
    return response.data;
  },

  /**
   * Create a new post
   * @param {Object} postData - Post data (title, slug, content, etc.)
   * @returns {Promise} Response with created post
   */
  createPost: async (postData) => {
    const response = await api.post('/posts', postData);
    return response.data;
  },

  /**
   * Update an existing post
   * @param {number} id - Post ID
   * @param {Object} postData - Updated post data
   * @returns {Promise} Response with updated post
   */
  updatePost: async (id, postData) => {
    const response = await api.put(`/posts/${id}`, postData);
    return response.data;
  },

  /**
   * Delete a post
   * @param {number} id - Post ID
   * @returns {Promise} Response with success message
   */
  deletePost: async (id) => {
    const response = await api.delete(`/posts/${id}`);
    return response.data;
  },
};

export default postService;
