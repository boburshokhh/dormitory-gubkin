import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { applicationsAPI } from '@/services/api.js'

export const useApplicationsStore = defineStore('applications', () => {
  // State
  const applications = ref([])
  const currentApplication = ref(null)
  const isLoading = ref(false)
  const error = ref(null)
  const pagination = ref({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  })

  // Getters
  const getApplicationsCount = computed(() => applications.value.length)
  const getSubmittedApplications = computed(() =>
    applications.value.filter((app) => app.status === 'submitted'),
  )
  const getApprovedApplications = computed(() =>
    applications.value.filter((app) => app.status === 'approved'),
  )
  const getRejectedApplications = computed(() =>
    applications.value.filter((app) => app.status === 'rejected'),
  )

  // Actions
  const loadApplications = async (params = {}) => {
    try {
      isLoading.value = true
      error.value = null

      const response = await applicationsAPI.getApplications(params)

      // Обрабатываем новый формат ответа
      if (response.success && response.data) {
        applications.value = response.data.applications || []
        pagination.value = response.data.pagination || pagination.value
      } else {
        // Fallback для старого формата
        applications.value = response.applications || []
        pagination.value = response.pagination || pagination.value
      }

      return response
    } catch (err) {
      error.value = err.response?.data?.error || 'Ошибка получения заявок'
      console.error('Ошибка получения заявок:', err)
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const loadStudentApplications = async (studentId) => {
    try {
      isLoading.value = true
      error.value = null

      // Для студентов API автоматически фильтрует по их ID
      const response = await applicationsAPI.getApplications()

      // Обрабатываем новый формат ответа
      if (response.success && response.data) {
        applications.value = response.data.applications || []
        pagination.value = response.data.pagination || pagination.value
        return response.data.applications || []
      } else {
        // Fallback для старого формата
        applications.value = response.applications || []
        pagination.value = response.pagination || pagination.value
        return response.applications || []
      }
    } catch (err) {
      error.value = err.response?.data?.error || 'Ошибка получения заявок'
      console.error('Ошибка получения заявок студента:', err)
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const loadApplication = async (applicationId) => {
    try {
      isLoading.value = true
      error.value = null

      const response = await applicationsAPI.getApplicationById(applicationId)

      // Обрабатываем новый формат ответа
      if (response.success && response.data) {
        currentApplication.value = response.data
        return response.data
      } else {
        // Fallback для старого формата
        currentApplication.value = response
        return response
      }
    } catch (err) {
      error.value = err.response?.data?.error || 'Ошибка получения заявки'
      console.error('Ошибка получения заявки:', err)
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const createApplication = async (applicationData) => {
    try {
      isLoading.value = true
      error.value = null

      const response = await applicationsAPI.createApplication(applicationData)

      // Обновляем локальное состояние
      await loadStudentApplications()

      return response
    } catch (err) {
      error.value = err.response?.data?.error || 'Ошибка создания заявки'
      console.error('Ошибка создания заявки:', err)
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const updateApplication = async (id, applicationData) => {
    try {
      isLoading.value = true
      error.value = null

      const response = await applicationsAPI.updateApplication(id, applicationData)

      // Обновляем локальное состояние
      await loadStudentApplications()

      return response
    } catch (err) {
      error.value = err.response?.data?.error || 'Ошибка обновления заявки'
      console.error('Ошибка обновления заявки:', err)
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const reviewApplication = async (id, reviewData) => {
    try {
      isLoading.value = true
      error.value = null

      const response = await applicationsAPI.reviewApplication(id, reviewData)

      // Обновляем локальное состояние
      const index = applications.value.findIndex((app) => app.id === id)
      if (index !== -1) {
        // Перезагружаем заявки для получения актуальных данных
        await loadApplications()
      }

      return response
    } catch (err) {
      error.value = err.response?.data?.error || 'Ошибка рассмотрения заявки'
      console.error('Ошибка рассмотрения заявки:', err)
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const deleteApplication = async (id) => {
    try {
      isLoading.value = true
      error.value = null

      const response = await applicationsAPI.cancelApplication(id)

      // Обновляем локальное состояние
      await loadStudentApplications()

      return response
    } catch (err) {
      error.value = err.response?.data?.error || 'Ошибка удаления заявки'
      console.error('Ошибка удаления заявки:', err)
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const getStats = async (params = {}) => {
    try {
      isLoading.value = true
      error.value = null

      const response = await applicationsAPI.getStats(params)
      return response
    } catch (err) {
      error.value = err.response?.data?.error || 'Ошибка получения статистики'
      console.error('Ошибка получения статистики:', err)
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const clearError = () => {
    error.value = null
  }

  const clearCurrentApplication = () => {
    currentApplication.value = null
  }

  const clearApplications = () => {
    applications.value = []
    pagination.value = {
      page: 1,
      limit: 20,
      total: 0,
      totalPages: 0,
    }
  }

  return {
    // State
    applications,
    currentApplication,
    isLoading,
    error,
    pagination,

    // Getters
    getApplicationsCount,
    getSubmittedApplications,
    getApprovedApplications,
    getRejectedApplications,

    // Actions
    loadApplications,
    loadStudentApplications,
    loadApplication,
    createApplication,
    updateApplication,
    reviewApplication,
    deleteApplication,
    getStats,
    clearError,
    clearCurrentApplication,
    clearApplications,
  }
})
