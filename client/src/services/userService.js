import api from './api';

const userService = {
  /**
   * Get all users (Admin only)
   * @param {Object} params - Query parameters (page, limit, role)
   * @returns {Promise} Response with users array and pagination info
   */
  getAllUsers: async (params = {}) => {
    const response = await api.get('/users', { params });
    return response.data;
  },

  /**
   * Get a single user by ID (Admin only)
   * @param {number} id - User ID
   * @returns {Promise} Response with user data
   */
  getUserById: async (id) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  /**
   * Create a new user (Admin only)
   * @param {Object} userData - User data (name, email, password, role)
   * @returns {Promise} Response with created user
   */
  createUser: async (userData) => {
    const response = await api.post('/users', userData);
    return response.data;
  },

  /**
   * Update an existing user (Admin only)
   * @param {number} id - User ID
   * @param {Object} userData - Updated user data
   * @returns {Promise} Response with updated user
   */
  updateUser: async (id, userData) => {
    const response = await api.put(`/users/${id}`, userData);
    return response.data;
  },

  /**
   * Delete a user (Admin only)
   * @param {number} id - User ID
   * @returns {Promise} Response with success message
   */
  deleteUser: async (id) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  },
};

export default userService;
