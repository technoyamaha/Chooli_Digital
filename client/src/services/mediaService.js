import api from './api';

const mediaService = {
  /**
   * Upload a media file
   * @param {FormData} formData - Form data containing the file
   * @returns {Promise} Response with file path
   */
  uploadMedia: async (formData) => {
    const response = await api.post('/media/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  /**
   * Get all media files
   * @param {Object} params - Query parameters (page, limit)
   * @returns {Promise} Response with media files array and pagination info
   */
  getAllMedia: async (params = {}) => {
    const response = await api.get('/media', { params });
    return response.data;
  },

  /**
   * Delete a media file
   * @param {string} filename - Filename to delete
   * @returns {Promise} Response with success message
   */
  deleteMedia: async (filename) => {
    const response = await api.delete(`/media/${filename}`);
    return response.data;
  },
};

export default mediaService;
