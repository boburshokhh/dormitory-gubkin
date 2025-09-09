<template>
  <div class="p-3 sm:p-4 md:p-6">
    <div class="mb-3 sm:mb-4">
      <h1 class="text-xl sm:text-2xl font-bold">Управление пользователями</h1>
      <p class="text-xs sm:text-sm text-gray-600 mt-1">Всего пользователей: {{ totalUsers }}</p>
    </div>

    <div class="bg-white shadow-md rounded-lg overflow-hidden">
      <div class="px-3 sm:px-4 py-3">
        <!-- Фильтры -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 mb-3">
          <!-- Поиск по ФИО -->
          <div class="relative">
            <input
              type="text"
              v-model="searchQuery"
              placeholder="Поиск по ФИО или email..."
              class="w-full pl-8 pr-3 py-1.5 sm:py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
            />
            <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
              <svg
                class="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fill-rule="evenodd"
                  d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </div>
          </div>

          <!-- Фильтр по роли -->
          <select
            v-model="filterRole"
            class="w-full border rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
          >
            <option value="">Все роли</option>
            <option value="student">Студенты</option>
            <option value="supervisor">Коменданты</option>
            <option value="admin">Администраторы</option>
            <option value="super_admin">Супер админы</option>
          </select>

          <!-- Фильтр по нарушениям -->
          <select
            v-model="filterViolator"
            class="w-full border rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
          >
            <option value="">Все пользователи</option>
            <option value="true">Только нарушители</option>
            <option value="false">Без нарушений</option>
          </select>
        </div>

        <!-- Кнопки управления -->
        <div class="flex flex-wrap gap-2 justify-between items-center">
          <div class="flex gap-2">
            <button
              @click="loadUsers"
              class="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs sm:text-sm"
            >
              Обновить
            </button>
            <button
              @click="resetFilters"
              class="px-3 py-1.5 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-xs sm:text-sm"
            >
              Сбросить
            </button>
          </div>
          <div class="text-xs sm:text-sm text-gray-500">Показано: {{ users.length }}</div>
        </div>
      </div>

      <!-- Индикатор загрузки -->
      <div v-if="isLoading" class="text-center py-6">
        <div class="inline-flex items-center">
          <svg
            class="animate-spin h-4 w-4 sm:h-5 sm:w-5 mr-2 text-blue-600"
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
          <span class="text-xs sm:text-sm">Загрузка...</span>
        </div>
      </div>

      <!-- Ошибка -->
      <div v-else-if="error" class="text-center py-6">
        <div class="text-xs sm:text-sm text-red-500 mb-3">{{ error }}</div>
        <button
          @click="loadUsers"
          class="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs sm:text-sm"
        >
          Попробовать снова
        </button>
      </div>

      <!-- Таблица для десктопа -->
      <div v-else class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200 hidden md:table">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
              <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">ФИО</th>
              <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Роль</th>
              <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                Группа
              </th>
              <th class="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                Статус
              </th>
              <th class="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase">
                Нарушения
              </th>
              <th class="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase">
                Действия
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr
              v-for="user in paginatedUsers"
              :key="user.id"
              :class="{ 'bg-yellow-50': user.isViolator }"
            >
              <td class="px-4 py-2 text-xs sm:text-sm text-gray-500">{{ user.id }}</td>
              <td class="px-4 py-2">
                <div class="text-xs sm:text-sm font-medium text-gray-900">
                  {{ user.lastName }} {{ user.firstName }}
                </div>
              </td>
              <td class="px-4 py-2 text-xs sm:text-sm text-gray-500">{{ user.email }}</td>
              <td class="px-4 py-2">
                <span class="px-2 py-0.5 text-xs rounded-full" :class="getRoleClass(user.role)">
                  {{ getRoleText(user.role) }}
                </span>
              </td>
              <td class="px-4 py-2 text-xs sm:text-sm text-gray-500">
                {{ (user.group && user.group.name) || user.groupName || '—' }}
              </td>
              <td class="px-4 py-2">
                <span
                  class="px-2 py-0.5 text-xs rounded-full"
                  :class="
                    user.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  "
                >
                  {{ user.isActive ? 'Активен' : 'Неактивен' }}
                </span>
              </td>
              <td class="px-4 py-2 text-center">
                <span
                  v-if="user.isViolator"
                  class="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-red-100 text-red-800 rounded-full"
                >
                  <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fill-rule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Нарушитель
                </span>
              </td>
              <td class="px-4 py-2 text-center">
                <div class="flex items-center justify-center gap-2">
                  <!-- Кнопка изменения роли (только для супер админа) -->
                  <button
                    v-if="auth.user?.role === 'super_admin'"
                    @click="onChangeRoleClick(user)"
                    class="px-2 py-1 rounded text-xs font-medium transition-colors border border-blue-600 text-blue-700 hover:bg-blue-50"
                    title="Изменить роль"
                  >
                    <span class="inline-flex items-center gap-1">
                      <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"
                        />
                      </svg>
                      Роль
                    </span>
                  </button>

                  <!-- Кнопка управления нарушениями -->
                  <button
                    v-if="isAdmin && user.role === 'student'"
                    @click="onViolatorClick(user)"
                    :class="[
                      'px-2 py-1 rounded text-xs font-medium transition-colors border',
                      user.isViolator
                        ? 'border-green-600 text-green-700 hover:bg-green-50'
                        : 'border-red-600 text-red-700 hover:bg-red-50',
                    ]"
                    :aria-label="
                      user.isViolator ? 'Снять отметку нарушителя' : 'Отметить как нарушителя'
                    "
                  >
                    <span class="inline-flex items-center gap-1">
                      <svg
                        v-if="!user.isViolator"
                        class="w-3.5 h-3.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                          clip-rule="evenodd"
                        />
                      </svg>
                      <svg v-else class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fill-rule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293A1 1 0 006.293 10.707l2 2a1 1 0 001.414 0l4-4z"
                          clip-rule="evenodd"
                        />
                      </svg>
                      {{ user.isViolator ? 'Снять отметку' : 'Отметить как нарушителя' }}
                    </span>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Мобильный вид: карточки -->
        <div class="md:hidden space-y-2 p-2">
          <div
            v-for="user in paginatedUsers"
            :key="user.id"
            class="border rounded-lg p-3"
            :class="{ 'bg-yellow-50 border-yellow-300': user.isViolator }"
          >
            <div class="flex justify-between items-start mb-2">
              <div>
                <div class="font-medium text-sm text-gray-900">
                  {{ user.lastName }} {{ user.firstName }}
                </div>
                <div class="text-xs text-gray-500">{{ user.email }}</div>
              </div>
              <span class="px-2 py-0.5 text-xs rounded-full" :class="getRoleClass(user.role)">
                {{ getRoleText(user.role) }}
              </span>
            </div>

            <div class="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-2">
              <div><span class="text-gray-400">ID:</span> {{ user.id }}</div>
              <div>
                <span class="text-gray-400">Группа:</span>
                {{ (user.group && user.group.name) || user.groupName || '—' }}
              </div>
              <div>
                <span class="text-gray-400">Статус:</span>
                <span :class="user.isActive ? 'text-green-600' : 'text-gray-600'">
                  {{ user.isActive ? 'Активен' : 'Неактивен' }}
                </span>
              </div>
              <div v-if="user.isViolator">
                <span
                  class="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-red-100 text-red-800 rounded-full"
                >
                  <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fill-rule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  Нарушитель
                </span>
              </div>
            </div>

            <div class="flex justify-end gap-2">
              <!-- Кнопка изменения роли (только для супер админа) -->
              <button
                v-if="auth.user?.role === 'super_admin'"
                @click="onChangeRoleClick(user)"
                class="px-3 py-1 rounded text-xs font-medium transition-colors border border-blue-600 text-blue-700 hover:bg-blue-50"
              >
                Изменить роль
              </button>

              <!-- Кнопка управления нарушениями -->
              <button
                v-if="isAdmin && user.role === 'student'"
                @click="onViolatorClick(user)"
                :class="[
                  'px-3 py-1 rounded text-xs font-medium transition-colors border',
                  user.isViolator
                    ? 'border-green-600 text-green-700 hover:bg-green-50'
                    : 'border-red-600 text-red-700 hover:bg-red-50',
                ]"
              >
                {{ user.isViolator ? 'Снять отметку' : 'Отметить как нарушителя' }}
              </button>
            </div>
          </div>
        </div>

        <!-- Пагинация -->
        <div v-if="totalPages > 1" class="px-3 py-3 border-t border-gray-200">
          <div class="flex items-center justify-between">
            <p class="text-xs sm:text-sm text-gray-700">
              Показано {{ startIndex }}-{{ endIndex }} из {{ totalUsers }}
            </p>
            <nav class="flex gap-1">
              <button
                @click="currentPage = 1"
                :disabled="currentPage === 1"
                class="px-2 py-1 text-xs sm:text-sm border rounded disabled:opacity-50"
              >
                «
              </button>
              <button
                @click="currentPage--"
                :disabled="currentPage === 1"
                class="px-2 py-1 text-xs sm:text-sm border rounded disabled:opacity-50"
              >
                ‹
              </button>
              <span class="px-2 py-1 text-xs sm:text-sm">
                {{ currentPage }} / {{ totalPages }}
              </span>
              <button
                @click="currentPage++"
                :disabled="currentPage === totalPages"
                class="px-2 py-1 text-xs sm:text-sm border rounded disabled:opacity-50"
              >
                ›
              </button>
              <button
                @click="currentPage = totalPages"
                :disabled="currentPage === totalPages"
                class="px-2 py-1 text-xs sm:text-sm border rounded disabled:opacity-50"
              >
                »
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Модалка отметки нарушителя -->
  <ViolationConfirmModal
    :show="showViolatorModal"
    :loading="violatorLoading"
    @close="showViolatorModal = false"
    @confirm="handleViolatorConfirm"
  />

  <!-- Модалка изменения роли -->
  <ChangeRoleModal
    :show="showRoleModal"
    :user="roleTarget"
    :loading="roleLoading"
    @close="showRoleModal = false"
    @confirm="handleRoleChange"
  />

  <!-- Простые тосты -->
  <div v-if="toast.show" class="fixed bottom-4 right-4 z-[9999]">
    <div
      :class="[
        'px-4 py-2 rounded-lg shadow-lg text-sm',
        toast.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white',
      ]"
    >
      {{ toast.text }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { usersService } from '@/services/usersService'
import { useAuthStore } from '@/stores/modules/auth'
import ViolationConfirmModal from '@/components/admin/ViolationConfirmModal.vue'
import ChangeRoleModal from '@/components/admin/ChangeRoleModal.vue'

const users = ref([])
const showViolatorModal = ref(false)
const violatorTarget = ref(null)
const violatorLoading = ref(false)
const showRoleModal = ref(false)
const roleTarget = ref(null)
const roleLoading = ref(false)
const isLoading = ref(false)
const error = ref('')
const searchQuery = ref('')
const filterRole = ref('')
const filterViolator = ref('')
const currentPage = ref(1)
const itemsPerPage = 20

// Фильтрация пользователей (теперь обрабатывается на сервере)
const filteredUsers = computed(() => users.value)

// Пагинация
const totalUsers = ref(0)
const totalPages = ref(1)
const startIndex = computed(() => (currentPage.value - 1) * itemsPerPage + 1)
const endIndex = computed(() => Math.min(currentPage.value * itemsPerPage, totalUsers.value))

const paginatedUsers = computed(() => users.value)
const auth = useAuthStore()
const isAdmin = computed(() => auth.isAdmin)

// Загрузка пользователей
const loadUsers = async () => {
  isLoading.value = true
  error.value = ''

  try {
    const params = {
      page: currentPage.value,
      limit: itemsPerPage,
      search: searchQuery.value || undefined,
      role: filterRole.value || undefined,
      is_violator: filterViolator.value || undefined,
    }

    const response = await usersService.getUsers(params)
    users.value = response.users || []

    // Обновляем пагинацию из ответа сервера
    if (response.pagination) {
      totalUsers.value = response.pagination.total || 0
      totalPages.value = response.pagination.totalPages || 1
    }
  } catch (err) {
    console.error('Ошибка загрузки пользователей:', err)
    error.value = 'Не удалось загрузить список пользователей'
  } finally {
    isLoading.value = false
  }
}

// Переключение статуса нарушителя
const onViolatorClick = (user) => {
  if (user.isViolator) {
    // Снятие без причины: короткое подтверждение через prompt/confirm
    const confirmed = confirm('Снять отметку? Действие будет зафиксировано в журнале.')
    if (!confirmed) return
    performViolatorUpdate(user, false, {
      reason: 'Снятие отметки администратором',
      notifyEmail: false,
    })
  } else {
    violatorTarget.value = user
    showViolatorModal.value = true
  }
}

const performViolatorUpdate = async (user, newStatus, { reason, notifyEmail }) => {
  const index = users.value.findIndex((u) => u.id === user.id)
  const prev = index !== -1 ? users.value[index].isViolator : null
  // Optimistic UI
  if (index !== -1) users.value[index].isViolator = newStatus
  try {
    violatorLoading.value = true
    await usersService.updateViolatorStatus(user.id, newStatus, { reason, notifyEmail })
    showToast(
      newStatus ? 'Пользователь отмечен как нарушитель.' : 'Метка нарушителя снята.',
      'success',
    )
  } catch (err) {
    console.error('Ошибка обновления статуса нарушителя:', err)
    // rollback
    if (index !== -1) users.value[index].isViolator = prev
    // простой тост на базе alert-подобного блока
    showToast('Не удалось обновить статус нарушителя', 'error')
  } finally {
    violatorLoading.value = false
    showViolatorModal.value = false
    violatorTarget.value = null
  }
}

const handleViolatorConfirm = ({ reason, notifyEmail }) => {
  if (!violatorTarget.value) return
  performViolatorUpdate(violatorTarget.value, true, { reason, notifyEmail })
}

// Изменение роли пользователя
const onChangeRoleClick = (user) => {
  roleTarget.value = user
  showRoleModal.value = true
}

const handleRoleChange = async ({ userId, newRole, reason, dormitoryId }) => {
  const userIndex = users.value.findIndex((u) => u.id === userId)
  const previousRole = userIndex !== -1 ? users.value[userIndex].role : null

  // Optimistic UI update
  if (userIndex !== -1) {
    users.value[userIndex].role = newRole
  }

  try {
    roleLoading.value = true
    await usersService.updateUserRole(userId, newRole, { reason, dormitoryId })
    showToast('Роль пользователя успешно изменена', 'success')
  } catch (err) {
    console.error('Ошибка изменения роли:', err)
    // Rollback on error
    if (userIndex !== -1 && previousRole) {
      users.value[userIndex].role = previousRole
    }
    showToast('Не удалось изменить роль пользователя', 'error')
  } finally {
    roleLoading.value = false
    showRoleModal.value = false
    roleTarget.value = null
  }
}

// Вспомогательные функции
const getRoleText = (role) => {
  const roles = {
    student: 'Студент',
    supervisor: 'Комендант',
    admin: 'Админ',
    super_admin: 'Супер админ',
  }
  return roles[role] || role
}

const getRoleClass = (role) => {
  const classes = {
    student: 'bg-blue-100 text-blue-800',
    supervisor: 'bg-green-100 text-green-800',
    admin: 'bg-purple-100 text-purple-800',
    super_admin: 'bg-red-100 text-red-800',
  }
  return classes[role] || 'bg-gray-100 text-gray-800'
}

const resetFilters = () => {
  searchQuery.value = ''
  filterRole.value = ''
  filterViolator.value = ''
  currentPage.value = 1
}

// Сброс страницы при изменении фильтров
watch([searchQuery, filterRole, filterViolator], () => {
  currentPage.value = 1
  loadUsers()
})

// Загрузка при смене страницы
watch(currentPage, () => {
  loadUsers()
})

onMounted(() => {
  loadUsers()
})

// простой локальный тост (без внешней библиотеки)
const toast = ref({ show: false, text: '', type: 'success' })
const showToast = (text, type = 'success') => {
  toast.value = { show: true, text, type }
  setTimeout(() => (toast.value.show = false), 2000)
}
</script>
