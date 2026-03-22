import api from './api';

export const getDashboardSummary = async () => {
  const response = await api.get('/admin/stats/summary');
  return response.data.data;
};

export const getRevenueChart = async (days = 30) => {
  const response = await api.get(
    '/admin/stats/revenue-chart',
    { params: { days } }
  );
  return response.data.data;
};

export const getRevenueByDistrict = async () => {
  const response = await api.get(
    '/admin/stats/revenue-by-district'
  );
  return response.data.data;
};

export const getTopFarmers = async () => {
  const response = await api.get('/admin/stats/top-farmers');
  return response.data.data;
};
