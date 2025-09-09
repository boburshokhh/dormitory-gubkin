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
        class="relative bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-2xl transition-all duration-300 transform border border-white/20"
      >
        <div class="p-4 sm:p-6">
          <div class="mt-3">
            <!-- Header -->
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-lg sm:text-xl font-bold text-gray-900">
                {{ isEditing ? 'Редактировать группу' : 'Создать новую группу' }}
              </h3>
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

            <!-- Form -->
            <form @submit.prevent="handleSubmit" class="space-y-4">
              <!-- Название группы -->
              <div>
                <label for="name" class="block text-sm font-medium text-gray-700 mb-1">
                  Название группы *
                </label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  placeholder="Например: ИП-21-1"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  :class="{ 'border-red-500': errors.name }"
                  required
                />
                <p v-if="errors.name" class="mt-1 text-sm text-red-600">{{ errors.name }}</p>
              </div>

              <!-- Курс -->
              <div>
                <label for="course" class="block text-sm font-medium text-gray-700 mb-1">
                  Курс *
                </label>
                <select
                  id="course"
                  v-model="form.course"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  :class="{ 'border-red-500': errors.course }"
                  required
                >
                  <option value="">Выберите курс</option>
                  <option v-for="course in [1, 2, 3, 4, 5]" :key="course" :value="course">
                    {{ course }} курс
                  </option>
                </select>
                <p v-if="errors.course" class="mt-1 text-sm text-red-600">{{ errors.course }}</p>
              </div>

              <!-- Факультет -->
              <div>
                <label for="faculty" class="block text-sm font-medium text-gray-700 mb-1">
                  Факультет
                </label>
                <input
                  id="faculty"
                  v-model="form.faculty"
                  type="text"
                  placeholder="Например: Факультет информационных технологий"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p class="mt-1 text-xs text-gray-500">Необязательное поле</p>
              </div>

              <!-- Специальность -->
              <div>
                <label for="speciality" class="block text-sm font-medium text-gray-700 mb-1">
                  Специальность
                </label>
                <input
                  id="speciality"
                  v-model="form.speciality"
                  type="text"
                  placeholder="Например: Прикладная информатика"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p class="mt-1 text-xs text-gray-500">Необязательное поле</p>
              </div>

              <!-- Описание -->
              <div>
                <label for="description" class="block text-sm font-medium text-gray-700 mb-1">
                  Описание
                </label>
                <textarea
                  id="description"
                  v-model="form.description"
                  rows="3"
                  placeholder="Дополнительная информация о группе"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
                <p class="mt-1 text-xs text-gray-500">Необязательное поле</p>
              </div>

              <!-- Статус (только при редактировании) -->
              <div v-if="isEditing">
                <label class="flex items-center">
                  <input
                    v-model="form.isActive"
                    type="checkbox"
                    class="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                  />
                  <span class="ml-2 text-sm text-gray-700">Группа активна</span>
                </label>
              </div>

              <!-- Кнопки -->
              <div class="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  @click="$emit('close')"
                  class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  :disabled="loading"
                  class="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span v-if="loading" class="flex items-center">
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
                    Сохранение...
                  </span>
                  <span v-else>
                    {{ isEditing ? 'Сохранить' : 'Создать' }}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch, onMounted } from 'vue'
import { useGroupsStore } from '@/stores/modules/groups'

export default {
  name: 'GroupFormModal',
  props: {
    group: {
      type: Object,
      default: null,
    },
    isEditing: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['close', 'save'],
  setup(props, { emit }) {
    const groupsStore = useGroupsStore()

    // Form data
    const form = ref({
      name: '',
      course: '',
      faculty: '',
      speciality: '',
      description: '',
      isActive: true,
    })

    const errors = ref({})
    const loading = ref(false)

    // Methods
    const initializeForm = () => {
      if (props.group && props.isEditing) {
        form.value = {
          name: props.group.name || '',
          course: props.group.course || '',
          faculty: props.group.faculty || '',
          speciality: props.group.speciality || '',
          description: props.group.description || '',
          isActive: props.group.isActive !== undefined ? props.group.isActive : true,
        }
      } else {
        // Reset form for new group
        form.value = {
          name: '',
          course: '',
          faculty: '',
          speciality: '',
          description: '',
          isActive: true,
        }
      }
      errors.value = {}
    }

    const validateForm = () => {
      errors.value = {}

      if (!form.value.name.trim()) {
        errors.value.name = 'Название группы обязательно'
      }

      if (!form.value.course) {
        errors.value.course = 'Курс обязателен'
      } else if (form.value.course < 1 || form.value.course > 5) {
        errors.value.course = 'Курс должен быть от 1 до 5'
      }

      return Object.keys(errors.value).length === 0
    }

    const handleSubmit = async () => {
      if (!validateForm()) {
        return
      }

      loading.value = true

      try {
        // Prepare data
        const groupData = {
          name: form.value.name.trim(),
          course: parseInt(form.value.course),
          faculty: form.value.faculty.trim() || null,
          speciality: form.value.speciality.trim() || null,
          description: form.value.description.trim() || null,
          ...(props.isEditing && { isActive: form.value.isActive }),
        }

        emit('save', groupData)
      } catch (error) {
        console.error('Error submitting form:', error)
      } finally {
        loading.value = false
      }
    }

    // Watchers
    watch(() => props.group, initializeForm, { immediate: true })

    // Lifecycle
    onMounted(() => {
      initializeForm()
    })

    return {
      form,
      errors,
      loading,
      validateForm,
      handleSubmit,
    }
  },
}
</script>
