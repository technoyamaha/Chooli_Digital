import api from "./api";

const aboutPageService = {
  getAboutPage: async () => {
    return await api.get("/about-page");
  },

  saveAboutPage: async (content) => {
    const res = await api.post("/about-page", { content });
    return res.data;
  },
};

export default aboutPageService;