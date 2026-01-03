import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authService } from '@/services/authService'
import { userService } from '@/services/userService'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('authToken') || null)
  const user = ref(JSON.parse(localStorage.getItem('authUser')) || null)
  const isLoading = ref(false)
  const error = ref(null)
  const isAdmin = ref(false)

  const isAuthenticated = computed(() => !!token.value && !!user.value)

  async function login(email, password) {
    isLoading.value = true
    error.value = null
    try {
      const response = await authService.login({
        username: email,
        password: password,
      })

      const { accessToken, user: userData } = response.data

      // Salvar token
      token.value = accessToken
      localStorage.setItem('authToken', accessToken)

      // Armazenar dados do usuário (incluindo id, nome, email, etc.)
      user.value = userData || { authenticated: true }
      localStorage.setItem('authUser', JSON.stringify(user.value))

      // Verificar se é admin
      await checkIfAdmin()

      return true
    } catch (err) {
      error.value = err.response?.data?.message || 'Erro ao fazer login'
      token.value = null
      user.value = null
      localStorage.removeItem('authToken')
      localStorage.removeItem('authUser')
      return false
    } finally {
      isLoading.value = false
    }
  }

  async function register(name, email, password, role = 'USER') {
    isLoading.value = true
    error.value = null
    try {
      await authService.register({
        name,
        username: email,
        password,
        role,
      })
      return true
    } catch (err) {
      error.value = err.response?.data?.message || 'Erro ao registrar'
      return false
    } finally {
      isLoading.value = false
    }
  }

  function logout() {
    token.value = null
    user.value = null
    isAdmin.value = false
    localStorage.removeItem('authToken')
    localStorage.removeItem('authUser')
  }

  async function checkIfAdmin() {
    try {
      const response = await userService.isAdmin()
      isAdmin.value = response.data || false
    } catch (err) {
      isAdmin.value = false
    }
  }

  return {
    token,
    user,
    isLoading,
    error,
    isAdmin,
    isAuthenticated,
    login,
    register,
    logout,
    checkIfAdmin,
  }
})
