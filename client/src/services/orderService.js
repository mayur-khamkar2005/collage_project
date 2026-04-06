import api from './api';

export const orderService = {
  create: async (orderData) => {
    return await api.post('/orders', orderData);
  },

  getMyOrders: async () => {
    return await api.get('/orders');
  },

  getById: async (id) => {
    return await api.get(`/orders/${id}`);
  }
};
