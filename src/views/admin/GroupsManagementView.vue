<template>
  <div class="groups-management p-4 m-4">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Управление группами</h1>
        <p class="text-gray-600 mt-1">Создание, редактирование и управление учебными группами</p>
      </div>
      <button
        @click="showCreateModal = true"
        class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
      >
        + Добавить группу
      </button>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6" v-if="stats">
      <div class="bg-white rounded-lg shadow p-6">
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
            <p class="text-sm font-medium text-gray-600">Всего групп</p>
            <p class="text-2xl font-bold text-gray-900">{{ stats.summary.totalGroups }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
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
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Активных групп</p>
            <p class="text-2xl font-bold text-gray-900">{{ stats.summary.activeGroups }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center">
          <div class="p-2 bg-purple-100 rounded-lg">
            <svg
              class="w-6 h-6 text-purple-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
              />
            </svg>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Всего студентов</p>
            <p class="text-2xl font-bold text-gray-900">{{ stats.summary.totalStudents }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center">
          <div class="p-2 bg-orange-100 rounded-lg">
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
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Средний размер</p>
            <p class="text-2xl font-bold text-gray-900">
              {{ Math.round(stats.summary.avgStudentsPerGroup) }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-lg shadow p-6 mb-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Поиск</label>
          <input
            v-model="searchTerm"
            type="text"
            placeholder="Название группы, факультет..."
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Курс</label>
          <select
            v-model="filters.course"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option :value="null">Все курсы</option>
            <option v-for="course in [1, 2, 3, 4, 5]" :key="course" :value="course">
              {{ course }} курс
            </option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Статус</label>
          <select
            v-model="filters.activeOnly"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option :value="true">Только активные</option>
            <option :value="false">Все группы</option>
          </select>
        </div>

        <div class="flex items-end">
          <button
            @click="clearFilters"
            class="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            Очистить фильтры
          </button>
        </div>
      </div>
    </div>

    <!-- Groups Table -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Группа
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Курс
              </th>

              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Студентов
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Статус
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Создана
              </th>
              <th
                class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Действия
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-if="loading" class="animate-pulse">
              <td colspan="6" class="px-6 py-4 text-center text-gray-500">Загрузка групп...</td>
            </tr>
            <tr v-else-if="!filteredGroups.length">
              <td colspan="6" class="px-6 py-4 text-center text-gray-500">Группы не найдены</td>
            </tr>
            <tr v-else v-for="group in filteredGroups" :key="group.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div>
                    <div class="text-sm font-medium text-gray-900">
                      {{ group.name }}
                    </div>
                    <div class="text-sm text-gray-500" v-if="group.speciality">
                      {{ group.speciality }}
                    </div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                >
                  {{ group.course }} курс
                </span>
              </td>

              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">{{ group.studentCount || 0 }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  :class="[
                    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                    group.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800',
                  ]"
                >
                  {{ group.isActive ? 'Активна' : 'Неактивна' }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ formatDate(group.createdAt) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div class="flex items-center justify-end space-x-2">
                  <button
                    @click="viewGroup(group)"
                    class="text-blue-600 hover:text-blue-900"
                    title="Просмотр"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </button>
                  <button
                    @click="editGroup(group)"
                    class="text-indigo-600 hover:text-indigo-900"
                    title="Редактировать"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    </svg>
                  </button>
                  <button
                    v-if="group.isActive"
                    @click="deactivateGroup(group)"
                    class="text-orange-600 hover:text-orange-900"
                    title="Деактивировать"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18.364 5.636M5.636 18.364l12.728-12.728"
                      />
                    </svg>
                  </button>
                  <button
                    v-else
                    @click="activateGroup(group)"
                    class="text-green-600 hover:text-green-900"
                    title="Активировать"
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
                  <button
                    v-if="authStore.user?.role === 'super_admin'"
                    @click="deleteGroup(group)"
                    class="text-red-600 hover:text-red-900"
                    title="Удалить"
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
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Create/Edit Modal -->
    <GroupFormModal
      v-if="showCreateModal || showEditModal"
      :group="editingGroup"
      :is-editing="showEditModal"
      @close="closeModal"
      @save="handleSave"
    />

    <!-- View Modal -->
    <GroupViewModal
      v-if="showViewModal"
      :group="viewingGroup"
      @close="showViewModal = false"
      @edit="editGroup"
    />

    <!-- Error notification -->
    <AppNotification v-if="error" type="error" :message="error" @close="clearError" />
  </div>
</template>

<script>
import { computed, onMounted, ref, watch } from 'vue'
import { useGroupsStore } from '@/stores/modules/groups'
import { useAuthStore } from '@/stores/modules/auth'
import AppNotification from '@/components/common/AppNotification.vue'
import GroupFormModal from '@/components/admin/GroupFormModal.vue'
import GroupViewModal from '@/components/admin/GroupViewModal.vue'

export default {
  name: 'GroupsManagementView',
  components: {
    AppNotification,
    GroupFormModal,
    GroupViewModal,
  },
  setup() {
    const groupsStore = useGroupsStore()
    const authStore = useAuthStore()

    // Reactive data
    const searchTerm = ref('')
    const showCreateModal = ref(false)
    const showEditModal = ref(false)
    const showViewModal = ref(false)
    const editingGroup = ref(null)
    const viewingGroup = ref(null)

    // Computed
    const groups = computed(() => groupsStore.groups)
    const loading = computed(() => groupsStore.loading)
    const error = computed(() => groupsStore.error)
    const stats = computed(() => groupsStore.stats)
    const filters = computed(() => groupsStore.filters)

    const filteredGroups = computed(() => {
      let filtered = groupsStore.getFilteredGroups

      if (searchTerm.value) {
        const term = searchTerm.value.toLowerCase()
        filtered = filtered.filter(
          (group) =>
            group.name.toLowerCase().includes(term) ||
            group.faculty.toLowerCase().includes(term) ||
            (group.speciality && group.speciality.toLowerCase().includes(term)),
        )
      }

      return filtered
    })

    // Methods
    const loadData = async () => {
      await Promise.all([groupsStore.loadGroups(), groupsStore.loadStats()])
    }

    const clearFilters = () => {
      groupsStore.clearFilters()
      searchTerm.value = ''
    }

    const closeModal = () => {
      showCreateModal.value = false
      showEditModal.value = false
      showViewModal.value = false
      editingGroup.value = null
      viewingGroup.value = null
    }

    const viewGroup = async (group) => {
      const detailedGroup = await groupsStore.loadGroup(group.id)
      if (detailedGroup) {
        viewingGroup.value = detailedGroup
        showViewModal.value = true
      }
    }

    const editGroup = (group) => {
      editingGroup.value = { ...group }
      showEditModal.value = true
      showViewModal.value = false
    }

    const handleSave = async (groupData) => {
      let success = false

      if (showEditModal.value) {
        success = await groupsStore.updateGroup(editingGroup.value.id, groupData)
      } else {
        success = await groupsStore.createGroup(groupData)
      }

      if (success) {
        closeModal()
        await loadData() // Перезагружаем данные для обновления статистики
      }
    }

    const activateGroup = async (group) => {
      const success = await groupsStore.activateGroup(group.id)
      if (success) {
        await loadData()
      }
    }

    const deactivateGroup = async (group) => {
      if (confirm(`Вы уверены, что хотите деактивировать группу "${group.name}"?`)) {
        const success = await groupsStore.deactivateGroup(group.id)
        if (success) {
          await loadData()
        }
      }
    }

    const deleteGroup = async (group) => {
      if (
        confirm(
          `Вы уверены, что хотите удалить группу "${group.name}"? Это действие нельзя отменить.`,
        )
      ) {
        const success = await groupsStore.deleteGroup(group.id)
        if (success) {
          await loadData()
        }
      }
    }

    const clearError = () => {
      groupsStore.clearError()
    }

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString('ru-RU')
    }

    // Watchers
    watch(
      () => filters.value,
      () => {
        groupsStore.loadGroups()
      },
      { deep: true },
    )

    // Lifecycle
    onMounted(() => {
      loadData()
    })

    return {
      // Stores
      authStore,

      // Data
      searchTerm,
      showCreateModal,
      showEditModal,
      showViewModal,
      editingGroup,
      viewingGroup,

      // Computed
      groups,
      loading,
      error,
      stats,
      filters,
      filteredGroups,

      // Methods
      loadData,
      clearFilters,
      closeModal,
      viewGroup,
      editGroup,
      handleSave,
      activateGroup,
      deactivateGroup,
      deleteGroup,
      clearError,
      formatDate,
    }
  },
}
</script>
