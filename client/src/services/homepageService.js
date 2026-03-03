import api from "./api";

const homepageService = {
  getHomepage: async () => {
    const res = await api.get("/homepage");
    return res.data.data;
  },

  saveHomepage: async (content) => {
    const res = await api.post("/homepage", { content });
    return res.data;
  },
};

export default homepageService;
