<template>
  <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
    <div class="px-4 py-6 sm:px-0">
      <!-- Заголовок с кнопкой назад -->
      <div class="mb-8">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-4">
            <button
              @click="goBack"
              class="flex items-center px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <span class="hidden sm:inline">Назад</span>
            </button>
            <div>
              <h1 class="text-2xl sm:text-3xl font-bold text-gray-900">
                Статус заявки на размещение
              </h1>
              <p class="text-gray-600 mt-1">
                Подробная информация о вашей заявке
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Загрузка -->
      <div v-if="loading" class="flex items-center justify-center py-12">
        <div class="flex items-center space-x-3">
          <svg
            class="animate-spin h-8 w-8 text-blue-600"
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
          <span class="text-lg text-gray-600">Загрузка информации о заявке...</span>
        </div>
      </div>

      <!-- Ошибка -->
      <div v-else-if="error" class="text-center py-12">
        <div class="flex items-center justify-center mb-4">
          <svg class="w-16 h-16 text-red-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>
        <h3 class="text-lg font-medium text-gray-900 mb-2">Ошибка загрузки</h3>
        <p class="text-gray-600 mb-6">{{ error }}</p>
        <div class="flex items-center justify-center gap-3">
          <button
            @click="goBack"
            class="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-colors duration-200 font-medium"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Назад
          </button>
          <button
            @click="loadApplication"
            class="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Попробовать снова
          </button>
        </div>
      </div>

      <!-- Заявка не найдена -->
      <div v-else-if="!application" class="text-center py-12">
        <div class="flex items-center justify-center mb-4">
          <svg class="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <h3 class="text-lg font-medium text-gray-900 mb-2">Заявка не найдена</h3>
        <p class="text-gray-600 mb-6">Заявка с указанным ID не найдена или у вас нет доступа к ней</p>
        <button
          @click="goBack"
          class="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
        >
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Вернуться к дашборду
        </button>
      </div>

      <!-- ApplicationStatusCard -->
      <div v-else>
        <ApplicationStatusCard />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useNotificationStore } from '@/stores/modules/notifications'
import ApplicationStatusCard from '@/components/student/ApplicationStatusCard.vue'

const router = useRouter()
const route = useRoute()
const notificationStore = useNotificationStore()

const loading = ref(true)
const error = ref(null)
const application = ref(null)

const goBack = () => {
  router.push('/student/dashboard')
}

const loadApplication = async () => {
  try {
    loading.value = true
    error.value = null
    
    // Здесь можно добавить логику для загрузки конкретной заявки по ID
    // Пока что просто проверяем, что ID существует
    if (!route.params.id) {
      throw new Error('ID заявки не указан')
    }
    
    // ApplicationStatusCard сам загружает заявки, поэтому просто устанавливаем флаг
    application.value = { id: route.params.id }
  } catch (err) {
    error.value = err.message || 'Произошла ошибка при загрузке заявки'
    console.error('Ошибка загрузки заявки:', err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadApplication()
})
</script>
