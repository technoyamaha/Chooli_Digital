import api from "./api";

const socialService = {

  getLinks: async () => {
    const res = await api.get("/social-links");
    return res.data;
  },

  createLink: async (data) => {
    const res = await api.post("/social-links", data);
    return res.data;
  },

  updateLink: async (id, data) => {
    const res = await api.put(`/social-links/${id}`, data);
    return res.data;
  },

  deleteLink: async (id) => {
    const res = await api.delete(`/social-links/${id}`);
    return res.data;
  }

};

export default socialService;