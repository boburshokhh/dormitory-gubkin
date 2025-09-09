<template>
  <div
    class="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center p-4"
  >
    <div class="max-w-md w-full space-y-8">
      <!-- Если данных нет, показываем сообщение -->
      <div v-if="!registrationData" class="text-center">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Ошибка</h2>
        <p class="text-gray-600 mb-6">Данные регистрации не найдены</p>
        <button
          @click="handleGoBack"
          class="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          Начать регистрацию заново
        </button>
      </div>

      <!-- Форма создания аккаунта -->
      <RegisterStep3
        v-else
        :contact="registrationData.contact"
        :code="registrationData.verifiedCode"
        @go-back="handleGoBackToStep2"
        @registration-completed="handleRegistrationCompleted"
      />
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/modules/auth'
import RegisterStep3 from '@/components/auth/RegisterStep3.vue'

export default {
  name: 'RegisterStep3View',
  components: {
    RegisterStep3,
  },
  setup() {
    const router = useRouter()
    const route = useRoute()
    const authStore = useAuthStore()

    const registrationData = ref(null)

    // Загружаем данные из URL параметров
    const loadRegistrationData = () => {
      const contact = route.query.contact
      const contactType = route.query.contactType
      const code = route.query.code

      if (contact && contactType && code) {
        registrationData.value = {
          contact,
          contactType,
          verifiedCode: code,
        }
        console.log('✅ Данные загружены из URL:', registrationData.value)
        return true
      }

      console.log('❌ Нет необходимых данных в URL параметрах')
      return false
    }

    // Обработка завершения регистрации
    const handleRegistrationCompleted = (userData) => {
      console.log('🎉 Регистрация завершена:', userData)

      // Перенаправляем пользователя (localStorage больше не используется)
      if (userData.user.role === 'admin') {
        router.push('/admin/dashboard')
      } else {
        router.push('/student/dashboard')
      }
    }

    // Возврат к первому шагу
    const handleGoBack = () => {
      router.push('/auth/register')
    }

    // Возврат ко второму шагу
    const handleGoBackToStep2 = () => {
      router.push({
        path: '/auth/register/verify',
        query: {
          contact: registrationData.value.contact,
          contactType: registrationData.value.contactType,
        },
      })
    }

    onMounted(() => {
      // Загружаем данные при монтировании
      if (!loadRegistrationData()) {
        console.log('❌ Данные регистрации не найдены или код не подтвержден')
        router.push('/auth/register')
      }
    })

    return {
      registrationData,
      handleRegistrationCompleted,
      handleGoBack,
      handleGoBackToStep2,
    }
  },
}
</script>
