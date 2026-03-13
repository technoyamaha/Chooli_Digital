import api from "./api";

const payPerClickService = {
  getPage: async () => {
    return await api.get("/services/pay-per-click");
  },

  savePage: async (content) => {
    const res = await api.post("/services/pay-per-click", { content });
    return res.data;
  },
};

export default payPerClickService;