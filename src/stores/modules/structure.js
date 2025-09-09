import { defineStore } from 'pinia'
import { structureAPI, roomsAPI, handleApiError } from '@/services/api'

export const useStructureStore = defineStore('structure', {
  state: () => ({
    dormitories: [],
    selectedDormitory: null,
    loading: false,
    error: null,
    // Управление койками
    students: [],
    loadingStudents: false,
    loadingBedAction: false,
  }),

  getters: {
    // Получить общежитие по ID
    getDormitoryById: (state) => (id) => {
      return state.dormitories.find((d) => d.id === id)
    },

    // Получить все этажи выбранного общежития
    getFloors: (state) => {
      return state.selectedDormitory?.floors || []
    },

    // Получить этаж по номеру
    getFloorByNumber: (state) => (floorNumber) => {
      return state.selectedDormitory?.floors.find((f) => f.number === floorNumber)
    },

    // Статистика по общежитию
    getDormitoryStats: (state) => (dormitoryId) => {
      const dormitory = state.dormitories.find((d) => d.id === dormitoryId)
      if (!dormitory) return null

      return (
        dormitory.stats || {
          totalFloors: 0,
          totalRooms: 0,
          totalBeds: 0,
          occupiedBeds: 0,
          availableBeds: 0,
          occupancyRate: 0,
        }
      )
    },

    // Получить доступных студентов (без назначенной койки)
    getAvailableStudents: (state) => {
      return state.students.filter((student) => !student.currentBed)
    },

    // Найти студента по ID
    getStudentById: (state) => (studentId) => {
      return state.students.find((student) => student.id === studentId)
    },
  },

  actions: {
    // Загрузить все общежития
    async loadDormitories() {
      try {
        this.loading = true
        this.error = null
        const response = await structureAPI.getDormitories()
        this.dormitories = response.dormitories
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка загрузки общежитий:', error)
      } finally {
        this.loading = false
      }
    },

    // Загрузить полную структуру общежития
    async loadDormitoryStructure(dormitoryId) {
      try {
        this.loading = true
        this.error = null
        const dormitory = await structureAPI.getDormitory(dormitoryId)

        // Обновляем общежитие в списке
        const index = this.dormitories.findIndex((d) => d.id === dormitoryId)
        if (index !== -1) {
          this.dormitories[index] = dormitory
        }

        this.selectedDormitory = dormitory
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка загрузки структуры общежития:', error)
      } finally {
        this.loading = false
      }
    },

    // Выбрать общежитие
    async selectDormitory(dormitoryId) {
      this.selectedDormitory = this.getDormitoryById(dormitoryId)
      if (this.selectedDormitory && !this.selectedDormitory.floors) {
        await this.loadDormitoryStructure(dormitoryId)
      }
      this.error = null
    },

    // Добавить этаж
    async addFloor(dormitoryId, floorNumber, description = '') {
      try {
        this.loading = true
        this.error = null

        const response = await structureAPI.addFloor(dormitoryId, {
          floorNumber,
          description,
        })

        // Обновляем локальное состояние
        if (this.selectedDormitory && this.selectedDormitory.id === dormitoryId) {
          this.selectedDormitory.floors.push({
            id: response.id,
            number: response.number,
            description: response.description,
            rooms: this.selectedDormitory.type === 1 ? [] : undefined,
            blocks: this.selectedDormitory.type === 2 ? [] : undefined,
            createdAt: response.createdAt,
          })
          this.selectedDormitory.floors.sort((a, b) => a.number - b.number)
        }

        return true
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка добавления этажа:', error)
        return false
      } finally {
        this.loading = false
      }
    },

    // Добавить комнату (для DPS 1)
    async addRoomToFloor(floorId, roomNumber, description = '') {
      try {
        this.loading = true
        this.error = null

        const response = await structureAPI.addRoom(floorId, {
          roomNumber,
          description,
        })

        // Обновляем локальное состояние
        if (this.selectedDormitory) {
          const floor = this.selectedDormitory.floors.find((f) => f.id === floorId)
          if (floor && floor.rooms) {
            floor.rooms.push(response)
            floor.rooms.sort((a, b) => a.number - b.number)
          }
        }

        return true
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка добавления комнаты:', error)
        return false
      } finally {
        this.loading = false
      }
    },

    // Добавить блок (для DPS 2)
    async addBlockToFloor(floorId, blockNumber, roomCount, description = '') {
      try {
        this.loading = true
        this.error = null

        const response = await structureAPI.addBlock(floorId, {
          blockNumber,
          roomCount,
          description,
        })

        // Обновляем локальное состояние
        if (this.selectedDormitory) {
          const floor = this.selectedDormitory.floors.find((f) => f.id === floorId)
          if (floor && floor.blocks) {
            floor.blocks.push(response)
            floor.blocks.sort((a, b) => a.number - b.number)
          }
        }

        return true
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка добавления блока:', error)
        return false
      } finally {
        this.loading = false
      }
    },

    // Удалить этаж
    async removeFloor(floorId, floorNumber) {
      try {
        this.loading = true
        this.error = null

        await structureAPI.deleteFloor(floorId)

        // Обновляем локальное состояние
        if (this.selectedDormitory) {
          this.selectedDormitory.floors = this.selectedDormitory.floors.filter(
            (f) => f.id !== floorId,
          )
        }

        return true
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка удаления этажа:', error)
        return false
      } finally {
        this.loading = false
      }
    },

    // Удалить комнату
    async removeRoom(roomId) {
      try {
        this.loading = true
        this.error = null

        await structureAPI.deleteRoom(roomId)

        // Обновляем локальное состояние
        if (this.selectedDormitory) {
          this.selectedDormitory.floors.forEach((floor) => {
            if (floor.rooms) {
              floor.rooms = floor.rooms.filter((r) => r.id !== roomId)
            }
          })
        }

        return true
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка удаления комнаты:', error)
        return false
      } finally {
        this.loading = false
      }
    },

    // Переключить резерв комнаты
    async toggleRoomReserve(roomId, reserved) {
      try {
        this.loading = true
        this.error = null

        await structureAPI.setRoomReserve(roomId, reserved)

        // Обновляем локальное состояние
        if (this.selectedDormitory) {
          for (const floor of this.selectedDormitory.floors) {
            if (floor.rooms) {
              const room = floor.rooms.find((r) => r.id === roomId)
              if (room) room.isReserved = reserved
            }
            if (floor.blocks) {
              for (const block of floor.blocks) {
                const room = block.rooms.find((r) => r.id === roomId)
                if (room) room.isReserved = reserved
              }
            }
          }
        }

        return true
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка изменения резерва комнаты:', error)
        return false
      } finally {
        this.loading = false
      }
    },

    // Переключить признак женской комнаты
    async toggleRoomFemale(roomId, female) {
      try {
        this.loading = true
        this.error = null

        await structureAPI.setRoomFemale(roomId, female)

        // Обновляем локальное состояние
        if (this.selectedDormitory) {
          for (const floor of this.selectedDormitory.floors) {
            if (floor.rooms) {
              const room = floor.rooms.find((r) => r.id === roomId)
              if (room) room.isFemale = female
            }
            if (floor.blocks) {
              for (const block of floor.blocks) {
                const room = block.rooms.find((r) => r.id === roomId)
                if (room) room.isFemale = female
              }
            }
          }
        }

        return true
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка изменения признака женской комнаты:', error)
        return false
      } finally {
        this.loading = false
      }
    },

    // Удалить блок
    async removeBlock(blockId) {
      try {
        this.loading = true
        this.error = null

        await structureAPI.deleteBlock(blockId)

        // Обновляем локальное состояние
        if (this.selectedDormitory) {
          this.selectedDormitory.floors.forEach((floor) => {
            if (floor.blocks) {
              floor.blocks = floor.blocks.filter((b) => b.id !== blockId)
            }
          })
        }

        return true
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка удаления блока:', error)
        return false
      } finally {
        this.loading = false
      }
    },

    // Очистить ошибку
    clearError() {
      this.error = null
    },

    // Валидация номера комнаты: ограничения сняты, разрешаем любой номер
    validateRoomNumber(floorNumber, roomNumber) {
      if (roomNumber === undefined || roomNumber === null) {
        return 'Номер комнаты обязателен'
      }
      const trimmed = String(roomNumber).trim()
      if (trimmed.length === 0) {
        return 'Номер комнаты обязателен'
      }
      // Разрешаем цифры и буквы (включая кириллицу), дефисы и слеши, пробел внутри удаляем
      const normalized = trimmed.replace(/\s+/g, '')
      const allowed = /^[0-9A-Za-zА-Яа-яЁё\-\/]+$/
      if (!allowed.test(normalized)) {
        return 'Допустимы цифры, буквы и символы - /'
      }
      return null
    },

    // Валидация номера блока
    validateBlockNumber(floorNumber, blockNumber) {
      const blockStr = blockNumber.toString()
      if (!blockStr.startsWith(floorNumber.toString())) {
        return `Номер блока должен начинаться с ${floorNumber}`
      }
      return null
    },

    // Валидация количества комнат в блоке
    validateRoomCount(roomCount) {
      if (roomCount < 1 || roomCount > 3) {
        return 'Количество комнат в блоке должно быть от 1 до 3'
      }
      return null
    },

    // ============================================================================
    // УПРАВЛЕНИЕ КОЙКАМИ
    // ============================================================================

    // Загрузить список студентов
    async loadStudents(filters = {}) {
      try {
        this.loadingStudents = true
        this.error = null

        const response = await structureAPI.getStudents(filters)
        this.students = response.students

        return response.students
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка загрузки студентов:', error)
        return []
      } finally {
        this.loadingStudents = false
      }
    },

    // Назначить студента на койку
    async assignStudentToBed(bedId, studentId, options = {}) {
      try {
        this.loadingBedAction = true
        this.error = null

        const response = await structureAPI.assignBed(bedId, studentId, options)

        // Обновляем локальное состояние койки
        this.updateBedInState(bedId, {
          isOccupied: true,
          studentId: studentId,
          assignedAt: response.assignedAt,
          student: this.getStudentById(studentId),
        })

        // Обновляем статистику общежития
        await this.refreshDormitoryStats()

        return response
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка назначения студента на койку:', error)
        throw error
      } finally {
        this.loadingBedAction = false
      }
    },

    // Освободить койку
    async unassignBed(bedId) {
      try {
        this.loadingBedAction = true
        this.error = null

        const response = await structureAPI.unassignBed(bedId)

        // Обновляем локальное состояние койки
        this.updateBedInState(bedId, {
          isOccupied: false,
          studentId: null,
          assignedAt: null,
          student: null,
        })

        // Обновляем статистику общежития
        await this.refreshDormitoryStats()

        return response
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка освобождения койки:', error)
        throw error
      } finally {
        this.loadingBedAction = false
      }
    },

    // Вспомогательный метод для обновления койки в состоянии
    updateBedInState(bedId, updates) {
      if (!this.selectedDormitory) return

      // Ищем койку в комнатах этажей (ДПС 1)
      for (const floor of this.selectedDormitory.floors) {
        if (floor.rooms) {
          for (const room of floor.rooms) {
            const bedIndex = room.beds.findIndex((bed) => bed.id === bedId)
            if (bedIndex !== -1) {
              Object.assign(room.beds[bedIndex], updates)
              return
            }
          }
        }

        // Ищем койку в комнатах блоков (ДПС 2)
        if (floor.blocks) {
          for (const block of floor.blocks) {
            for (const room of block.rooms) {
              const bedIndex = room.beds.findIndex((bed) => bed.id === bedId)
              if (bedIndex !== -1) {
                Object.assign(room.beds[bedIndex], updates)
                return
              }
            }
          }
        }
      }
    },

    // Обновить статистику общежития
    async refreshDormitoryStats() {
      if (!this.selectedDormitory) return

      try {
        // Пересчитываем статистику занятых койок из локального состояния
        let totalBeds = 0
        let occupiedBeds = 0

        for (const floor of this.selectedDormitory.floors) {
          if (floor.rooms) {
            for (const room of floor.rooms) {
              totalBeds += room.beds.length
              occupiedBeds += room.beds.filter((bed) => bed.isOccupied).length
            }
          }

          if (floor.blocks) {
            for (const block of floor.blocks) {
              for (const room of block.rooms) {
                totalBeds += room.beds.length
                occupiedBeds += room.beds.filter((bed) => bed.isOccupied).length
              }
            }
          }
        }

        // Обновляем статистику в общежитии
        const dormitoryIndex = this.dormitories.findIndex((d) => d.id === this.selectedDormitory.id)
        if (dormitoryIndex !== -1) {
          this.dormitories[dormitoryIndex].stats = {
            ...this.dormitories[dormitoryIndex].stats,
            occupiedBeds,
            availableBeds: totalBeds - occupiedBeds,
          }
        }
      } catch (error) {
        console.error('Ошибка обновления статистики:', error)
      }
    },

    // Найти койку по ID
    findBedById(bedId) {
      if (!this.selectedDormitory) return null

      for (const floor of this.selectedDormitory.floors) {
        if (floor.rooms) {
          for (const room of floor.rooms) {
            const bed = room.beds.find((bed) => bed.id === bedId)
            if (bed) return bed
          }
        }

        if (floor.blocks) {
          for (const block of floor.blocks) {
            for (const room of block.rooms) {
              const bed = room.beds.find((bed) => bed.id === bedId)
              if (bed) return bed
            }
          }
        }
      }

      return null
    },

    // Экспорт списка комнат с информацией о жильцах
    async exportRoomsList(format = 'csv') {
      try {
        this.error = null

        const params = {
          format,
          dormitoryId: this.selectedDormitory?.id,
        }

        const response = await roomsAPI.exportRooms(params)

        // Создаем blob и скачиваем файл
        const blob = new Blob([response], {
          type: format === 'csv' ? 'text/csv;charset=utf-8' : 'application/json',
        })

        const url = window.URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url

        const dormitoryName = this.selectedDormitory?.name || 'all'
        const date = new Date().toISOString().slice(0, 10)
        link.download = `rooms_export_${dormitoryName}_${date}.${format}`

        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        window.URL.revokeObjectURL(url)

        return true
      } catch (error) {
        this.error = handleApiError(error)
        console.error('Ошибка экспорта комнат:', error)
        return false
      }
    },
  },
})
