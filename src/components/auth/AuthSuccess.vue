<template>
  <div
    class="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4"
  >
    <div class="w-full max-w-md text-center">
      <!-- Анимированная галочка -->
      <div class="relative mb-8">
        <div
          class="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full mb-4 animate-pulse"
        >
          <svg
            class="w-12 h-12 text-white animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="3"
              d="M5 13l4 4L19 7"
            ></path>
          </svg>
        </div>

        <!-- Анимированные круги -->
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="w-24 h-24 border-4 border-green-200 rounded-full animate-ping"></div>
        </div>
        <div class="absolute inset-0 flex items-center justify-center">
          <div
            class="w-32 h-32 border-2 border-green-100 rounded-full animate-ping"
            style="animation-delay: 0.5s"
          ></div>
        </div>
      </div>

      <!-- Заголовок -->
      <h1
        class="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4"
      >
        {{ isNewUser ? 'Добро пожаловать!' : 'Вход выполнен!' }}
      </h1>

      <!-- Сообщение -->
      <p class="text-gray-600 mb-2">
        {{ welcomeMessage }}
      </p>

      <!-- Контакт пользователя -->
      <p class="text-sm text-gray-500 mb-8">
        {{ userContact }}
      </p>

      <!-- Карточка с информацией о пользователе -->
      <div class="bg-white rounded-xl shadow-lg p-6 border border-gray-100 mb-6">
        <div class="flex items-center space-x-4">
          <!-- Аватар -->
          <div class="flex-shrink-0">
            <div
              class="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center"
            >
              <span class="text-white font-bold text-lg">
                {{ userInitials }}
              </span>
            </div>
          </div>

          <!-- Информация -->
          <div class="flex-1 text-left">
            <h3 class="font-semibold text-gray-900">
              {{ userName || 'Пользователь' }}
            </h3>
            <p class="text-sm text-gray-500">
              {{ roleDisplayName }}
            </p>
          </div>

          <!-- Статус -->
          <div class="flex-shrink-0">
            <span
              class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
            >
              ✓ Вход выполнен
            </span>
          </div>
        </div>
      </div>

      <!-- Информация для новых пользователей -->
      <div v-if="isNewUser" class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div class="flex items-start">
          <svg
            class="w-5 h-5 text-blue-400 mt-0.5 mr-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
          <div class="text-left">
            <h4 class="text-sm font-medium text-blue-800 mb-1">Ваш аккаунт создан!</h4>
            <p class="text-xs text-blue-700">
              Пожалуйста, заполните ваш профиль для подачи заявления на проживание в общежитии.
            </p>
          </div>
        </div>
      </div>

      <!-- Автоматическое перенаправление -->
      <div class="text-center">
        <div
          class="inline-flex items-center px-4 py-2 rounded-full bg-gray-100 text-gray-600 text-sm"
        >
          <svg
            class="animate-spin -ml-1 mr-2 h-4 w-4 text-gray-500"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            ></circle>
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          Перенаправление через {{ countdown }} сек...
        </div>

        <button
          @click="handleContinue"
          class="mt-4 px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium rounded-lg hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105"
        >
          Продолжить сейчас
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '@/stores/modules/auth'

const emit = defineEmits(['continue'])

const authStore = useAuthStore()
const countdown = ref(3)
let countdownTimer = null

// Вычисляемые свойства
const isNewUser = computed(() => {
  // Логика определения нового пользователя
  // Можно расширить в зависимости от потребностей
  return !authStore.isProfileComplete
})

const userName = computed(() => authStore.userName)
const userInitials = computed(() => authStore.userInitials)
const userContact = computed(() => {
  const user = authStore.user
  if (!user) return ''

  return authStore.formatContact(user.contact, user.contactType)
})

const roleDisplayName = computed(() => {
  const role = authStore.user?.role
  const roleNames = {
    student: 'Студент',
    admin: 'Администратор',
    super_admin: 'Супер-администратор',
  }
  return roleNames[role] || 'Пользователь'
})

const welcomeMessage = computed(() => {
  if (isNewUser.value) {
    return 'Ваш аккаунт успешно создан. Сейчас вы будете перенаправлены для заполнения профиля.'
  }

  const role = authStore.user?.role
  if (role === 'admin' || role === 'super_admin') {
    return 'Добро пожаловать в панель администратора.'
  }

  return 'Добро пожаловать в систему управления общежитиями.'
})

// Методы
const handleContinue = () => {
  if (countdownTimer) {
    clearInterval(countdownTimer)
  }
  emit('continue')
}

const startCountdown = () => {
  countdownTimer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(countdownTimer)
      handleContinue()
    }
  }, 1000)
}

// Хуки жизненного цикла
onMounted(() => {
  startCountdown()
})

onUnmounted(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer)
  }
})
</script>

<style scoped>
/* Дополнительные анимации */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out;
}

/* Настройка анимации bounce для галочки */
@keyframes customBounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-bounce {
  animation: customBounce 1s infinite;
}
</style>
