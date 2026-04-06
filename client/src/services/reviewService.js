import api from './api';

export const reviewService = {
  getProductReviews: async (productId) => {
    return await api.get(`/reviews/product/${productId}`);
  },

  addReview: async (reviewData) => {
    return await api.post('/reviews', reviewData);
  },

  deleteReview: async (reviewId) => {
    return await api.delete(`/reviews/${reviewId}`);
  }
};
