import api from './api'

export const userService = {
  isAdmin() {
    return api.get('/users/is-admin')
  },

  getAllUsers() {
    return api.get('/users/all')
  },

  deleteUser(id) {
    return api.delete(`/users/delete/${id}`)
  },
}

export default userService
