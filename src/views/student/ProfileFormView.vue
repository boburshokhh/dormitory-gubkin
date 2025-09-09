<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <!-- Загрузка -->
    <div v-if="initialLoading" class="flex items-center justify-center min-h-screen">
      <div class="text-center">
        <i class="fas fa-spinner fa-spin text-4xl text-blue-600 mb-4" />
        <p class="text-lg text-gray-600">Загрузка профиля...</p>
      </div>
    </div>

    <!-- Основной контент -->
    <div v-else>
      <!-- Кнопка возврата на дашборд -->
      <div class="max-w-4xl mx-auto px-6 mb-4">
        <router-link
          to="/student/dashboard"
          class="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-blue-600 transition-colors duration-200"
        >
          <i class="fas fa-arrow-left mr-2"></i>
          Вернуться на дашборд
        </router-link>
      </div>

      <!-- Хлебные крошки -->
      <nav class="max-w-4xl mx-auto px-6 mb-6">
        <ol class="flex items-center space-x-2 text-sm text-gray-500">
          <li>
            <router-link to="/student/dashboard" class="hover:text-blue-600"> Главная </router-link>
          </li>
          <li class="flex items-center">
            <i class="fas fa-chevron-right mx-2" />
            <span class="text-gray-900">Заполнение профиля</span>
          </li>
        </ol>
      </nav>

      <!-- Wizard компонент -->
      <ProfileWizard />

      <!-- Дополнительные действия -->
      <div class="max-w-4xl mx-auto px-6 mt-8">
        <div class="flex justify-between items-center">
          <router-link
            to="/student/dashboard"
            class="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
          >
            <i class="fas fa-arrow-left mr-2" />
            Вернуться на главную
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useStudentProfileStore } from '@/stores/modules/studentProfile'
import { useAuthStore } from '@/stores/modules/auth'
import { useNotificationStore } from '@/stores/modules/notifications'
import ProfileWizard from '@/components/student/ProfileWizard.vue'

export default {
  name: 'ProfileFormView',
  components: {
    ProfileWizard,
  },
  setup() {
    const router = useRouter()
    const profileStore = useStudentProfileStore()
    const authStore = useAuthStore()
    const notificationStore = useNotificationStore()

    // Локальное состояние
    const initialLoading = ref(true)

    // Вычисляемые свойства
    const profile = computed(() => profileStore.profile)

    // Проверка авторизации и роли
    const checkAccess = () => {
      if (!authStore.isAuthenticated) {
        router.push('/auth')
        return false
      }

      if (authStore.user?.role !== 'student') {
        router.push('/student/dashboard')
        notificationStore.showError('Доступ разрешен только студентам')
        return false
      }

      return true
    }

    // Инициализация
    onMounted(async () => {
      try {
        // Проверяем доступ
        if (!checkAccess()) {
          return
        }

        // Загружаем профиль пользователя
        await profileStore.fetchProfile()

        // Загружаем справочные данные
        await Promise.all([profileStore.fetchRegions(), profileStore.fetchGroups()])
      } catch (error) {
        console.error('Ошибка инициализации:', error)
        notificationStore.showError('Ошибка загрузки данных: ' + error.message)
      } finally {
        initialLoading.value = false
      }
    })

    return {
      initialLoading,
      profile,
    }
  },
}
</script>

<style scoped>
/* Дополнительные стили для улучшения UX */
.transition-colors {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}

/* Стили для модальных окон */
.max-h-\[90vh\] {
  max-height: 90vh;
}

/* Анимация появления модальных окон */
.fixed {
  animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Стили для хлебных крошек */
nav ol li:last-child {
  font-weight: 500;
}
</style>
