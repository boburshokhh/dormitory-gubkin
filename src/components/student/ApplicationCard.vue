<template>
  <div
    @click="openDetails"
    class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden cursor-pointer hover:shadow-md hover:border-blue-300 transition-all duration-200 group"
  >
    <!-- Заголовок карточки -->
    <div class="p-4 sm:p-5 border-b border-gray-100">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <div
            :class="[
              'flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full',
              getStatusIconClass(application.status)
            ]"
          >
            <svg
              class="w-5 h-5 sm:w-6 sm:h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                v-if="application.status === 'submitted'"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
              <path
                v-else-if="application.status === 'approved'"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
              <path
                v-else-if="application.status === 'rejected'"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
              <path
                v-else-if="application.status === 'draft'"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
              />
            </svg>
          </div>
          <div>
            <h3 class="text-base sm:text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
              Заявка на размещение
            </h3>
            <p class="text-xs sm:text-sm text-gray-500">
              {{ formatDate(application.submissionDate) }}
            </p>
          </div>
        </div>
        <span
          class="px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium"
          :class="getStatusClass(application.status)"
        >
          {{ getStatusLabel(application.status) }}
        </span>
      </div>
    </div>

    <!-- Основная информация -->
    <div class="p-4 sm:p-5">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <!-- Общежитие -->
        <div class="space-y-1">
          <label class="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Общежитие
          </label>
          <p class="text-sm sm:text-base font-medium text-gray-900">
            {{ application.dormitory?.name || 'Любое доступное' }}
          </p>
        </div>

        <!-- Учебный год -->
        <div class="space-y-1">
          <label class="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Учебный год
          </label>
          <p class="text-sm sm:text-base font-medium text-gray-900">
            {{ application.academicYear }}
          </p>
        </div>

        <!-- Семестр -->
        <div class="space-y-1">
          <label class="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Семестр
          </label>
          <p class="text-sm sm:text-base font-medium text-gray-900">
            {{ application.semester }}
          </p>
        </div>

        <!-- Предпочтения по комнате -->
        <div v-if="application.preferredRoomType" class="space-y-1">
          <label class="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Комната
          </label>
          <p class="text-sm sm:text-base font-medium text-gray-900">
            {{ getRoomTypeLabel(application.preferredRoomType) }}
          </p>
        </div>
      </div>

      <!-- Дополнительная информация -->
      <div class="mt-4 p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div class="flex items-center space-x-2 mb-2">
          <svg class="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span class="text-sm sm:text-base font-medium text-blue-800">Информация о заявке</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-sm sm:text-base">
          <div>
            <span class="text-blue-700">Подана:</span>
            <span class="ml-1 font-medium text-blue-900">{{ formatDate(application.submissionDate) }}</span>
          </div>
          <div v-if="application.reviewedAt">
            <span class="text-blue-700">Рассмотрена:</span>
            <span class="ml-1 font-medium text-blue-900">{{ formatDate(application.reviewedAt) }}</span>
          </div>
          <div v-if="application.reviewedBy" class="sm:col-span-2">
            <span class="text-blue-700">Администратор:</span>
            <span class="ml-1 font-medium text-blue-900">{{ application.reviewedBy }}</span>
          </div>
        </div>
      </div>

      <!-- Комментарий студента -->
      <div
        v-if="application.comment"
        class="mt-4 p-3 sm:p-4 bg-purple-50 rounded-lg border border-purple-200"
      >
        <div class="flex items-start space-x-2">
          <svg class="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          <div>
            <p class="text-sm sm:text-base font-medium text-purple-800 mb-1">Ваш комментарий</p>
            <p class="text-sm sm:text-base text-purple-700">{{ application.comment }}</p>
          </div>
        </div>
      </div>

      <!-- Информация о размещении (если одобрено) -->
      <div
        v-if="application.status === 'approved' && accommodationInfo"
        class="mt-4 p-3 sm:p-4 bg-green-50 rounded-lg border border-green-200"
      >
        <div class="flex items-center space-x-2 mb-3">
          <svg class="w-4 h-4 sm:w-5 sm:h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7z"
            />
          </svg>
          <span class="text-sm sm:text-base font-medium text-green-800">Ваше размещение</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-sm sm:text-base">
          <div>
            <span class="text-green-700">ДПС:</span>
            <span class="ml-1 font-medium text-green-900">{{ accommodationInfo.dormitory }}</span>
          </div>
          <div>
            <span class="text-green-700">Этаж:</span>
            <span class="ml-1 font-medium text-green-900">{{ accommodationInfo.floor }}</span>
          </div>
          <div>
            <span class="text-green-700">Комната:</span>
            <span class="ml-1 font-medium text-green-900">{{ accommodationInfo.room }}</span>
          </div>
          <div>
            <span class="text-green-700">Койка:</span>
            <span class="ml-1 font-medium text-green-900">№{{ accommodationInfo.bed }}</span>
          </div>
        </div>
      </div>

      <!-- Причина отклонения (если отклонено) -->
      <div
        v-if="application.status === 'rejected' && application.rejectionReason"
        class="mt-4 p-3 sm:p-4 bg-red-50 rounded-lg border border-red-200"
      >
        <div class="flex items-start space-x-2">
          <svg class="w-4 h-4 sm:w-5 sm:h-5 text-red-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
          <div>
            <p class="text-sm sm:text-base font-medium text-red-800 mb-1">Причина отклонения</p>
            <p class="text-sm sm:text-base text-red-700">{{ application.rejectionReason }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Футер с кнопкой -->
    <div class="px-4 py-3 sm:px-5 sm:py-4 bg-gray-50 border-t border-gray-100">
      <div class="flex items-center justify-between">
        <span class="text-xs sm:text-sm text-gray-500">Нажмите для подробностей</span>
        <svg
          class="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover:text-blue-500 transition-colors"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const props = defineProps({
  application: {
    type: Object,
    required: true,
  },
  accommodationInfo: {
    type: Object,
    default: null,
  },
})

// emit больше не нужен, так как используем роутинг

const getStatusClass = (status) => {
  switch (status) {
    case 'submitted':
      return 'bg-yellow-100 text-yellow-800'
    case 'approved':
      return 'bg-green-100 text-green-800'
    case 'rejected':
      return 'bg-red-100 text-red-800'
    case 'draft':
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
    case 'draft':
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
    case 'draft':
      return 'Черновик'
    default:
      return 'Неизвестно'
  }
}

const getRoomTypeLabel = (type) => {
  switch (type) {
    case 'single':
      return 'Одноместная'
    case 'double':
      return 'Двухместная'
    case 'triple':
      return 'Трехместная'
    case 'quad':
      return 'Четырехместная'
    case 'any':
      return 'Любая'
    default:
      return type || 'Не указано'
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

const openDetails = () => {
  // Переходим на страницу статуса заявки
  router.push(`/student/application/${props.application.id}`)
}
</script>
