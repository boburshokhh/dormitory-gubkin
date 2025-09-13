import axios from 'axios'
import { APPLICATIONS_SUBMISSION_DISABLED } from '@/config/featureFlags'

// Конфигурация API
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:3000/api'

// Константы для хранения токенов (для лучшей читаемости)
const ACCESS_TOKEN_KEY = 'accessToken'
const REFRESH_TOKEN_KEY = 'refreshToken'

// Утилиты для работы с токенами
const tokenUtils = {
  setTokens(accessToken, refreshToken) {
    if (accessToken) localStorage.setItem(ACCESS_TOKEN_KEY, accessToken)
    if (refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken)
  },

  getAccessToken() {
    return localStorage.getItem(ACCESS_TOKEN_KEY)
  },

  getRefreshToken() {
    return localStorage.getItem(REFRESH_TOKEN_KEY)
  },

  clearTokens() {
    localStorage.removeItem(ACCESS_TOKEN_KEY)
    localStorage.removeItem(REFRESH_TOKEN_KEY)
  },

  isAuthenticated() {
    return !!this.getAccessToken()
  },
}

// Создаем экземпляр axios
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // Увеличиваем таймаут до 30 секунд
})

// Флаг для предотвращения множественных попыток обновления токена
let isRefreshing = false
let failedQueue = []

// Функция для обработки очереди неудачных запросов
const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error)
    } else {
      prom.resolve(token)
    }
  })

  failedQueue = []
}

// Retry логика для нестабильных сетей
const retryRequest = async (config, maxRetries = 3) => {
  let lastError

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await apiClient(config)
    } catch (error) {
      lastError = error

      // Проверяем, стоит ли повторять запрос
      const shouldRetry =
        (error.code === 'NETWORK_ERROR' ||
          error.message === 'Network Error' ||
          error.code === 'ECONNABORTED' ||
          error.message.includes('timeout')) &&
        attempt < maxRetries

      if (shouldRetry) {
        console.log(`🔄 Повторная попытка ${attempt}/${maxRetries} для ${config.url}`)
        // Экспоненциальная задержка: 1s, 2s, 4s
        await new Promise((resolve) => setTimeout(resolve, Math.pow(2, attempt - 1) * 1000))
        continue
      }

      break
    }
  }

  throw lastError
}

// Interceptor для добавления токена
apiClient.interceptors.request.use(
  (config) => {
    const token = tokenUtils.getAccessToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // Добавляем retry логику для критических операций
    if (
      config.method === 'post' &&
      (config.url.includes('/applications') ||
        config.url.includes('/profile/submit') ||
        config.url.includes('/profile/submit-with-files'))
    ) {
      config.retry = true
      config.maxRetries = 2
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// Interceptor для обработки ответов и автоматического обновления токенов
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    // Если ошибка 401 и это не повторный запрос
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // Если уже идет процесс обновления, добавляем запрос в очередь
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`
            return apiClient(originalRequest)
          })
          .catch((err) => {
            return Promise.reject(err)
          })
      }

      originalRequest._retry = true
      isRefreshing = true

      const refreshToken = tokenUtils.getRefreshToken()

      if (refreshToken) {
        try {
          // Попытка обновить токен
          const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refreshToken,
          })

          const { accessToken, refreshToken: newRefreshToken } = response.data

          // Сохраняем новые токены
          tokenUtils.setTokens(accessToken, newRefreshToken)

          // Обновляем заголовок для текущего запроса
          originalRequest.headers.Authorization = `Bearer ${accessToken}`

          // Обрабатываем очередь ожидающих запросов
          processQueue(null, accessToken)

          return apiClient(originalRequest)
        } catch (refreshError) {
          // Если не удалось обновить токен, очищаем всё и перенаправляем на логин
          processQueue(refreshError, null)
          tokenUtils.clearTokens()

          // Можно добавить редирект на страницу логина
          // window.location.href = '/login'

          return Promise.reject(refreshError)
        } finally {
          isRefreshing = false
        }
      } else {
        // Если нет refresh токена, очищаем всё
        tokenUtils.clearTokens()
        isRefreshing = false

        // Можно добавить редирект на страницу логина
        // window.location.href = '/login'
      }
    }

    // Применяем retry логику для сетевых ошибок
    if (
      originalRequest.retry &&
      (error.code === 'NETWORK_ERROR' ||
        error.message === 'Network Error' ||
        error.code === 'ECONNABORTED' ||
        error.message.includes('timeout'))
    ) {
      console.log(`🔄 Применяем retry логику для ${originalRequest.url}`)
      return retryRequest(originalRequest, originalRequest.maxRetries || 2)
    }

    return Promise.reject(error)
  },
)

// API методы
export const authAPI = {
  async login(usernameOrEmail, password) {
    if (!usernameOrEmail || !password) {
      throw new Error('Логин/email и пароль обязательны')
    }

    const response = await apiClient.post('/auth/login', { username: usernameOrEmail, password })

    // Автоматически сохраняем токены после успешного логина
    const { accessToken, refreshToken } = response.data
    if (accessToken && refreshToken) {
      tokenUtils.setTokens(accessToken, refreshToken)
    }

    return response.data
  },

  // === ВОССТАНОВЛЕНИЕ ПАРОЛЯ ПО EMAIL (временная ссылка) ===
  // Проверка существования email
  async checkEmailExists(email) {
    if (!email) throw new Error('Email обязателен')
    // Используем новый эндпоинт для проверки email
    const response = await apiClient.get('/auth/check-email', {
      params: { email },
    })
    return response.data // { exists: boolean }
  },

  // Запрос кода сброса пароля на email
  async requestPasswordResetLink(email) {
    if (!email) {
      throw new Error('Email обязателен')
    }

    const response = await apiClient.post('/auth/forgot-password', { email })
    return response.data
  },

  // Подтверждение сброса пароля кодом (LEGACY)
  async confirmPasswordReset(code, email) {
    if (!code || !email) {
      throw new Error('Код и email обязательны')
    }

    console.log(`🔢 API: отправляем код "${code}" для email "${email}"`)
    const response = await apiClient.post('/auth/reset-password-by-code', { code, email })
    console.log(`✅ API: ответ получен:`, response.data)
    return response.data
  },

  // Проверка кода для сброса пароля
  async verifyResetCode(code, email) {
    if (!code || !email) {
      throw new Error('Код и email обязательны')
    }

    const response = await apiClient.post('/auth/verify-reset-code', { code, email })
    return response.data
  },

  // Установка нового пароля
  async setNewPassword(email, code, newPassword) {
    if (!email || !code || !newPassword) {
      throw new Error('Email, код и новый пароль обязательны')
    }

    const response = await apiClient.post('/auth/set-new-password', {
      email,
      code,
      newPassword,
    })
    return response.data
  },

  async register(userData) {
    if (!userData.email || !userData.password) {
      throw new Error('Email и пароль обязательны')
    }

    const response = await apiClient.post('/auth/register', userData)
    return response.data
  },

  async getMe() {
    const response = await apiClient.get('/auth/me')
    return response.data
  },

  async updateProfile(profileData) {
    const response = await apiClient.put('/auth/profile', profileData)
    return response.data
  },

  async changePassword(passwordData) {
    if (!passwordData.currentPassword || !passwordData.newPassword) {
      throw new Error('Текущий и новый пароль обязательны')
    }

    const response = await apiClient.put('/auth/change-password', passwordData)
    return response.data
  },

  async logout() {
    try {
      const response = await apiClient.post('/auth/logout')
      return response.data
    } finally {
      // Всегда очищаем токены при выходе, даже если запрос неудачен
      tokenUtils.clearTokens()
    }
  },

  async refreshToken() {
    const refreshToken = tokenUtils.getRefreshToken()
    if (!refreshToken) {
      throw new Error('Refresh token не найден')
    }

    const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
      refreshToken,
    })

    const { accessToken, refreshToken: newRefreshToken } = response.data
    tokenUtils.setTokens(accessToken, newRefreshToken)

    return response.data
  },

  // Проверка доступности username
  async checkUsername(username) {
    if (!username) {
      throw new Error('Username обязателен')
    }

    const response = await apiClient.get('/auth/check-username', {
      params: { username },
    })
    return response.data
  },

  // Изменение username
  async changeUsername({ newUsername, password }) {
    if (!newUsername || !password) {
      throw new Error('Новый username и пароль обязательны')
    }

    const response = await apiClient.put('/auth/change-username', {
      newUsername,
      password,
    })
    return response.data
  },

  // Запрос сброса пароля
  async requestPasswordReset({ password }) {
    if (!password) {
      throw new Error('Пароль обязателен')
    }

    const response = await apiClient.post('/auth/request-password-reset', {
      password,
    })
    return response.data
  },

  // Сброс пароля с кодом подтверждения
  async resetPassword({ code }) {
    if (!code) {
      throw new Error('Код подтверждения обязателен')
    }

    const response = await apiClient.post('/auth/reset-password', {
      code,
    })
    return response.data
  },
}

export const structureAPI = {
  async getDormitories() {
    const response = await apiClient.get('/structure/dormitories')
    return response.data
  },

  async getDormitory(id) {
    if (!id) throw new Error('ID общежития обязателен')
    const response = await apiClient.get(`/structure/dormitories/${id}`)
    return response.data
  },

  async addFloor(dormitoryId, floorData) {
    if (!dormitoryId) throw new Error('ID общежития обязателен')
    if (!floorData) throw new Error('Данные этажа обязательны')

    const response = await apiClient.post(`/structure/dormitories/${dormitoryId}/floors`, floorData)
    return response.data
  },

  async deleteFloor(floorId) {
    if (!floorId) throw new Error('ID этажа обязателен')
    const response = await apiClient.delete(`/structure/floors/${floorId}`)
    return response.data
  },

  async addRoom(floorId, roomData) {
    if (!floorId) throw new Error('ID этажа обязателен')
    if (!roomData) throw new Error('Данные комнаты обязательны')

    const response = await apiClient.post(`/structure/floors/${floorId}/rooms`, roomData)
    return response.data
  },

  async addBlock(floorId, blockData) {
    if (!floorId) throw new Error('ID этажа обязателен')
    if (!blockData) throw new Error('Данные блока обязательны')

    const response = await apiClient.post(`/structure/floors/${floorId}/blocks`, blockData)
    return response.data
  },

  async deleteBlock(blockId) {
    if (!blockId) throw new Error('ID блока обязателен')
    const response = await apiClient.delete(`/structure/blocks/${blockId}`)
    return response.data
  },

  async deleteRoom(roomId) {
    if (!roomId) throw new Error('ID комнаты обязателен')
    const response = await apiClient.delete(`/structure/rooms/${roomId}`)
    return response.data
  },

  async setRoomReserve(roomId, reserved) {
    if (!roomId) throw new Error('ID комнаты обязателен')
    if (typeof reserved !== 'boolean') throw new Error('Статус должен быть boolean')
    const response = await apiClient.put(`/structure/rooms/${roomId}/reserve`, { reserved })
    return response.data
  },

  async setRoomFemale(roomId, female) {
    if (!roomId) throw new Error('ID комнаты обязателен')
    if (typeof female !== 'boolean') throw new Error('Статус должен быть boolean')
    const response = await apiClient.put(`/structure/rooms/${roomId}/female`, { female })
    return response.data
  },

  async getStudents(params = {}) {
    const response = await apiClient.get('/structure/students', { params })
    return response.data
  },

  async getStudentsWithDetails(params = {}) {
    const response = await apiClient.get('/structure/students-with-details', { params })
    return response.data
  },

  async assignBed(bedId, studentId, { overrideDormitoryType = false } = {}) {
    if (!bedId || !studentId) {
      throw new Error('ID койки и студента обязательны')
    }

    const response = await apiClient.put(`/structure/beds/${bedId}/assign`, {
      studentId,
      overrideDormitoryType: Boolean(overrideDormitoryType),
    })
    return response.data
  },

  async unassignBed(bedId) {
    if (!bedId) throw new Error('ID койки обязателен')
    const response = await apiClient.put(`/structure/beds/${bedId}/unassign`)
    return response.data
  },
}

export const applicationsAPI = {
  async getApplications(params = {}) {
    const response = await apiClient.get('/applications', { params })
    return response.data
  },

  // Публичный метод для получения данных очереди без авторизации
  async getPublicQueueData(params = {}) {
    // Создаем отдельный экземпляр axios без авторизации для публичных данных
    const publicClient = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    })

    const response = await publicClient.get('/applications/public/queue', { params })
    return response.data
  },

  async getApplicationById(id) {
    if (!id) throw new Error('ID заявки обязателен')
    const response = await apiClient.get(`/applications/${id}`)
    return response.data
  },

  async getUserApplications(userId) {
    if (!userId) throw new Error('ID пользователя обязателен')
    const response = await apiClient.get(`/applications/user/${userId}`)
    return response.data
  },

  async getStats() {
    const response = await apiClient.get('/applications/stats')
    return response.data
  },

  async createApplication(applicationData) {
    if (!applicationData) throw new Error('Данные заявки обязательны')
    if (APPLICATIONS_SUBMISSION_DISABLED) {
      throw new Error('Подача заявлений временно недоступна')
    }
    const response = await apiClient.post('/applications', applicationData)
    return response.data
  },

  async updateApplication(id, applicationData) {
    if (!id) throw new Error('ID заявки обязателен')
    if (!applicationData) throw new Error('Данные заявки обязательны')

    const response = await apiClient.put(`/applications/${id}`, applicationData)
    return response.data
  },

  async reviewApplication(id, reviewData) {
    if (!id) throw new Error('ID заявки обязателен')
    if (!reviewData) throw new Error('Данные рассмотрения обязательны')

    const response = await apiClient.put(`/applications/${id}/review`, reviewData)
    return response.data
  },

  async cancelApplication(id) {
    if (!id) throw new Error('ID заявки обязателен')
    const response = await apiClient.delete(`/applications/${id}`)
    return response.data
  },
}

export const roomsAPI = {
  async getRooms(params = {}) {
    const response = await apiClient.get('/rooms', { params })
    return response.data
  },

  async getRoomResidents(roomId) {
    if (!roomId) throw new Error('ID комнаты обязателен')
    const response = await apiClient.get(`/rooms/${roomId}/residents`)
    return response.data
  },

  async getRoommatesForRelocation(relocationId) {
    if (!relocationId) throw new Error('ID заявки на переселение обязателен')
    const response = await apiClient.get(`/relocations/${relocationId}/roommates`)
    return response.data
  },

  async exportRooms(params = {}) {
    const response = await apiClient.get('/rooms/export', {
      params,
      responseType: 'blob',
    })
    return response.data
  },
}

// === Переселения (заявки на смену комнаты) ===
export const relocationsAPI = {
  async getRelocations(params = {}) {
    const response = await apiClient.get('/relocations', { params })
    return response.data
  },

  async getMyRelocations(params = {}) {
    const response = await apiClient.get('/relocations/my', { params })
    return response.data
  },

  async getRelocationById(id) {
    if (!id) throw new Error('ID заявки обязателен')
    const response = await apiClient.get(`/relocations/${id}`)
    return response.data
  },

  async createRelocationRequest({ targetDormitoryId, targetRoomId, comment }) {
    if (!targetDormitoryId || !targetRoomId) {
      throw new Error('Общежитие и комната обязательны')
    }
    const response = await apiClient.post('/relocations', {
      targetDormitoryId,
      targetRoomId,
      comment,
    })
    return response.data
  },

  async cancelRelocationRequest(relocationId) {
    if (!relocationId) throw new Error('ID заявки обязателен')
    const response = await apiClient.delete(`/relocations/${relocationId}`)
    return response.data
  },

  async reviewRelocation(relocationId, { status, adminComment } = {}) {
    if (!relocationId) throw new Error('ID заявки обязателен')
    if (!status) throw new Error('status обязателен (approved|rejected)')
    const response = await apiClient.put(`/relocations/${relocationId}/review`, { status, adminComment })
    return response.data
  },
}

export const dormitoriesAPI = {
  async getDormitories() {
    const response = await apiClient.get('/dormitories')
    return response.data
  },
}

export const groupsAPI = {
  async getGroups(params = {}) {
    const response = await apiClient.get('/groups', { params })
    return response.data
  },

  async getGroup(id) {
    if (!id) throw new Error('ID группы обязателен')
    const response = await apiClient.get(`/groups/${id}`)
    return response.data
  },

  async createGroup(groupData) {
    if (!groupData) throw new Error('Данные группы обязательны')
    const response = await apiClient.post('/groups', groupData)
    return response.data
  },

  async updateGroup(id, groupData) {
    if (!id) throw new Error('ID группы обязателен')
    if (!groupData) throw new Error('Данные группы обязательны')

    const response = await apiClient.put(`/groups/${id}`, groupData)
    return response.data
  },

  async deleteGroup(id) {
    if (!id) throw new Error('ID группы обязателен')
    const response = await apiClient.delete(`/groups/${id}`)
    return response.data
  },

  async activateGroup(id) {
    if (!id) throw new Error('ID группы обязателен')
    const response = await apiClient.post(`/groups/${id}/activate`)
    return response.data
  },

  async deactivateGroup(id) {
    if (!id) throw new Error('ID группы обязателен')
    const response = await apiClient.post(`/groups/${id}/deactivate`)
    return response.data
  },

  async getGroupsStats() {
    const response = await apiClient.get('/groups/stats/summary')
    return response.data
  },

  async getGroupsByCourse(course) {
    if (!course) throw new Error('Курс обязателен')
    const response = await apiClient.get('/groups', { params: { course } })
    return response.data
  },

  async getGroupsByFaculty(faculty) {
    if (!faculty) throw new Error('Факультет обязателен')
    const response = await apiClient.get('/groups', { params: { faculty } })
    return response.data
  },

  async getActiveGroups() {
    const response = await apiClient.get('/groups', { params: { active_only: 'true' } })
    return response.data
  },
}

export const profileAPI = {
  async getProfile() {
    const response = await apiClient.get('/profile')
    return response.data
  },

  // Получение информации о размещении студента
  async getAccommodation() {
    const response = await apiClient.get('/profile/accommodation')
    return response.data
  },

  async updateProfile(data) {
    if (!data) throw new Error('Данные профиля обязательны')
    const response = await apiClient.put('/profile', data)
    return response.data
  },

  async submitProfile() {
    if (APPLICATIONS_SUBMISSION_DISABLED) {
      throw new Error('Отправка профиля временно недоступна')
    }
    const response = await apiClient.post('/profile/submit')
    return response.data
  },

  async submitProfileWithFiles(profileData, files) {
    if (!profileData) throw new Error('Данные профиля обязательны')
    if (APPLICATIONS_SUBMISSION_DISABLED) {
      throw new Error('Отправка профиля с файлами временно недоступна')
    }

    const formData = new FormData()

    // Добавляем данные профиля
    Object.keys(profileData).forEach((key) => {
      if (profileData[key] !== null && profileData[key] !== undefined) {
        formData.append(key, profileData[key])
      }
    })

    // Добавляем информацию о существующих файлах
    if (profileData.existing_passport_file_id) {
      formData.append('existing_passport_file_id', profileData.existing_passport_file_id)
    }
    if (profileData.existing_photo_file_id) {
      formData.append('existing_photo_file_id', profileData.existing_photo_file_id)
    }
    if (profileData.existing_social_protection_file_id) {
      formData.append(
        'existing_social_protection_file_id',
        profileData.existing_social_protection_file_id,
      )
    }

    // Добавляем новые файлы с правильными fieldname
    if (files?.passport) {
      formData.append('files', files.passport)
      formData.append('fileTypes', 'passport')
    }
    if (files?.photo) {
      formData.append('files', files.photo)
      formData.append('fileTypes', 'photo_3x4')
    }
    if (files?.social_protection) {
      formData.append('files', files.social_protection)
      formData.append('fileTypes', 'social_protection')
    }

    const response = await apiClient.post('/profile/submit-with-files', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },

  async getRegions() {
    const response = await apiClient.get('/profile/regions')
    return response.data
  },

  async getUserFiles() {
    try {
      const response = await apiClient.get('/files')
      return response.data
    } catch (error) {
      console.error('Ошибка getUserFiles:', error)
      throw error
    }
  },

  async deleteFile(fileId) {
    if (!fileId) throw new Error('ID файла обязателен')
    const response = await apiClient.delete(`/files/${fileId}`)
    return response.data
  },

  async downloadFile(fileId) {
    if (!fileId) throw new Error('ID файла обязателен')

    try {
      const response = await apiClient.get(`/files/${fileId}`, {
        params: { download: true },
        responseType: 'blob',
      })
      return response
    } catch (error) {
      console.error('Ошибка downloadFile:', error)
      throw error
    }
  },

  async setFileAsAvatar(fileId) {
    if (!fileId) throw new Error('ID файла обязателен')
    const response = await apiClient.put('/profile/avatar', { fileId })
    return response.data
  },

  async uploadFiles(formData) {
    if (!formData) throw new Error('FormData обязательна')

    const response = await apiClient.post('/profile/files', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },

  async deleteFileByType(type) {
    if (!type) throw new Error('Тип файла обязателен')
    const response = await apiClient.delete(`/profile/file/${type}`)
    return response.data
  },
}

// Удалены методы logsAPI

export const filesAPI = {
  async getFiles(params = {}) {
    const response = await apiClient.get('/files', { params })
    return response.data
  },

  async getFile(fileId) {
    if (!fileId) throw new Error('ID файла обязателен')
    const response = await apiClient.get(`/files/${fileId}`)
    return response.data
  },

  async uploadFile(formData) {
    if (!formData) throw new Error('FormData обязательна')
    if (APPLICATIONS_SUBMISSION_DISABLED) {
      throw new Error('Загрузка документов временно недоступна')
    }

    const response = await apiClient.post('/files/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },

  async downloadFile(fileId) {
    if (!fileId) throw new Error('ID файла обязателен')

    const response = await apiClient.get(`/files/${fileId}`, {
      params: { download: true },
      responseType: 'blob',
    })
    return response.data
  },

  async deleteFile(fileId) {
    if (!fileId) throw new Error('ID файла обязателен')
    const response = await apiClient.delete(`/files/${fileId}`)
    return response.data
  },

  async activateFiles(fileIds, relatedEntityType, relatedEntityId) {
    if (!fileIds || !Array.isArray(fileIds) || fileIds.length === 0) {
      throw new Error('Список ID файлов обязателен')
    }
    if (!relatedEntityType) throw new Error('Тип связанной сущности обязателен')
    if (!relatedEntityId) throw new Error('ID связанной сущности обязателен')

    const response = await apiClient.post('/files/activate', {
      fileIds,
      relatedEntityType,
      relatedEntityId,
    })
    return response.data
  },

  async verifyFile(fileId, verified) {
    if (!fileId) throw new Error('ID файла обязателен')
    if (typeof verified !== 'boolean') throw new Error('Статус верификации должен быть boolean')

    const response = await apiClient.put(`/files/${fileId}/verify`, { verified })
    return response.data
  },

  // === МЕТОДЫ ДЛЯ ВРЕМЕННЫХ ССЫЛОК ===

  // Генерация временной ссылки для скачивания файла
  async generateTempLink(fileId, expiryHours = 24) {
    if (!fileId) throw new Error('ID файла обязателен')

    const response = await apiClient.post(`/files/${fileId}/temp-link`, {
      expiryHours: parseInt(expiryHours),
    })
    return response.data
  },

  // Скачивание файла по временной ссылке (без аутентификации)
  async downloadFileByTempLink(token) {
    if (!token) throw new Error('Токен временной ссылки обязателен')

    const response = await apiClient.get(`/files/download/temp/${token}`, {
      responseType: 'blob',
    })
    return response.data
  },

  // Получение статистики временных ссылок
  async getTempLinksStats() {
    const response = await apiClient.get('/files/temp-links/stats')
    return response.data
  },

  // Очистка истекших временных ссылок (только для админов)
  async cleanupExpiredTempLinks() {
    const response = await apiClient.post('/files/temp-links/cleanup')
    return response.data
  },
}

// Экспортируем утилиты для работы с токенами
export const apiUtils = {
  ...tokenUtils,

  // Устаревший метод для обратной совместимости
  setAuthTokens: tokenUtils.setTokens,
  clearAuthTokens: tokenUtils.clearTokens,
}

// Экспортируем API объекты
export const api = {
  auth: authAPI,
  applications: applicationsAPI,
  dormitories: dormitoriesAPI,
  groups: groupsAPI,
  profile: profileAPI,
  files: filesAPI,
  relocations: relocationsAPI,
}

// Улучшенная обработка ошибок
export const handleApiError = (error) => {
  // Проверяем структуру ошибки API
  if (error.response?.data) {
    const { data } = error.response

    // Возвращаем сообщение об ошибке от сервера
    if (data.message) return data.message
    if (data.error) return data.error
    if (typeof data === 'string') return data
  }

  // Обрабатываем сетевые ошибки
  if (error.code === 'NETWORK_ERROR' || error.message === 'Network Error') {
    return 'Ошибка сети. Проверьте подключение к интернету.'
  }

  // Обрабатываем таймауты
  if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
    return 'Превышено время ожидания запроса. Попробуйте позже.'
  }

  // Обрабатываем ошибки CORS
  if (error.message.includes('CORS')) {
    return 'Ошибка CORS. Обратитесь к администратору.'
  }

  // Возвращаем общее сообщение об ошибке
  return error.message || 'Произошла неизвестная ошибка'
}



export default apiClient
