<template>
  <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
    <div class="px-4 py-6 sm:px-0">
      <!-- Приветствие -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">
          Доброе утро, {{ authStore.user?.firstName || 'Администратор' }}!
        </h1>
        <p class="text-gray-600">Панель управления администратора</p>
      </div>

      <!-- Статистика -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <!-- Всего заявок -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 mb-1">Всего заявок</p>
              <p class="text-3xl font-bold text-gray-900">{{ totalApplications }}</p>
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
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                ></path>
              </svg>
            </div>
          </div>
        </div>

        <!-- На рассмотрении -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 mb-1">На рассмотрении</p>
              <p class="text-3xl font-bold text-orange-600">{{ pendingApplications }}</p>
            </div>
            <div class="bg-orange-100 p-3 rounded-full">
              <svg
                class="w-6 h-6 text-orange-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
            </div>
          </div>
        </div>

        <!-- Занято мест -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 mb-1">Занято мест</p>
              <p class="text-3xl font-bold text-blue-600">{{ occupiedBeds }}</p>
              <p class="text-sm text-gray-500">из {{ totalBeds }}</p>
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
                  d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7z"
                ></path>
              </svg>
            </div>
          </div>
        </div>

        <!-- Свободно мест -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 mb-1">Свободно мест</p>
              <p class="text-3xl font-bold text-green-600">{{ availableBeds }}</p>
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
                  d="M5 13l4 4L19 7"
                ></path>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Управление -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Управление заявками -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <h2 class="text-xl font-bold text-gray-900 mb-4">Управление заявками</h2>
          <p class="text-gray-600 mb-6">Обработка студенческих заявок</p>

          <div class="flex flex-col gap-3">
            <router-link
              to="/admin/applications"
              class="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                ></path>
              </svg>
              Просмотреть заявки ({{ pendingApplications }})
            </router-link>

            <button
              @click="exportAllApplicationsExcel"
              class="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors duration-200"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                ></path>
              </svg>
              Экспорт всех заявок в Excel
            </button>
          </div>

          <!-- Быстрая статистика заявок -->
          <div class="mt-6 grid grid-cols-3 gap-4">
            <div class="text-center">
              <div class="text-lg font-semibold text-green-600">{{ approvedApplications }}</div>
              <div class="text-sm text-gray-500">Одобрено</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-semibold text-red-600">{{ rejectedApplications }}</div>
              <div class="text-sm text-gray-500">Отклонено</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-semibold text-gray-600">{{ totalStudents }}</div>
              <div class="text-sm text-gray-500">Студентов</div>
            </div>
          </div>
        </div>

        <!-- Структура общежитий -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <h2 class="text-xl font-bold text-gray-900 mb-4">Структура общежитий</h2>
          <p class="text-gray-600 mb-6">Настройка этажей, блоков и комнат</p>

          <router-link
            to="/admin/structure"
            class="inline-flex items-center px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors duration-200"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
            Управление структурой
          </router-link>

          <!-- Быстрая статистика структуры -->
          <div class="mt-6 grid grid-cols-3 gap-4">
            <div class="text-center">
              <div class="text-lg font-semibold text-purple-600">{{ dormitoriesCount }}</div>
              <div class="text-sm text-gray-500">Общежития</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-semibold text-purple-600">{{ totalFloors }}</div>
              <div class="text-sm text-gray-500">Этажей</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-semibold text-green-600">{{ totalBeds }}</div>
              <div class="text-sm text-gray-500">Всего мест</div>
            </div>
          </div>
        </div>

        <!-- Управление группами -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <h2 class="text-xl font-bold text-gray-900 mb-4">Управление группами</h2>
          <p class="text-gray-600 mb-6">Создание и настройка учебных групп</p>

          <router-link
            to="/admin/groups"
            class="inline-flex items-center px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors duration-200"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              ></path>
            </svg>
            Управление группами
          </router-link>

          <!-- Быстрая статистика групп -->
          <div class="mt-6 grid grid-cols-3 gap-4">
            <div class="text-center">
              <div class="text-lg font-semibold text-indigo-600">
                {{ groupsStats.summary?.totalGroups || 0 }}
              </div>
              <div class="text-sm text-gray-500">Групп</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-semibold text-indigo-600">
                {{ groupsStats.byCourse?.length || 0 }}
              </div>
              <div class="text-sm text-gray-500">Курсов</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-semibold text-green-600">
                {{ groupsStats.summary?.totalStudents || 0 }}
              </div>
              <div class="text-sm text-gray-500">Студентов</div>
            </div>
          </div>
        </div>

        <!-- Управление комнатами -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <h2 class="text-xl font-bold text-gray-900 mb-4">Управление комнатами</h2>
          <p class="text-gray-600 mb-6">Настройка и распределение комнат</p>

          <router-link
            to="/admin/rooms"
            class="inline-flex items-center px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition-colors duration-200"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7z"
              ></path>
            </svg>
            Управление комнатами
          </router-link>

          <!-- Быстрая статистика комнат -->
          <div class="mt-6 grid grid-cols-3 gap-4">
            <div class="text-center">
              <div class="text-lg font-semibold text-blue-600">{{ totalRooms }}</div>
              <div class="text-sm text-gray-500">Комнат</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-semibold text-blue-600">{{ totalBeds }}</div>
              <div class="text-sm text-gray-500">Кроватей</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-semibold text-green-600">{{ occupancyRate }}%</div>
              <div class="text-sm text-gray-500">Заполнено</div>
            </div>
          </div>
        </div>

        <!-- Документы для студентов -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <h2 class="text-xl font-bold text-gray-900 mb-4">Документы для студентов</h2>
          <p class="text-gray-600 mb-6">Генерация направлений на размещение в ДПС</p>

          <router-link
            to="/admin/documents"
            class="inline-flex items-center px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg transition-colors duration-200"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              ></path>
            </svg>
            Создать документы
          </router-link>

          <!-- Быстрая статистика документов -->
          <div class="mt-6 grid grid-cols-3 gap-4">
            <div class="text-center">
              <div class="text-lg font-semibold text-orange-600">{{ approvedApplications }}</div>
              <div class="text-sm text-gray-500">Готовых к выпуску</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-semibold text-orange-600">0</div>
              <div class="text-sm text-gray-500">Сгенерировано</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-semibold text-green-600">{{ totalStudents }}</div>
              <div class="text-sm text-gray-500">Всего студентов</div>
            </div>
          </div>
        </div>

        <!-- Управление заявками на переселение -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <h2 class="text-xl font-bold text-gray-900 mb-4">Заявки на переселение</h2>
          <p class="text-gray-600 mb-6">Просмотр и обработка заявок студентов на смену комнаты</p>

          <router-link
            to="/admin/relocations"
            class="inline-flex items-center px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-medium rounded-lg transition-colors duration-200"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
              ></path>
            </svg>
            Управление переселениями
          </router-link>

          <!-- Быстрая статистика переселений -->
          <div class="mt-6 grid grid-cols-3 gap-4">
            <div class="text-center">
              <div class="text-lg font-semibold text-cyan-600">{{ relocationsStats.pending || 0 }}</div>
              <div class="text-sm text-gray-500">На рассмотрении</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-semibold text-green-600">{{ relocationsStats.approved || 0 }}</div>
              <div class="text-sm text-gray-500">Одобрено</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-semibold text-red-600">{{ relocationsStats.rejected || 0 }}</div>
              <div class="text-sm text-gray-500">Отклонено</div>
            </div>
          </div>
        </div>

        <!-- Управление пользователями -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <h2 class="text-xl font-bold text-gray-900 mb-4">Управление пользователями</h2>
          <p class="text-gray-600 mb-6">Просмотр и управление пользователями системы</p>

          <router-link
            to="/admin/users"
            class="inline-flex items-center px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg transition-colors duration-200"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              ></path>
            </svg>
            Управление пользователями
          </router-link>

          <!-- Быстрая статистика пользователей -->
          <div class="mt-6 grid grid-cols-3 gap-4">
            <div class="text-center">
              <div class="text-lg font-semibold text-teal-600">{{ totalStudents }}</div>
              <div class="text-sm text-gray-500">Студентов</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-semibold text-teal-600">
                {{ usersStats.roleStats.admin?.total || 0 }}
              </div>
              <div class="text-sm text-gray-500">Админов</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-semibold text-red-600">
                {{ usersStats.violatorsCount || 0 }}
              </div>
              <div class="text-sm text-gray-500">Нарушителей</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Последние действия -->
      <div class="mt-8 bg-white rounded-lg shadow-md p-6">
        <h2 class="text-xl font-bold text-gray-900 mb-4">Последние действия</h2>

        <div v-if="isLoading" class="space-y-4">
          <div v-for="i in 3" :key="i" class="animate-pulse flex items-center space-x-4">
            <div class="w-10 h-10 bg-gray-200 rounded-full"></div>
            <div class="flex-1 space-y-2">
              <div class="h-4 bg-gray-200 rounded w-3/4"></div>
              <div class="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        </div>

        <div v-else-if="recentApplications.length > 0" class="space-y-4">
          <div
            v-for="application in recentApplications"
            :key="application.id"
            class="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            <div class="flex items-center space-x-4">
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
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    ></path>
                  </svg>
                </div>
              </div>
              <div>
                <p class="text-sm font-medium text-gray-900">
                  {{ application.student?.firstName }} {{ application.student?.lastName }}
                </p>
                <p class="text-sm text-gray-500">
                  Подал заявку • {{ formatDate(getSubmissionDate(application)) }}
                </p>
              </div>
            </div>
            <span
              class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
              :class="getStatusClass(application.status)"
            >
              {{ getStatusText(application.status) }}
            </span>
          </div>
        </div>

        <div v-else class="text-center py-8">
          <svg
            class="mx-auto h-12 w-12 text-gray-400 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            ></path>
          </svg>
          <p class="text-gray-500">Нет недавних заявок</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/modules/auth.js'
import { applicationsAPI, dormitoriesAPI, groupsAPI, relocationsAPI } from '@/services/api'
import apiClient from '@/services/api'
import { usersService } from '@/services/usersService'
import * as XLSX from 'xlsx'

const authStore = useAuthStore()

const isLoading = ref(false)

// Управление компонентами

// Данные статистики
const applicationsStats = ref({
  statusStats: { submitted: 0, approved: 0, rejected: 0, cancelled: 0 },
  totalApplications: 0,
})

const dormitoriesData = ref([])
const groupsStats = ref({
  summary: { totalGroups: 0, totalStudents: 0 },
  byCourse: [],
})

const usersStats = ref({
  roleStats: {
    student: { total: 0, active: 0 },
    admin: { total: 0, active: 0 },
    super_admin: { total: 0, active: 0 },
  },
  violatorsCount: 0,
})

const relocationsStats = ref({
  pending: 0,
  approved: 0,
  rejected: 0,
  total: 0,
})

// Удалены логи активности

// Документооборот удалён

const recentApplications = ref([])

// Вычисляемые свойства для статистики заявок
const totalApplications = computed(() => applicationsStats.value.totalApplications)
const pendingApplications = computed(() => applicationsStats.value.statusStats.submitted)
const approvedApplications = computed(() => applicationsStats.value.statusStats.approved)
const rejectedApplications = computed(() => applicationsStats.value.statusStats.rejected)

// Вычисляемые свойства для статистики комнат и общежитий
const dormitoriesCount = computed(() => dormitoriesData.value.length)
const totalRooms = computed(() =>
  dormitoriesData.value.reduce((sum, dorm) => sum + (dorm.stats?.totalRooms || 0), 0),
)
const totalBeds = computed(() =>
  dormitoriesData.value.reduce((sum, dorm) => sum + (dorm.stats?.totalBeds || 0), 0),
)
const occupiedBeds = computed(() =>
  dormitoriesData.value.reduce((sum, dorm) => sum + (dorm.stats?.occupiedBeds || 0), 0),
)
const availableBeds = computed(() => totalBeds.value - occupiedBeds.value)

const totalFloors = computed(() =>
  dormitoriesData.value.reduce((sum, dorm) => sum + (dorm.stats?.totalFloors || 0), 0),
)

const occupancyRate = computed(() => {
  return totalBeds.value > 0 ? Math.round((occupiedBeds.value / totalBeds.value) * 100) : 0
})

// Общая статистика
const totalStudents = computed(() => usersStats.value.roleStats.student?.total || 0)

// Методы загрузки данных
const loadApplicationsStats = async () => {
  try {
    const response = await applicationsAPI.getStats()
    if (response.success && response.data) {
      applicationsStats.value = response.data
    }
  } catch (error) {
    console.error('Ошибка загрузки статистики заявок:', error)
  }
}

const loadDormitoriesData = async () => {
  try {
    const response = await dormitoriesAPI.getDormitories()
    if (response.dormitories) {
      dormitoriesData.value = response.dormitories
    }
  } catch (error) {
    console.error('Ошибка загрузки данных общежитий:', error)
  }
}

const loadGroupsStats = async () => {
  try {
    const response = await groupsAPI.getGroupsStats()
    if (response) {
      groupsStats.value = response
    }
  } catch (error) {
    console.error('Ошибка загрузки статистики групп:', error)
  }
}

const loadUsersStats = async () => {
  try {
    const response = await usersService.getStats()
    if (response) {
      usersStats.value = response
    }
  } catch (error) {
    console.error('Ошибка загрузки статистики пользователей:', error)
  }
}

const loadRelocationsStats = async () => {
  try {
    const response = await relocationsAPI.getRelocations({ limit: 1000 })
    if (response.success && response.data) {
      const relocations = response.data.relocations || []
      relocationsStats.value = {
        pending: relocations.filter(r => r.status === 'pending').length,
        approved: relocations.filter(r => r.status === 'approved').length,
        rejected: relocations.filter(r => r.status === 'rejected').length,
        total: relocations.length,
      }
    }
  } catch (error) {
    console.error('Ошибка загрузки статистики переселений:', error)
  }
}

// Удалена загрузка статистики логов

// Документооборот удалён

const loadRecentApplications = async () => {
  try {
    const response = await applicationsAPI.getApplications({
      limit: 5,
      page: 1,
      sort_by: 'submission_date',
      sort_order: 'desc',
    })
    if (response.success && response.data) {
      recentApplications.value = response.data.applications || []
    }
  } catch (error) {
    console.error('Ошибка загрузки последних заявок:', error)
  }
}

const getStatusText = (status) => {
  const statusTexts = {
    submitted: 'На рассмотрении',
    approved: 'Одобрено',
    rejected: 'Отклонено',
    cancelled: 'Отменено',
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
    second: '2-digit',
  })
}

// Экспорт всех заявок в Excel
const exportAllApplicationsExcel = async () => {
  try {
    // Получаем все заявки без фильтров напрямую из API
    const response = await apiClient.get('/applications', {
      params: {
        page: 1,
        limit: 'ALL', // Получаем все данные
        sort_by: 'submission_date',
        sort_order: 'desc',
      },
    })

    const applications = response.data?.data?.applications || []

    // Подготавливаем данные для Excel
    const excelData = applications.map((app, index) => ({
      'Порядковый номер': index + 1, // Простой порядковый номер
      'ФИО студента':
        `${app.student?.lastName || ''} ${app.student?.firstName || ''}`.trim() || '—',
      Пол:
        app.student?.gender === 'male'
          ? 'Мужской'
          : app.student?.gender === 'female'
            ? 'Женский'
            : '—',
      Группа: app.student?.groupName || '—',
      Курс: app.student?.course || '—',
      'Нуждается в соц. защите': app.student?.hasSocialProtection ? 'Да' : 'Нет',
      'Время подачи заявки': formatDate(getSubmissionDate(app)),
      ДПС:
        app.dormitory?.type === 'type_1' || app.dormitory?.type === 1
          ? 'ДПС 1'
          : app.dormitory?.type === 'type_2' || app.dormitory?.type === 2
            ? 'ДПС 2'
            : '—',
      Регион: app.student?.region || '—',
      Статус: getStatusText(app.status),
    }))

    // Создаем рабочую книгу
    const workbook = XLSX.utils.book_new()

    // Создаем лист с данными
    const worksheet = XLSX.utils.json_to_sheet(excelData)

    // Настраиваем ширину колонок
    const columnWidths = [
      { wch: 15 }, // Порядковый номер
      { wch: 25 }, // ФИО студента
      { wch: 12 }, // Пол
      { wch: 15 }, // Группа
      { wch: 8 }, // Курс
      { wch: 20 }, // Нуждается в соц. защите
      { wch: 20 }, // Время подачи заявки
      { wch: 10 }, // ДПС
      { wch: 15 }, // Регион
      { wch: 15 }, // Статус
    ]
    worksheet['!cols'] = columnWidths

    // Добавляем лист в книгу
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Все заявки')

    // Создаем лист с информацией
    const infoData = [
      { Параметр: 'Всего записей', Значение: applications.length },
      { Параметр: 'Лимит выборки', Значение: 'Все записи' },
      { Параметр: 'Дата экспорта', Значение: new Date().toLocaleString('ru-RU') },
      { Параметр: 'Описание', Значение: 'Экспорт всех заявок на заселение' },
    ]

    const infoWorksheet = XLSX.utils.json_to_sheet(infoData)
    infoWorksheet['!cols'] = [{ wch: 25 }, { wch: 50 }]
    XLSX.utils.book_append_sheet(workbook, infoWorksheet, 'Информация')

    // Генерируем имя файла
    const fileName = `all_applications_${new Date().toISOString().slice(0, 10)}.xlsx`

    // Сохраняем файл
    XLSX.writeFile(workbook, fileName)

    console.log(`Экспорт всех заявок в Excel завершен: ${fileName}`)
  } catch (error) {
    console.error('Ошибка экспорта всех заявок в Excel:', error)
  }
}

// Загрузка всех данных при монтировании
onMounted(async () => {
  isLoading.value = true
  try {
    await Promise.all([
      loadApplicationsStats(),
      loadDormitoriesData(),
      loadGroupsStats(),
      loadUsersStats(),
      loadRelocationsStats(),
      // loadOfficeStats(), // временно отключено
      loadRecentApplications(),
    ])
  } catch (error) {
    console.error('Ошибка загрузки данных панели администратора:', error)
  } finally {
    isLoading.value = false
  }
})
</script>
