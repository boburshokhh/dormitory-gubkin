<template>
  <div class="p-3 sm:p-4 md:p-8">
    <div class="mb-4 sm:mb-6">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl sm:text-3xl font-bold">Электронная очередь на заселение</h1>
          <p class="text-sm sm:text-base text-gray-600 mt-2 flex items-center">
            <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" clip-rule="evenodd" />
            </svg>
            Актуальная очередь на заселение в общежитие
          </p>
        </div>
        <div class="hidden sm:block">
          <div class="bg-blue-50 border border-blue-200 rounded-lg px-4 py-2">
            <div class="flex items-center text-blue-800">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span class="text-sm font-medium">Публичная информация</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Демо-данные уведомление -->
    <div v-if="isDemoData" class="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
      <div class="flex items-center">
        <svg
          class="w-5 h-5 text-yellow-600 mr-2"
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
        <div>
          <h3 class="text-sm font-medium text-yellow-800">Демонстрационные данные</h3>
          <p class="text-sm text-yellow-700 mt-1">
            Показываются примеры данных очереди. Для просмотра реальных данных необходимо
            авторизоваться или дождаться настройки публичного API.
          </p>
        </div>
      </div>
    </div>

    <!-- Статистика очереди -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <div class="bg-white rounded-lg shadow p-4">
        <div class="flex items-center">
          <div class="p-2 bg-blue-100 rounded-lg">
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
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Заявок в очереди</p>
            <p class="text-2xl font-bold text-gray-900">{{ applications.length }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-4">
        <div class="flex items-center">
          <div class="p-2 bg-green-100 rounded-lg">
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
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Последнее обновление</p>
            <p class="text-lg font-bold text-gray-900">{{ new Date().toLocaleString('ru-RU') }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Кнопки действий -->
    <div class="bg-white shadow-md rounded-lg overflow-hidden mb-6">
      <div class="px-4 py-4 border-b border-gray-200">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-semibold text-gray-900">Действия</h3>
          <div class="flex space-x-2">
            <button
              @click="loadData"
              class="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              Обновить
            </button>
            <router-link
              v-if="!authStore.isAuthenticated"
              to="/auth/register"
              class="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
            >
              Подать заявку
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- Таблица очереди -->
    <div class="bg-white shadow-md rounded-lg overflow-hidden">
      <div v-if="isLoading" class="text-center py-8">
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

      <div v-else-if="error" class="text-center py-8">
        <div class="text-red-500 mb-4">{{ error }}</div>
        <button
          @click="loadData"
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Попробовать снова
        </button>
      </div>

      <div v-else>
        <!-- Десктопная таблица -->
        <div class="overflow-x-auto hidden md:block">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Позиция
                </th>
                <th
                  scope="col"
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  ФИО
                </th>
                <th
                  scope="col"
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Дата подачи
                </th>
                <th
                  scope="col"
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Общежитие
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr
                v-for="application in applications"
                :key="application.id"
                class="hover:bg-gray-50 transition-colors"
              >
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div class="flex items-center">
                    <span
                      v-if="application.queue_position"
                      class="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md"
                    >
                      №{{ application.queue_position }}
                    </span>
                    <span v-else class="text-gray-400">—</span>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm font-medium text-gray-900">
                    {{ application.student.lastName }} {{ application.student.firstName }}
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ formatDate(getSubmissionDate(application)) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ application.dormitory?.name || 'Не указано' }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Мобильная версия -->
        <div class="md:hidden space-y-4 p-4">
          <div
            v-for="application in applications"
            :key="application.id"
            class="bg-white rounded-xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 p-5"
          >
            <div class="flex items-start justify-between gap-3 mb-4">
              <div class="flex-1">
                <div class="text-lg font-bold text-gray-900 mb-1">
                  {{ application.student.lastName }} {{ application.student.firstName }}
                </div>
                <div class="text-sm text-gray-500">Студент</div>
              </div>
              <div class="flex flex-col items-end space-y-1">
                <span
                  v-if="application.queue_position"
                  class="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md"
                >
                  №{{ application.queue_position }}
                </span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4 text-sm">
              <div class="bg-gray-50 rounded-lg p-3">
                <div class="text-gray-500 text-xs font-medium mb-1">Дата подачи</div>
                <div class="text-gray-900 font-semibold">
                  {{ formatDate(getSubmissionDate(application)) }}
                </div>
              </div>
              <div class="bg-gray-50 rounded-lg p-3">
                <div class="text-gray-500 text-xs font-medium mb-1">Общежитие</div>
                <div class="text-gray-900 font-semibold">
                  {{ application.dormitory?.name || 'Не указано' }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Если нет данных -->
        <div v-if="applications.length === 0" class="text-center py-8">
          <svg
            class="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <h3 class="mt-2 text-sm font-medium text-gray-900">Заявок в очереди нет</h3>
          <p class="mt-1 text-sm text-gray-500">Пока нет заявок на рассмотрении в очереди</p>
        </div>
      </div>
    </div>

    <!-- Информационный блок -->
    <div
      class="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200"
    >
      <div class="flex items-start space-x-4">
        <div class="flex-shrink-0">
          <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <svg
              class="w-5 h-5 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>
        <div class="flex-1">
          <h3 class="text-lg font-semibold text-gray-900 mb-2">
            Как работает электронная очередь?
          </h3>
          <div class="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <h4 class="font-medium text-gray-800 mb-1">Для студентов:</h4>
              <ul class="space-y-1">
                <li>• Заполните анкету и подайте заявку</li>
                <li>• Получите номер в очереди автоматически</li>
                <li>• Следите за продвижением в очереди</li>
                <li>• При заселении ваша позиция обновится</li>
              </ul>
            </div>
            <div>
              <h4 class="font-medium text-gray-800 mb-1">Принцип очереди:</h4>
              <ul class="space-y-1">
                <li>• Первым пришел — первым обслужен</li>
                <li>• Позиция зависит от даты подачи заявки</li>
                <li>• Возможны внеочередные заселения</li>
                <li>• Очередь обновляется в реальном времени</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useApplicationsStore } from '@/stores/modules/applications'
import { useAuthStore } from '@/stores/modules/auth'
import { applicationsAPI } from '@/services/api'

const applicationsStore = useApplicationsStore()
const authStore = useAuthStore()

const isLoading = ref(false)
const error = ref(null)
const isDemoData = ref(false)

const applications = ref([])

const loadData = async () => {
  isLoading.value = true
  error.value = null
  isDemoData.value = false

  try {
    const data = await applicationsAPI.getPublicQueueData({
      limit: 'ALL',
      sort_by: 'submission_date',
      sort_order: 'asc',
    })
    applications.value = data.applications || data || []
  } catch (err) {
    error.value = 'Ошибка загрузки данных'
    console.error('Ошибка загрузки очереди:', err)
    // Показываем демо-данные в случае ошибки
    applications.value = getDemoQueueData()
    isDemoData.value = true
  } finally {
    isLoading.value = false
  }
}

// Демо-данные для показа структуры очереди
const getDemoQueueData = () => {
  return [
    {
      id: 1,
      is_queue: true,
      queue_position: 1,
      status: 'submitted',
      submissionDate: new Date(Date.now() - 86400000 * 5).toISOString(),
      student: {
        firstName: 'Алиса',
        lastName: 'Иванова',
      },
      dormitory: {
        name: 'Общежитие №1',
      },
    },
    {
      id: 2,
      is_queue: true,
      queue_position: 2,
      status: 'submitted',
      submissionDate: new Date(Date.now() - 86400000 * 3).toISOString(),
      student: {
        firstName: 'Борис',
        lastName: 'Петров',
      },
      dormitory: {
        name: 'Общежитие №2',
      },
    },
    {
      id: 3,
      is_queue: true,
      queue_position: 3,
      status: 'submitted',
      submissionDate: new Date(Date.now() - 86400000 * 1).toISOString(),
      student: {
        firstName: 'Виктория',
        lastName: 'Сидорова',
      },
      dormitory: {
        name: 'Общежитие №1',
      },
    },
  ]
}

const getSubmissionDate = (app) =>
  app?.submissionDate ||
  app?.submittedAt ||
  app?.submission_date ||
  app?.createdAt ||
  app?.created_at

const formatDate = (value) => {
  if (!value) return '—'
  const d =
    typeof value === 'number' || /\d{10,}/.test(String(value))
      ? new Date(Number(value))
      : new Date(value)
  if (isNaN(d.getTime())) return '—'
  return d.toLocaleString('ru-RU', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const getStatusText = (status) => {
  const statusTexts = {
    submitted: 'На рассмотрении',
    approved: 'Одобрена',
    rejected: 'Отклонена',
    cancelled: 'Отозвана',
  }
  return statusTexts[status] || status
}

const getStatusClass = (status) => {
  const classes = {
    submitted: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
    cancelled: 'bg-gray-100 text-gray-800',
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

onMounted(() => {
  loadData()
})
</script>
