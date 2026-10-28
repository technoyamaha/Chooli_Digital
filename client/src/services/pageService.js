import api from "./api";

const pageService = {
  getAllPages: async (params = {}) => {
    const response = await api.get("/pages", { params });
    return response.data;
  },

  getPageById: async (id) => {
    const response = await api.get(`/pages/${id}`);
    return response.data;
  },

  getPageBySlug: async (slug) => {
    const response = await api.get(`/pages/slug/${encodeURIComponent(slug)}`);
    return response.data;
  },

  createPage: async (pageData) => {
    const response = await api.post("/pages", pageData);
    return response.data;
  },

  updatePage: async (id, pageData) => {
    const response = await api.put(`/pages/${id}`, pageData);
    return response.data;
  },

  deletePage: async (id) => {
    const response = await api.delete(`/pages/${id}`);
    return response.data;
  },

  duplicatePage: async (id) => {
    const response = await api.post(`/pages/${id}/duplicate`);
    return response.data;
  },

  reorderPages: async (pages) => {
    const response = await api.put("/pages/reorder", { pages });
    return response.data;
  },

  getAllPagesAdmin: async (params = {}) => {
    const response = await api.get("/pages/public", { params });
    return response.data;
  },

  getParentPageOptions: async (id) => {
    const response = await api.get(id ? `/pages/${id}/parent-options` : '/pages/parent-options');
    return response.data;
  },
};

export default pageService;
