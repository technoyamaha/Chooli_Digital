import api from "./api";

const pageService = {
  /**
   * Get all pages with optional filters
   * @param {Object} params - Query parameters (page, limit, status)
   * @returns {Promise} Response with pages array and pagination info
   */
  getAllPages: async (params = {}) => {
    const response = await api.get("/pages", { params });
    return response.data;
  },

  /**
   * Get a single page by ID
   * @param {number} id - Page ID
   * @returns {Promise} Response with page data
   */
  getPageById: async (id) => {
    const response = await api.get(`/pages/${id}`);
    return response.data;
  },

  /**
   * Get a single page by slug
   * @param {string} slug - Page slug
   * @returns {Promise} Response with page data
   */
  getPageBySlug: async (slug) => {
    const response = await api.get(`/pages/slug/${slug}`);
    return response.data;
  },

  /**
   * Create a new page
   * @param {Object} pageData - Page data (title, slug, content, etc.)
   * @returns {Promise} Response with created page
   */
  createPage: async (pageData) => {
    const response = await api.post("/pages", pageData);
    return response.data;
  },

  /**
   * Update an existing page
   * @param {number} id - Page ID
   * @param {Object} pageData - Updated page data
   * @returns {Promise} Response with updated page
   */
  updatePage: async (id, pageData) => {
    const response = await api.put(`/pages/${id}`, pageData);
    return response.data;
  },

  /**
   * Delete a page
   * @param {number} id - Page ID
   * @returns {Promise} Response with success message
   */
  deletePage: async (id) => {
    const response = await api.delete(`/pages/${id}`);
    return response.data;
  },

  reorderPages: async (pages) => {
    const response = await api.put("/pages/reorder", { pages });
    return response.data;
  },

  getAllPagesPublic: async (params = {}) => {
    const response = await api.get("/pages/public", { params });
    return response.data;
  },
};

export default pageService;
