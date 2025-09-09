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
          <h3 class="text-lg font-semibold text-gray-900">Сброс пароля</h3>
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
          <!-- Шаг 1: Запрос кода -->
          <div v-if="step === 1">
            <div class="mb-6">
              <div class="flex items-center mb-4">
                <div class="bg-orange-100 p-2 rounded-full mr-3">
                  <svg
                    class="w-5 h-5 text-orange-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 class="font-medium text-gray-900">Внимание!</h4>
                  <p class="text-sm text-gray-600">
                    При сбросе пароля ваш текущий пароль будет заменен на новый
                  </p>
                </div>
              </div>

              <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div class="flex items-start">
                  <svg
                    class="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div>
                    <p class="text-sm font-medium text-blue-800 mb-1">Как это работает:</p>
                    <ol class="text-sm text-blue-700 space-y-1">
                      <li>1. Введите текущий пароль для подтверждения</li>
                      <li>2. Получите код подтверждения на email</li>
                      <li>3. Введите код и получите новый пароль</li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>

            <form @submit.prevent="requestCode" class="space-y-4">
              <div>
                <label for="currentPassword" class="block text-sm font-medium text-gray-700 mb-2">
                  Текущий пароль
                </label>
                <input
                  id="currentPassword"
                  v-model="form.currentPassword"
                  type="password"
                  :class="[
                    'w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors',
                    passwordError ? 'border-red-300' : 'border-gray-300',
                  ]"
                  placeholder="Введите текущий пароль"
                  :disabled="loading"
                />
                <div v-if="passwordError" class="mt-1 text-sm text-red-600">
                  {{ passwordError }}
                </div>
              </div>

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
                  class="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50 flex items-center justify-center"
                  :disabled="loading || !form.currentPassword.trim()"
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
                  {{ loading ? 'Отправка...' : 'Получить код' }}
                </button>
              </div>
            </form>
          </div>

          <!-- Шаг 2: Ввод кода -->
          <div v-if="step === 2">
            <div class="mb-6">
              <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                <div class="flex items-center">
                  <svg
                    class="w-5 h-5 text-green-600 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div>
                    <p class="text-sm font-medium text-green-800">Код отправлен на {{ userEmail }}</p>
                    <p class="text-xs text-green-700 mt-1">
                      Проверьте почту и введите полученный код
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <form @submit.prevent="verifyCode" class="space-y-4">
              <div>
                <label for="verificationCode" class="block text-sm font-medium text-gray-700 mb-2">
                  Код подтверждения
                </label>
                <input
                  id="verificationCode"
                  v-model="form.verificationCode"
                  type="text"
                  maxlength="6"
                  :class="[
                    'w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors text-center text-lg font-mono',
                    codeError ? 'border-red-300' : 'border-gray-300',
                  ]"
                  placeholder="000000"
                  :disabled="loading"
                />
                <div v-if="codeError" class="mt-1 text-sm text-red-600">
                  {{ codeError }}
                </div>
                <div class="mt-1 text-xs text-gray-500">Введите 6-значный код из письма</div>
              </div>

              <div class="flex space-x-3 pt-4">
                <button
                  type="button"
                  @click="step = 1"
                  class="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
                  :disabled="loading"
                >
                  Назад
                </button>
                <button
                  type="submit"
                  class="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50 flex items-center justify-center"
                  :disabled="loading || form.verificationCode.length !== 6"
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
                  {{ loading ? 'Проверка...' : 'Подтвердить' }}
                </button>
              </div>
            </form>
          </div>

          <!-- Шаг 3: Успех -->
          <div v-if="step === 3">
            <div class="text-center py-8">
              <div
                class="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center"
              >
                <svg
                  class="w-8 h-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>

              <h4 class="text-lg font-semibold text-gray-900 mb-2">Пароль успешно изменен!</h4>

              <p class="text-sm text-gray-600 mb-6">
                Новый пароль отправлен на ваш email: <strong>{{ userEmail }}</strong>
              </p>

              <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <div class="flex items-start">
                  <svg
                    class="w-5 h-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                    />
                  </svg>
                  <div>
                    <p class="text-sm font-medium text-yellow-800 mb-1">Важно:</p>
                    <ul class="text-sm text-yellow-700 space-y-1">
                      <li>• Сохраните новый пароль в надежном месте</li>
                      <li>• Рекомендуется сменить пароль после входа</li>
                      <li>• Используйте сложный пароль для безопасности</li>
                    </ul>
                  </div>
                </div>
              </div>

              <button
                @click="handleClose"
                class="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Понятно
              </button>
            </div>
          </div>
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

const step = ref(1)
const loading = ref(false)
const form = ref({
  currentPassword: '',
  verificationCode: '',
})

const passwordError = ref('')
const codeError = ref('')

// Email пользователя
const userEmail = computed(() => authStore.user?.email || authStore.user?.contact || '')

// Сброс формы при открытии/закрытии
watch(
  () => props.isVisible,
  (newValue) => {
    if (!newValue) {
      step.value = 1
      form.value = {
        currentPassword: '',
        verificationCode: '',
      }
      passwordError.value = ''
      codeError.value = ''
    }
  },
)

// Запрос кода подтверждения
const requestCode = async () => {
  if (!form.value.currentPassword.trim()) return

  loading.value = true
  passwordError.value = ''

  try {
    const { authAPI } = await import('@/services/api')
    await authAPI.requestPasswordReset({
      password: form.value.currentPassword,
    })

    step.value = 2
  } catch (error) {
    console.error('Ошибка запроса сброса пароля:', error)

    if (error.response?.data?.error) {
      passwordError.value = error.response.data.error
    } else {
      notificationStore.addNotification({
        type: 'error',
        title: 'Ошибка',
        message: 'Не удалось отправить код. Попробуйте позже.',
      })
    }
  } finally {
    loading.value = false
  }
}

// Подтверждение кода и сброс пароля
const verifyCode = async () => {
  if (form.value.verificationCode.length !== 6) return

  loading.value = true
  codeError.value = ''

  try {
    const { authAPI } = await import('@/services/api')
    await authAPI.resetPassword({
      code: form.value.verificationCode,
    })

    step.value = 3
  } catch (error) {
    console.error('Ошибка сброса пароля:', error)

    if (error.response?.data?.error) {
      codeError.value = error.response.data.error
    } else {
      notificationStore.addNotification({
        type: 'error',
        title: 'Ошибка',
        message: 'Не удалось сбросить пароль. Попробуйте позже.',
      })
    }
  } finally {
    loading.value = false
  }
}

// Закрытие модального окна
const handleClose = () => {
  emit('success')
  emit('close')
}
</script>
