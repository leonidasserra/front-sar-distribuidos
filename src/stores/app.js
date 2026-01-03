import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { restaurantService } from '@/services/restaurantService'

export const useAppStore = defineStore('app', () => {
  const restaurants = ref([])
  const isLoading = ref(false)
  const error = ref(null)
  const snackbar = ref({
    show: false,
    message: '',
    color: 'success',
  })

  async function fetchRestaurants() {
    isLoading.value = true
    error.value = null
    try {
      const response = await restaurantService.getRestaurants()
      restaurants.value = response.data
      return true
    } catch (err) {
      error.value = err.response?.data?.message || 'Erro ao carregar restaurantes'
      showSnackbar('Erro ao carregar restaurantes', 'error')
      return false
    } finally {
      isLoading.value = false
    }
  }

  async function getRestaurantById(id) {
    try {
      const response = await restaurantService.getRestaurantById(id)
      return response.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Erro ao carregar restaurante'
      showSnackbar('Erro ao carregar detalhes do restaurante', 'error')
      throw err
    }
  }

  async function submitRating(restaurantId, ratingData) {
    try {
      await restaurantService.submitRating(restaurantId, ratingData)
      showSnackbar('Avaliação enviada com sucesso!', 'success')
      await fetchRestaurants()
      return true
    } catch (err) {
      error.value = err.response?.data?.message || 'Erro ao enviar avaliação'
      showSnackbar('Erro ao enviar avaliação', 'error')
      return false
    }
  }

  function showSnackbar(message, color = 'info') {
    snackbar.value = {
      show: true,
      message,
      color,
    }

    setTimeout(() => {
      snackbar.value.show = false
    }, 4000)
  }

  return {
    restaurants,
    isLoading,
    error,
    snackbar,
    fetchRestaurants,
    getRestaurantById,
    submitRating,
    showSnackbar,
  }
})
