import api from './api';

const categoryService = {
  /**
   * Get all categories
   * @returns {Promise} Response with categories array
   */
  getAllCategories: async () => {
    const response = await api.get('/categories');
    return response.data;
  },

  /**
   * Create a new category
   * @param {Object} categoryData - Category data (name, slug)
   * @returns {Promise} Response with created category
   */
  createCategory: async (categoryData) => {
    const response = await api.post('/categories', categoryData);
    return response.data;
  },

  /**
   * Update an existing category
   * @param {number} id - Category ID
   * @param {Object} categoryData - Updated category data
   * @returns {Promise} Response with updated category
   */
  updateCategory: async (id, categoryData) => {
    const response = await api.put(`/categories/${id}`, categoryData);
    return response.data;
  },

  /**
   * Delete a category
   * @param {number} id - Category ID
   * @returns {Promise} Response with success message
   */
  deleteCategory: async (id) => {
    const response = await api.delete(`/categories/${id}`);
    return response.data;
  },
};

export default categoryService;
