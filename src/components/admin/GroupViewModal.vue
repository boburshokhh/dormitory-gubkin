<template>
  <div
    class="fixed inset-0 z-50 overflow-y-auto"
    aria-labelledby="modal-title"
    role="dialog"
    aria-modal="true"
  >
    <!-- Стеклянный фон с эффектом размытия -->
    <div
      class="fixed inset-0 bg-black/20 backdrop-blur-sm transition-all duration-300"
      @click="$emit('close')"
    />

    <!-- Контент модального окна -->
    <div class="flex items-center justify-center min-h-screen p-2 sm:p-4">
      <div
        class="relative bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-4xl transition-all duration-300 transform border border-white/20"
      >
        <div class="p-4 sm:p-6">
          <div class="mt-3">
            <!-- Header -->
            <div class="flex items-center justify-between mb-6">
              <div>
                <h3 class="text-lg sm:text-xl font-bold text-gray-900">{{ group.name }}</h3>
                <p class="text-gray-600 mt-1">{{ group.course }} курс, {{ group.faculty }}</p>
              </div>
              <div class="flex items-center space-x-3">
                <button
                  @click="$emit('edit', group)"
                  class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Редактировать
                </button>
                <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600">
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

            <!-- Group Info Cards -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <!-- Basic Info -->
              <div class="bg-gray-50 rounded-lg p-4">
                <h4 class="font-medium text-gray-900 mb-3">Основная информация</h4>
                <div class="space-y-2">
                  <div>
                    <span class="text-sm text-gray-600">Название:</span>
                    <span class="text-sm font-medium text-gray-900 ml-2">{{ group.name }}</span>
                  </div>
                  <div>
                    <span class="text-sm text-gray-600">Курс:</span>
                    <span class="text-sm font-medium text-gray-900 ml-2">{{ group.course }} курс</span>
                  </div>
                  <div>
                    <span class="text-sm text-gray-600">Статус:</span>
                    <span
                      :class="[
                        'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ml-2',
                        group.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800',
                      ]"
                    >
                      {{ group.isActive ? 'Активна' : 'Неактивна' }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Faculty Info -->
              <div class="bg-gray-50 rounded-lg p-4">
                <h4 class="font-medium text-gray-900 mb-3">Дополнительная информация</h4>
                <div class="space-y-2">
                  <div>
                    <span class="text-sm text-gray-600">Факультет:</span>
                    <p class="text-sm font-medium text-gray-900 mt-1">
                      {{ group.faculty && group.faculty !== 'Не указан' ? group.faculty : 'Не указан' }}
                    </p>
                  </div>
                  <div>
                    <span class="text-sm text-gray-600">Специальность:</span>
                    <p class="text-sm font-medium text-gray-900 mt-1">
                      {{ group.speciality || 'Не указана' }}
                    </p>
                  </div>
                </div>
              </div>

              <!-- Students Info -->
              <div class="bg-gray-50 rounded-lg p-4">
                <h4 class="font-medium text-gray-900 mb-3">Студенты</h4>
                <div class="space-y-2">
                  <div>
                    <span class="text-sm text-gray-600">Количество студентов:</span>
                    <span class="text-lg font-bold text-blue-600 ml-2">{{
                      group.studentCount || 0
                    }}</span>
                  </div>
                  <div v-if="group.students && group.students.length > 0">
                    <span class="text-sm text-gray-600">Последние регистрации:</span>
                    <p class="text-xs text-gray-500 mt-1">
                      {{ getRecentStudentsText() }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Description -->
            <div v-if="group.description" class="bg-gray-50 rounded-lg p-4 mb-6">
              <h4 class="font-medium text-gray-900 mb-2">Описание</h4>
              <p class="text-sm text-gray-700">{{ group.description }}</p>
            </div>

            <!-- Students List -->
            <div v-if="group.students && group.students.length > 0" class="bg-white border rounded-lg">
              <div class="px-6 py-4 border-b border-gray-200">
                <h4 class="font-medium text-gray-900">
                  Список студентов ({{ group.students.length }})
                </h4>
              </div>
              <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-gray-200">
                  <thead class="bg-gray-50">
                    <tr>
                      <th
                        class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        ФИО
                      </th>
                      <th
                        class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Email
                      </th>
                      <th
                        class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Студенческий билет
                      </th>
                      <th
                        class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Статус
                      </th>
                      <th
                        class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Дата регистрации
                      </th>
                    </tr>
                  </thead>
                  <tbody class="bg-white divide-y divide-gray-200">
                    <tr v-for="student in group.students" :key="student.id" class="hover:bg-gray-50">
                      <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-sm font-medium text-gray-900">
                          {{ getStudentFullName(student) }}
                        </div>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-sm text-gray-900">{{ student.email }}</div>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-sm text-gray-900">
                          {{ student.student_id || 'Не указан' }}
                        </div>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap">
                        <span
                          :class="[
                            'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                            student.is_active
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800',
                          ]"
                        >
                          {{ student.is_active ? 'Активен' : 'Неактивен' }}
                        </span>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {{ formatDate(student.created_at) }}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Empty State -->
            <div v-else class="text-center py-12">
              <svg
                class="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1"
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                />
              </svg>
              <h3 class="mt-2 text-sm font-medium text-gray-900">Нет студентов</h3>
              <p class="mt-1 text-sm text-gray-500">
                В этой группе пока нет зарегистрированных студентов.
              </p>
            </div>

            <!-- Metadata -->
            <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-500">
              <div>
                <span class="font-medium">Дата создания:</span>
                {{ formatDate(group.createdAt) }}
              </div>
              <div>
                <span class="font-medium">Последнее обновление:</span>
                {{ formatDate(group.updatedAt) }}
              </div>
            </div>

            <!-- Actions -->
            <div class="flex justify-end mt-6 pt-4 border-t border-gray-200">
              <button
                @click="$emit('close')"
                class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'

export default {
  name: 'GroupViewModal',
  props: {
    group: {
      type: Object,
      required: true,
    },
  },
  emits: ['close', 'edit'],
  setup(props) {
    // Methods
    const getStudentFullName = (student) => {
      const parts = [student.last_name, student.first_name, student.middle_name].filter(Boolean)
      return parts.length > 0 ? parts.join(' ') : 'Имя не указано'
    }

    const formatDate = (dateString) => {
      if (!dateString) return 'Не указано'
      const date = new Date(dateString)
      return date.toLocaleDateString('ru-RU', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    }

    const getRecentStudentsText = () => {
      if (!props.group.students || props.group.students.length === 0) {
        return 'Нет студентов'
      }

      // Сортируем студентов по дате создания (последние первыми)
      const sortedStudents = [...props.group.students].sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at),
      )

      const recent = sortedStudents.slice(0, 3)
      const recentNames = recent.map((s) => s.last_name || s.first_name || 'Неизвестный')

      if (recentNames.length === props.group.students.length) {
        return recentNames.join(', ')
      } else {
        return `${recentNames.join(', ')} и еще ${props.group.students.length - recentNames.length}`
      }
    }

    return {
      getStudentFullName,
      formatDate,
      getRecentStudentsText,
    }
  },
}
</script>
