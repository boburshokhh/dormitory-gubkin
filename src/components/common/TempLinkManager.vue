<template>
  <div class="temp-link-manager">
    <!-- Заголовок -->
    <div class="mb-4">
      <h3 class="text-lg font-semibold text-gray-900 flex items-center">
        <svg
          class="w-5 h-5 mr-2 text-blue-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
          />
        </svg>
        Временные ссылки для скачивания
      </h3>
      <p class="text-sm text-gray-600">
        Создавайте временные ссылки для безопасного скачивания файлов
      </p>
    </div>

    <!-- Форма создания временной ссылки -->
    <div class="bg-gray-50 rounded-lg p-4 mb-6">
      <h4 class="text-md font-medium text-gray-900 mb-3">Создать новую ссылку</h4>
      <div class="flex flex-col sm:flex-row gap-3">
        <div class="flex-1">
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Время жизни ссылки (часы)
          </label>
          <select
            v-model="newLink.expiryHours"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="1">1 час</option>
            <option value="6">6 часов</option>
            <option value="12">12 часов</option>
            <option value="24">24 часа (1 день)</option>
            <option value="48">48 часов (2 дня)</option>
            <option value="72">72 часа (3 дня)</option>
            <option value="168">168 часов (7 дней)</option>
          </select>
        </div>
        <div class="flex items-end">
          <button
            @click="createTempLink"
            :disabled="creating || !selectedFile"
            class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <span v-if="creating" class="flex items-center">
              <svg
                class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
              Создание...
            </span>
            <span v-else>Создать ссылку</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Список временных ссылок -->
    <div v-if="tempLinks.length > 0" class="mb-6">
      <h4 class="text-md font-medium text-gray-900 mb-3">
        Активные ссылки ({{ tempLinks.length }})
      </h4>
      <div class="space-y-3">
        <div
          v-for="link in tempLinks"
          :key="link.id"
          class="bg-white border border-gray-200 rounded-lg p-4"
        >
          <div class="flex items-center justify-between">
            <div class="flex-1">
              <div class="flex items-center space-x-2 mb-2">
                <span class="text-sm font-medium text-gray-900">
                  {{ link.fileName }}
                </span>
                <span
                  :class="[
                    'px-2 py-1 text-xs rounded-full',
                    link.isUsed
                      ? 'bg-gray-100 text-gray-800'
                      : link.isExpired
                        ? 'bg-red-100 text-red-800'
                        : 'bg-green-100 text-green-800',
                  ]"
                >
                  {{ getLinkStatusText(link) }}
                </span>
              </div>
              <div class="text-xs text-gray-500 space-y-1">
                <p>Создана: {{ formatDate(link.createdAt) }}</p>
                <p>Истекает: {{ formatDate(link.expiresAt) }}</p>
                <p v-if="link.isUsed">Использована: {{ formatDate(link.usedAt) }}</p>
              </div>
            </div>
            <div class="flex items-center space-x-2">
              <!-- Кнопка копирования ссылки -->
              <button
                v-if="!link.isUsed && !link.isExpired"
                @click="copyTempLink(link)"
                class="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-full transition-colors"
                title="Копировать ссылку"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              </button>

              <!-- Кнопка скачивания -->
              <button
                v-if="!link.isUsed && !link.isExpired"
                @click="downloadByTempLink(link)"
                class="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-full transition-colors"
                title="Скачать файл"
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

              <!-- Кнопка удаления -->
              <button
                @click="deleteTempLink(link)"
                class="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-full transition-colors"
                title="Удалить ссылку"
              >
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
          </div>
        </div>
      </div>
    </div>

    <!-- Состояние если нет ссылок -->
    <div v-else class="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
      <svg
        class="mx-auto h-12 w-12 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
        />
      </svg>
      <h4 class="mt-2 text-lg font-medium text-gray-900">Нет временных ссылок</h4>
      <p class="mt-1 text-gray-600">Создайте временную ссылку для скачивания файла</p>
    </div>

    <!-- Уведомления -->
    <div v-if="notification.message" class="fixed top-20 right-6 z-50">
      <div
        :class="[
          'bg-white border-l-4 rounded-lg shadow-lg p-4 max-w-md',
          notification.type === 'success' ? 'border-green-500' : 'border-red-500',
        ]"
      >
        <div class="flex items-start">
          <div class="flex-shrink-0">
            <svg
              v-if="notification.type === 'success'"
              class="w-5 h-5 text-green-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fill-rule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clip-rule="evenodd"
              />
            </svg>
            <svg v-else class="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
          <div class="ml-3 flex-1">
            <p class="text-sm text-gray-900">{{ notification.message }}</p>
          </div>
          <button @click="notification.message = ''" class="ml-4 text-gray-400 hover:text-gray-600">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { filesAPI } from '@/services/api'

// Props
const props = defineProps({
  selectedFile: {
    type: Object,
    default: null,
  },
})

// Emits
const emit = defineEmits(['link-created', 'link-deleted'])

// Состояние
const tempLinks = ref([])
const creating = ref(false)
const loading = ref(false)
const notification = ref({ type: '', message: '' })

// Форма новой ссылки
const newLink = ref({
  expiryHours: 24,
})

// Вычисляемые свойства
const hasActiveLinks = computed(() => {
  return tempLinks.value.some((link) => !link.isUsed && !link.isExpired)
})

// Методы
const loadTempLinks = async () => {
  try {
    loading.value = true
    const response = await filesAPI.getTempLinksStats()
    tempLinks.value = response.data.links || []
  } catch (error) {
    console.error('Ошибка загрузки временных ссылок:', error)
    showNotification('error', 'Ошибка загрузки временных ссылок')
  } finally {
    loading.value = false
  }
}

const createTempLink = async () => {
  if (!props.selectedFile) {
    showNotification('error', 'Выберите файл для создания ссылки')
    return
  }

  try {
    creating.value = true
    const response = await filesAPI.generateTempLink(
      props.selectedFile.id,
      newLink.value.expiryHours,
    )

    showNotification('success', 'Временная ссылка успешно создана')

    // Обновляем список ссылок
    await loadTempLinks()

    // Эмитим событие
    emit('link-created', response.data)
  } catch (error) {
    console.error('Ошибка создания временной ссылки:', error)
    showNotification('error', 'Ошибка создания временной ссылки')
  } finally {
    creating.value = false
  }
}

const copyTempLink = async (link) => {
  try {
    // Формируем полный URL
    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
    const fullUrl = `${baseUrl}/files/download/temp/${link.token}`

    await navigator.clipboard.writeText(fullUrl)
    showNotification('success', 'Ссылка скопирована в буфер обмена')
  } catch (error) {
    console.error('Ошибка копирования ссылки:', error)
    showNotification('error', 'Ошибка копирования ссылки')
  }
}

const downloadByTempLink = async (link) => {
  try {
    const blob = await filesAPI.downloadFileByTempLink(link.token)

    // Создаем ссылку для скачивания
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = link.fileName || 'file'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)

    showNotification('success', 'Файл успешно скачан')

    // Обновляем список ссылок (статус может измениться)
    await loadTempLinks()
  } catch (error) {
    console.error('Ошибка скачивания по временной ссылке:', error)
    showNotification('error', 'Ошибка скачивания файла')
  }
}

const deleteTempLink = async (link) => {
  if (confirm('Вы уверены, что хотите удалить эту временную ссылку?')) {
    try {
      // Примечание: в текущей реализации нет API для удаления отдельных ссылок
      // Можно добавить этот функционал в бэкенд
      showNotification('info', 'Функция удаления ссылок будет добавлена позже')
    } catch (error) {
      console.error('Ошибка удаления временной ссылки:', error)
      showNotification('error', 'Ошибка удаления ссылки')
    }
  }
}

const getLinkStatusText = (link) => {
  if (link.isUsed) return 'Использована'
  if (link.isExpired) return 'Истекла'
  return 'Активна'
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleString('ru-RU', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const showNotification = (type, message) => {
  notification.value = { type, message }
  setTimeout(() => {
    notification.value = { type: '', message: '' }
  }, 5000)
}

// Жизненный цикл
onMounted(() => {
  loadTempLinks()
})
</script>
