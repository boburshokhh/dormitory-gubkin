import { defineStore } from 'pinia'
import { groupsAPI, handleApiError } from '@/services/api'

export const useGroupsStore = defineStore('groups', {
  state: () => ({
    groups: [],
    selectedGroup: null,
    loading: false,
    error: null,
    stats: null,
    filters: {
      course: null,
      faculty: null,
      activeOnly: true,
    },
  }),

  getters: {
    // Получить группу по ID
    getGroupById: (state) => (id) => {
      return state.groups.find((g) => g.id === id)
    },

    // Получить группы по курсу
    getGroupsByCourse: (state) => (course) => {
      return state.groups.filter((g) => g.course === course)
    },

    // Получить группы по факультету
    getGroupsByFaculty: (state) => (faculty) => {
      return state.groups.filter((g) => g.faculty.toLowerCase().includes(faculty.toLowerCase()))
    },

    // Получить только активные группы
    getActiveGroups: (state) => {
      return state.groups.filter((g) => g.isActive)
    },

    // Получить группы для селекта (только активные с сокращенными данными)
    getGroupsForSelect: (state) => {
      return state.groups
        .filter((g) => g.isActive)
        .map((g) => ({
          value: g.id,
          label: g.name,
          course: g.course,
          faculty: g.faculty,
        }))
        .sort((a, b) => {
          // Сортируем по курсу, затем по названию
          if (a.course !== b.course) {
            return a.course - b.course
          }
          return a.label.localeCompare(b.label)
        })
    },

    // Статистика по курсам
    getStatsByCourse: (state) => {
      if (!state.groups.length) return []

      const courseStats = {}
      state.groups.forEach((group) => {
        if (!courseStats[group.course]) {
          courseStats[group.course] = {
            course: group.course,
            groupCount: 0,
            studentCount: 0,
          }
        }
        courseStats[group.course].groupCount++
        courseStats[group.course].studentCount += group.studentCount || 0
      })

      return Object.values(courseStats).sort((a, b) => a.course - b.course)
    },

    // Статистика по факультетам
    getStatsByFaculty: (state) => {
      if (!state.groups.length) return []

      const facultyStats = {}
      state.groups.forEach((group) => {
        if (!facultyStats[group.faculty]) {
          facultyStats[group.faculty] = {
            faculty: group.faculty,
            groupCount: 0,
            studentCount: 0,
          }
        }
        facultyStats[group.faculty].groupCount++
        facultyStats[group.faculty].studentCount += group.studentCount || 0
      })

      return Object.values(facultyStats).sort((a, b) => b.studentCount - a.studentCount)
    },

    // Отфильтрованные группы
    getFilteredGroups: (state) => {
      let filtered = [...state.groups]

      if (state.filters.activeOnly) {
        filtered = filtered.filter((g) => g.isActive)
      }

      if (state.filters.course) {
        filtered = filtered.filter((g) => g.course === state.filters.course)
      }

      if (state.filters.faculty) {
        filtered = filtered.filter((g) =>
          g.faculty.toLowerCase().includes(state.filters.faculty.toLowerCase()),
        )
      }

      return filtered.sort((a, b) => {
        // Сортируем по курсу, затем по названию
        if (a.course !== b.course) {
          return a.course - b.course
        }
        return a.name.localeCompare(b.name)
      })
    },
  },

  actions: {
    // Загрузить все группы
    async loadGroups(params = {}) {
      try {
        this.loading = true
        this.error = null

        const mergedParams = {
          ...params,
          active_only: this.filters.activeOnly ? 'true' : 'false',
        }

        if (this.filters.course) {
          mergedParams.course = this.filters.course
        }

        if (this.filters.faculty) {
          mergedParams.faculty = this.filters.faculty
        }

        const response = await groupsAPI.getGroups(mergedParams)
        this.groups = response.groups

        return true
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка загрузки групп:', error)
        return false
      } finally {
        this.loading = false
      }
    },

    // Загрузить группу с детальной информацией
    async loadGroup(id) {
      try {
        this.loading = true
        this.error = null

        const response = await groupsAPI.getGroup(id)
        this.selectedGroup = response.group

        // Обновляем группу в списке, если она там есть
        const index = this.groups.findIndex((g) => g.id === id)
        if (index !== -1) {
          this.groups[index] = { ...response.group }
        }

        return response.group
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка загрузки группы:', error)
        return null
      } finally {
        this.loading = false
      }
    },

    // Создать новую группу
    async createGroup(groupData) {
      try {
        this.loading = true
        this.error = null

        const response = await groupsAPI.createGroup(groupData)

        // Добавляем новую группу в список
        this.groups.push(response.group)

        return response.group
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка создания группы:', error)
        return null
      } finally {
        this.loading = false
      }
    },

    // Обновить группу
    async updateGroup(id, groupData) {
      try {
        this.loading = true
        this.error = null

        const response = await groupsAPI.updateGroup(id, groupData)

        // Обновляем группу в списке
        const index = this.groups.findIndex((g) => g.id === id)
        if (index !== -1) {
          this.groups[index] = response.group
        }

        // Обновляем выбранную группу, если это она
        if (this.selectedGroup && this.selectedGroup.id === id) {
          this.selectedGroup = response.group
        }

        return response.group
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка обновления группы:', error)
        return null
      } finally {
        this.loading = false
      }
    },

    // Удалить группу
    async deleteGroup(id) {
      try {
        this.loading = true
        this.error = null

        await groupsAPI.deleteGroup(id)

        // Удаляем группу из списка
        this.groups = this.groups.filter((g) => g.id !== id)

        // Очищаем выбранную группу, если это она
        if (this.selectedGroup && this.selectedGroup.id === id) {
          this.selectedGroup = null
        }

        return true
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка удаления группы:', error)
        return false
      } finally {
        this.loading = false
      }
    },

    // Активировать группу
    async activateGroup(id) {
      try {
        this.loading = true
        this.error = null

        await groupsAPI.activateGroup(id)

        // Обновляем статус в списке
        const index = this.groups.findIndex((g) => g.id === id)
        if (index !== -1) {
          this.groups[index].isActive = true
        }

        // Обновляем выбранную группу, если это она
        if (this.selectedGroup && this.selectedGroup.id === id) {
          this.selectedGroup.isActive = true
        }

        return true
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка активации группы:', error)
        return false
      } finally {
        this.loading = false
      }
    },

    // Деактивировать группу
    async deactivateGroup(id) {
      try {
        this.loading = true
        this.error = null

        await groupsAPI.deactivateGroup(id)

        // Обновляем статус в списке
        const index = this.groups.findIndex((g) => g.id === id)
        if (index !== -1) {
          this.groups[index].isActive = false
        }

        // Обновляем выбранную группу, если это она
        if (this.selectedGroup && this.selectedGroup.id === id) {
          this.selectedGroup.isActive = false
        }

        return true
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка деактивации группы:', error)
        return false
      } finally {
        this.loading = false
      }
    },

    // Загрузить статистику
    async loadStats() {
      try {
        this.loading = true
        this.error = null

        const response = await groupsAPI.getGroupsStats()
        this.stats = response

        return response
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка загрузки статистики групп:', error)
        return null
      } finally {
        this.loading = false
      }
    },

    // Установить фильтры
    setFilters(filters) {
      this.filters = { ...this.filters, ...filters }
    },

    // Очистить фильтры
    clearFilters() {
      this.filters = {
        course: null,
        faculty: null,
        activeOnly: true,
      }
    },

    // Выбрать группу
    selectGroup(group) {
      this.selectedGroup = group
      this.error = null
    },

    // Очистить выбранную группу
    clearSelectedGroup() {
      this.selectedGroup = null
    },

    // Очистить ошибку
    clearError() {
      this.error = null
    },

    // Валидация данных группы
    validateGroupData(groupData) {
      const errors = []

      if (!groupData.name || groupData.name.trim().length === 0) {
        errors.push('Название группы обязательно')
      }

      if (!groupData.course || groupData.course < 1 || groupData.course > 5) {
        errors.push('Курс должен быть от 1 до 5')
      }

      if (!groupData.faculty || groupData.faculty.trim().length === 0) {
        errors.push('Факультет обязателен')
      }

      return errors
    },

    // Быстрый поиск групп
    async searchGroups(searchTerm) {
      if (!searchTerm || searchTerm.trim().length === 0) {
        return this.getFilteredGroups
      }

      const term = searchTerm.toLowerCase().trim()
      return this.groups.filter(
        (group) =>
          group.name.toLowerCase().includes(term) ||
          group.faculty.toLowerCase().includes(term) ||
          (group.speciality && group.speciality.toLowerCase().includes(term)),
      )
    },

    // Обновить количество студентов в группе (вызывается при изменении группы у студента)
    updateGroupStudentCount(groupId, newCount) {
      const index = this.groups.findIndex((g) => g.id === groupId)
      if (index !== -1) {
        this.groups[index].studentCount = newCount
      }

      if (this.selectedGroup && this.selectedGroup.id === groupId) {
        this.selectedGroup.studentCount = newCount
      }
    },
  },
})
