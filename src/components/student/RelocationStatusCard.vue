<template>
  <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
    <!-- Индикатор загрузки -->
    <div v-if="loading" class="p-8 text-center">
      <div class="inline-flex items-center space-x-2">
        <svg class="animate-spin h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span class="text-gray-600">Загрузка данных...</span>
      </div>
    </div>

    <!-- Основной контент -->
    <div v-else>
    <!-- Заголовок -->
    <div class="p-4 sm:p-6 border-b border-gray-100">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div class="flex items-center space-x-3 sm:space-x-4">
          <div
            :class="[
              'flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full',
              getStatusIconClass(relocation?.status)
            ]"
          >
            <svg
              class="w-6 h-6 sm:w-8 sm:h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                v-if="relocation?.status === 'submitted'"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
              <path
                v-else-if="relocation?.status === 'approved'"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
              <path
                v-else-if="relocation?.status === 'rejected'"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
              <path
                v-else-if="relocation?.status === 'cancelled'"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
          <div>
            <h2 class="text-lg sm:text-xl font-bold text-gray-900">Заявка на переселение</h2>
            <p class="text-sm sm:text-base text-gray-600">
              Подана {{ formatDate(relocation?.created_at) }}
            </p>
          </div>
        </div>
        <span
          class="px-3 py-2 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium"
          :class="getStatusClass(relocation?.status)"
        >
          {{ getStatusLabel(relocation?.status) }}
        </span>
      </div>
    </div>

    <!-- Основная информация -->
    <div class="p-4 sm:p-6">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        <!-- Текущее размещение -->
        <div class="space-y-3">
          <h3 class="text-sm font-semibold text-gray-900 flex items-center">
            <svg class="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7z"
              />
            </svg>
            Текущее размещение
          </h3>
          <div
            v-if="relocation?.currentAccommodation"
            class="bg-blue-50 rounded-lg p-3 border border-blue-200"
          >
            <div class="text-sm">
              <div class="font-medium text-blue-900">
                {{ getDormitoryName(relocation.currentAccommodation) }}, 
                {{ relocation.currentAccommodation.floor?.number || '?' }} этаж, 
                комната {{ getRoomNumber(relocation.currentAccommodation) }}, 
                койка №{{ getBedNumber(relocation.currentAccommodation) }}
              </div>
            </div>
          </div>
          <div v-else class="bg-gray-50 rounded-lg p-3 border border-gray-200">
            <p class="text-sm text-gray-500">Размещение не указано</p>
          </div>
        </div>

        <!-- Размещение по переезду -->
        <div class="space-y-3">
          <h3 class="text-sm font-semibold text-gray-900 flex items-center">
            <svg class="w-4 h-4 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            Размещение по переезду
          </h3>
          <div
            v-if="relocation?.targetAccommodation"
            class="bg-green-50 rounded-lg p-3 border border-green-200"
          >
            <div class="text-sm">
              <div class="font-medium text-green-900">
                {{ relocation.targetAccommodation.dormitoryName }}, 
                {{ relocation.targetAccommodation.floorNumber }} этаж, 
                комната {{ relocation.targetAccommodation.roomNumber }}, 
                {{ relocation.targetAccommodation.totalBeds }} коек
              </div>
            </div>
          </div>
          <div v-else class="bg-gray-50 rounded-lg p-3 border border-gray-200">
            <p class="text-sm text-gray-500">Размещение по переезду не указано</p>
          </div>
        </div>
      </div>

      <!-- Комментарий студента -->
      <div
        v-if="relocation?.comment"
        class="mt-6 sm:mt-8 p-4 sm:p-6 bg-purple-50 rounded-lg border border-purple-200"
      >
        <h4 class="text-sm sm:text-base font-semibold text-purple-800 mb-2 sm:mb-3 flex items-center">
          <svg class="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          Ваш комментарий
        </h4>
        <p class="text-xs sm:text-sm text-purple-700">{{ relocation.comment }}</p>
      </div>

      <!-- Комментарий администратора -->
      <div
        v-if="relocation?.admin_comment"
        class="mt-4 sm:mt-6 p-4 sm:p-6 bg-orange-50 rounded-lg border border-orange-200"
      >
        <h4 class="text-sm sm:text-base font-semibold text-orange-800 mb-2 sm:mb-3 flex items-center">
          <svg class="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          Комментарий администратора
        </h4>
        <p class="text-xs sm:text-sm text-orange-700">{{ relocation.admin_comment }}</p>
      </div>

      <!-- Информация о текущем размещении выбранной комнаты -->
      <div
        v-if="relocation?.targetAccommodation && roommates.length > 0"
        class="mt-4 p-4 bg-indigo-50 rounded-lg border border-indigo-200"
      >
        <h4 class="text-sm sm:text-base font-semibold text-indigo-800 mb-3 sm:mb-4 flex items-center">
          <svg class="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          Текущее размещение выбранной комнаты
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          <div
            v-for="roommate in roommates"
            :key="roommate.id"
            class="bg-white rounded-lg p-3 sm:p-4 border border-indigo-200"
          >
            <div class="flex items-center space-x-2 sm:space-x-3">
              <div class="w-8 h-8 sm:w-10 sm:h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                <svg class="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <div>
                <p class="text-xs sm:text-sm font-semibold text-indigo-900">{{ roommate.fullName }}</p>
                <p class="text-xs sm:text-sm text-indigo-600">
                  <span v-if="roommate.groupName">{{ roommate.groupName }}</span>
                  <span v-if="roommate.groupName && roommate.course">, </span>
                  <span v-if="roommate.course">{{ roommate.course }} курс</span>
                </p>
                <p class="text-xs text-indigo-500">Койка №{{ roommate.bedNumber }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Документы (если одобрено) -->
      <div
        v-if="relocation?.status === 'approved' && documents.length > 0"
        class="mt-4 sm:mt-6 p-4 sm:p-6 bg-emerald-50 rounded-lg border border-emerald-200"
      >
        <h4 class="text-sm sm:text-base font-semibold text-emerald-800 mb-3 sm:mb-4 flex items-center">
          <svg class="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          Документы
        </h4>
        <div class="space-y-2 sm:space-y-3">
          <div
            v-for="document in documents"
            :key="document.id"
            class="flex items-center justify-between bg-white rounded-lg p-3 sm:p-4 border border-emerald-200"
          >
            <div class="flex items-center space-x-2 sm:space-x-3">
              <svg class="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <span class="text-xs sm:text-sm text-emerald-700 font-medium">{{ document.file_name }}</span>
            </div>
            <button
              @click="downloadDocument(document)"
              class="text-emerald-600 hover:text-emerald-800 transition-colors p-1 sm:p-2 rounded-lg hover:bg-emerald-100"
            >
              <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Футер с кнопкой "Назад" -->
    <div class="px-4 sm:px-6 py-3 sm:py-4 bg-gray-50 border-t border-gray-100">
      <button
        @click="goBack"
        class="inline-flex items-center px-3 py-2 sm:px-4 sm:py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200 text-xs sm:text-sm"
      >
        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
        Назад к дашборду
      </button>
    </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useNotificationStore } from '@/stores/modules/notifications.js'

const router = useRouter()
const notificationStore = useNotificationStore()

const props = defineProps({
  relocationId: {
    type: String,
    required: true,
  },
})

const relocation = ref(null)
const roommates = ref([])
const documents = ref([])
const loading = ref(true)

// Загрузка данных о заявке на переселение
const loadRelocationData = async () => {
  try {
    loading.value = true
    
    // Загружаем детальную информацию о заявке на переселение
    const { relocationsAPI, roomsAPI } = await import('@/services/api')
    const response = await relocationsAPI.getRelocationById(props.relocationId)
    
    if (response.data) {
      relocation.value = response.data
      
      // Используем однокомнатников из API ответа
      roommates.value = response.data.targetRoommates || []
      
      // Загружаем документы (если есть)
      documents.value = []
    } else {
      notificationStore.addNotification({
        type: 'error',
        title: 'Ошибка',
        message: 'Заявка на переселение не найдена',
      })
      goBack()
    }
  } catch (error) {
    console.error('Ошибка загрузки данных:', error)
    const errorMessage = error.response?.data?.details || error.response?.data?.error || 'Не удалось загрузить данные о заявке'
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: errorMessage,
    })
    goBack()
  } finally {
    loading.value = false
  }
}

const getStatusClass = (status) => {
  switch (status) {
    case 'submitted':
      return 'bg-yellow-100 text-yellow-800'
    case 'approved':
      return 'bg-green-100 text-green-800'
    case 'rejected':
      return 'bg-red-100 text-red-800'
    case 'cancelled':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getStatusIconClass = (status) => {
  switch (status) {
    case 'submitted':
      return 'bg-yellow-100 text-yellow-600'
    case 'approved':
      return 'bg-green-100 text-green-600'
    case 'rejected':
      return 'bg-red-100 text-red-600'
    case 'cancelled':
      return 'bg-gray-100 text-gray-600'
    default:
      return 'bg-gray-100 text-gray-600'
  }
}

const getStatusLabel = (status) => {
  switch (status) {
    case 'submitted':
      return 'На рассмотрении'
    case 'approved':
      return 'Одобрено'
    case 'rejected':
      return 'Отклонено'
    case 'cancelled':
      return 'Отозвано'
    default:
      return 'Неизвестно'
  }
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const downloadDocument = async (document) => {
  try {
    // Здесь можно добавить логику для скачивания документа
    notificationStore.addNotification({
      type: 'info',
      title: 'Скачивание документа',
      message: 'Функция скачивания документов будет добавлена позже',
    })
  } catch (error) {
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Не удалось скачать документ',
    })
  }
}

const goBack = () => {
  router.push('/student/dashboard')
}

// Вспомогательные функции для форматирования данных о размещении
const getDormitoryName = (accommodation) => {
  if (!accommodation?.dormitory) return 'Не указано'
  
  if (accommodation.dormitory.type === 'type_1') {
    return 'ДПС 1'
  } else if (accommodation.dormitory.type === 'type_2') {
    return 'ДПС 2'
  } else if (accommodation.dormitory.name) {
    return accommodation.dormitory.name
  }
  
  return 'ДПС'
}

const getRoomNumber = (accommodation) => {
  if (!accommodation?.room) return 'Не указано'
  
  // Для ДПС 2: формат "блок/комната" (например: 301/2)
  if (
    accommodation.dormitory?.type === 'type_2' &&
    accommodation.block?.number &&
    accommodation.room?.blockRoomNumber
  ) {
    return `${accommodation.block.number}/${accommodation.room.blockRoomNumber}`
  } else if (accommodation.room?.number) {
    // Для ДПС 1: просто номер комнаты
    return accommodation.room.number
  }
  
  return 'Не указано'
}

const getBedNumber = (accommodation) => {
  if (accommodation.bedNumber !== undefined && accommodation.bedNumber !== null) {
    return accommodation.bedNumber
  } else if (accommodation.bed?.bedNumber !== undefined && accommodation.bed?.bedNumber !== null) {
    return accommodation.bed.bedNumber
  } else if (accommodation.bed?.number !== undefined && accommodation.bed?.number !== null) {
    return accommodation.bed.number
  } else if (accommodation.bed_number !== undefined && accommodation.bed_number !== null) {
    return accommodation.bed_number
  }
  
  return 'Не указано'
}

onMounted(() => {
  loadRelocationData()
})
</script>
