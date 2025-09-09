<template>
  <div
    class="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center p-4"
  >
    <div class="max-w-md w-full space-y-8">
      <!-- Логотип и брендинг -->
      <div class="text-center mb-8">
        <div class="flex justify-center mb-6">
          <img
            src="//edu.gubkin.ru/pluginfile.php/1/theme_moove/logo/1753563602/Frame%201%20%283%29.png"
            alt="Дом проживания студентов филиала РГУ нефти и газа (НИУ) имени И.М. Губкина в городе Ташкенте"
            class="h-30 w-auto"
          />
        </div>
      </div>

      <!-- Переключатель режимов -->
      <div class="flex bg-gray-100 rounded-xl p-1 mb-6">
        <button
          @click="$router.push('/auth')"
          class="flex-1 py-2 px-4 text-sm font-medium rounded-lg transition-all duration-200 text-gray-600 hover:text-gray-900"
        >
          Вход
        </button>
        <button
          class="flex-1 py-2 px-4 text-sm font-medium rounded-lg transition-all duration-200 bg-white text-indigo-600 shadow-sm"
        >
          Регистрация
        </button>
      </div>

      <!-- Форма регистрации -->
      <RegisterStep1 @step-completed="handleStepCompleted" />
    </div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'
import RegisterStep1 from '@/components/auth/RegisterStep1.vue'

export default {
  name: 'RegisterStep1View',
  components: {
    RegisterStep1,
  },
  setup() {
    const router = useRouter()

    const handleStepCompleted = (stepData) => {
      // Переходим к следующему шагу с передачей данных через URL
      router.push({
        path: '/auth/register/verify',
        query: {
          contact: stepData.data.contact,
          contactType: stepData.data.contactType,
        },
      })
    }

    return {
      handleStepCompleted,
    }
  },
}
</script>
