<template>
  <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
    <div class="px-4 py-6 sm:px-0">
      <!-- Заголовок -->
      <div class="mb-6">
        <h1 class="text-2xl font-bold text-gray-900 mb-2">Управление файлами</h1>
        <p class="text-gray-600">Просмотр и управление загруженными файлами пользователей</p>
      </div>

      <!-- Фильтры -->
      <div class="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2"> Тип файла </label>
            <select
              v-model="filters.fileType"
              class="w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="">Все типы</option>
              <option value="passport">Паспорт</option>
              <option value="photo_3x4">Фото 3x4</option>
              <option value="document">Документ</option>
              <option value="avatar">Аватар</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2"> Статус </label>
            <select
              v-model="filters.status"
              class="w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="">Все статусы</option>
              <option value="active">Активные</option>
              <option value="uploading">Загружаются</option>
              <option value="deleted">Удаленные</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2"> Подтвержденные </label>
            <select
              v-model="filters.isVerified"
              class="w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="">Все</option>
              <option value="true">Подтвержденные</option>
              <option value="false">Неподтвержденные</option>
            </select>
          </div>

          <div class="flex items-end">
            <button
              @click="loadFiles"
              class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Применить фильтры
            </button>
          </div>
        </div>
      </div>

      <!-- Статистика -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Всего файлов</p>
              <p class="text-2xl font-bold text-gray-900">{{ stats.total }}</p>
            </div>
            <div class="bg-blue-100 p-3 rounded-full">
              <svg
                class="w-6 h-6 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Активные</p>
              <p class="text-2xl font-bold text-green-600">{{ stats.active }}</p>
            </div>
            <div class="bg-green-100 p-3 rounded-full">
              <svg
                class="w-6 h-6 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Ожидают активации</p>
              <p class="text-2xl font-bold text-yellow-600">{{ stats.uploading }}</p>
            </div>
            <div class="bg-yellow-100 p-3 rounded-full">
              <svg
                class="w-6 h-6 text-yellow-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Неподтвержденные</p>
              <p class="text-2xl font-bold text-red-600">{{ stats.unverified }}</p>
            </div>
            <div class="bg-red-100 p-3 rounded-full">
              <svg
                class="w-6 h-6 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Таблица файлов -->
      <div class="bg-white rounded-lg shadow-sm overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-200">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-medium text-gray-900">Файлы</h3>
            <div class="flex space-x-2">
              <button
                @click="cleanupDuplicates"
                class="px-3 py-1 bg-orange-600 text-white text-sm rounded-md hover:bg-orange-700"
              >
                Очистить дубликаты
              </button>
              <button
                @click="cleanupOldFiles"
                class="px-3 py-1 bg-red-600 text-white text-sm rounded-md hover:bg-red-700"
              >
                Очистить старые файлы
              </button>
            </div>
          </div>
        </div>

        <div v-if="loading" class="p-6">
          <div class="flex items-center justify-center">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span class="ml-2 text-gray-600">Загрузка файлов...</span>
          </div>
        </div>

        <div v-else-if="files.length === 0" class="p-6 text-center text-gray-500">
          Файлы не найдены
        </div>

        <div v-else class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Предпросмотр
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Файл
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Пользователь
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Тип
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Статус
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Загружен
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Действия
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="file in files" :key="file.id" class="hover:bg-gray-50">
                <!-- Предпросмотр -->
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="w-16 h-16 flex items-center justify-center">
                    <img
                      v-if="isImage(file)"
                      :src="file.url"
                      :alt="file.original_name"
                      class="w-16 h-16 object-cover rounded-lg cursor-pointer hover:opacity-80"
                      @click="showImageModal(file)"
                      @error="handleImageError"
                    />
                    <div
                      v-else
                      class="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center"
                    >
                      <svg class="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                        />
                      </svg>
                    </div>
                  </div>
                </td>

                <!-- Файл -->
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div>
                      <div class="text-sm font-medium text-gray-900">
                        {{ file.original_name }}
                      </div>
                      <div class="text-sm text-gray-500">
                        {{ formatFileSize(file.file_size) }}
                      </div>
                    </div>
                  </div>
                </td>

                <!-- Пользователь -->
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-900">
                    {{ file.first_name }} {{ file.last_name }}
                  </div>
                  <div class="text-sm text-gray-500">
                    {{ file.email }}
                  </div>
                </td>

                <!-- Тип -->
                <td class="px-6 py-4 whitespace-nowrap">
                  <span
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    :class="getFileTypeClass(file.file_type)"
                  >
                    {{ getFileTypeLabel(file.file_type) }}
                  </span>
                </td>

                <!-- Статус -->
                <td class="px-6 py-4 whitespace-nowrap">
                  <span
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    :class="getStatusClass(file.status)"
                  >
                    {{ getStatusLabel(file.status) }}
                  </span>
                  <div v-if="file.is_verified" class="mt-1">
                    <span
                      class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
                    >
                      ✓ Подтвержден
                    </span>
                  </div>
                </td>

                <!-- Загружен -->
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ formatDate(file.created_at) }}
                </td>

                <!-- Действия -->
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div class="flex items-center space-x-2">
                    <button @click="downloadFile(file)" class="text-blue-600 hover:text-blue-900">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </button>
                    <button
                      @click="toggleVerification(file)"
                      :class="
                        file.is_verified
                          ? 'text-yellow-600 hover:text-yellow-900'
                          : 'text-green-600 hover:text-green-900'
                      "
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </button>
                    <button @click="deleteFile(file)" class="text-red-600 hover:text-red-900">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Пагинация -->
        <div v-if="pagination.totalPages > 1" class="px-6 py-4 border-t border-gray-200">
          <div class="flex items-center justify-between">
            <div class="text-sm text-gray-700">
              Показано {{ (pagination.page - 1) * pagination.limit + 1 }} -
              {{ Math.min(pagination.page * pagination.limit, pagination.total) }} из
              {{ pagination.total }} файлов
            </div>
            <div class="flex space-x-2">
              <button
                @click="loadFiles(pagination.page - 1)"
                :disabled="pagination.page === 1"
                class="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50"
              >
                Назад
              </button>
              <button
                @click="loadFiles(pagination.page + 1)"
                :disabled="pagination.page === pagination.totalPages"
                class="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50"
              >
                Вперед
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Модальное окно просмотра изображения -->
    <div
      v-if="showModal"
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
          class="relative bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden transition-all duration-300 transform border border-white/20"
          @click.stop
        >
          <div class="p-4 sm:p-6 border-b border-gray-200/50">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-medium text-gray-900">{{ selectedFile?.original_name }}</h3>
              <button @click="closeModal" class="text-gray-400 hover:text-gray-600">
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
          </div>
          <div class="p-4 sm:p-6">
            <img
              :src="selectedFile?.url"
              :alt="selectedFile?.original_name"
              class="max-w-full max-h-[70vh] object-contain mx-auto"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useNotificationStore } from '@/stores/modules/notifications'
import { filesAPI } from '@/services/api'

const notificationStore = useNotificationStore()

// Состояние
const loading = ref(false)
const files = ref([])
const showModal = ref(false)
const selectedFile = ref(null)

// Фильтры
const filters = reactive({
  fileType: '',
  status: '',
  isVerified: '',
})

// Пагинация
const pagination = reactive({
  page: 1,
  limit: 20,
  total: 0,
  totalPages: 0,
})

// Статистика
const stats = computed(() => {
  const total = files.value.length
  const active = files.value.filter((f) => f.status === 'active').length
  const uploading = files.value.filter((f) => f.status === 'uploading').length
  const unverified = files.value.filter((f) => !f.is_verified).length

  return { total, active, uploading, unverified }
})

// Методы
const loadFiles = async (page = 1) => {
  loading.value = true
  try {
    const params = {
      page,
      limit: pagination.limit,
      ...filters,
    }

    // Удаляем пустые параметры
    Object.keys(params).forEach((key) => {
      if (params[key] === '') delete params[key]
    })

    const response = await filesAPI.getFiles(params)
    files.value = response.files
    pagination.page = response.pagination.page
    pagination.total = response.pagination.total
    pagination.totalPages = response.pagination.totalPages
  } catch (error) {
    notificationStore.showError('Ошибка загрузки файлов: ' + error.message)
  } finally {
    loading.value = false
  }
}

const isImage = (file) => {
  return file.mime_type && file.mime_type.startsWith('image/')
}

const showImageModal = (file) => {
  selectedFile.value = file
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  selectedFile.value = null
}

const handleImageError = (event) => {
  // Скрываем изображение при ошибке загрузки
  event.target.style.display = 'none'
  // Показываем placeholder SVG
  const placeholder = event.target.parentElement.querySelector('.bg-gray-100')
  if (placeholder) {
    placeholder.classList.remove('hidden')
  }
}

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const getFileTypeClass = (type) => {
  switch (type) {
    case 'passport':
      return 'bg-blue-100 text-blue-800'
    case 'photo_3x4':
      return 'bg-green-100 text-green-800'
    case 'document':
      return 'bg-gray-100 text-gray-800'
    case 'avatar':
      return 'bg-purple-100 text-purple-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getFileTypeLabel = (type) => {
  switch (type) {
    case 'passport':
      return 'Паспорт'
    case 'photo_3x4':
      return 'Фото 3x4'
    case 'document':
      return 'Документ'
    case 'avatar':
      return 'Аватар'
    default:
      return type
  }
}

const getStatusClass = (status) => {
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-800'
    case 'uploading':
      return 'bg-yellow-100 text-yellow-800'
    case 'deleted':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getStatusLabel = (status) => {
  switch (status) {
    case 'active':
      return 'Активный'
    case 'uploading':
      return 'Загружается'
    case 'deleted':
      return 'Удален'
    default:
      return status
  }
}

const downloadFile = async (file) => {
  try {
    await filesAPI.downloadFile(file.id)
  } catch (error) {
    notificationStore.showError('Ошибка скачивания файла: ' + error.message)
  }
}

const toggleVerification = async (file) => {
  try {
    await filesAPI.verifyFile(file.id, !file.is_verified)
    file.is_verified = !file.is_verified
    notificationStore.showSuccess(file.is_verified ? 'Файл подтвержден' : 'Подтверждение снято')
  } catch (error) {
    notificationStore.showError('Ошибка изменения статуса: ' + error.message)
  }
}

const deleteFile = async (file) => {
  if (!confirm('Удалить файл?')) return

  try {
    await filesAPI.deleteFile(file.id)
    await loadFiles(pagination.page)
    notificationStore.showSuccess('Файл удален')
  } catch (error) {
    notificationStore.showError('Ошибка удаления файла: ' + error.message)
  }
}

const cleanupDuplicates = async () => {
  if (!confirm('Очистить дубликаты файлов?')) return

  try {
    const response = await fetch('/api/files/cleanup-duplicates', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    })

    if (response.ok) {
      const result = await response.json()
      notificationStore.showSuccess(`Удалено ${result.deleted.length} дубликатов`)
      await loadFiles(pagination.page)
    }
  } catch (error) {
    notificationStore.showError('Ошибка очистки дубликатов: ' + error.message)
  }
}

const cleanupOldFiles = async () => {
  if (!confirm('Очистить старые временные файлы (старше 7 дней)?')) return

  try {
    const response = await fetch('/api/files/cleanup?daysOld=7', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    })

    if (response.ok) {
      const result = await response.json()
      notificationStore.showSuccess(`Удалено ${result.deleted.length} старых файлов`)
      await loadFiles(pagination.page)
    }
  } catch (error) {
    notificationStore.showError('Ошибка очистки старых файлов: ' + error.message)
  }
}

onMounted(() => {
  loadFiles()
})
</script>

<style scoped>
/* Анимация для hover эффектов */
.hover\:opacity-80:hover {
  opacity: 0.8;
}

/* Стили для предпросмотра изображений */
.preview-image {
  transition: transform 0.2s ease;
}

.preview-image:hover {
  transform: scale(1.05);
}
</style>
