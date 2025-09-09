<template>
  <div class="group-select">
    <label v-if="label" :for="inputId" class="block text-sm font-medium text-gray-700 mb-2">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <div class="relative">
      <select
        :id="inputId"
        v-model="selectedValue"
        :class="[
          'w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors',
          error ? 'border-red-500' : 'border-gray-300',
          disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white hover:border-gray-400',
        ]"
        :disabled="disabled || loading"
        :required="required"
        @change="handleChange"
      >
        <option value="">{{ placeholder }}</option>

        <!-- Группировка по курсам -->
        <template v-if="groupByCourse">
          <optgroup
            v-for="course in groupedOptions"
            :key="course.course"
            :label="`${course.course} курс`"
          >
            <option v-for="group in course.groups" :key="group.value" :value="group.value">
              {{ group.label }}
            </option>
          </optgroup>
        </template>

        <!-- Простой список -->
        <template v-else>
          <option v-for="group in groups" :key="group.value" :value="group.value">
            {{ group.label }}
          </option>
        </template>
      </select>

      <!-- Loading indicator -->
      <div
        v-if="loading"
        class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none"
      >
        <svg class="animate-spin h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24">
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
      </div>
    </div>

    <!-- Error message -->
    <p v-if="error" class="mt-1 text-sm text-red-600">{{ error }}</p>

    <!-- Help text -->
    <p v-if="helpText && !error" class="mt-1 text-sm text-gray-500">{{ helpText }}</p>

    <!-- Selected group info -->
    <div v-if="selectedGroup && showGroupInfo" class="mt-3 p-3 bg-blue-50 rounded-md">
      <div class="flex items-start">
        <div class="flex-shrink-0">
          <svg class="h-5 w-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <div class="ml-3">
          <h4 class="text-sm font-medium text-blue-800">{{ selectedGroup.label }}</h4>
          <div class="mt-1 text-sm text-blue-700">
            <p>{{ selectedGroup.course }} курс</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { computed, onMounted, ref, watch } from 'vue'
import { useGroupsStore } from '@/stores/modules/groups'

export default {
  name: 'GroupSelect',
  props: {
    modelValue: {
      type: String,
      default: '',
    },
    label: {
      type: String,
      default: 'Группа',
    },
    placeholder: {
      type: String,
      default: 'Выберите группу',
    },
    required: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    error: {
      type: String,
      default: '',
    },
    helpText: {
      type: String,
      default: '',
    },
    groupByCourse: {
      type: Boolean,
      default: true,
    },
    showGroupInfo: {
      type: Boolean,
      default: true,
    },
    filterBy: {
      type: Object,
      default: () => ({}),
    },
  },
  emits: ['update:modelValue', 'change', 'groupSelected'],
  setup(props, { emit }) {
    const groupsStore = useGroupsStore()

    // Generate unique ID for accessibility
    const inputId = ref(`group-select-${Math.random().toString(36).substr(2, 9)}`)

    // Reactive data
    const selectedValue = ref(props.modelValue)
    const loading = ref(false)

    // Computed
    const groups = computed(() => {
      let filteredGroups = groupsStore.getGroupsForSelect

      // Apply filters
      if (props.filterBy.course) {
        filteredGroups = filteredGroups.filter((g) => g.course === props.filterBy.course)
      }

      if (props.filterBy.faculty) {
        filteredGroups = filteredGroups.filter((g) =>
          g.faculty.toLowerCase().includes(props.filterBy.faculty.toLowerCase()),
        )
      }

      return filteredGroups
    })

    const groupedOptions = computed(() => {
      if (!props.groupByCourse) return []

      const groupsByCourse = {}
      groups.value.forEach((group) => {
        if (!groupsByCourse[group.course]) {
          groupsByCourse[group.course] = {
            course: group.course,
            groups: [],
          }
        }
        groupsByCourse[group.course].groups.push(group)
      })

      return Object.values(groupsByCourse).sort((a, b) => a.course - b.course)
    })

    const selectedGroup = computed(() => {
      if (!selectedValue.value) return null
      return groups.value.find((g) => g.value === selectedValue.value)
    })

    // Methods
    const loadGroups = async () => {
      try {
        loading.value = true
        await groupsStore.loadGroups()
      } catch (error) {
        console.error('Ошибка загрузки групп:', error)
      } finally {
        loading.value = false
      }
    }

    const handleChange = (event) => {
      const value = event.target.value
      selectedValue.value = value

      emit('update:modelValue', value)
      emit('change', value)

      if (value && selectedGroup.value) {
        emit('groupSelected', selectedGroup.value)
      }
    }

    // Watchers
    watch(
      () => props.modelValue,
      (newValue) => {
        selectedValue.value = newValue
      },
    )

    // Оптимизированный watcher для фильтров - загружаем только при реальной необходимости
    let lastFilterHash = ''
    watch(
      () => props.filterBy,
      (newFilters) => {
        const filterHash = JSON.stringify(newFilters || {})

        // Загружаем только если фильтры действительно изменились и не пустые
        if (filterHash !== lastFilterHash && Object.keys(newFilters || {}).length > 0) {
          lastFilterHash = filterHash
          console.log('🔄 GroupSelect: Фильтры изменились, перезагружаем группы:', newFilters)
          loadGroups()
        }
      },
      { deep: true },
    )

    // Lifecycle
    onMounted(() => {
      // Load groups if not already loaded
      if (!groupsStore.groups.length) {
        console.log('📚 GroupSelect: Загружаем группы при монтировании')
        loadGroups()
      } else {
        console.log('📚 GroupSelect: Группы уже загружены, пропускаем')
      }
    })

    return {
      inputId,
      selectedValue,
      loading,
      groups,
      groupedOptions,
      selectedGroup,
      handleChange,
    }
  },
}
</script>

<style scoped>
/* Custom styles for optgroup */
.group-select optgroup {
  font-weight: 600;
  color: #374151;
  background-color: #f9fafb;
}

.group-select optgroup option {
  font-weight: 400;
  color: #111827;
  background-color: white;
  padding-left: 1rem;
}

/* Hover styles for options */
.group-select option:hover {
  background-color: #dbeafe;
}
</style>
