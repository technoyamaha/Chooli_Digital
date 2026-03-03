import api from "./api";

const socialService = {
  getLinks: async () => {
    const res = await api.get("/social-links");
    return res.data;
  },

  updateLink: async (id, data) => {
    const res = await api.put(`/social-links/${id}`, data);
    return res.data;
  }
};

export default socialService;
