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

      <!-- Форма подтверждения кода -->
      <CodeVerify
        v-else
        :contact="registrationData.contact"
        :contact-type="registrationData.contactType"
        @code-verified="handleCodeVerified"
        @go-back="handleGoBack"
        @resend-code="handleResendCode"
      />
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/modules/auth'
import CodeVerify from '@/components/auth/CodeVerify.vue'

export default {
  name: 'RegisterStep2View',
  components: {
    CodeVerify,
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

      if (contact && contactType) {
        registrationData.value = {
          contact,
          contactType,
          timestamp: Date.now(),
        }
        console.log('✅ Данные загружены из URL:', registrationData.value)
        return true
      }

      console.log('❌ Нет данных в URL параметрах')
      return false
    }

    // Обработка подтверждения кода
    const handleCodeVerified = (codeData) => {
      console.log('✅ Код подтвержден:', codeData)

      // Переходим к третьему шагу с передачей данных через URL
      router.push({
        path: '/auth/register/complete',
        query: {
          contact: registrationData.value.contact,
          contactType: registrationData.value.contactType,
          code: codeData.code,
        },
      })
    }

    // Возврат к первому шагу
    const handleGoBack = () => {
      router.push('/auth/register')
    }

    // Повторная отправка кода (упрощенная версия)
    const handleResendCode = async () => {
      try {
        console.log('📧 Повторная отправка кода на:', registrationData.value.contact)

        await authStore.requestRegisterCode(registrationData.value.contact)

        console.log('📧 Код отправлен повторно')
      } catch (error) {
        console.error('Ошибка повторной отправки кода:', error)
      }
    }

    onMounted(() => {
      // Загружаем данные при монтировании
      if (!loadRegistrationData()) {
        console.log('❌ Данные регистрации не найдены, переход к первому шагу')
        router.push('/auth/register')
      }
    })

    return {
      registrationData,
      handleCodeVerified,
      handleGoBack,
      handleResendCode,
    }
  },
}
</script>
