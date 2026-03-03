import api from "./api";

const homepageService = {
  getHomepage: async () => {
  return await api.get("/homepage");
},

  saveHomepage: async (content) => {
    const res = await api.post("/homepage", { content });
    return res.data;
  },
};

export default homepageService;
