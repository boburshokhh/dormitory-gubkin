import apiClient from './api'

export const usersService = {
  // Получить список пользователей
  async getUsers(params = {}) {
    try {
      const response = await apiClient.get('/users', { params })
      return response.data
    } catch (error) {
      console.error('Ошибка получения пользователей:', error)
      throw error
    }
  },

  // Обновить статус нарушителя
  async updateViolatorStatus(userId, isViolator, { reason, notifyEmail } = {}) {
    try {
      const response = await apiClient.patch(`/users/${userId}/violator`, {
        is_violator: isViolator,
        reason,
        notify_email: notifyEmail,
      })
      return response.data
    } catch (error) {
      console.error('Ошибка обновления статуса нарушителя:', error)
      throw error
    }
  },

  // Изменить роль пользователя
  async updateUserRole(userId, newRole, { reason, dormitoryId } = {}) {
    try {
      const response = await apiClient.patch(`/users/${userId}/role`, {
        role: newRole,
        reason,
        dormitory_id: dormitoryId,
      })
      return response.data
    } catch (error) {
      console.error('Ошибка изменения роли пользователя:', error)
      throw error
    }
  },

  // Получить статистику пользователей
  async getStats() {
    try {
      const response = await apiClient.get('/users/stats')
      return response.data
    } catch (error) {
      console.error('Ошибка получения статистики:', error)
      throw error
    }
  },
}
