import api from './api';

const settingService = {
  /**
   * Get site settings
   * @returns {Promise} Response with settings data
   */
  getSettings: async () => {
    const response = await api.get('/settings');
    return response.data;
  },

  /**
   * Update site settings (Admin only)
   * @param {Object} settingsData - Settings data (siteTitle, siteDescription, activeTheme)
   * @returns {Promise} Response with updated settings
   */
  updateSettings: async (settingsData) => {
    const response = await api.put('/settings', settingsData);
    return response.data;
  },
};

export default settingService;
