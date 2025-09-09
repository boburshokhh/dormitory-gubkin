<template>
  <div class="bg-white rounded-2xl shadow-xl p-8 space-y-6">
    <!-- Заголовок -->
    <div class="text-center">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">Вход в систему</h2>
      <p class="text-gray-600">Введите ваш логин и пароль</p>
    </div>

    <!-- Форма -->
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <!-- Поле логина -->
      <div>
        <label for="username" class="block text-sm font-medium text-gray-700 mb-2"> Логин </label>
        <input
          id="username"
          v-model="username"
          type="text"
          autocomplete="username"
          placeholder="Ваш логин"
          class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
          :class="{ 'border-red-300 bg-red-50': errors.username }"
        />
        <p v-if="errors.username" class="mt-1 text-sm text-red-600">
          {{ errors.username }}
        </p>
      </div>

      <!-- Поле пароля -->
      <div>
        <label for="password" class="block text-sm font-medium text-gray-700 mb-2"> Пароль </label>
        <div class="relative">
          <input
            id="password"
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="current-password"
            placeholder="Ваш пароль"
            class="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            :class="{ 'border-red-300 bg-red-50': errors.password }"
          />
          <button
            type="button"
            @click="showPassword = !showPassword"
            class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
          >
            <svg
              v-if="!showPassword"
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
              />
            </svg>
          </button>
        </div>
        <p v-if="errors.password" class="mt-1 text-sm text-red-600">
          {{ errors.password }}
        </p>
      </div>

      <!-- Общая ошибка -->
      <div v-if="errors.general" class="bg-red-50 border border-red-200 rounded-xl p-4">
        <div class="flex items-center">
          <svg class="w-5 h-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clip-rule="evenodd"
            />
          </svg>
          <p class="text-sm text-red-700">{{ errors.general }}</p>
        </div>
      </div>

      <!-- Кнопка входа -->
      <button
        type="submit"
        :disabled="loading || !username.trim() || !password.trim()"
        class="w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-xl text-base font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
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
        {{ loading ? 'Входим...' : 'Войти' }}
      </button>
    </form>

    <!-- Забыли пароль? -->
    <div class="text-center">
      <button
        @click="openForgotPasswordModal"
        class="text-sm text-gray-500 hover:text-indigo-600 transition-colors duration-200"
      >
        Забыли пароль?
      </button>
    </div>

    <!-- Переход к регистрации -->
    <div class="text-center">
      <p class="text-sm text-gray-600">
        Нет аккаунта?
        <button
          @click="$emit('switch-mode', 'register')"
          class="text-indigo-600 hover:text-indigo-500 font-medium ml-1 transition-colors duration-200"
        >
          Зарегистрироваться
        </button>
      </p>
    </div>
  </div>
  <ForgotPasswordModal :isVisible="isForgotOpen" @close="handleForgotClosed" />
</template>

<script>
import { ref, watch } from 'vue'
import { useAuthStore } from '@/stores/modules/auth'
import { useRouter } from 'vue-router'
import ForgotPasswordModal from '@/components/auth/modals/ForgotPasswordModal.vue'

export default {
  name: 'LoginForm',
  emits: ['switch-mode'],
  components: { ForgotPasswordModal },
  setup() {
    const authStore = useAuthStore()
    const router = useRouter()

    const username = ref('')
    const password = ref('')
    const showPassword = ref(false)
    const isForgotOpen = ref(false)
    const loading = ref(false)
    const errors = ref({})

    // Валидация формы
    const validateForm = () => {
      errors.value = {}

      if (!username.value.trim()) {
        errors.value.username = 'Введите логин'
        return false
      }

      if (username.value.length < 3) {
        errors.value.username = 'Логин должен содержать минимум 3 символа'
        return false
      }

      if (!password.value.trim()) {
        errors.value.password = 'Введите пароль'
        return false
      }

      return true
    }

    // Обработка отправки формы
    const handleSubmit = async () => {
      if (!validateForm()) return

      loading.value = true
      errors.value = {}

      try {
        const result = await authStore.login(username.value, password.value)

        // Успешный вход
        console.log('✅ Успешный вход:', result.user.username)

        // Перенаправление в зависимости от роли
        if (authStore.isAdmin) {
          router.push('/admin/dashboard')
        } else {
          router.push('/student/dashboard')
        }
      } catch (error) {
        console.error('Ошибка входа:', error)

        // Обработка различных типов ошибок
        if (error.response?.status === 401) {
          errors.value.general = 'Неверный логин или пароль'
        } else if (error.response?.status === 429) {
          errors.value.general = 'Слишком много попыток входа. Попробуйте позже.'
        } else {
          errors.value.general = error.message || 'Произошла ошибка при входе'
        }
      } finally {
        loading.value = false
      }
    }

    // Очистка ошибок при изменении полей
    watch([username, password], () => {
      if (errors.value.username || errors.value.password || errors.value.general) {
        errors.value = {}
      }
    })

    const openForgotPasswordModal = () => {
      isForgotOpen.value = true
    }

    const handleForgotClosed = () => {
      isForgotOpen.value = false
    }

    return {
      username,
      password,
      showPassword,
      isForgotOpen,
      loading,
      errors,
      handleSubmit,
      openForgotPasswordModal,
      handleForgotClosed,
    }
  },
}
</script>

<style scoped></style>
