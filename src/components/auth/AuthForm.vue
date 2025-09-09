<template>
  <div
    class="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center p-4"
  >
    <div class="max-w-md w-full space-y-8">
      <!-- Логотип и заголовок -->
      <div class="text-center">
        <div class="flex justify-center mb-6">
          <div
            class="w-20 h-20 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl"
          >
            <svg class="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path
                d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"
              />
            </svg>
          </div>
        </div>

        <h1 class="font-bold text-gray-900 mb-2">
          Дом проживания студентов филиала РГУ нефти и газа (НИУ) имени И.М. Губкина в городе
          Ташкенте
        </h1>
        <p class="text-gray-600 mb-8">Система управления проживанием студентов</p>

        <!-- Переключатель режимов -->
        <div class="flex bg-gray-100 rounded-xl p-1 mb-6">
          <button
            @click="mode = 'login'"
            :class="[
              'flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200',
              mode === 'login'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900',
            ]"
          >
            Вход
          </button>
          <button
            @click="mode = 'register'"
            :class="[
              'flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200',
              mode === 'register'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900',
            ]"
          >
            Регистрация
          </button>
        </div>
      </div>

      <!-- Форма -->
      <div class="bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <!-- Описание процесса -->
        <div class="text-center">
          <h2 class="text-xl font-semibold text-gray-900 mb-2">
            {{ mode === 'login' ? 'Войти в систему' : 'Создать аккаунт' }}
          </h2>
          <p class="text-sm text-gray-600">
            {{
              mode === 'login'
                ? 'Введите логин или email для входа'
                : 'Введите телефон или email для регистрации'
            }}
          </p>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- Поле ввода контакта -->
          <div>
            <label for="contact" class="block text-sm font-medium text-gray-700 mb-2">
              {{ mode === 'login' ? 'Логин или Email' : 'Телефон или Email' }}
            </label>
            <div class="relative">
              <input
                id="contact"
                v-model="contact"
                type="text"
                :placeholder="
                  mode === 'login'
                    ? 'username или your@email.com'
                    : contactType === 'phone'
                      ? '+7 (999) 123-45-67'
                      : 'your@email.com'
                "
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                :class="{ 'border-red-300': errors.contact }"
              />
              <div class="absolute inset-y-0 right-0 flex items-center pr-3">
                <div class="flex items-center space-x-1">
                  <span
                    v-if="mode === 'login' && contactType === 'email'"
                    class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full"
                  >
                    📧 Email
                  </span>
                  <span
                    v-else-if="mode === 'login' && contactType === 'username'"
                    class="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full"
                  >
                    👤 Логин
                  </span>
                  <span
                    v-else-if="mode === 'register' && contactType === 'email'"
                    class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full"
                  >
                    📧 Email
                  </span>
                  <span
                    v-else-if="mode === 'register' && contactType === 'phone'"
                    class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full"
                  >
                    📱 Телефон
                  </span>
                </div>
              </div>
            </div>
            <p v-if="errors.contact" class="mt-1 text-sm text-red-600">
              {{ errors.contact }}
            </p>
          </div>

          <!-- Поле ввода пароля (только для входа) -->
          <div v-if="mode === 'login'">
            <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
              Пароль
            </label>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="Введите пароль"
              class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              :class="{ 'border-red-300': errors.password }"
            />
            <p v-if="errors.password" class="mt-1 text-sm text-red-600">
              {{ errors.password }}
            </p>
          </div>

          <!-- Кнопка отправки -->
          <button
            type="submit"
            :disabled="loading || !contact.trim() || (mode === 'login' && !password.trim())"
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
            {{
              loading
                ? mode === 'login'
                  ? 'Входим...'
                  : 'Отправляем...'
                : mode === 'login'
                  ? 'Войти'
                  : 'Получить код'
            }}
          </button>
        </form>

        <!-- Информация о процессе -->
        <div class="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4">
          <h3 class="text-sm font-medium text-gray-900 mb-2 flex items-center">
            <svg class="w-4 h-4 mr-2 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clip-rule="evenodd"
              />
            </svg>
            Как это работает:
          </h3>
          <ul class="text-sm text-gray-600 space-y-1">
            <li v-if="mode === 'login'" class="flex items-start">
              <span
                class="flex-shrink-0 w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full text-xs flex items-center justify-center mt-0.5 mr-2"
                >1</span
              >
              Введите логин или email
            </li>
            <li v-if="mode === 'login'" class="flex items-start">
              <span
                class="flex-shrink-0 w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full text-xs flex items-center justify-center mt-0.5 mr-2"
                >2</span
              >
              Введите пароль
            </li>
            <li v-if="mode === 'login'" class="flex items-start">
              <span
                class="flex-shrink-0 w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full text-xs flex items-center justify-center mt-0.5 mr-2"
                >3</span
              >
              Войдите в систему
            </li>
            <li v-if="mode === 'register'" class="flex items-start">
              <span
                class="flex-shrink-0 w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full text-xs flex items-center justify-center mt-0.5 mr-2"
                >1</span
              >
              Введите контакт для создания аккаунта
            </li>
            <li v-if="mode === 'register'" class="flex items-start">
              <span
                class="flex-shrink-0 w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full text-xs flex items-center justify-center mt-0.5 mr-2"
                >2</span
              >
              Мы отправим вам 6-значный код подтверждения
            </li>
            <li v-if="mode === 'register'" class="flex items-start">
              <span
                class="flex-shrink-0 w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full text-xs flex items-center justify-center mt-0.5 mr-2"
                >3</span
              >
              Введите код для завершения регистрации
            </li>
            <li v-if="mode === 'register'" class="flex items-start">
              <span
                class="flex-shrink-0 w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full text-xs flex items-center justify-center mt-0.5 mr-2"
                >4</span
              >
              Заполните профиль и подавайте заявки!
            </li>
          </ul>
        </div>

        <!-- Дополнительная информация -->
        <div class="text-center">
          <p class="text-xs text-gray-500">
            {{ mode === 'login' ? 'Нет аккаунта?' : 'Уже есть аккаунт?' }}
            <button
              @click="mode = mode === 'login' ? 'register' : 'login'"
              class="text-indigo-600 hover:text-indigo-500 font-medium ml-1"
            >
              {{ mode === 'login' ? 'Создать новый' : 'Войти' }}
            </button>
          </p>
        </div>
      </div>

      <!-- Футер -->
      <div class="text-center">
        <p class="text-xs text-gray-400">
          Нужна помощь?
          <a href="#" class="text-indigo-600 hover:text-indigo-500">Связаться с поддержкой</a>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch } from 'vue'
import { useAuthStore } from '@/stores/modules/auth'
import { useRouter } from 'vue-router'

export default {
  name: 'AuthForm',
  setup() {
    const authStore = useAuthStore()
    const router = useRouter()

    const mode = ref('login') // 'login' или 'register'
    const contact = ref('')
    const password = ref('')
    const loading = ref(false)
    const errors = ref({})

    // Определение типа контакта
    const contactType = computed(() => {
      if (!contact.value) return null

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      const phonePattern =
        /^[\+]?[7-8]?[\s\-\(\)]?[0-9]{1,4}[\s\-\(\)]?[0-9]{1,4}[\s\-\(\)]?[0-9]{1,4}[\s\-\(\)]?[0-9]{1,4}[\s\-\(\)]?[0-9]{1,4}$/
      const usernamePattern = /^[a-zA-Z0-9_-]{3,50}$/

      if (emailPattern.test(contact.value)) return 'email'
      if (mode.value === 'register' && phonePattern.test(contact.value.replace(/\D/g, '')))
        return 'phone'
      if (mode.value === 'login' && usernamePattern.test(contact.value)) return 'username'

      return null
    })

    // Валидация контакта
    const validateContact = () => {
      errors.value = {}

      if (!contact.value.trim()) {
        errors.value.contact =
          mode.value === 'login' ? 'Введите логин или email' : 'Введите телефон или email'
        return false
      }

      if (!contactType.value) {
        errors.value.contact =
          mode.value === 'login'
            ? 'Введите корректный логин или email'
            : 'Введите корректный телефон или email'
        return false
      }

      return true
    }

    // Обработка отправки формы
    const handleSubmit = async () => {
      if (!validateContact()) return

      loading.value = true

      try {
        if (mode.value === 'login') {
          // Для входа используем обычную аутентификацию
          await authStore.login(contact.value, password.value)
          // Успешный вход - перенаправление на главную
          router.push('/')
        } else {
          // Для регистрации запрашиваем код
          await authStore.requestCode(contact.value, mode.value)

          // Переход к вводу кода
          router.push({
            name: 'auth-verify',
            query: {
              contact: contact.value,
              type: contactType.value,
              mode: mode.value,
            },
          })
        }
      } catch (error) {
        console.error('Ошибка:', error)
        errors.value.contact = error.message || 'Произошла ошибка. Попробуйте снова.'
      } finally {
        loading.value = false
      }
    }

    // Очистка ошибок при изменении контакта
    watch(contact, () => {
      if (errors.value.contact) {
        errors.value.contact = null
      }
    })

    return {
      mode,
      contact,
      password,
      loading,
      errors,
      contactType,
      handleSubmit,
    }
  },
}
</script>
