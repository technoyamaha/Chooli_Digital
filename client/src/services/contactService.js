import api from "./api";

const contactService = {
  submitContactForm: async (formData) => {
    const res = await api.post("/contact", formData);
    return res.data;
  },
};

export default contactService;
