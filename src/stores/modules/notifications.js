import { defineStore } from 'pinia'

export const useNotificationStore = defineStore('notifications', {
  state: () => ({
    notifications: [],
    nextId: 1,
  }),

  getters: {
    activeNotifications: (state) => {
      return state.notifications.filter((notification) => !notification.dismissed)
    },
  },

  actions: {
    addNotification(notification) {
      const id = this.nextId++
      const newNotification = {
        id,
        type: notification.type || 'info', // info, success, warning, error
        title: notification.title || '',
        message: notification.message || '',
        duration: notification.duration || 5000, // автоматическое скрытие через 5 секунд
        dismissible: notification.dismissible !== false, // по умолчанию можно закрыть
        dismissed: false,
        createdAt: new Date(),
      }

      this.notifications.push(newNotification)

      // Автоматическое скрытие (если duration > 0)
      if (newNotification.duration > 0) {
        setTimeout(() => {
          this.dismissNotification(id)
        }, newNotification.duration)
      }

      return id
    },

    dismissNotification(id) {
      const notification = this.notifications.find((n) => n.id === id)
      if (notification) {
        notification.dismissed = true
      }
    },

    clearAllNotifications() {
      this.notifications.forEach((notification) => {
        notification.dismissed = true
      })
    },

    removeOldNotifications() {
      // Удаляем уведомления старше 1 минуты
      const oneMinuteAgo = new Date(Date.now() - 60 * 1000)
      this.notifications = this.notifications.filter(
        (notification) => notification.createdAt > oneMinuteAgo || !notification.dismissed,
      )
    },

    // Удобные методы для разных типов уведомлений
    showSuccess(message, title = 'Успешно', options = {}) {
      return this.addNotification({
        type: 'success',
        title,
        message,
        ...options,
      })
    },

    showError(message, title = 'Ошибка', options = {}) {
      return this.addNotification({
        type: 'error',
        title,
        message,
        duration: 0, // ошибки не скрываются автоматически
        ...options,
      })
    },

    showWarning(message, title = 'Предупреждение', options = {}) {
      return this.addNotification({
        type: 'warning',
        title,
        message,
        duration: 7000, // предупреждения показываются дольше
        ...options,
      })
    },

    showInfo(message, title = 'Информация', options = {}) {
      return this.addNotification({
        type: 'info',
        title,
        message,
        ...options,
      })
    },
  },
})
