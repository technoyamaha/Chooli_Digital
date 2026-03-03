import api from './api';

const tagService = {
  /**
   * Get all tags
   * @returns {Promise} Response with tags array
   */
  getAllTags: async () => {
    const response = await api.get('/tags');
    return response.data;
  },

  /**
   * Create a new tag
   * @param {Object} tagData - Tag data (name, slug)
   * @returns {Promise} Response with created tag
   */
  createTag: async (tagData) => {
    const response = await api.post('/tags', tagData);
    return response.data;
  },

  /**
   * Update an existing tag
   * @param {number} id - Tag ID
   * @param {Object} tagData - Updated tag data
   * @returns {Promise} Response with updated tag
   */
  updateTag: async (id, tagData) => {
    const response = await api.put(`/tags/${id}`, tagData);
    return response.data;
  },

  /**
   * Delete a tag
   * @param {number} id - Tag ID
   * @returns {Promise} Response with success message
   */
  deleteTag: async (id) => {
    const response = await api.delete(`/tags/${id}`);
    return response.data;
  },
};

export default tagService;
