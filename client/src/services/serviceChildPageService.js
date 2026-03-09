import api from "./api";

const serviceChildPageService = {
  getServicePage: async (slug) => {
    return await api.get(`/services/${slug}`);
  },

  saveServicePage: async (slug, content) => {
    const res = await api.post(`/services/${slug}`, { content });
    return res.data;
  },
};

export default serviceChildPageService;