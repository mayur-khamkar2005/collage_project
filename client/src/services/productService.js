import api from './api';

export const productService = {
  getAll: async (params = {}) => {
    const queryParams = new URLSearchParams();
    
    if (params.page) queryParams.append('page', params.page);
    if (params.limit) queryParams.append('limit', params.limit);
    if (params.search) queryParams.append('search', params.search);
    if (params.category && params.category !== 'all') queryParams.append('category', params.category);
    if (params.minPrice) queryParams.append('minPrice', params.minPrice);
    if (params.maxPrice) queryParams.append('maxPrice', params.maxPrice);
    if (params.sort) queryParams.append('sort', params.sort);

    return await api.get(`/products?${queryParams.toString()}`);
  },

  getById: async (id) => {
    return await api.get(`/products/${id}`);
  },

  create: async (productData) => {
    // Check if data is FormData (with file upload)
    if (productData instanceof FormData) {
      return await api.post('/products', productData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
    }
    return await api.post('/products', productData);
  },

  update: async (id, productData) => {
    // Check if data is FormData (with file upload)
    if (productData instanceof FormData) {
      return await api.put(`/products/${id}`, productData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
    }
    return await api.put(`/products/${id}`, productData);
  },

  delete: async (id) => {
    return await api.delete(`/products/${id}`);
  }
};
