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
      @click="close"
    />

    <!-- Контент модального окна -->
    <div class="flex items-center justify-center min-h-screen p-2 sm:p-4">
      <div
        class="relative bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto transition-all duration-300 transform border border-white/20"
      >
        <!-- Заголовок -->
        <div class="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200/50">
          <div class="flex items-center justify-between">
            <h3 class="text-lg sm:text-xl font-semibold text-gray-900 flex items-center">
              <svg
                class="w-5 h-5 sm:w-6 sm:h-6 mr-2 text-indigo-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              <span class="hidden sm:inline">Подробности заявки на переселение</span>
              <span class="sm:hidden">Заявка на переселение</span>
            </h3>
            <button
              @click="close"
              class="text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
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
                />
              </svg>
            </button>
          </div>
        </div>

        <!-- Контент -->
        <div class="px-4 sm:px-6 py-4 sm:py-6">
          <div v-if="relocation" class="space-y-6">
            <!-- Информация о студенте -->
            <div class="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-200">
              <div class="flex items-center justify-between">
                <div>
                  <h4 class="text-lg font-semibold text-gray-900">
                    {{ relocation.student?.lastName }} {{ relocation.student?.firstName }}
                    <span v-if="relocation.student?.middleName">{{ relocation.student.middleName }}</span>
                  </h4>
                  <p class="text-sm text-gray-600">{{ relocation.student?.email }}</p>
                  <p class="text-sm text-gray-500">{{ relocation.student?.groupName }}</p>
                </div>
                <span
                  class="px-3 py-1 rounded-full text-sm font-medium"
                  :class="getStatusClass(relocation.status)"
                >
                  {{ getStatusLabel(relocation.status) }}
                </span>
              </div>
            </div>

            <!-- Текущее размещение -->
            <div class="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div class="bg-blue-50 px-4 py-3 border-b border-gray-200">
                <h4 class="text-base font-semibold text-gray-800 flex items-center">
                  <svg class="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7z"
                    />
                  </svg>
                  Текущее размещение
                </h4>
              </div>
              <div class="p-4">
                <div
                  v-if="relocation.currentAccommodation"
                  class="grid grid-cols-2 gap-4"
                >
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Общежитие</label>
                    <p class="text-sm text-gray-900">{{ relocation.currentAccommodation.dormitoryName }}</p>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Этаж</label>
                    <p class="text-sm text-gray-900">{{ relocation.currentAccommodation.floorNumber }}</p>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Комната</label>
                    <p class="text-sm text-gray-900">{{ relocation.currentAccommodation.roomNumber }}</p>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Койка</label>
                    <p class="text-sm text-gray-900">№{{ relocation.currentAccommodation.bedNumber }}</p>
                  </div>
                </div>
                <div v-else class="text-sm text-gray-500">
                  Размещение не указано
                </div>
              </div>
            </div>

            <!-- Размещение по переезду -->
            <div class="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div class="bg-green-50 px-4 py-3 border-b border-gray-200">
                <h4 class="text-base font-semibold text-gray-800 flex items-center">
                  <svg class="w-4 h-4 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                  Размещение по переезду
                </h4>
              </div>
              <div class="p-4">
                <div
                  v-if="relocation.targetAccommodation"
                  class="grid grid-cols-2 gap-4"
                >
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Общежитие</label>
                    <p class="text-sm text-gray-900">{{ relocation.targetAccommodation.dormitoryName }}</p>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Этаж</label>
                    <p class="text-sm text-gray-900">{{ relocation.targetAccommodation.floorNumber }}</p>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Комната</label>
                    <p class="text-sm text-gray-900">{{ relocation.targetAccommodation.roomNumber }}</p>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Всего коек</label>
                    <p class="text-sm text-gray-900">{{ relocation.targetAccommodation.totalBeds }}</p>
                  </div>
                </div>
                <div v-else class="text-sm text-gray-500">
                  Размещение по переезду не указано
                </div>
              </div>
            </div>

            <!-- Комментарий студента -->
            <div
              v-if="relocation.comment"
              class="bg-white rounded-xl border border-gray-200 overflow-hidden"
            >
              <div class="bg-purple-50 px-4 py-3 border-b border-gray-200">
                <h4 class="text-base font-semibold text-gray-800 flex items-center">
                  <svg class="w-4 h-4 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                  Комментарий студента
                </h4>
              </div>
              <div class="p-4">
                <p class="text-sm text-gray-700">{{ relocation.comment }}</p>
              </div>
            </div>

            <!-- Комментарий администратора -->
            <div
              v-if="relocation.admin_comment"
              class="bg-white rounded-xl border border-gray-200 overflow-hidden"
            >
              <div class="bg-orange-50 px-4 py-3 border-b border-gray-200">
                <h4 class="text-base font-semibold text-gray-800 flex items-center">
                  <svg class="w-4 h-4 mr-2 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Комментарий администратора
                </h4>
              </div>
              <div class="p-4">
                <p class="text-sm text-gray-700">{{ relocation.admin_comment }}</p>
              </div>
            </div>

            <!-- Информация о соседях -->
            <div
              v-if="roommates.length > 0"
              class="bg-white rounded-xl border border-gray-200 overflow-hidden"
            >
              <div class="bg-indigo-50 px-4 py-3 border-b border-gray-200">
                <h4 class="text-base font-semibold text-gray-800 flex items-center">
                  <svg class="w-4 h-4 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  Соседи по комнате
                </h4>
              </div>
              <div class="p-4">
                <div class="space-y-3">
                  <div
                    v-for="roommate in roommates"
                    :key="roommate.id"
                    class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p class="font-medium text-gray-900">{{ roommate.fullName }}</p>
                      <p class="text-sm text-gray-600">{{ roommate.groupName }}</p>
                      <p class="text-sm text-gray-500">Койка №{{ roommate.bedNumber }}</p>
                    </div>
                    <div class="text-right">
                      <p class="text-sm text-gray-600">{{ roommate.course }} курс</p>
                      <p class="text-sm text-gray-500">{{ roommate.faculty }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Документы -->
            <div
              v-if="documents.length > 0"
              class="bg-white rounded-xl border border-gray-200 overflow-hidden"
            >
              <div class="bg-emerald-50 px-4 py-3 border-b border-gray-200">
                <h4 class="text-base font-semibold text-gray-800 flex items-center">
                  <svg class="w-4 h-4 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Документы
                </h4>
              </div>
              <div class="p-4">
                <div class="space-y-3">
                  <div
                    v-for="document in documents"
                    :key="document.id"
                    class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div class="flex items-center space-x-3">
                      <svg class="w-5 h-5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fill-rule="evenodd"
                          d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                          clip-rule="evenodd"
                        />
                      </svg>
                      <div>
                        <p class="font-medium text-gray-900">{{ document.file_name }}</p>
                        <p class="text-sm text-gray-600">
                          {{ new Date(document.generated_at).toLocaleDateString('ru-RU') }}
                        </p>
                      </div>
                    </div>
                    <button
                      @click="downloadDocument(document)"
                      class="px-3 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors duration-200 flex items-center space-x-2"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      <span>Скачать</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Футер -->
        <div class="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200/50 flex justify-end">
          <button
            @click="close"
            class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false,
  },
  relocation: {
    type: Object,
    default: null,
  },
  roommates: {
    type: Array,
    default: () => [],
  },
  documents: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['close', 'download-document'])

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

const close = () => {
  emit('close')
}

const downloadDocument = (document) => {
  emit('download-document', document)
}
</script>
