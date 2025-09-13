<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 overflow-y-auto"
    aria-labelledby="modal-title"
    role="dialog"
    aria-modal="true"
  >
    <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
      <!-- Background overlay -->
      <div
        class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
        aria-hidden="true"
        @click="closeModal"
      ></div>

      <!-- This element is to trick the browser into centering the modal contents. -->
      <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

      <!-- Modal panel -->
      <div
        class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full"
      >
        <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <!-- Header -->
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-lg leading-6 font-medium text-gray-900" id="modal-title">
              Заявка на переселение
            </h3>
            <button
              @click="closeModal"
              class="bg-white rounded-md text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <span class="sr-only">Закрыть</span>
              <svg class="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Loading state -->
          <div v-if="relocation?.loading" class="text-center py-8">
            <div class="inline-flex items-center">
              <svg
                class="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-600"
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
              <span class="text-gray-600">Загрузка данных...</span>
            </div>
          </div>

          <!-- Content -->
          <div v-else-if="relocation" class="space-y-6">
            <!-- Student Information -->
            <div class="bg-gray-50 rounded-lg p-4">
              <h4 class="text-md font-semibold text-gray-900 mb-3">Информация о студенте</h4>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700">ФИО</label>
                  <p class="mt-1 text-sm text-gray-900">
                    {{ relocation.student?.lastName || '' }} {{ relocation.student?.firstName || '' }} {{ relocation.student?.middleName || '' }}
                  </p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Email</label>
                  <p class="mt-1 text-sm text-gray-900">{{ relocation.student?.email || 'Не указан' }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Телефон</label>
                  <p class="mt-1 text-sm text-gray-900">{{ relocation.student?.phone || 'Не указан' }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Группа</label>
                  <p class="mt-1 text-sm text-gray-900">{{ relocation.student?.groupName || 'Не указана' }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Курс</label>
                  <p class="mt-1 text-sm text-gray-900">{{ relocation.student?.course || 'Не указан' }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Факультет</label>
                  <p class="mt-1 text-sm text-gray-900">{{ relocation.student?.faculty || 'Не указан' }}</p>
                </div>
              </div>
            </div>

            <!-- Current Accommodation -->
            <div class="bg-blue-50 rounded-lg p-4">
              <h4 class="text-md font-semibold text-gray-900 mb-3">Текущее размещение</h4>
              <div v-if="relocation.currentAccommodation" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700">Общежитие</label>
                  <p class="mt-1 text-sm text-gray-900">{{ relocation.currentAccommodation.dormitory?.name }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Этаж</label>
                  <p class="mt-1 text-sm text-gray-900">{{ relocation.currentAccommodation.floor?.number }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Комната</label>
                  <p class="mt-1 text-sm text-gray-900">{{ relocation.currentAccommodation.room?.number }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Койка</label>
                  <p class="mt-1 text-sm text-gray-900">{{ relocation.currentAccommodation.bedNumber }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Дата заселения</label>
                  <p class="mt-1 text-sm text-gray-900">{{ formatDate(relocation.currentAccommodation.assignedAt) }}</p>
                </div>
              </div>
              <div v-else class="text-gray-500 text-sm">Информация о текущем размещении недоступна</div>
            </div>

            <!-- Target Accommodation -->
            <div class="bg-green-50 rounded-lg p-4">
              <h4 class="text-md font-semibold text-gray-900 mb-3">Размещение по переезду</h4>
              <div v-if="relocation.targetRoom" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700">Общежитие</label>
                  <p class="mt-1 text-sm text-gray-900">{{ relocation.targetRoom.dormitory?.name }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Этаж</label>
                  <p class="mt-1 text-sm text-gray-900">{{ relocation.targetRoom.floor?.number }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Комната</label>
                  <p class="mt-1 text-sm text-gray-900">{{ relocation.targetRoom.roomNumber }}</p>
                </div>
                <div v-if="relocation.targetBed">
                  <label class="block text-sm font-medium text-gray-700">Койка</label>
                  <p class="mt-1 text-sm text-gray-900">{{ relocation.targetBed.bedNumber }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Статус комнаты</label>
                  <p class="mt-1 text-sm">
                    <span
                      class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                      :class="getRoomStatusClass(relocation.targetRoom)"
                    >
                      {{ getRoomStatusText(relocation.targetRoom) }}
                    </span>
                  </p>
                </div>
                <div v-if="relocation.targetRoom.residents && relocation.targetRoom.residents.length > 0">
                  <label class="block text-sm font-medium text-gray-700">Проживающие в комнате</label>
                  <div class="mt-1 space-y-1">
                    <div
                      v-for="resident in relocation.targetRoom.residents"
                      :key="resident.id"
                      class="text-sm text-gray-600"
                    >
                      {{ resident.fullName }} ({{ resident.groupName }})
                    </div>
                  </div>
                </div>
              </div>
              <div v-else class="text-gray-500 text-sm">Информация о целевом размещении недоступна</div>
            </div>

            <!-- Request Details -->
            <div class="bg-yellow-50 rounded-lg p-4">
              <h4 class="text-md font-semibold text-gray-900 mb-3">Детали заявки</h4>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700">Дата подачи</label>
                  <p class="mt-1 text-sm text-gray-900">{{ formatDate(relocation.createdAt) }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Статус</label>
                  <p class="mt-1">
                    <span
                      class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                      :class="getStatusClass(relocation.status)"
                    >
                      {{ getStatusText(relocation.status) }}
                    </span>
                  </p>
                </div>
                <div v-if="relocation.comment" class="md:col-span-2">
                  <label class="block text-sm font-medium text-gray-700">Комментарий студента</label>
                  <p class="mt-1 text-sm text-gray-900">{{ relocation.comment }}</p>
                </div>
                <div v-if="relocation.adminComment" class="md:col-span-2">
                  <label class="block text-sm font-medium text-gray-700">Комментарий администратора</label>
                  <p class="mt-1 text-sm text-gray-900">{{ relocation.adminComment }}</p>
                </div>
              </div>
            </div>

            <!-- Admin Actions -->
            <div v-if="relocation.status === 'pending'" class="bg-white border border-gray-200 rounded-lg p-4">
              <h4 class="text-md font-semibold text-gray-900 mb-3">Действия администратора</h4>
              <div class="space-y-4">
                <div>
                  <label for="adminComment" class="block text-sm font-medium text-gray-700 mb-2">
                    Комментарий администратора
                  </label>
                  <textarea
                    id="adminComment"
                    v-model="adminComment"
                    rows="3"
                    class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                    placeholder="Введите комментарий (необязательно)"
                  ></textarea>
                </div>
                <div class="flex space-x-3">
                  <button
                    @click="approveRelocation"
                    :disabled="isProcessing"
                    class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <svg v-if="isProcessing" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Одобрить
                  </button>
                  <button
                    @click="rejectRelocation"
                    :disabled="isProcessing"
                    class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <svg v-if="isProcessing" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Отклонить
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
          <button
            type="button"
            @click="closeModal"
            class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useNotificationStore } from '@/stores/modules/notifications'
import { relocationsAPI } from '@/services/api'

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  relocation: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close', 'status-updated'])

const notificationStore = useNotificationStore()
const isProcessing = ref(false)
const adminComment = ref('')

const closeModal = () => {
  emit('close')
  adminComment.value = ''
}

const formatDate = (value) => {
  if (!value) return '—'
  const d = new Date(value)
  if (isNaN(d.getTime())) return '—'
  return d.toLocaleString('ru-RU', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const getStatusClass = (status) => {
  const classes = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const getStatusText = (status) => {
  const statusTexts = {
    pending: 'На рассмотрении',
    approved: 'Одобрена',
    rejected: 'Отклонена',
  }
  return statusTexts[status] || status
}

const getRoomStatusClass = (room) => {
  if (!room) return 'bg-gray-100 text-gray-800'
  
  const totalBeds = room.totalBeds || 0
  const occupiedBeds = room.occupiedBeds || 0
  const availableBeds = room.availableBeds || 0
  
  if (availableBeds === totalBeds) {
    return 'bg-green-100 text-green-800' // Пустая
  } else if (availableBeds > 0) {
    return 'bg-yellow-100 text-yellow-800' // Частично занята
  } else {
    return 'bg-red-100 text-red-800' // Заполнена
  }
}

const getRoomStatusText = (room) => {
  if (!room) return 'Неизвестно'
  
  const totalBeds = room.totalBeds || 0
  const occupiedBeds = room.occupiedBeds || 0
  const availableBeds = room.availableBeds || 0
  
  if (availableBeds === totalBeds) {
    return 'Пустая'
  } else if (availableBeds > 0) {
    return 'Частично занята'
  } else {
    return 'Заполнена'
  }
}

const approveRelocation = async () => {
  if (!props.relocation) return
  
  isProcessing.value = true
  
  try {
    const response = await relocationsAPI.reviewRelocation(props.relocation.id, {
      status: 'approved',
      adminComment: adminComment.value || undefined
    })
    
    if (response.success) {
      notificationStore.addNotification({
        type: 'success',
        title: 'Заявка одобрена',
        message: 'Заявка на переселение успешно одобрена',
        duration: 5000,
      })
      
      emit('status-updated')
      closeModal()
    } else {
      throw new Error(response.error || 'Ошибка при одобрении заявки')
    }
  } catch (error) {
    console.error('Ошибка при одобрении заявки:', error)
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: error.message || 'Не удалось одобрить заявку',
      duration: 5000,
    })
  } finally {
    isProcessing.value = false
  }
}

const rejectRelocation = async () => {
  if (!props.relocation) return
  
  isProcessing.value = true
  
  try {
    const response = await relocationsAPI.reviewRelocation(props.relocation.id, {
      status: 'rejected',
      adminComment: adminComment.value || undefined
    })
    
    if (response.success) {
      notificationStore.addNotification({
        type: 'success',
        title: 'Заявка отклонена',
        message: 'Заявка на переселение отклонена',
        duration: 5000,
      })
      
      emit('status-updated')
      closeModal()
    } else {
      throw new Error(response.error || 'Ошибка при отклонении заявки')
    }
  } catch (error) {
    console.error('Ошибка при отклонении заявки:', error)
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: error.message || 'Не удалось отклонить заявку',
      duration: 5000,
    })
  } finally {
    isProcessing.value = false
  }
}
</script>
