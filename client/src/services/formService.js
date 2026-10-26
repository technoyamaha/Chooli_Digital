import api from './api';
import { parseFormConfig } from '../utils/formConfig';

const withConfig = (data) => ({ ...data, form: { ...data.form, config: parseFormConfig(data.form?.config) } });

const formService = {
  list: async () => (await api.get('/forms')).data,
  get: async (id) => withConfig((await api.get(`/forms/${id}`)).data),
  create: async (form) => withConfig((await api.post('/forms', form)).data),
  update: async (id, form) => withConfig((await api.put(`/forms/${id}`, form)).data),
  remove: async (id) => (await api.delete(`/forms/${id}`)).data,
  getPublic: async (id) => (await api.get(`/forms/public/${id}`, { params: { _v: Date.now() } })).data,
  submit: async (id, data) => (await api.post(`/forms/public/${id}/submit`, data, {
    headers: { 'Content-Type': undefined },
  })).data,
};
export default formService;
