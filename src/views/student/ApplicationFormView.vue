<template>
  <div class="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
    <!-- Заголовок -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Подача заявления на общежитие</h1>
      <p class="text-gray-600">Заполните форму для подачи заявления на размещение в общежитии</p>
    </div>

    <!-- Информация о доступности -->
    <div
      v-if="eligibilityInfo && eligibilityInfo.availableTypes.length > 0"
      class="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4"
    >
      <div class="flex items-start space-x-3">
        <i class="fas fa-info-circle text-blue-400 text-lg mt-0.5"></i>
        <div>
          <h3 class="text-sm font-medium text-blue-800 mb-1">Доступные общежития</h3>
          <p class="text-sm text-blue-700">
            Для
            {{
              eligibilityInfo.gender === 'female'
                ? 'девочек'
                : eligibilityInfo.course === 1
                  ? 'парней 1 курса'
                  : `парней ${eligibilityInfo.course} курса`
            }}
            доступны: {{ eligibilityInfo.availableTypes.join(', ') }}
          </p>
        </div>
      </div>
    </div>

    <!-- Предупреждение если нет доступных общежитий -->
    <div
      v-if="!loading && availableDormitories.length === 0"
      class="mb-6 bg-red-50 border border-red-200 rounded-lg p-4"
    >
      <div class="flex items-start space-x-3">
        <i class="fas fa-exclamation-triangle text-red-400 text-lg mt-0.5"></i>
        <div>
          <h3 class="text-sm font-medium text-red-800 mb-1">Нет доступных общежитий</h3>
          <p class="text-sm text-red-700">
            К сожалению, для вашего курса и пола нет доступных общежитий.
          </p>
        </div>
      </div>
    </div>

    <!-- Форма заявления -->
    <div v-if="availableDormitories.length > 0" class="bg-white rounded-lg shadow-md p-6">
      <form @submit.prevent="handleSubmit" class="space-y-6">
        <!-- Выбор общежития -->
        <div>
          <label for="dormitory" class="block text-sm font-medium text-gray-700 mb-2">
            Выберите общежитие *
          </label>
          <select
            id="dormitory"
            v-model="form.dormitoryId"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            :class="{ 'border-red-500': errors.dormitoryId }"
            required
          >
            <option value="">Выберите общежитие</option>
            <option
              v-for="dormitory in availableDormitories"
              :key="dormitory.id"
              :value="dormitory.id"
            >
              {{ dormitory.name }} ({{ dormitory.type === 1 ? 'ДПС 1' : 'ДПС 2' }})
            </option>
          </select>
          <p v-if="errors.dormitoryId" class="mt-1 text-sm text-red-600">
            {{ errors.dormitoryId }}
          </p>
        </div>

        <!-- Информация о выбранном общежитии -->
        <div v-if="selectedDormitory" class="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h3 class="text-lg font-medium text-gray-900 mb-2">{{ selectedDormitory.name }}</h3>
          <p class="text-sm text-gray-600 mb-3">{{ selectedDormitory.description }}</p>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span class="font-medium">Адрес:</span>
              <p class="text-gray-600">{{ selectedDormitory.address }}</p>
            </div>
            <div>
              <span class="font-medium">Этажей:</span>
              <p class="text-gray-600">{{ selectedDormitory.stats.totalFloors }}</p>
            </div>
            <div>
              <span class="font-medium">Комнат:</span>
              <p class="text-gray-600">{{ selectedDormitory.stats.totalRooms }}</p>
            </div>
            <div>
              <span class="font-medium">Свободных мест:</span>
              <p class="text-gray-600">{{ selectedDormitory.stats.availableBeds }}</p>
            </div>
          </div>
        </div>

        <!-- Дополнительные заметки -->
        <div>
          <label for="notes" class="block text-sm font-medium text-gray-700 mb-2">
            Дополнительные заметки
          </label>
          <textarea
            id="notes"
            v-model="form.notes"
            rows="4"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Укажите любые дополнительные пожелания или особые обстоятельства..."
          ></textarea>
          <p class="mt-1 text-xs text-gray-500">Не обязательно. Максимум 500 символов.</p>
        </div>

        <!-- Важная информация -->
        <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h3 class="text-sm font-medium text-yellow-800 mb-2">
            <i class="fas fa-exclamation-triangle mr-2"></i>
            Важная информация
          </h3>
          <ul class="text-sm text-yellow-700 space-y-1">
            <li>
              • Заявление подается на общежитие, конкретная комната будет назначена администрацией
            </li>
            <li>• Распределение по комнатам происходит после рассмотрения заявления</li>
            <li>• Статус заявления можно отслеживать в личном кабинете</li>
          </ul>
        </div>

        <!-- Кнопки -->
        <div class="flex justify-end space-x-4">
          <router-link
            to="/student/dashboard"
            class="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Отмена
          </router-link>
          <button
            type="submit"
            :disabled="isSubmitting"
            class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <span v-if="isSubmitting" class="flex items-center">
              <svg
                class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
              Отправка...
            </span>
            <span v-else>Подать заявление</span>
          </button>
        </div>
      </form>
    </div>

    <!-- Состояние загрузки -->
    <div v-if="loading" class="bg-white rounded-lg shadow-md p-6">
      <div class="flex items-center justify-center py-8">
        <svg
          class="animate-spin h-8 w-8 text-blue-600 mr-3"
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
        <span class="text-gray-600">Загрузка доступных общежитий...</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useNotificationStore } from '@/stores/modules/notifications'
import apiClient from '@/services/api'
import { APPLICATIONS_SUBMISSION_DISABLED } from '@/config/featureFlags'

const router = useRouter()
const notificationsStore = useNotificationStore()

// Состояние
const loading = ref(false)
const isSubmitting = ref(false)
const availableDormitories = ref([])
const eligibilityInfo = ref(null)

// Форма
const form = reactive({
  dormitoryId: '',
  notes: '',
})

// Ошибки валидации
const errors = reactive({
  dormitoryId: '',
})

// Вычисляемые свойства
const selectedDormitory = computed(() => {
  return availableDormitories.value.find((d) => d.id === form.dormitoryId)
})

// Методы
const checkActiveApplication = async () => {
  try {
    const response = await apiClient.get('/applications', {
      params: {
        page: 1,
        limit: 10,
      },
    })

    if (response.data.applications && response.data.applications.length > 0) {
      // Сортируем по дате подачи (самое последнее сверху)
      const sortedApplications = response.data.applications.sort(
        (a, b) => new Date(b.submissionDate) - new Date(a.submissionDate),
      )

      const latestApplication = sortedApplications[0]

      // Проверяем статус последнего заявления
      if (latestApplication.status === 'submitted') {
        notificationsStore.addNotification({
          type: 'warning',
          title: 'Заявление на рассмотрении',
          message: 'У вас уже есть заявление на рассмотрении. Дождитесь решения администрации.',
        })
        router.push('/student/dashboard')
        return true
      }

      if (latestApplication.status === 'approved') {
        notificationsStore.addNotification({
          type: 'info',
          title: 'Заявление одобрено',
          message: 'Ваше заявление уже одобрено. Новая заявка не требуется.',
        })
        router.push('/student/dashboard')
        return true
      }

      // Если заявление отклонено, разрешаем подачу новой заявки
      if (latestApplication.status === 'rejected') {
        notificationsStore.addNotification({
          type: 'info',
          title: 'Можно подать новую заявку',
          message: 'Ваше предыдущее заявление было отклонено. Вы можете подать новую заявку.',
        })
        return false
      }
    }

    return false
  } catch (error) {
    console.error('Ошибка проверки заявления:', error)
    return false
  }
}

const loadAvailableDormitories = async () => {
  try {
    loading.value = true

    // Сначала проверяем активные заявления
    const hasActiveApp = await checkActiveApplication()
    if (hasActiveApp) {
      loading.value = false
      return
    }

    const response = await apiClient.get('/dormitories/available')
    availableDormitories.value = response.data.dormitories
    eligibilityInfo.value = response.data.eligibilityInfo
  } catch (error) {
    console.error('Ошибка загрузки общежитий:', error)
    notificationsStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Не удалось загрузить доступные общежития',
    })
  } finally {
    loading.value = false
  }
}

const validateForm = () => {
  // Очищаем ошибки
  Object.keys(errors).forEach((key) => (errors[key] = ''))

  let isValid = true

  if (!form.dormitoryId) {
    errors.dormitoryId = 'Выберите общежитие'
    isValid = false
  }

  return isValid
}

const handleSubmit = async () => {
  if (APPLICATIONS_SUBMISSION_DISABLED) {
    notificationsStore.addNotification({
      type: 'warning',
      title: 'Подача закрыта',
      message: 'Подача заявлений временно недоступна',
    })
    router.push('/student/dashboard')
    return
  }

  // Дополнительная проверка активных заявлений перед отправкой
  const hasActiveApp = await checkActiveApplication()
  if (hasActiveApp) return

  if (!validateForm()) return

  try {
    isSubmitting.value = true

    const applicationData = {
      dormitoryId: form.dormitoryId,
      notes: form.notes || null,
    }

    await apiClient.post('/applications', applicationData)

    notificationsStore.addNotification({
      type: 'success',
      title: 'Заявление подано',
      message: 'Ваше заявление на общежитие успешно подано и отправлено на рассмотрение',
    })

    // Перенаправляем в дашборд
    router.push('/student/dashboard')
  } catch (error) {
    console.error('Ошибка подачи заявления:', error)
    notificationsStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: error.response?.data?.error || 'Не удалось подать заявление',
    })
  } finally {
    isSubmitting.value = false
  }
}

// Загружаем данные при монтировании
onMounted(() => {
  if (APPLICATIONS_SUBMISSION_DISABLED) {
    notificationsStore.addNotification({
      type: 'info',
      title: 'Подача заявлений закрыта',
      message: 'Форма подачи временно недоступна',
    })
    router.push('/student/dashboard')
  } else {
    loadAvailableDormitories()
  }
})
</script>
