import api from './api';

const formService = {
  list: async () => (await api.get('/forms')).data,
  get: async (id) => (await api.get(`/forms/${id}`)).data,
  create: async (form) => (await api.post('/forms', form)).data,
  update: async (id, form) => (await api.put(`/forms/${id}`, form)).data,
  remove: async (id) => (await api.delete(`/forms/${id}`)).data,
  getPublic: async (id) => (await api.get(`/forms/public/${id}`)).data,
  submit: async (id, data) => (await api.post(`/forms/public/${id}/submit`, data, {
    headers: { 'Content-Type': undefined },
  })).data,
};
export default formService;
