<template>
  <div
    v-if="isVisible"
    class="fixed inset-0 z-50 overflow-y-auto"
    aria-labelledby="modal-title"
    role="dialog"
    aria-modal="true"
  >
    <!-- Стеклянный фон с эффектом размытия -->
    <div
      class="fixed inset-0 bg-black/20 backdrop-blur-sm transition-all duration-300"
      @click="$emit('close')"
    />

    <!-- Контент модального окна -->
    <div class="flex items-center justify-center min-h-screen p-2 sm:p-4">
      <div
        class="relative bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto transition-all duration-300 transform border border-white/20"
      >
        <!-- Заголовок -->
        <div class="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200/50">
          <h3 class="text-lg font-semibold text-gray-900">Изменить логин</h3>
          <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600 transition-colors">
            <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <!-- Содержимое -->
        <div class="p-4 sm:p-6">
          <form @submit.prevent="handleSubmit" class="space-y-6">
            <!-- Текущий username -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"> Текущий логин </label>
              <div class="bg-gray-50 px-3 py-2 rounded-lg text-gray-600 text-sm">
                {{ currentUsername }}
              </div>
            </div>

            <!-- Новый username -->
            <div>
              <label for="newUsername" class="block text-sm font-medium text-gray-700 mb-2">
                Новый логин
              </label>
              <input
                id="newUsername"
                v-model="form.newUsername"
                type="text"
                :class="[
                  'w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors',
                  usernameError ? 'border-red-300' : 'border-gray-300',
                ]"
                placeholder="Введите новый логин"
                :disabled="loading"
              />
              <div v-if="usernameError" class="mt-1 text-sm text-red-600">
                {{ usernameError }}
              </div>
              <div class="mt-1 text-xs text-gray-500">
                Логин должен содержать от 3 до 50 символов, только буквы, цифры, _ и -
              </div>
            </div>

            <!-- Пароль для подтверждения -->
            <div>
              <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
                Текущий пароль
              </label>
              <input
                id="password"
                v-model="form.password"
                type="password"
                :class="[
                  'w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors',
                  passwordError ? 'border-red-300' : 'border-gray-300',
                ]"
                placeholder="Введите текущий пароль"
                :disabled="loading"
              />
              <div v-if="passwordError" class="mt-1 text-sm text-red-600">
                {{ passwordError }}
              </div>
              <div class="mt-1 text-xs text-gray-500">
                Введите текущий пароль для подтверждения изменений
              </div>
            </div>

            <!-- Кнопки -->
            <div class="flex space-x-3 pt-4">
              <button
                type="button"
                @click="$emit('close')"
                class="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
                :disabled="loading"
              >
                Отмена
              </button>
              <button
                type="submit"
                class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center"
                :disabled="loading || !isFormValid"
              >
                <svg
                  v-if="loading"
                  class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                {{ loading ? 'Изменение...' : 'Изменить логин' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useAuthStore } from '@/stores/modules/auth.js'
import { useNotificationStore } from '@/stores/modules/notifications.js'

const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close', 'success'])

const authStore = useAuthStore()
const notificationStore = useNotificationStore()

const loading = ref(false)
const form = ref({
  newUsername: '',
  password: '',
})

const usernameError = ref('')
const passwordError = ref('')

// Текущий username
const currentUsername = computed(() => authStore.user?.username || '')

// Валидация формы
const isFormValid = computed(() => {
  return (
    form.value.newUsername.trim() &&
    form.value.password.trim() &&
    !usernameError.value &&
    !passwordError.value
  )
})

// Валидация username
const validateUsername = (username) => {
  if (!username.trim()) {
    return 'Логин обязателен'
  }

  if (username.length < 3 || username.length > 50) {
    return 'Логин должен содержать от 3 до 50 символов'
  }

  if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
    return 'Логин может содержать только буквы, цифры, _ и -'
  }

  if (username.toLowerCase() === currentUsername.value.toLowerCase()) {
    return 'Новый логин должен отличаться от текущего'
  }

  return ''
}

// Проверка доступности username
const checkUsernameAvailability = async (username) => {
  try {
    const { authAPI } = await import('@/services/api')
    const response = await authAPI.checkUsername(username)
    return response.available
  } catch (error) {
    console.error('Ошибка проверки username:', error)
    return false
  }
}

// Обработка изменения username
watch(
  () => form.value.newUsername,
  async (newValue) => {
    usernameError.value = ''

    if (newValue.trim()) {
      const validationError = validateUsername(newValue)
      if (validationError) {
        usernameError.value = validationError
        return
      }

      // Проверяем доступность username
      const isAvailable = await checkUsernameAvailability(newValue)
      if (!isAvailable) {
        usernameError.value = 'Этот логин уже занят'
      }
    }
  },
  { debounce: 500 },
)

// Обработка изменения пароля
watch(
  () => form.value.password,
  (newValue) => {
    passwordError.value = ''

    if (newValue.trim() && newValue.length < 6) {
      passwordError.value = 'Пароль должен содержать минимум 6 символов'
    }
  },
)

// Сброс формы при открытии/закрытии
watch(
  () => props.isVisible,
  (newValue) => {
    if (!newValue) {
      form.value = {
        newUsername: '',
        password: '',
      }
      usernameError.value = ''
      passwordError.value = ''
    }
  },
)

// Отправка формы
const handleSubmit = async () => {
  if (!isFormValid.value) return

  loading.value = true

  try {
    const { authAPI } = await import('@/services/api')
    const response = await authAPI.changeUsername({
      newUsername: form.value.newUsername.trim(),
      password: form.value.password,
    })

    emit('success', form.value.newUsername.trim())
    emit('close')
  } catch (error) {
    console.error('Ошибка изменения username:', error)

    if (error.response?.data?.error) {
      const errorMessage = error.response.data.error

      if (errorMessage.includes('пароль')) {
        passwordError.value = errorMessage
      } else if (errorMessage.includes('логин') || errorMessage.includes('username')) {
        usernameError.value = errorMessage
      } else {
        notificationStore.addNotification({
          type: 'error',
          title: 'Ошибка',
          message: errorMessage,
        })
      }
    } else {
      notificationStore.addNotification({
        type: 'error',
        title: 'Ошибка',
        message: 'Не удалось изменить логин. Попробуйте позже.',
      })
    }
  } finally {
    loading.value = false
  }
}
</script>
