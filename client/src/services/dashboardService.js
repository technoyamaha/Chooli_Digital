import api from './api';

const dashboardService = {
  /**
   * Get dashboard statistics
   * @returns {Promise} Response with dashboard stats (post count, user count, comment count)
   */
  getDashboardStats: async () => {
    const response = await api.get('/dashboard/stats');
    return response.data.stats;
  },
};

export default dashboardService;
