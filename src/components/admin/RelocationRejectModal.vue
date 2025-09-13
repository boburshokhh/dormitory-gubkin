<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 overflow-y-auto"
    aria-labelledby="modal-title"
    role="dialog"
    aria-modal="true"
  >
    <!-- Стеклянный фон с эффектом размытия -->
    <div
      class="fixed inset-0 bg-black/20 backdrop-blur-sm transition-all duration-300"
      @click="close"
    />

    <!-- Контент модального окна -->
    <div class="flex items-center justify-center min-h-screen p-2 sm:p-4">
      <div
        class="relative bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-[95vw] sm:max-w-[80vw] lg:max-w-[50vw] max-h-[90vh] overflow-y-auto transition-all duration-300 transform border border-white/20"
      >
        <div class="p-3 sm:p-4 lg:p-6">
          <div class="mt-2 sm:mt-3">
            <div
              class="flex justify-between items-center mb-4 sm:mb-6 sticky top-0 bg-white/95 backdrop-blur-sm z-10 pb-3 sm:pb-4 border-b border-gray-200/50"
            >
              <h3 class="text-lg sm:text-xl lg:text-2xl leading-6 font-medium text-gray-900">Отклонение заявки на переселение</h3>
              <button @click="close" class="text-gray-400 hover:text-gray-600 transition-colors">
                <svg
                  class="w-5 h-5 sm:w-6 sm:h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </button>
            </div>

              <!-- Информация о студенте -->
            <div v-if="relocation" class="px-1 sm:px-2">
              <div class="mb-3 sm:mb-4 p-2 sm:p-3 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg border border-red-200">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
                  <div>
                    <h2 class="text-sm sm:text-base lg:text-lg font-bold text-gray-900">
                      {{ relocation.student?.lastName }} {{ relocation.student?.firstName }}
                      <span v-if="relocation.student?.middleName">{{ relocation.student.middleName }}</span>
                    </h2>
                    <p class="text-xs sm:text-sm text-gray-600">{{ relocation.student?.email }}</p>
                  </div>
                  <div class="text-left sm:text-right">
                    <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      {{ relocation.status === 'submitted' ? 'На рассмотрении' : getStatusText(relocation.status) }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Текущее размещение -->
              <div class="mb-3 sm:mb-4 bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div class="bg-gray-50 px-3 sm:px-4 py-2 border-b border-gray-200">
                  <h4 class="text-xs sm:text-sm font-semibold text-gray-800 flex items-center">
                    <svg class="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-6a1 1 0 00-1-1H9a1 1 0 00-1 1v6a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Текущее размещение
                  </h4>
                </div>
                <div class="p-3 sm:p-4">
                  <div v-if="relocation.currentAccommodation" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
                    <div class="space-y-1">
                      <label class="text-xs font-medium text-gray-500">Общежитие</label>
                      <p class="text-xs sm:text-sm text-gray-900 font-medium">{{ relocation.currentAccommodation.dormitoryName }}</p>
                    </div>
                    <div class="space-y-1">
                      <label class="text-xs font-medium text-gray-500">Этаж</label>
                      <p class="text-xs sm:text-sm text-gray-900">{{ relocation.currentAccommodation.floorNumber }}</p>
                    </div>
                    <div class="space-y-1">
                      <label class="text-xs font-medium text-gray-500">Комната</label>
                      <p class="text-xs sm:text-sm text-gray-900">{{ relocation.currentAccommodation.roomNumber }}</p>
                    </div>
                    <div class="space-y-1">
                      <label class="text-xs font-medium text-gray-500">Койка</label>
                      <p class="text-xs sm:text-sm text-gray-900">{{ relocation.currentAccommodation.bedNumber }}</p>
                    </div>
                  </div>
                  <div v-else class="text-xs sm:text-sm text-gray-500">Размещение не указано</div>
                </div>
              </div>

              <!-- Размещение по переезду -->
              <div class="mb-3 sm:mb-4 bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div class="bg-gray-50 px-3 sm:px-4 py-2 border-b border-gray-200">
                  <h4 class="text-xs sm:text-sm font-semibold text-gray-800 flex items-center">
                    <svg class="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Размещение по переезду
                  </h4>
                </div>
                <div class="p-3 sm:p-4">
                  <div v-if="relocation.targetAccommodation" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
                    <div class="space-y-1">
                      <label class="text-xs font-medium text-gray-500">Общежитие</label>
                      <p class="text-xs sm:text-sm text-gray-900 font-medium">{{ relocation.targetAccommodation.dormitoryName }}</p>
                    </div>
                    <div class="space-y-1">
                      <label class="text-xs font-medium text-gray-500">Этаж</label>
                      <p class="text-xs sm:text-sm text-gray-900">{{ relocation.targetAccommodation.floorNumber }}</p>
                    </div>
                    <div class="space-y-1">
                      <label class="text-xs font-medium text-gray-500">Комната</label>
                      <p class="text-xs sm:text-sm text-gray-900">{{ relocation.targetAccommodation.roomNumber }}</p>
                    </div>
                    <div class="space-y-1">
                      <label class="text-xs font-medium text-gray-500">Всего коек</label>
                      <p class="text-xs sm:text-sm text-gray-900">{{ relocation.targetAccommodation.totalBeds }}</p>
                    </div>
                  </div>
                  <div v-else class="text-xs sm:text-sm text-gray-500">Размещение по переезду не указано</div>
                </div>
              </div>

              <!-- Комментарий студента -->
              <div v-if="relocation.comment" class="mb-3 sm:mb-4 bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div class="bg-gray-50 px-3 sm:px-4 py-2 border-b border-gray-200">
                  <h4 class="text-xs sm:text-sm font-semibold text-gray-800 flex items-center">
                    <svg class="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Комментарий студента
                  </h4>
                </div>
                <div class="p-3 sm:p-4">
                  <p class="text-xs sm:text-sm text-gray-700">{{ relocation.comment }}</p>
                </div>
              </div>

              <!-- Причина отклонения -->
              <div class="mb-3 sm:mb-4 bg-white rounded-lg border border-red-200 overflow-hidden">
                <div class="bg-red-50 px-3 sm:px-4 py-2 border-b border-red-200">
                  <h4 class="text-xs sm:text-sm font-semibold text-red-600 flex items-center">
                    <svg class="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Причина отклонения
                  </h4>
                </div>
                <div class="p-3 sm:p-4">
                  <div>
                    <label for="rejectionReason" class="block text-xs font-medium text-gray-700 mb-2">
                      Укажите причину отклонения <span class="text-red-500">*</span>
                    </label>
                    <textarea
                      id="rejectionReason"
                      v-model="rejectionReason"
                      rows="3"
                      class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-xs sm:text-sm"
                      placeholder="Укажите подробную причину отклонения заявки..."
                      :class="{ 'border-red-500': rejectionError }"
                    ></textarea>
                    <p v-if="rejectionError" class="mt-1 text-xs text-red-600">
                      {{ rejectionError }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Действия -->
            <div class="border-t pt-3 sm:pt-4 mt-3 sm:mt-4 sticky bottom-0 bg-white">
              <div class="flex flex-col sm:flex-row justify-end gap-2 sm:gap-3">
                <button
                  @click="close"
                  class="px-3 sm:px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors text-xs sm:text-sm"
                >
                  Отмена
                </button>
                <button
                  @click="confirmRejection"
                  :disabled="loading"
                  class="px-3 sm:px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-xs sm:text-sm"
                >
                  <svg
                    v-if="loading"
                    class="animate-spin -ml-1 mr-2 h-3 w-3 sm:h-4 sm:w-4 text-white"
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
                  {{ loading ? 'Отклонение...' : 'Отклонить заявку' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  show: {
    type: Boolean,
    required: true,
  },
  relocation: {
    type: Object,
    default: null,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close', 'confirm'])

const rejectionReason = ref('')
const rejectionError = ref('')

const getStatusText = (status) => {
  const statusTexts = {
    submitted: 'На рассмотрении',
    approved: 'Одобрена',
    rejected: 'Отклонена',
    cancelled: 'Отозвана',
  }
  return statusTexts[status] || status
}

const close = () => {
  emit('close')
  rejectionReason.value = ''
  rejectionError.value = ''
}

const confirmRejection = () => {
  // Валидация
  if (!rejectionReason.value.trim()) {
    rejectionError.value = 'Необходимо указать причину отклонения'
    return
  }

  if (rejectionReason.value.trim().length < 10) {
    rejectionError.value = 'Причина отклонения должна содержать минимум 10 символов'
    return
  }

  rejectionError.value = ''
  emit('confirm', rejectionReason.value.trim())
}
</script>
