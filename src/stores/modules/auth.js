import { defineStore } from 'pinia'
import authService from '@/services/authService'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    // Пользователь
    user: null,
    isAuthenticated: false,
    initialized: false,

    // Состояния загрузки
    loading: {
      login: false,
      registration: false,
      checkingUsername: false,
    },

    // Ошибки
    error: null,

    // Данные регистрации (временные)
    registrationData: {
      contact: null,
      contactType: null,
      verifiedCode: null,
    },
  }),

  getters: {
    // Роли пользователя
    isStudent: (state) => state.user?.role === 'student',
    isAdmin: (state) => state.user?.role === 'admin' || state.user?.role === 'super_admin',
    isSuperAdmin: (state) => state.user?.role === 'super_admin',

    // Статусы загрузки
    isLoading: (state) => Object.values(state.loading).some((loading) => loading),

    // Информация о пользователе
    userDisplayName: (state) => state.user?.username || state.user?.contact || 'Пользователь',
    userInitials: (state) => {
      if (!state.user?.username) return 'U'
      return state.user.username.charAt(0).toUpperCase()
    },

    // Проверка завершенности профиля (для студентов всегда true, так как регистрация сразу создает полный профиль)
    isProfileComplete: (state) => {
      if (!state.user) return false
      // Для системы общежития профиль считается завершенным после регистрации
      return true
    },
  },

  actions: {
    // НОВАЯ ЛОГИКА АУТЕНТИФИКАЦИИ

    // 1. ВХОД: Обычная аутентификация по username/email и паролю
    async login(usernameOrEmail, password) {
      this.loading.login = true
      this.error = null

      try {
        const result = await authService.login(usernameOrEmail, password)

        // Сохраняем токены
        authService.saveTokens(result.tokens)

        // Устанавливаем пользователя
        this.user = result.user
        this.isAuthenticated = true

        console.log('✅ Успешный вход:', result.user.username)
        return result
      } catch (error) {
        console.error('Ошибка входа:', error)
        this.error = error.response?.data?.error || 'Ошибка входа'
        throw error
      } finally {
        this.loading.login = false
      }
    },

    // 2. РЕГИСТРАЦИЯ: Шаг 1 - Запрос кода
    async requestRegisterCode(contact) {
      this.loading.registration = true
      this.error = null

      try {
        const result = await authService.requestRegisterCode(contact)

        // Сохраняем данные для следующих шагов
        this.registrationData = {
          contact: result.contact,
          contactType: result.contactType,
          verifiedCode: null,
        }

        console.log('📧 Код регистрации отправлен на:', result.contact)
        return result
      } catch (error) {
        console.error('Ошибка запроса кода регистрации:', error)
        this.error = error.response?.data?.error || 'Ошибка отправки кода'
        throw error
      } finally {
        this.loading.registration = false
      }
    },

    // 3. РЕГИСТРАЦИЯ: Шаг 2 - Проверка кода (для старой системы)
    async verifyRegisterCode(contact, code) {
      // Временно сохраняем код для следующего шага
      this.registrationData.verifiedCode = code
      return { success: true }
    },

    // 4. РЕГИСТРАЦИЯ: Шаг 3 - Завершение
    async completeRegistration(contact, code, username, password) {
      this.loading.registration = true
      this.error = null

      try {
        const result = await authService.completeRegistration(contact, code, username, password)

        // Сохраняем токены
        authService.saveTokens(result.tokens)

        // Устанавливаем пользователя
        this.user = result.user
        this.isAuthenticated = true

        // Очищаем временные данные регистрации
        this.registrationData = {
          contact: null,
          contactType: null,
          verifiedCode: null,
        }

        console.log('✅ Регистрация завершена:', result.user.username)
        return result
      } catch (error) {
        console.error('Ошибка завершения регистрации:', error)
        this.error = error.response?.data?.error || 'Ошибка регистрации'
        throw error
      } finally {
        this.loading.registration = false
      }
    },

    // 5. Проверка доступности логина
    async checkUsername(username) {
      this.loading.checkingUsername = true

      try {
        const result = await authService.checkUsername(username)
        return result
      } catch (error) {
        console.error('Ошибка проверки логина:', error)
        throw error
      } finally {
        this.loading.checkingUsername = false
      }
    },

    // 6. Загрузка текущего пользователя
    async loadUser() {
      try {
        // Проверяем наличие токенов
        if (!authService.hasTokens()) {
          this.logout()
          return null
        }

        const user = await authService.getCurrentUser()
        this.user = user
        this.isAuthenticated = true

        return user
      } catch (error) {
        console.error('Ошибка загрузки пользователя:', error)
        this.logout()
        throw error
      }
    },

    // 7. Выход из системы
    async logout() {
      try {
        // Пытаемся уведомить сервер о выходе
        if (this.isAuthenticated) {
          await authService.logout()
        }
      } catch (error) {
        console.error('Ошибка выхода (сервер):', error)
        // Продолжаем очистку локально даже при ошибке сервера
      } finally {
        // Очищаем локальное состояние
        authService.clearTokens()
        this.user = null
        this.isAuthenticated = false
        this.error = null
        this.registrationData = {
          contact: null,
          contactType: null,
          verifiedCode: null,
        }

        console.log('👋 Выход из системы выполнен')
      }
    },

    // LEGACY METHODS (для совместимости)

    // Старый метод запроса кода
    async requestVerificationCode(contact) {
      console.warn('requestVerificationCode is deprecated, use requestRegisterCode instead')
      return this.requestRegisterCode(contact)
    },

    // Старый метод проверки кода
    async verifyCode(contact, code) {
      console.warn('verifyCode is deprecated')
      // Для старых компонентов - просто помечаем код как проверенный
      this.registrationData.verifiedCode = code
      return { success: true, user: null, tokens: null }
    },

    // UTILITY METHODS

    // Очистка ошибок
    clearError() {
      this.error = null
    },

    // Очистка данных регистрации
    clearRegistrationData() {
      this.registrationData = {
        contact: null,
        contactType: null,
        verifiedCode: null,
      }
    },

    // Инициализация при загрузке приложения
    async initialize() {
      try {
        // Пытаемся загрузить пользователя если есть токены
        if (authService.hasTokens()) {
          await this.loadUser()
          console.log('🔄 Пользователь восстановлен из токенов')
        }
      } catch (error) {
        console.error('Ошибка инициализации auth store:', error)
        this.logout()
      } finally {
        this.initialized = true
      }
    },

    // Упрощенная проверка аутентификации
    async ensureAuthenticated() {
      if (!authService.isAuthenticated()) {
        this.logout()
        return false
      }
      return true
    },

    // Алиас для initialize() для совместимости
    async loadUserFromStorage() {
      return this.initialize()
    },

    // Проверка прав доступа к роли
    canAccess(requiredRole) {
      if (!this.user) return false

      const userRole = this.user.role

      // Определяем иерархию ролей
      const roleHierarchy = {
        student: 1,
        admin: 2,
        super_admin: 3,
      }

      const userLevel = roleHierarchy[userRole] || 0
      const requiredLevel = roleHierarchy[requiredRole] || 0

      // Пользователь может получить доступ если его уровень >= требуемого
      return userLevel >= requiredLevel
    },
  },
})
