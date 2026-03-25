import api from "./api";

const givingBackPageService = {
  getGivingBackPage: async () => {
    return await api.get("/giving-back-page");
  },

  saveGivingBackPage: async (content) => {
    const res = await api.post("/giving-back-page", { content });
    return res.data;
  },
};

export default givingBackPageService;