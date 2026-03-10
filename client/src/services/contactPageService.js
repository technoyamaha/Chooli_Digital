import api from "./api";

const contactPageService = {
  getContactPage: async () => {
    return await api.get("/contact-page");
  },

  saveContactPage: async (content) => {
    const res = await api.post("/contact-page", { content });
    return res.data;
  },
};

export default contactPageService;