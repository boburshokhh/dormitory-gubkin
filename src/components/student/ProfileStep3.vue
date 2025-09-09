<template>
  <div>
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">Академическая информация</h2>
      <p class="text-gray-600">Выберите курс и группу для завершения заполнения профиля</p>
    </div>

    <!-- Выбор курса и группы -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <!-- Курс -->
      <div>
        <label for="course" class="block text-sm font-medium text-gray-700 mb-2"> Курс * </label>
        <select
          id="course"
          v-model="formData.course"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.course }"
          required
          @change="onCourseChange"
        >
          <option value="">Выберите курс</option>
          <option v-for="course in courseOptions" :key="course" :value="course">
            {{ course }} курс
          </option>
        </select>
        <p v-if="errors.course" class="mt-1 text-sm text-red-600">
          {{ errors.course }}
        </p>
      </div>

      <!-- Группа -->
      <div>
        <label for="group_id" class="block text-sm font-medium text-gray-700 mb-2">
          Группа *
        </label>
        <select
          id="group_id"
          v-model="formData.group_id"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :class="{ 'border-red-500': errors.group_id }"
          :disabled="!formData.course || availableGroups.length === 0"
          required
        >
          <option value="">
            {{ formData.course ? 'Выберите группу' : 'Сначала выберите курс' }}
          </option>
          <option v-for="group in availableGroups" :key="group.id" :value="group.id">
            {{ group.name }} ({{ group.studentCount || 0 }} студентов)
          </option>
        </select>
        <p v-if="errors.group_id" class="mt-1 text-sm text-red-600">
          {{ errors.group_id }}
        </p>
        <p
          v-if="formData.course && availableGroups.length === 0"
          class="mt-1 text-sm text-amber-600"
        >
          <i class="fas fa-exclamation-triangle mr-1" />
          Группы для выбранного курса не найдены
        </p>
      </div>
    </div>

    <!-- Информация о выбранной группе -->
    <div v-if="selectedGroup" class="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
      <h4 class="text-sm font-medium text-blue-800 mb-3">
        <i class="fas fa-info-circle mr-2" />
        Информация о группе
      </h4>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div>
          <span class="font-medium text-blue-700">Название:</span>
          <span class="text-blue-600 ml-1">{{ selectedGroup.name }}</span>
        </div>
        <div>
          <span class="font-medium text-blue-700">Курс:</span>
          <span class="text-blue-600 ml-1">{{ selectedGroup.course }}</span>
        </div>
        <div>
          <span class="font-medium text-blue-700">Факультет:</span>
          <span class="text-blue-600 ml-1">{{ selectedGroup.faculty || 'Не указан' }}</span>
        </div>
        <div v-if="selectedGroup.speciality" class="md:col-span-3">
          <span class="font-medium text-blue-700">Специальность:</span>
          <span class="text-blue-600 ml-1">{{ selectedGroup.speciality }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { computed, reactive, watch } from 'vue'

export default {
  name: 'ProfileStep3',
  props: {
    data: {
      type: Object,
      default: () => ({}),
    },
    profile: {
      type: Object,
      default: () => ({}),
    },
    errors: {
      type: Object,
      default: () => ({}),
    },
    loading: {
      type: Boolean,
      default: false,
    },
    groups: {
      type: Array,
      default: () => [],
    },
  },
  emits: ['update', 'load-groups-by-course'],
  setup(props, { emit }) {
    // Реактивные данные формы
    const formData = reactive({
      course: null,
      group_id: '',
      ...props.data,
    })

    // Опции курсов
    const courseOptions = [1, 2, 3, 4, 5]

    // Доступные группы для выбранного курса
    const availableGroups = computed(() => {
      if (!formData.course) return []

      console.log('ProfileStep3: computing availableGroups', {
        selectedCourse: formData.course,
        allGroups: props.groups,
        filteredGroups: props.groups.filter(
          (group) => Number(group.course) === Number(formData.course),
        ),
      })

      return props.groups.filter((group) => Number(group.course) === Number(formData.course))
    })

    // Выбранная группа
    const selectedGroup = computed(() => {
      if (!formData.group_id) return null
      return availableGroups.value.find((group) => group.id === formData.group_id)
    })

    // Обработчик изменения курса
    const onCourseChange = () => {
      console.log('ProfileStep3: course changed to', formData.course)

      // Сбрасываем выбранную группу при смене курса
      formData.group_id = ''

      // Загружаем группы для нового курса
      if (formData.course) {
        emit('load-groups-by-course', Number(formData.course))
      }
    }

    // Watchers для обновления данных
    watch(
      () => props.data,
      (newData) => {
        Object.assign(formData, newData)
      },
      { deep: true, immediate: true },
    )

    // Watcher для эмита изменений
    watch(
      formData,
      (newData) => {
        emit('update', { ...newData })
      },
      { deep: true },
    )

    return {
      formData,
      courseOptions,
      availableGroups,
      selectedGroup,
      onCourseChange,
    }
  },
}
</script>

<style scoped>
/* Кастомные стили для улучшения UX */
.transition-colors {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}

input:focus,
select:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* Анимация для ошибок */
.border-red-500 {
  animation: shake 0.5s ease-in-out;
}

@keyframes shake {
  0%,
  100% {
    transform: translateX(0);
  }
  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translateX(-2px);
  }
  20%,
  40%,
  60%,
  80% {
    transform: translateX(2px);
  }
}

/* Стили для disabled элементов */
select:disabled {
  background-color: #f9fafb;
  color: #6b7280;
  cursor: not-allowed;
}
</style>
