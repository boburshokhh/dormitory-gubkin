<template>
  <div
    class="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center p-4"
  >
    <div class="max-w-md w-full space-y-8">
      <!-- Логотип и брендинг -->
      <div class="text-center mb-8">
        <div class="flex justify-center mb-6">
          <img
            src="//edu.gubkin.ru/pluginfile.php/1/theme_moove/logo/1753563602/Frame%201%20%283%29.png"
            alt="Дом проживания студентов филиала РГУ нефти и газа (НИУ) имени И.М. Губкина в городе Ташкенте"
            class="h-30 w-auto"
          />
        </div>
      </div>

      <!-- Переключатель режимов -->
      <div class="flex bg-gray-100 rounded-xl p-1 mb-6">
        <button
          class="flex-1 py-2 px-4 text-sm font-medium rounded-lg transition-all duration-200 bg-white text-indigo-600 shadow-sm"
        >
          Вход
        </button>
        <button
          @click="handleSwitchMode('register')"
          class="flex-1 py-2 px-4 text-sm font-medium rounded-lg transition-all duration-200 text-gray-600 hover:text-gray-900"
        >
          Регистрация
        </button>
      </div>

      <!-- Форма входа -->
      <LoginForm @switch-mode="handleSwitchMode" />

      <!-- Уведомления -->
      <AppNotification />
    </div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'
import LoginForm from './LoginForm.vue'
import AppNotification from '@/components/common/AppNotification.vue'

export default {
  name: 'AuthContainer',
  components: {
    LoginForm,
    AppNotification,
  },
  setup() {
    const router = useRouter()

    // Обработка переключения режимов
    const handleSwitchMode = (mode) => {
      if (mode === 'register') {
        router.push('/auth/register')
      }
    }

    return {
      handleSwitchMode,
    }
  },
}
</script>

<style scoped>
/* Анимации переходов */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

/* Дополнительные стили для улучшения визуала */
.bg-gradient-to-br {
  background-attachment: fixed;
}

/* Адаптивность */
@media (max-width: 640px) {
  .max-w-md {
    max-width: 100%;
  }
}
</style>
