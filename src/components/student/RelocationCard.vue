<template>
  <div
    @click="openDetails"
    class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden cursor-pointer hover:shadow-md hover:border-indigo-300 transition-all duration-200 group"
  >
    <!-- Заголовок карточки -->
    <div class="p-4 border-b border-gray-100">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <div
            :class="[
              'flex items-center justify-center w-10 h-10 rounded-full',
              getStatusIconClass(relocation.status)
            ]"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                v-if="relocation.status === 'submitted'"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
              <path
                v-else-if="relocation.status === 'approved'"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
              <path
                v-else-if="relocation.status === 'rejected'"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
              <path
                v-else-if="relocation.status === 'cancelled'"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
          <div>
            <h3 class="text-lg font-semibold text-gray-900 group-hover:text-indigo-700 transition-colors">
              Заявка на переселение
            </h3>
            <p class="text-sm text-gray-500">
              {{ formatDate(relocation.created_at) }}
            </p>
          </div>
        </div>
        <span
          class="px-3 py-1 rounded-full text-sm font-medium"
          :class="getStatusClass(relocation.status)"
        >
          {{ getStatusLabel(relocation.status) }}
        </span>
      </div>
    </div>

    <!-- Основная информация -->
    <div class="p-4">
      <!-- Текущее размещение -->
      <div class="mb-4">
        <div class="flex items-center space-x-2 mb-2">
          <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7z"
            />
          </svg>
          <span class="text-sm font-medium text-gray-700">Текущее размещение</span>
        </div>
        <div
          v-if="currentAccommodation"
          class="grid grid-cols-2 gap-2 text-sm bg-blue-50 rounded-lg p-3 border border-blue-200"
        >
          <div>
            <span class="text-blue-700">ДПС:</span>
            <span class="ml-1 font-medium text-blue-900">{{ getDormitoryName(currentAccommodation) }}</span>
          </div>
          <div>
            <span class="text-blue-700">Этаж:</span>
            <span class="ml-1 font-medium text-blue-900">{{ currentAccommodation.floor?.number || 'Не указан' }}</span>
          </div>
          <div>
            <span class="text-blue-700">Комната:</span>
            <span class="ml-1 font-medium text-blue-900">{{ getRoomNumber(currentAccommodation) }}</span>
          </div>
          <div>
            <span class="text-blue-700">Койка:</span>
            <span class="ml-1 font-medium text-blue-900">№{{ getBedNumber(currentAccommodation) }}</span>
          </div>
        </div>
        <div v-else class="text-sm text-gray-500 bg-gray-50 rounded-lg p-3 border border-gray-200">
          Размещение не указано
        </div>
      </div>

      <!-- Размещение по переезду -->
      <div class="mb-4">
        <div class="flex items-center space-x-2 mb-2">
          <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
          <span class="text-sm font-medium text-gray-700">Размещение по переезду</span>
        </div>
        <div
          v-if="relocation.target_dormitory_name && relocation.target_room_number"
          class="text-sm bg-green-50 rounded-lg p-3 border border-green-200"
        >
          <div class="text-green-700">
            <span class="font-medium text-green-900">{{ relocation.target_dormitory_name }}, комната {{ relocation.target_room_number }}</span>
          </div>
        </div>
        <div v-else class="text-sm text-gray-500 bg-gray-50 rounded-lg p-3 border border-gray-200">
          Размещение по переезду не указано
        </div>
      </div>

      <!-- Комментарий студента -->
      <div
        v-if="relocation.comment"
        class="mb-4 p-3 bg-purple-50 rounded-lg border border-purple-200"
      >
        <div class="flex items-start space-x-2">
          <svg class="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          <div>
            <p class="text-sm font-medium text-purple-800 mb-1">Комментарий</p>
            <p class="text-sm text-purple-700">{{ relocation.comment }}</p>
          </div>
        </div>
      </div>

      <!-- Комментарий администратора -->
      <div
        v-if="relocation.admin_comment"
        class="mb-4 p-3 bg-orange-50 rounded-lg border border-orange-200"
      >
        <div class="flex items-start space-x-2">
          <svg class="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <div>
            <p class="text-sm font-medium text-orange-800 mb-1">Комментарий администратора</p>
            <p class="text-sm text-orange-700">{{ relocation.admin_comment }}</p>
          </div>
        </div>
      </div>

      <!-- Информация о людях проживающих по выбранному комнату -->
      <div
        v-if="relocation.target_dormitory_name && relocation.target_room_number && roommates.length > 0"
        class="mb-4 p-3 bg-indigo-50 rounded-lg border border-indigo-200"
      >
        <div class="flex items-center space-x-2 mb-2">
          <svg class="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <span class="text-sm font-medium text-indigo-800">Люди проживающие по выбранному комнату</span>
        </div>
        <div class="space-y-2">
          <div
            v-for="roommate in roommates"
            :key="roommate.id"
            class="text-sm text-indigo-700"
          >
            <div class="flex flex-col">
              <span class="font-medium text-indigo-900">{{ roommate.fullName }}</span>
              <div class="text-xs text-indigo-600 mt-1">
                <span v-if="roommate.groupName">{{ roommate.groupName }}</span>
                <span v-if="roommate.groupName && roommate.course">, </span>
                <span v-if="roommate.course">{{ roommate.course }} курс</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Документы -->
      <div
        v-if="documents.length > 0"
        class="mb-4 p-3 bg-emerald-50 rounded-lg border border-emerald-200"
      >
        <div class="flex items-center space-x-2 mb-2">
          <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <span class="text-sm font-medium text-emerald-800">Документы</span>
        </div>
        <div class="space-y-2">
          <div
            v-for="document in documents"
            :key="document.id"
            class="flex items-center justify-between text-sm"
          >
            <span class="text-emerald-700">{{ document.file_name }}</span>
            <button
              @click.stop="downloadDocument(document)"
              class="text-emerald-600 hover:text-emerald-800 transition-colors"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

    <!-- Футер с кнопкой -->
    <div class="px-4 py-3 bg-gray-50 border-t border-gray-100">
      <div class="flex items-center justify-between">
        <span class="text-sm text-gray-500">Нажмите для подробностей</span>
        <svg
          class="w-4 h-4 text-gray-400 group-hover:text-indigo-500 transition-colors"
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
  relocation: {
    type: Object,
    required: true,
  },
  roommates: {
    type: Array,
    default: () => [],
  },
  documents: {
    type: Array,
    default: () => [],
  },
  currentAccommodation: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['download-document'])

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
    month: 'short',
    year: 'numeric',
  })
}

const openDetails = () => {
  // Переходим на страницу статуса заявки на переселение
  router.push(`/student/relocation/${props.relocation.id}`)
}

const downloadDocument = (document) => {
  emit('download-document', document)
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
</script>
