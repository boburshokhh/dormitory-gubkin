<template>
  <div class="bg-white rounded-2xl shadow-xl p-8 space-y-6">
    <!-- Заголовок -->
    <div class="text-center">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">Создание аккаунта</h2>
      <p class="text-gray-600">Придумайте логин и пароль для входа в систему</p>
    </div>

    <!-- Прогресс -->
    <div class="flex items-center justify-center space-x-2 mb-6">
      <div
        class="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-medium"
      >
        ✓
      </div>
      <div class="w-12 h-0.5 bg-green-500"></div>
      <div
        class="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-medium"
      >
        ✓
      </div>
      <div class="w-12 h-0.5 bg-indigo-600"></div>
      <div
        class="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-medium"
      >
        3
      </div>
    </div>

    <!-- Форма -->
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <!-- Поле логина -->
      <div>
        <label for="username" class="block text-sm font-medium text-gray-700 mb-2"> Логин </label>
        <div class="relative">
          <input
            id="username"
            v-model="username"
            type="text"
            autocomplete="username"
            placeholder="Ваш уникальный логин"
            class="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            :class="{
              'border-red-300 bg-red-50': errors.username,
              'border-green-300 bg-green-50': usernameValid && username.trim(),
            }"
            @blur="checkUsername"
            @input="handleUsernameInput"
          />
          <div class="absolute inset-y-0 right-0 flex items-center pr-3">
            <svg
              v-if="checkingUsername"
              class="animate-spin w-5 h-5 text-gray-400"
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
              />
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <svg
              v-else-if="usernameValid && username.trim()"
              class="w-5 h-5 text-green-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fill-rule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clip-rule="evenodd"
              />
            </svg>
            <svg
              v-else-if="errors.username"
              class="w-5 h-5 text-red-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fill-rule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
        </div>
        <div class="mt-1 text-xs text-gray-500">
          От 3 до 50 символов. Можно использовать буквы, цифры, _ и -
        </div>
        <p v-if="errors.username" class="mt-1 text-sm text-red-600">
          {{ errors.username }}
        </p>
        <p v-else-if="usernameValid && username.trim()" class="mt-1 text-sm text-green-600">
          Логин доступен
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
            autocomplete="new-password"
            placeholder="Создайте надежный пароль"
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
        <div class="mt-1 text-xs text-gray-500">Минимум 6 символов</div>

        <!-- Индикатор силы пароля -->
        <div v-if="password" class="mt-2">
          <div class="flex space-x-1">
            <div
              v-for="(strength, index) in passwordStrengthBars"
              :key="index"
              class="h-1 flex-1 rounded-full transition-colors duration-200"
              :class="strength"
            ></div>
          </div>
          <p class="mt-1 text-xs" :class="passwordStrengthColor">
            {{ passwordStrengthText }}
          </p>
        </div>

        <p v-if="errors.password" class="mt-1 text-sm text-red-600">
          {{ errors.password }}
        </p>
      </div>

      <!-- Подтверждение пароля -->
      <div>
        <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-2">
          Подтвердите пароль
        </label>
        <div class="relative">
          <input
            id="confirmPassword"
            v-model="confirmPassword"
            :type="showConfirmPassword ? 'text' : 'password'"
            autocomplete="new-password"
            placeholder="Повторите пароль"
            class="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            :class="{ 'border-red-300 bg-red-50': errors.confirmPassword }"
          />
          <button
            type="button"
            @click="showConfirmPassword = !showConfirmPassword"
            class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
          >
            <svg
              v-if="!showConfirmPassword"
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
        <p v-if="errors.confirmPassword" class="mt-1 text-sm text-red-600">
          {{ errors.confirmPassword }}
        </p>
      </div>

      <!-- Кнопка создания аккаунта -->
      <button
        type="submit"
        :disabled="loading || !isFormValid"
        class="w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-xl text-base font-medium text-white bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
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
        {{ loading ? 'Создаем аккаунт...' : 'Создать аккаунт' }}
      </button>
    </form>

    <!-- Кнопка назад -->
    <div class="text-center">
      <button
        @click="$emit('go-back')"
        class="text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors duration-200"
      >
        ← Вернуться назад
      </button>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch } from 'vue'
import { useAuthStore } from '@/stores/modules/auth'

export default {
  name: 'RegisterStep3',
  emits: ['go-back', 'registration-completed'],
  props: {
    contact: {
      type: String,
      required: true,
    },
    code: {
      type: String,
      required: true,
    },
  },
  setup(props, { emit }) {
    const authStore = useAuthStore()

    const username = ref('')
    const password = ref('')
    const confirmPassword = ref('')
    const showPassword = ref(false)
    const showConfirmPassword = ref(false)
    const loading = ref(false)
    const errors = ref({})
    const checkingUsername = ref(false)
    const usernameValid = ref(false)

    // Проверка силы пароля
    const passwordStrength = computed(() => {
      if (!password.value) return 0

      let score = 0
      if (password.value.length >= 6) score++
      if (password.value.length >= 8) score++
      if (/[A-Z]/.test(password.value)) score++
      if (/[a-z]/.test(password.value)) score++
      if (/[0-9]/.test(password.value)) score++
      if (/[^A-Za-z0-9]/.test(password.value)) score++

      return Math.min(score, 4)
    })

    const passwordStrengthBars = computed(() => {
      const bars = ['bg-gray-200', 'bg-gray-200', 'bg-gray-200', 'bg-gray-200']

      if (passwordStrength.value >= 1) bars[0] = 'bg-red-500'
      if (passwordStrength.value >= 2) bars[1] = 'bg-yellow-500'
      if (passwordStrength.value >= 3) bars[2] = 'bg-blue-500'
      if (passwordStrength.value >= 4) bars[3] = 'bg-green-500'

      return bars
    })

    const passwordStrengthText = computed(() => {
      const texts = ['', 'Слабый', 'Средний', 'Хороший', 'Отличный']
      return texts[passwordStrength.value] || ''
    })

    const passwordStrengthColor = computed(() => {
      const colors = ['', 'text-red-600', 'text-yellow-600', 'text-blue-600', 'text-green-600']
      return colors[passwordStrength.value] || ''
    })

    // Валидация формы
    const isFormValid = computed(() => {
      return (
        usernameValid.value &&
        password.value.length >= 6 &&
        confirmPassword.value === password.value &&
        !errors.value.username &&
        !errors.value.password &&
        !errors.value.confirmPassword
      )
    })

    // Обработка ввода логина
    const handleUsernameInput = () => {
      usernameValid.value = false
      errors.value.username = null

      // Базовая валидация
      if (username.value.length > 0 && username.value.length < 3) {
        errors.value.username = 'Минимум 3 символа'
        return
      }

      if (username.value.length > 50) {
        errors.value.username = 'Максимум 50 символов'
        return
      }

      if (username.value && !/^[a-zA-Z0-9_-]+$/.test(username.value)) {
        errors.value.username = 'Только буквы, цифры, _ и -'
        return
      }
    }

    // Проверка доступности логина
    const checkUsername = async () => {
      if (!username.value || username.value.length < 3 || errors.value.username) {
        return
      }

      checkingUsername.value = true

      try {
        const result = await authStore.checkUsername(username.value)

        if (result.available) {
          usernameValid.value = true
          errors.value.username = null
        } else {
          usernameValid.value = false
          errors.value.username = 'Логин уже занят'
        }
      } catch (error) {
        console.error('Ошибка проверки логина:', error)
        errors.value.username = 'Ошибка проверки логина'
      } finally {
        checkingUsername.value = false
      }
    }

    // Валидация паролей
    watch([password, confirmPassword], () => {
      errors.value.password = null
      errors.value.confirmPassword = null

      if (password.value && password.value.length < 6) {
        errors.value.password = 'Минимум 6 символов'
      }

      if (confirmPassword.value && confirmPassword.value !== password.value) {
        errors.value.confirmPassword = 'Пароли не совпадают'
      }
    })

    // Обработка отправки формы
    const handleSubmit = async () => {
      if (!isFormValid.value) return

      loading.value = true
      errors.value = {}

      try {
        const result = await authStore.completeRegistration(
          props.contact,
          props.code,
          username.value,
          password.value,
        )

        console.log('✅ Регистрация завершена:', result.user.username)

        // Эмитим событие завершения регистрации
        emit('registration-completed', result)
      } catch (error) {
        console.error('Ошибка завершения регистрации:', error)

        if (error.response?.status === 400) {
          const errorMsg = error.response.data.error
          if (errorMsg.includes('логин')) {
            errors.value.username = errorMsg
          } else if (errorMsg.includes('код')) {
            // Код истёк или неверный - возвращаемся к предыдущему шагу
            emit('go-back')
          } else {
            errors.value.general = errorMsg
          }
        } else {
          errors.value.general = 'Произошла ошибка при создании аккаунта'
        }
      } finally {
        loading.value = false
      }
    }

    return {
      username,
      password,
      confirmPassword,
      showPassword,
      showConfirmPassword,
      loading,
      errors,
      checkingUsername,
      usernameValid,
      passwordStrengthBars,
      passwordStrengthText,
      passwordStrengthColor,
      isFormValid,
      handleUsernameInput,
      checkUsername,
      handleSubmit,
    }
  },
}
</script>
