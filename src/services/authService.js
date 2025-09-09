import api from './api'

class AuthService {
  // НОВАЯ ЛОГИКА АУТЕНТИФИКАЦИИ

  // 1. ВХОД: Обычная аутентификация по логину и паролю
  async login(username, password) {
    try {
      const response = await api.post('/auth/login', {
        username,
        password,
      })
      return response.data
    } catch (error) {
      console.error('Ошибка входа:', error)
      throw error
    }
  }

  // 2. РЕГИСТРАЦИЯ: Шаг 1 - Запрос кода подтверждения
  async requestRegisterCode(contact) {
    try {
      const response = await api.post('/auth/register-request', {
        contact,
      })
      return response.data
    } catch (error) {
      console.error('Ошибка запроса кода регистрации:', error)
      throw error
    }
  }

  // 2.5. РЕГИСТРАЦИЯ: Проверка кода подтверждения
  async verifyRegistrationCode(contact, code) {
    try {
      const response = await api.post('/auth/verify-registration-code', {
        contact,
        code,
      })
      return response.data
    } catch (error) {
      console.error('Ошибка проверки кода регистрации:', error)
      throw error
    }
  }

  // 3. РЕГИСТРАЦИЯ: Шаг 3 - Завершение регистрации
  async completeRegistration(contact, code, username, password) {
    try {
      const response = await api.post('/auth/register-verify', {
        contact,
        code,
        username,
        password,
      })
      return response.data
    } catch (error) {
      console.error('Ошибка завершения регистрации:', error)
      throw error
    }
  }

  // 4. Проверка доступности логина
  async checkUsername(username) {
    try {
      const response = await api.get(`/auth/check-username?username=${username}`)
      return response.data
    } catch (error) {
      console.error('Ошибка проверки логина:', error)
      throw error
    }
  }

  // 5. Получение текущего пользователя
  async getCurrentUser() {
    try {
      const response = await api.get('/auth/me')
      return response.data
    } catch (error) {
      console.error('Ошибка получения пользователя:', error)
      throw error
    }
  }

  // 6. Обновление токена
  async refreshToken(refreshToken) {
    try {
      const response = await api.post('/auth/refresh', {
        refreshToken,
      })
      return response.data
    } catch (error) {
      console.error('Ошибка обновления токена:', error)
      throw error
    }
  }

  // 7. Выход из системы
  async logout() {
    try {
      const response = await api.post('/auth/logout')
      return response.data
    } catch (error) {
      console.error('Ошибка выхода:', error)
      throw error
    }
  }

  // LEGACY METHODS (для совместимости, можно удалить позже)

  // Запрос кода верификации (объединённый вход/регистрация) - УСТАРЕЛО
  async requestVerificationCode(contact) {
    try {
      const response = await api.post('/auth/request-code', { contact })
      return response.data
    } catch (error) {
      console.error('Ошибка запроса кода:', error)
      throw error
    }
  }

  // Проверка кода верификации - УСТАРЕЛО
  async verifyCode(contact, code) {
    try {
      const response = await api.post('/auth/verify-code', {
        contact,
        code,
      })
      return response.data
    } catch (error) {
      console.error('Ошибка проверки кода:', error)
      throw error
    }
  }

  // UTILITY METHODS

  // Сохранение токенов в localStorage
  saveTokens(tokens) {
    localStorage.setItem('accessToken', tokens.accessToken)
    localStorage.setItem('refreshToken', tokens.refreshToken)
  }

  // Получение токенов из localStorage
  getTokens() {
    return {
      accessToken: localStorage.getItem('accessToken'),
      refreshToken: localStorage.getItem('refreshToken'),
    }
  }

  // Очистка токенов
  clearTokens() {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
  }

  // Проверка наличия токенов
  hasTokens() {
    const tokens = this.getTokens()
    return !!(tokens.accessToken && tokens.refreshToken)
  }

  // Проверка времени жизни токена (базовая проверка)
  isTokenExpired(token) {
    if (!token) return true

    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      return payload.exp * 1000 < Date.now()
    } catch (error) {
      return true
    }
  }

  // Упрощенная проверка токена - без автоматического обновления
  isAuthenticated() {
    const tokens = this.getTokens()

    // Проверяем только наличие токенов, не их валидность
    // Если токен истёк, сервер вернет 401, и мы обработаем это в interceptor
    return !!(tokens.accessToken && tokens.refreshToken)
  }
}

export default new AuthService()
