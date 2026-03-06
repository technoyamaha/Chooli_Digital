import api from "./api";

const servicesPageService = {

  getServicesPage: async () => {
    return await api.get("/services-page");
  },

  saveServicesPage: async (content) => {
    const res = await api.post("/services-page", { content });
    return res.data;
  }

};

export default servicesPageService;