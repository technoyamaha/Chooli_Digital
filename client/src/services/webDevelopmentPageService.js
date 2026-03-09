import api from "./api";

const webDevelopmentPageService = {
  getWebDevelopmentPage: async () => {
    return await api.get("/web-development-page");
  },

  saveWebDevelopmentPage: async (content) => {
    const res = await api.post("/web-development-page", { content });
    return res.data;
  },
};

export default webDevelopmentPageService;