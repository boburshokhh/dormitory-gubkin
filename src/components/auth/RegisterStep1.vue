<template>
  <div class="bg-white rounded-2xl shadow-xl p-8 space-y-6">
    <!-- Заголовок -->
    <div class="text-center">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">Регистрация</h2>
      <p class="text-gray-600">Введите email для создания аккаунта</p>
    </div>

    <!-- Прогресс -->
    <div class="flex items-center justify-center space-x-2 mb-6">
      <div
        class="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-medium"
      >
        1
      </div>
      <div class="w-12 h-0.5 bg-gray-300"></div>
      <div
        class="w-8 h-8 bg-gray-300 text-gray-500 rounded-full flex items-center justify-center text-sm font-medium"
      >
        2
      </div>
      <div class="w-12 h-0.5 bg-gray-300"></div>
      <div
        class="w-8 h-8 bg-gray-300 text-gray-500 rounded-full flex items-center justify-center text-sm font-medium"
      >
        3
      </div>
    </div>

    <!-- Форма -->
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <!-- Поле ввода контакта -->
      <div>
        <label for="contact" class="block text-sm font-medium text-gray-700 mb-2"> Email </label>
        <div class="relative">
          <input
            id="contact"
            v-model="contact"
            type="text"
            placeholder="your@email.com"
            class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            :class="{ 'border-red-300 bg-red-50': errors.contact }"
          />
          <div class="absolute inset-y-0 right-0 flex items-center pr-3">
            <div class="flex items-center space-x-1">
              <span
                v-if="contactType === 'email'"
                class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full"
              >
                📧 Email
              </span>
              <span
                v-else-if="contactType === 'phone'"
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

      <!-- Кнопка продолжить -->
      <button
        type="submit"
        :disabled="loading || !contact.trim()"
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
        {{ loading ? 'Отправляем код...' : 'Получить код подтверждения' }}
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
        Как происходит регистрация:
      </h3>
      <ul class="text-sm text-gray-600 space-y-1">
        <li class="flex items-start">
          <span
            class="flex-shrink-0 w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full text-xs flex items-center justify-center mt-0.5 mr-2"
            >1</span
          >
          Введите email
        </li>
        <li class="flex items-start">
          <span
            class="flex-shrink-0 w-5 h-5 bg-gray-100 text-gray-500 rounded-full text-xs flex items-center justify-center mt-0.5 mr-2"
            >2</span
          >
          Подтвердите код из сообщения
        </li>
        <li class="flex items-start">
          <span
            class="flex-shrink-0 w-5 h-5 bg-gray-100 text-gray-500 rounded-full text-xs flex items-center justify-center mt-0.5 mr-2"
            >3</span
          >
          Создайте логин и пароль
        </li>
      </ul>
    </div>

    <!-- Переход к входу -->
    <div class="text-center">
      <p class="text-sm text-gray-600">
        Уже есть аккаунт?
        <a
          href="/auth"
          class="text-indigo-600 hover:text-indigo-500 font-medium ml-1 transition-colors duration-200"
        >
          Войти
        </a>
      </p>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch } from 'vue'
import { useAuthStore } from '@/stores/modules/auth'

export default {
  name: 'RegisterStep1',
  emits: ['step-completed'],
  setup(props, { emit }) {
    const authStore = useAuthStore()

    const contact = ref('')
    const loading = ref(false)
    const errors = ref({})

    // Определение типа контакта
    const contactType = computed(() => {
      if (!contact.value) return null

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      const phonePattern =
        /^[\+]?[7-8]?[\s\-\(\)]?[0-9]{1,4}[\s\-\(\)]?[0-9]{1,4}[\s\-\(\)]?[0-9]{1,4}[\s\-\(\)]?[0-9]{1,4}[\s\-\(\)]?[0-9]{1,4}$/

      if (emailPattern.test(contact.value)) return 'email'
      if (phonePattern.test(contact.value.replace(/\D/g, ''))) return 'phone'

      return null
    })

    // Валидация контакта
    const validateContact = () => {
      errors.value = {}

      if (!contact.value.trim()) {
        errors.value.contact = 'Введите email'
        return false
      }

      if (!contactType.value) {
        errors.value.contact = 'Введите корректный email'
        return false
      }

      return true
    }

    // Обработка отправки формы
    const handleSubmit = async () => {
      if (!validateContact()) return

      loading.value = true
      errors.value = {}

      try {
        const result = await authStore.requestRegisterCode(contact.value)

        // Переход ко второму шагу
        emit('step-completed', {
          step: 1,
          data: {
            contact: contact.value,
            contactType: contactType.value,
            expiresIn: result.expiresIn,
          },
        })
      } catch (error) {
        console.error('Ошибка запроса кода:', error)

        if (
          error.response?.status === 400 &&
          error.response.data.error?.includes('уже существует')
        ) {
          errors.value.contact = 'Пользователь с таким контактом уже зарегистрирован'
        } else if (error.response?.status === 429) {
          errors.value.contact = 'Слишком много запросов. Попробуйте позже.'
        } else {
          errors.value.contact = error.message || 'Произошла ошибка. Попробуйте снова.'
        }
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
      contact,
      loading,
      errors,
      contactType,
      handleSubmit,
    }
  },
}
</script>
