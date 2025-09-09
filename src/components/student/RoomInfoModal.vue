<template>
  <div
    v-if="isVisible"
    class="fixed inset-0 z-50 overflow-y-auto"
    aria-labelledby="modal-title"
    role="dialog"
    aria-modal="true"
  >
    <!-- Стеклянный фон с эффектом размытия -->
    <div
      class="fixed inset-0 bg-black/20 backdrop-blur-sm transition-all duration-300"
      @click="closeModal"
    />

    <!-- Контент модального окна -->
    <div class="flex items-center justify-center min-h-screen p-2 sm:p-4">
      <div
        class="relative bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto transition-all duration-300 transform border border-white/20"
      >
        <!-- Заголовок модального окна -->
        <div class="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200/50">
          <h2 class="text-lg sm:text-xl font-bold text-gray-900">Моя комната</h2>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600 transition-colors">
            <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <!-- Содержимое модального окна -->
        <div class="p-4 sm:p-6">
          <!-- Загрузка -->
          <div v-if="loading" class="flex items-center justify-center py-8">
            <svg
              class="animate-spin h-6 w-6 text-blue-600 mr-3"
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
              />
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span class="text-gray-600">Загрузка информации о комнате...</span>
          </div>

          <!-- Комната не назначена -->
          <div v-else-if="!accommodation" class="text-center py-8">
            <i class="fas fa-home text-4xl text-gray-400 mb-4" />
            <h3 class="text-lg font-medium text-gray-900 mb-2">Комната не назначена</h3>
            <p class="text-gray-600">
              Ваша заявка одобрена, но комната пока не назначена. Пожалуйста, ожидайте.
            </p>
          </div>

          <!-- Информация о комнате -->
          <div v-else class="space-y-6">
            <!-- Основная информация о комнате -->
            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 class="text-lg font-medium text-blue-800 mb-3">Информация о комнате</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span class="font-medium text-blue-700">Комната:</span>
                  <span class="text-blue-600 ml-2">№{{ accommodation.room.number }}</span>
                </div>
                <div>
                  <span class="font-medium text-blue-700">Этаж:</span>
                  <span class="text-blue-600 ml-2">{{ accommodation.floor.number }}</span>
                </div>
                <div v-if="accommodation.block">
                  <span class="font-medium text-blue-700">Блок:</span>
                  <span class="text-blue-600 ml-2">{{ accommodation.block.number }}</span>
                </div>
                <div>
                  <span class="font-medium text-blue-700">Общежитие:</span>
                  <span class="text-blue-600 ml-2">{{ accommodation.dormitory.name }}</span>
                </div>
                <div>
                  <span class="font-medium text-blue-700">Койка:</span>
                  <span class="text-blue-600 ml-2">№{{ accommodation.bedNumber }}</span>
                </div>
                <div>
                  <span class="font-medium text-blue-700">Всего мест:</span>
                  <span class="text-blue-600 ml-2">{{ accommodation.room.bedCount }}</span>
                </div>
              </div>
              <div class="mt-3 text-xs text-blue-600">
                <span class="font-medium">Назначено:</span>
                {{ formatDate(accommodation.assignedAt) }}
              </div>
            </div>

            <!-- Информация о соседях -->
            <div v-if="roommates.length > 0">
              <h3 class="text-lg font-medium text-gray-900 mb-3">
                Соседи по комнате ({{ roommates.length }})
              </h3>
              <div class="space-y-3">
                <div
                  v-for="roommate in roommates"
                  :key="roommate.id"
                  class="bg-gray-50 border border-gray-200 rounded-lg p-4"
                >
                  <div class="flex items-start justify-between">
                    <div class="flex-1">
                      <h4 class="font-medium text-gray-900">{{ roommate.fullName }}</h4>
                      <div class="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                        <div>
                          <span class="font-medium">Группа:</span>
                          <span class="ml-1">{{ roommate.groupName }}</span>
                        </div>
                        <div>
                          <span class="font-medium">Курс:</span>
                          <span class="ml-1">{{ roommate.course }}</span>
                        </div>
                        <div v-if="roommate.faculty">
                          <span class="font-medium">Факультет:</span>
                          <span class="ml-1">{{ roommate.faculty }}</span>
                        </div>
                        <div v-if="roommate.speciality">
                          <span class="font-medium">Специальность:</span>
                          <span class="ml-1">{{ roommate.speciality }}</span>
                        </div>
                        <div>
                          <span class="font-medium">Койка:</span>
                          <span class="ml-1">№{{ roommate.bedNumber }}</span>
                        </div>
                        <div>
                          <span class="font-medium">Студ. билет:</span>
                          <span class="ml-1">{{ roommate.studentId }}</span>
                        </div>
                      </div>
                      <div class="mt-2 text-xs text-gray-500">
                        Заселен: {{ formatDate(roommate.assignedAt) }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Если нет соседей -->
            <div v-else-if="accommodation.room.bedCount > 1" class="text-center py-4">
              <i class="fas fa-user-friends text-2xl text-gray-400 mb-2" />
              <p class="text-gray-600">В данный момент у вас нет соседей по комнате</p>
            </div>
          </div>
        </div>

        <!-- Кнопки -->
        <div class="flex justify-end space-x-3 p-4 sm:p-6 border-t border-gray-200/50">
          <button
            @click="closeModal"
            class="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { profileAPI } from '@/services/api.js'
import { useNotificationStore } from '@/stores/modules/notifications.js'

const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const notificationStore = useNotificationStore()

const loading = ref(false)
const accommodation = ref(null)
const roommates = ref([])

// Методы
const closeModal = () => {
  emit('close')
}

const loadAccommodationInfo = async () => {
  try {
    loading.value = true
    const response = await profileAPI.getAccommodation()
    accommodation.value = response.accommodation
    roommates.value = response.roommates || []
  } catch (error) {
    console.error('Ошибка загрузки информации о размещении:', error)
    notificationStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Не удалось загрузить информацию о комнате',
    })
  } finally {
    loading.value = false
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

// Загружаем данные при открытии модального окна
watch(
  () => props.isVisible,
  (newValue) => {
    if (newValue) {
      loadAccommodationInfo()
    }
  },
)
</script>
