<template>
  <div class="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
    <div class="text-center mb-6">
      <h2 class="text-2xl font-bold text-gray-900">Регистрация</h2>
      <p class="mt-2 text-sm text-gray-600">Создайте аккаунт студента для подачи заявления</p>
    </div>

    <form @submit.prevent="handleSubmit" class="space-y-4">
      <!-- Имя -->
      <div>
        <label for="firstName" class="block text-sm font-medium text-gray-700 mb-1"> Имя * </label>
        <input
          id="firstName"
          v-model="form.firstName"
          type="text"
          required
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.firstName }"
          placeholder="Введите имя"
        />
        <p v-if="errors.firstName" class="mt-1 text-sm text-red-600">
          {{ errors.firstName }}
        </p>
      </div>

      <!-- Фамилия -->
      <div>
        <label for="lastName" class="block text-sm font-medium text-gray-700 mb-1">
          Фамилия *
        </label>
        <input
          id="lastName"
          v-model="form.lastName"
          type="text"
          required
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.lastName }"
          placeholder="Введите фамилию"
        />
        <p v-if="errors.lastName" class="mt-1 text-sm text-red-600">
          {{ errors.lastName }}
        </p>
      </div>

      <!-- Отчество -->
      <div>
        <label for="middleName" class="block text-sm font-medium text-gray-700 mb-1">
          Отчество
        </label>
        <input
          id="middleName"
          v-model="form.middleName"
          type="text"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Введите отчество (необязательно)"
        />
      </div>

      <!-- Email -->
      <div>
        <label for="email" class="block text-sm font-medium text-gray-700 mb-1"> Email * </label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          required
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.email }"
          placeholder="your.email@student.gubkin.ru"
        />
        <p v-if="errors.email" class="mt-1 text-sm text-red-600">
          {{ errors.email }}
        </p>
      </div>

      <!-- Телефон -->
      <div>
        <label for="phone" class="block text-sm font-medium text-gray-700 mb-1"> Телефон </label>
        <input
          id="phone"
          v-model="form.phone"
          type="tel"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.phone }"
          placeholder="+7 (xxx) xxx-xx-xx"
        />
        <p v-if="errors.phone" class="mt-1 text-sm text-red-600">
          {{ errors.phone }}
        </p>
      </div>

      <!-- Номер студенческого билета -->
      <div>
        <label for="studentId" class="block text-sm font-medium text-gray-700 mb-1">
          Номер студенческого билета *
        </label>
        <input
          id="studentId"
          v-model="form.studentId"
          type="text"
          required
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.studentId }"
          placeholder="Например: STU001"
        />
        <p v-if="errors.studentId" class="mt-1 text-sm text-red-600">
          {{ errors.studentId }}
        </p>
      </div>

      <!-- Группа -->
      <div>
        <label for="groupName" class="block text-sm font-medium text-gray-700 mb-1">
          Группа *
        </label>
        <input
          id="groupName"
          v-model="form.groupName"
          type="text"
          required
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.groupName }"
          placeholder="Например: ИС-20-1"
        />
        <p v-if="errors.groupName" class="mt-1 text-sm text-red-600">
          {{ errors.groupName }}
        </p>
      </div>

      <!-- Курс -->
      <div>
        <label for="course" class="block text-sm font-medium text-gray-700 mb-1"> Курс * </label>
        <select
          id="course"
          v-model="form.course"
          required
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.course }"
        >
          <option value="">Выберите курс</option>
          <option value="1">1 курс</option>
          <option value="2">2 курс</option>
          <option value="3">3 курс</option>
          <option value="4">4 курс</option>
          <option value="5">5 курс</option>
        </select>
        <p v-if="errors.course" class="mt-1 text-sm text-red-600">
          {{ errors.course }}
        </p>
      </div>

      <!-- Пароль -->
      <div>
        <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
          Пароль *
        </label>
        <div class="relative">
          <input
            id="password"
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            required
            class="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            :class="{ 'border-red-500': errors.password }"
            placeholder="Введите пароль (минимум 6 символов)"
          />
          <button
            type="button"
            @click="showPassword = !showPassword"
            class="absolute inset-y-0 right-0 pr-3 flex items-center"
          >
            <svg
              v-if="!showPassword"
              class="h-5 w-5 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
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
            <svg
              v-else
              class="h-5 w-5 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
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

      <!-- Подтверждение пароля -->
      <div>
        <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-1">
          Подтверждение пароля *
        </label>
        <div class="relative">
          <input
            id="confirmPassword"
            v-model="form.confirmPassword"
            :type="showConfirmPassword ? 'text' : 'password'"
            required
            class="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            :class="{ 'border-red-500': errors.confirmPassword }"
            placeholder="Повторите пароль"
          />
          <button
            type="button"
            @click="showConfirmPassword = !showConfirmPassword"
            class="absolute inset-y-0 right-0 pr-3 flex items-center"
          >
            <svg
              v-if="!showConfirmPassword"
              class="h-5 w-5 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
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
            <svg
              v-else
              class="h-5 w-5 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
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

      <!-- Submit Button -->
      <button
        type="submit"
        :disabled="authStore.isLoading"
        class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <svg
          v-if="authStore.isLoading"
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
        {{ authStore.isLoading ? 'Регистрация...' : 'Зарегистрироваться' }}
      </button>
    </form>

    <!-- Footer Links -->
    <div class="mt-6 text-center">
      <p class="text-sm text-gray-600">
        Уже есть аккаунт?
        <router-link to="/login" class="font-medium text-blue-600 hover:text-blue-500">
          Войти
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/counter.js'

const router = useRouter()
const authStore = useAuthStore()

const showPassword = ref(false)
const showConfirmPassword = ref(false)

const form = reactive({
  firstName: '',
  lastName: '',
  middleName: '',
  email: '',
  phone: '',
  studentId: '',
  groupName: '',
  course: '',
  password: '',
  confirmPassword: '',
})

const errors = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  studentId: '',
  groupName: '',
  course: '',
  password: '',
  confirmPassword: '',
})

const validateForm = () => {
  // Очищаем предыдущие ошибки
  Object.keys(errors).forEach((key) => (errors[key] = ''))

  let isValid = true

  // Проверка имени
  if (!form.firstName.trim()) {
    errors.firstName = 'Имя обязательно'
    isValid = false
  } else if (form.firstName.trim().length < 2) {
    errors.firstName = 'Имя должно содержать минимум 2 символа'
    isValid = false
  }

  // Проверка фамилии
  if (!form.lastName.trim()) {
    errors.lastName = 'Фамилия обязательна'
    isValid = false
  } else if (form.lastName.trim().length < 2) {
    errors.lastName = 'Фамилия должна содержать минимум 2 символа'
    isValid = false
  }

  // Проверка email
  if (!form.email.trim()) {
    errors.email = 'Email обязателен'
    isValid = false
  } else if (!isValidEmail(form.email)) {
    errors.email = 'Введите корректный email адрес'
    isValid = false
  }

  // Проверка телефона (если заполнен)
  if (form.phone && !isValidPhone(form.phone)) {
    errors.phone = 'Введите корректный номер телефона'
    isValid = false
  }

  // Проверка студенческого билета
  if (!form.studentId.trim()) {
    errors.studentId = 'Номер студенческого билета обязателен'
    isValid = false
  } else if (form.studentId.trim().length < 3) {
    errors.studentId = 'Номер студенческого билета должен содержать минимум 3 символа'
    isValid = false
  }

  // Проверка группы
  if (!form.groupName.trim()) {
    errors.groupName = 'Группа обязательна'
    isValid = false
  }

  // Проверка курса
  if (!form.course) {
    errors.course = 'Выберите курс'
    isValid = false
  }

  // Проверка пароля
  if (!form.password) {
    errors.password = 'Пароль обязателен'
    isValid = false
  } else if (form.password.length < 6) {
    errors.password = 'Пароль должен содержать минимум 6 символов'
    isValid = false
  }

  // Проверка подтверждения пароля
  if (!form.confirmPassword) {
    errors.confirmPassword = 'Подтверждение пароля обязательно'
    isValid = false
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = 'Пароли не совпадают'
    isValid = false
  }

  return isValid
}

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

const isValidPhone = (phone) => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''))
}

const handleSubmit = async () => {
  if (!validateForm()) return

  try {
    await authStore.register({
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      middleName: form.middleName.trim() || null,
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      studentId: form.studentId.trim(),
      groupName: form.groupName.trim(),
      course: parseInt(form.course),
      password: form.password,
    })

    // После успешной регистрации перенаправляем на дашборд студента
    router.push('/student/dashboard')
  } catch (error) {
    // Ошибка обрабатывается в store и отображается в App.vue
    console.error('Registration error:', error)
  }
}
</script>
