<template>
  <div v-if="isVisible" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
    <div class="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden">
      <div class="p-6 border-b border-gray-200 flex items-center justify-between">
        <h3 class="text-lg font-semibold text-gray-900">Восстановление пароля</h3>
        <button class="text-gray-400 hover:text-gray-600" @click="handleClose">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <!-- Шаг 1: Ввод email -->
      <div v-if="step === 1" class="p-6 space-y-5">
        <p class="text-sm text-gray-600">Укажите email. Мы отправим код для сброса пароля.</p>

        <form @submit.prevent="requestCode" class="space-y-4">
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              id="email"
              v-model.trim="email"
              type="email"
              autocomplete="email"
              placeholder="you@example.com"
              class="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              :class="{ 'border-red-300 bg-red-50': error }"
            />
            <p v-if="error" class="mt-1 text-sm text-red-600">{{ error }}</p>
          </div>
          <button
            type="submit"
            :disabled="loading || !email"
            class="w-full flex justify-center items-center px-6 py-3 rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50"
          >
            <svg
              v-if="loading"
              class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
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
            {{ loading ? 'Отправляем...' : 'Получить код' }}
          </button>
        </form>
      </div>

      <!-- Шаг 2: Ввод кода -->
      <div v-if="step === 2" class="p-6 space-y-5">
        <div class="bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 text-sm">
          Код отправлен на {{ email }}. Проверьте входящие и папку «Спам».
        </div>

        <form @submit.prevent="verifyCode" class="space-y-4">
          <div>
            <label for="code" class="block text-sm font-medium text-gray-700 mb-2"
              >Код подтверждения</label
            >
            <input
              id="code"
              v-model.trim="code"
              type="text"
              maxlength="6"
              placeholder="000000"
              class="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-center text-lg font-mono"
              :class="{ 'border-red-300 bg-red-50': error }"
            />
            <p v-if="error" class="mt-1 text-sm text-red-600">{{ error }}</p>
          </div>
          <div class="flex space-x-3">
            <button
              type="button"
              @click="step = 1"
              class="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
            >
              Назад
            </button>
            <button
              type="submit"
              :disabled="loading || !code || code.length !== 6"
              class="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
            >
              {{ loading ? 'Проверяем...' : 'Подтвердить код' }}
            </button>
          </div>
        </form>

        <!-- Кнопка запроса нового кода -->
        <div class="text-center">
          <button
            @click="requestNewCode"
            :disabled="loading"
            class="text-sm text-indigo-600 hover:text-indigo-500 disabled:opacity-50"
          >
            Не получили код? Запросить новый
          </button>
        </div>
      </div>

      <!-- Шаг 3: Установка нового пароля -->
      <div v-if="step === 3" class="p-6 space-y-5">
        <div class="bg-blue-50 border border-blue-200 text-blue-800 rounded-xl p-4 text-sm">
          Код подтвержден! Теперь установите новый пароль.
        </div>

        <form @submit.prevent="setNewPassword" class="space-y-4">
          <div>
            <label for="newPassword" class="block text-sm font-medium text-gray-700 mb-2"
              >Новый пароль</label
            >
            <input
              id="newPassword"
              v-model.trim="newPassword"
              type="password"
              placeholder="Минимум 6 символов"
              class="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              :class="{ 'border-red-300 bg-red-50': error }"
            />
            <p v-if="error" class="mt-1 text-sm text-red-600">{{ error }}</p>
          </div>
          <div>
            <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-2"
              >Подтвердите пароль</label
            >
            <input
              id="confirmPassword"
              v-model.trim="confirmPassword"
              type="password"
              placeholder="Повторите пароль"
              class="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              :class="{ 'border-red-300 bg-red-50': error }"
            />
          </div>
          <div class="flex space-x-3">
            <button
              type="button"
              @click="step = 2"
              class="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
            >
              Назад
            </button>
            <button
              type="submit"
              :disabled="
                loading ||
                !newPassword ||
                !confirmPassword ||
                newPassword !== confirmPassword ||
                newPassword.length < 6
              "
              class="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              {{ loading ? 'Сохраняем...' : 'Сохранить пароль' }}
            </button>
          </div>
        </form>
      </div>

      <!-- Шаг 4: Успех -->
      <div v-if="step === 4" class="p-6 space-y-5 text-center">
        <div
          class="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center"
        >
          <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h4 class="text-lg font-semibold text-gray-900">Пароль изменен!</h4>
        <p class="text-sm text-gray-600">
          Ваш пароль успешно обновлен. Теперь вы можете войти в систему.
        </p>
        <button
          @click="$emit('close')"
          class="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Закрыть
        </button>
      </div>
    </div>

    <!-- Модальное окно подтверждения закрытия -->
    <div
      v-if="showCloseConfirm"
      class="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/50"
    >
      <div class="bg-white w-full max-w-sm rounded-xl shadow-xl p-6">
        <h4 class="text-lg font-semibold text-gray-900 mb-4">Отменить восстановление пароля?</h4>
        <p class="text-sm text-gray-600 mb-6">
          Код уже отправлен на ваш email. Если вы закроете окно, процесс будет прерван.
        </p>
        <div class="flex space-x-3">
          <button
            @click="showCloseConfirm = false"
            class="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
          >
            Продолжить
          </button>
          <button
            @click="confirmClose"
            class="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Отменить
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { authAPI } from '@/services/api'

const props = defineProps({
  isVisible: { type: Boolean, default: false },
})

const emit = defineEmits(['close'])

const step = ref(1)
const email = ref('')
const code = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const error = ref('')
const showCloseConfirm = ref(false)

watch(
  () => props.isVisible,
  (open) => {
    if (open) {
      step.value = 1
      email.value = ''
      code.value = ''
      newPassword.value = ''
      confirmPassword.value = ''
      error.value = ''
      showCloseConfirm.value = false
    }
  },
)

const handleClose = () => {
  // Если код уже отправлен (шаг 2 или 3), показываем подтверждение
  if (step.value >= 2) {
    showCloseConfirm.value = true
  } else {
    // Если еще не отправляли код, закрываем сразу
    emit('close')
  }
}

const confirmClose = () => {
  showCloseConfirm.value = false
  emit('close')
}

const requestCode = async () => {
  error.value = ''
  if (!email.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    error.value = 'Введите корректный email'
    return
  }
  
  loading.value = true
  try {
    // Используем тот же подход, что и в RegisterStep1.vue
    await authAPI.requestPasswordResetLink(email.value)
    step.value = 2
  } catch (e) {
    console.error('❌ Ошибка запроса кода восстановления пароля:', e.response?.data || e.message)
    
    // Обработка ошибок как в RegisterStep1.vue
    if (e.response?.status === 404) {
      error.value = 'Пользователь с таким email не найден'
    } else if (e.response?.status === 429) {
      error.value = e.response.data.error || 'Слишком много запросов. Попробуйте позже.'
    } else if (e.response?.status === 400) {
      error.value = e.response.data.error || 'Неверный формат email'
    } else {
      error.value = 'Произошла ошибка. Попробуйте позже.'
    }
  } finally {
    loading.value = false
  }
}

const verifyCode = async () => {
  error.value = ''
  if (!code.value || code.value.length !== 6) {
    error.value = 'Введите код из 6 цифр'
    return
  }
  loading.value = true
  try {
    await authAPI.verifyResetCode(code.value, email.value)
    step.value = 3
  } catch (e) {
    console.error('❌ Ошибка проверки кода:', e.response?.data || e.message)
    if (e.response?.data?.error) {
      error.value = e.response.data.error
    } else {
      error.value = 'Неверный код или истек срок действия'
    }
  } finally {
    loading.value = false
  }
}

const setNewPassword = async () => {
  error.value = ''

  // Валидация пароля
  if (!newPassword.value || newPassword.value.length < 6) {
    error.value = 'Пароль должен содержать минимум 6 символов'
    return
  }

  if (newPassword.value !== confirmPassword.value) {
    error.value = 'Пароли не совпадают'
    return
  }

  loading.value = true
  try {
    await authAPI.setNewPassword(email.value, code.value, newPassword.value)
    step.value = 4
  } catch (e) {
    console.error('❌ Ошибка установки пароля:', e.response?.data || e.message)
    if (e.response?.data?.error) {
      error.value = e.response.data.error
    } else {
      error.value = 'Ошибка при установке пароля'
    }
  } finally {
    loading.value = false
  }
}

const requestNewCode = async () => {
  error.value = ''
  loading.value = true
  try {
    // Используем тот же подход, что и в RegisterStep1.vue
    await authAPI.requestPasswordResetLink(email.value)
    error.value = '' // Сбрасываем ошибку, если код отправлен
  } catch (e) {
    console.error('❌ Ошибка запроса нового кода:', e.response?.data || e.message)
    
    // Обработка ошибок как в RegisterStep1.vue
    if (e.response?.status === 404) {
      error.value = 'Пользователь с таким email не найден'
    } else if (e.response?.status === 429) {
      error.value = e.response.data.error || 'Слишком много запросов. Попробуйте позже.'
    } else if (e.response?.status === 400) {
      error.value = e.response.data.error || 'Неверный формат email'
    } else {
      error.value = 'Произошла ошибка. Попробуйте позже.'
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
