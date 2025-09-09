<template>
  <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
    <!-- Заголовок -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Информация о комнатах</h1>
      <p class="text-gray-600">Ознакомьтесь с информацией о комнатах в общежитиях</p>
    </div>

    <!-- Информационное уведомление -->
    <div class="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
      <div class="flex items-start space-x-3">
        <i class="fas fa-info-circle text-blue-400 text-lg mt-0.5"></i>
        <div>
          <h3 class="text-sm font-medium text-blue-800 mb-1">О распределении комнат</h3>
          <p class="text-sm text-blue-700">
            Конкретные комнаты назначаются администрацией после одобрения заявления. Здесь вы можете
            ознакомиться с общей информацией о комнатах в общежитиях.
          </p>
        </div>
      </div>
    </div>

    <!-- Фильтры -->
    <div class="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 class="text-lg font-semibold text-gray-900 mb-4">Фильтры</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Общежитие</label>
          <select
            v-model="filters.dormitoryId"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            @change="loadRooms"
          >
            <option value="">Все общежития</option>
            <option v-for="dormitory in dormitories" :key="dormitory.id" :value="dormitory.id">
              {{ dormitory.name }}
            </option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Этаж</label>
          <select
            v-model="filters.floor"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            @change="loadRooms"
          >
            <option value="">Все этажи</option>
            <option v-for="floor in availableFloors" :key="floor" :value="floor">
              {{ floor }} этаж
            </option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Занятость</label>
          <select
            v-model="filters.occupancy"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            @change="loadRooms"
          >
            <option value="">Все комнаты</option>
            <option value="available">Есть свободные места</option>
            <option value="full">Полностью занято</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Список комнат -->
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
        <span class="text-gray-600">Загрузка информации о комнатах...</span>
      </div>
    </div>

    <div v-else-if="rooms.length === 0" class="bg-white rounded-lg shadow-md p-6">
      <div class="text-center py-8">
        <i class="fas fa-bed text-4xl text-gray-400 mb-4"></i>
        <h3 class="text-lg font-medium text-gray-900 mb-2">Комнаты не найдены</h3>
        <p class="text-gray-600">Попробуйте изменить параметры фильтрации</p>
      </div>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="room in rooms"
        :key="room.id"
        class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
      >
        <!-- Заголовок комнаты -->
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900 flex items-center gap-2">
            Комната {{ room.roomNumber }}
            <span
              v-if="room.isReserved"
              class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800"
              title="Комната в резерве"
            >
              Резерв
            </span>
            <span
              v-if="room.isFemale"
              class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800"
              title="Женская комната"
            >
              Для девушек
            </span>
          </h3>
          <span
            class="px-2 py-1 text-xs font-medium rounded-full"
            :class="
              room.availableBeds > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            "
          >
            {{ room.availableBeds > 0 ? 'Есть места' : 'Занято' }}
          </span>
        </div>

        <!-- Информация о комнате -->
        <div class="space-y-3">
          <div class="flex items-center text-sm text-gray-600">
            <i class="fas fa-building mr-2"></i>
            <span>{{ room.dormitoryName }}</span>
          </div>

          <div class="flex items-center text-sm text-gray-600">
            <i class="fas fa-layer-group mr-2"></i>
            <span>{{ room.floorNumber }} этаж</span>
          </div>

          <div class="flex items-center text-sm text-gray-600">
            <i class="fas fa-bed mr-2"></i>
            <span>{{ room.occupiedBeds }}/{{ room.totalBeds }} мест занято</span>
          </div>

          <div v-if="room.description" class="text-sm text-gray-600">
            <i class="fas fa-info-circle mr-2"></i>
            <span>{{ room.description }}</span>
          </div>
        </div>

        <!-- Удобства -->
        <div v-if="room.amenities && room.amenities.length > 0" class="mt-4">
          <h4 class="text-sm font-medium text-gray-900 mb-2">Удобства:</h4>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="amenity in room.amenities"
              :key="amenity"
              class="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
            >
              {{ amenity }}
            </span>
          </div>
        </div>

        <!-- Прогресс-бар занятости -->
        <div class="mt-4">
          <div class="flex items-center justify-between text-sm text-gray-600 mb-1">
            <span>
              Занятость
              <span v-if="room.isReserved" class="ml-2 text-amber-600">(резерв)</span>
              <span v-else-if="room.isFemale" class="ml-2 text-pink-600">(для девушек)</span>
            </span>
            <span>{{ Math.round((room.occupiedBeds / room.totalBeds) * 100) }}%</span>
          </div>
          <div class="w-full bg-gray-200 rounded-full h-2">
            <div
              class="h-2 rounded-full transition-all duration-300"
              :class="
                room.isReserved
                  ? 'bg-amber-500'
                  : room.isFemale
                    ? 'bg-pink-500'
                    : room.occupiedBeds === room.totalBeds
                      ? 'bg-red-500'
                      : 'bg-green-500'
              "
              :style="{ width: `${(room.occupiedBeds / room.totalBeds) * 100}%` }"
            ></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Пагинация -->
    <div v-if="pagination.totalPages > 1" class="mt-8 flex justify-center">
      <nav class="flex items-center space-x-2">
        <button
          v-for="page in visiblePages"
          :key="page"
          @click="changePage(page)"
          class="px-3 py-2 text-sm font-medium rounded-lg transition-colors"
          :class="
            page === pagination.currentPage
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
          "
        >
          {{ page }}
        </button>
      </nav>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useNotificationStore } from '@/stores/modules/notifications'
import apiClient from '@/services/api'

const notificationsStore = useNotificationStore()

// Состояние
const loading = ref(false)
const rooms = ref([])
const dormitories = ref([])

// Фильтры
const filters = reactive({
  dormitoryId: '',
  floor: '',
  occupancy: '',
})

// Пагинация
const pagination = reactive({
  currentPage: 1,
  totalPages: 1,
  totalItems: 0,
  itemsPerPage: 12,
})

// Вычисляемые свойства
const availableFloors = computed(() => {
  const floors = new Set()
  rooms.value.forEach((room) => {
    if (room.floorNumber) floors.add(room.floorNumber)
  })
  return Array.from(floors).sort((a, b) => a - b)
})

const visiblePages = computed(() => {
  const pages = []
  const start = Math.max(1, pagination.currentPage - 2)
  const end = Math.min(pagination.totalPages, pagination.currentPage + 2)

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  return pages
})

// Методы
const loadDormitories = async () => {
  try {
    const response = await apiClient.get('/dormitories')
    dormitories.value = response.data.dormitories
  } catch (error) {
    console.error('Ошибка загрузки общежитий:', error)
    notificationsStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Не удалось загрузить список общежитий',
    })
  }
}

const loadRooms = async (page = 1) => {
  try {
    loading.value = true

    const params = {
      page,
      limit: pagination.itemsPerPage,
      ...filters,
    }

    // Убираем пустые параметры
    Object.keys(params).forEach((key) => {
      if (params[key] === '') delete params[key]
    })

    const response = await apiClient.get('/rooms', { params })

    rooms.value = response.data.rooms.map((room) => ({
      id: room.id,
      roomNumber: room.roomNumber,
      dormitoryName: room.dormitoryName,
      floorNumber: room.floorNumber,
      totalBeds: room.totalBeds,
      occupiedBeds: room.occupiedBeds,
      availableBeds: room.availableBeds,
      description: room.description,
      amenities: room.amenities || [],
      isReserved: room.isReserved === true,
      isFemale: room.isFemale === true,
    }))

    pagination.currentPage = response.data.pagination.currentPage
    pagination.totalPages = response.data.pagination.totalPages
    pagination.totalItems = response.data.pagination.totalItems
  } catch (error) {
    console.error('Ошибка загрузки комнат:', error)
    notificationsStore.addNotification({
      type: 'error',
      title: 'Ошибка',
      message: 'Не удалось загрузить информацию о комнатах',
    })
  } finally {
    loading.value = false
  }
}

const changePage = (page) => {
  loadRooms(page)
}

// Инициализация
onMounted(async () => {
  await loadDormitories()
  await loadRooms()
})
</script>
