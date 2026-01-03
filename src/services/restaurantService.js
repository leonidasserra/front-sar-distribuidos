import api from './api'

export const restaurantService = {
  getRestaurants() {
    return api.get('/restaurantes')
  },

  getRestaurantById(id) {
    return api.get(`/restaurantes/${id}`)
  },

  createRestaurant(data) {
    return api.post('/restaurantes', data)
  },

  submitRating(restaurantId, ratingData) {
    return api.post(`/restaurantes/${restaurantId}/avaliacoes`, ratingData)
  },

  getUserRatings(userId) {
    return api.get(`/avaliacoes/user/${userId}`)
  },
}

export default restaurantService
