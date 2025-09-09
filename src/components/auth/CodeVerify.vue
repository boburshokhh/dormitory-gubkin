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
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
          </div>
        </div>

        <h1 class="text-3xl font-bold text-gray-900 mb-2">
          Проверьте {{ contactType === 'email' ? 'почту' : 'телефон' }}
        </h1>
        <p class="text-gray-600 mb-8">
          Мы отправили 6-значный код на<br />
          <span class="font-semibold text-indigo-600">{{ maskedContact }}</span>
        </p>
      </div>

      <!-- Форма ввода кода -->
      <div class="bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- Поле ввода кода -->
          <div>
            <label for="code" class="block text-sm font-medium text-gray-700 mb-4 text-center">
              Введите код подтверждения
            </label>

            <!-- 6 отдельных полей для каждой цифры -->
            <div class="flex justify-center space-x-3 mb-4">
              <input
                v-for="(digit, index) in codeDigits"
                :key="index"
                :id="`digit-${index}`"
                v-model="codeDigits[index]"
                type="text"
                maxlength="1"
                class="w-12 h-12 text-center text-2xl font-bold border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                :class="{ 'border-red-300 bg-red-50': errors.code }"
                @input="handleDigitInput(index, $event)"
                @keydown="handleKeyDown(index, $event)"
                @paste="handlePaste($event)"
              />
            </div>

            <p v-if="errors.code" class="text-sm text-red-600 text-center">
              {{ errors.code }}
            </p>
          </div>

          <!-- Кнопка подтверждения -->
          <button
            type="submit"
            :disabled="loading || code.length !== 6"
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
            {{ loading ? 'Проверяем...' : 'Подтвердить' }}
          </button>
        </form>

        <!-- Повторная отправка кода -->
        <div class="text-center space-y-4">
          <button
            @click="resendCode"
            :disabled="resendLoading"
            class="text-indigo-600 hover:text-indigo-500 text-sm font-medium transition-colors duration-200"
          >
            {{ resendLoading ? 'Отправляем...' : 'Отправить код заново' }}
          </button>
        </div>

        <!-- Информация -->
        <div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4">
          <div class="flex items-start">
            <svg
              class="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fill-rule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clip-rule="evenodd"
              />
            </svg>
            <div class="text-sm text-gray-600">
              <p class="font-medium text-gray-900 mb-1">Не получили код?</p>
              <ul class="space-y-1">
                <li>• Проверьте папку "Спам" в почте</li>
                <li>
                  • Убедитесь в правильности {{ contactType === 'email' ? 'email' : 'номера' }}
                </li>
                <li>• Попробуйте запросить код заново</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Кнопка назад -->
        <div class="text-center">
          <button
            @click="goBack"
            class="text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors duration-200"
          >
            ← Вернуться назад
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useAuthStore } from '@/stores/modules/auth'
import authService from '@/services/authService'

export default {
  name: 'CodeVerify',
  props: {
    contact: {
      type: String,
      required: true,
    },
    contactType: {
      type: String,
      required: true,
    },
  },
  emits: ['code-verified', 'go-back', 'resend-code'],
  setup(props, { emit }) {
    const authStore = useAuthStore()

    const codeDigits = ref(['', '', '', '', '', ''])
    const loading = ref(false)
    const resendLoading = ref(false)
    const errors = ref({})

    // Объединённый код
    const code = computed(() => codeDigits.value.join(''))

    // Маскированный контакт для отображения
    const maskedContact = computed(() => {
      if (!props.contact) {
        console.error('❌ maskedContact: contact is empty:', props.contact)
        return 'не указан'
      }

      if (props.contactType === 'email') {
        if (!props.contact.includes('@')) {
          console.error('❌ maskedContact: invalid email:', props.contact)
          return props.contact
        }
        const [name, domain] = props.contact.split('@')
        if (!name || !domain) {
          return props.contact
        }
        const maskedName =
          name.length > 4
            ? name.slice(0, 2) + '*'.repeat(Math.max(0, name.length - 4)) + name.slice(-2)
            : name.slice(0, 1) + '*'.repeat(name.length - 1)
        return `${maskedName}@${domain}`
      } else {
        const cleaned = props.contact.replace(/\D/g, '')
        if (cleaned.length < 3) return props.contact
        return `+${cleaned.slice(0, 1)} (***) ***-**-${cleaned.slice(-2)}`
      }
    })

    // Обработка ввода цифры
    const handleDigitInput = (index, event) => {
      const value = event.target.value

      if (!/^\d*$/.test(value)) {
        event.target.value = codeDigits.value[index]
        return
      }

      codeDigits.value[index] = value

      // Автоматический переход к следующему полю
      if (value && index < 5) {
        nextTick(() => {
          const nextInput = document.getElementById(`digit-${index + 1}`)
          if (nextInput) nextInput.focus()
        })
      }

      // Автоматическая отправка при заполнении всех полей
      if (code.value.length === 6) {
        handleSubmit()
      }

      // Очистка ошибок
      if (errors.value.code) {
        errors.value.code = null
      }
    }

    // Обработка клавиш
    const handleKeyDown = (index, event) => {
      if (event.key === 'Backspace' && !codeDigits.value[index] && index > 0) {
        const prevInput = document.getElementById(`digit-${index - 1}`)
        if (prevInput) {
          prevInput.focus()
          codeDigits.value[index - 1] = ''
        }
      } else if (event.key === 'ArrowLeft' && index > 0) {
        const prevInput = document.getElementById(`digit-${index - 1}`)
        if (prevInput) prevInput.focus()
      } else if (event.key === 'ArrowRight' && index < 5) {
        const nextInput = document.getElementById(`digit-${index + 1}`)
        if (nextInput) nextInput.focus()
      }
    }

    // Обработка вставки кода
    const handlePaste = (event) => {
      event.preventDefault()
      const pastedData = (event.clipboardData || window.clipboardData).getData('text')
      const digits = pastedData.replace(/\D/g, '').slice(0, 6)

      for (let i = 0; i < 6; i++) {
        codeDigits.value[i] = digits[i] || ''
      }

      // Фокус на первое пустое поле или последнее заполненное
      const firstEmpty = codeDigits.value.findIndex((digit) => !digit)
      const targetIndex = firstEmpty !== -1 ? firstEmpty : 5

      nextTick(() => {
        const targetInput = document.getElementById(`digit-${targetIndex}`)
        if (targetInput) targetInput.focus()
      })

      if (digits.length === 6) {
        handleSubmit()
      }
    }

    // Отправка формы
    const handleSubmit = async () => {
      if (code.value.length !== 6) {
        errors.value.code = 'Введите полный код'
        return
      }

      loading.value = true
      errors.value = {}

      try {
        console.log('🔍 Проверяем код:', code.value, 'для контакта:', props.contact)

        // Проверяем код через API
        const result = await authService.verifyRegistrationCode(props.contact, code.value)

        console.log('✅ Код подтвержден успешно:', result)

        // Передаем результат через emit для перехода к следующему шагу
        emit('code-verified', {
          code: code.value,
          contact: props.contact,
          contactType: props.contactType,
        })
      } catch (error) {
        console.error('❌ Ошибка проверки кода:', error)

        // Показываем ошибку пользователю
        const errorMessage = error.response?.data?.error || error.message || 'Неверный код'
        errors.value.code = errorMessage

        // Очистка кода при ошибке
        codeDigits.value = ['', '', '', '', '', '']
        nextTick(() => {
          const firstInput = document.getElementById('digit-0')
          if (firstInput) firstInput.focus()
        })
      } finally {
        loading.value = false
      }
    }

    // Повторная отправка кода (упрощенная версия)
    const resendCode = async () => {
      resendLoading.value = true

      try {
        // Вызываем родительский компонент для повторной отправки
        emit('resend-code')

        // Очистка полей
        codeDigits.value = ['', '', '', '', '', '']

        nextTick(() => {
          const firstInput = document.getElementById('digit-0')
          if (firstInput) firstInput.focus()
        })
      } catch (error) {
        console.error('Ошибка повторной отправки:', error)
        errors.value.code = 'Ошибка отправки кода'
      } finally {
        resendLoading.value = false
      }
    }

    // Возврат назад
    const goBack = () => {
      emit('go-back')
    }

    onMounted(() => {
      // Отладочные логи
      console.log('🔍 CodeVerify props:', {
        contact: props.contact,
        contactType: props.contactType,
      })

      // Проверяем наличие необходимых данных
      if (!props.contact) {
        console.error('❌ CodeVerify: contact не передан!')
        emit('go-back')
        return
      }

      // Фокус на первое поле
      nextTick(() => {
        const firstInput = document.getElementById('digit-0')
        if (firstInput) firstInput.focus()
      })
    })

    return {
      codeDigits,
      loading,
      resendLoading,
      errors,
      contact: props.contact,
      contactType: props.contactType,
      code,
      maskedContact,
      handleDigitInput,
      handleKeyDown,
      handlePaste,
      handleSubmit,
      resendCode,
      goBack,
    }
  },
}
</script>
