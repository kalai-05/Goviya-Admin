import api from './api';

export const getAllOrders = async (params?: {
  status?: string;
  page?: number;
  limit?: number;
}) => {
  const response = await api.get('/admin/orders', { params });
  return response.data.data;
};

export const getRevenueStats = async () => {
  const response = await api.get('/admin/stats/revenue');
  return response.data.data;
};
