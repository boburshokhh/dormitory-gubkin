<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 overflow-y-auto"
    aria-labelledby="modal-title"
    role="dialog"
    aria-modal="true"
  >
    <!-- Стеклянный фон с эффектом размытия -->
    <div
      class="fixed inset-0 bg-black/20 backdrop-blur-sm transition-all duration-300"
      @click="close"
    />

    <!-- Контент модального окна -->
    <div class="flex items-center justify-center min-h-screen p-2 sm:p-4">
      <div
        class="relative bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto transition-all duration-300 transform border border-white/20"
      >
        <div class="p-4 sm:p-6">
          <div class="mt-3">
            <div
              class="flex justify-between items-center mb-6 sticky top-0 bg-white/95 backdrop-blur-sm z-10 pb-4 border-b border-gray-200/50"
            >
              <h3 class="text-xl sm:text-2xl leading-6 font-medium text-gray-900">
                Изменение роли пользователя
              </h3>
              <button @click="close" class="text-gray-400 hover:text-gray-600 transition-colors">
                <svg
                  class="w-5 h-5 sm:w-6 sm:h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </button>
            </div>

            <div class="px-2">
              <div class="mb-4">
                <p class="text-sm text-gray-500">
                  Пользователь:
                  <span class="font-medium text-gray-900"
                    >{{ user?.lastName }} {{ user?.firstName }}</span
                  >
                </p>
              </div>

              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Текущая роль:
                    <span class="font-semibold text-blue-600">{{ getRoleText(user?.role) }}</span>
                  </label>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2"> Новая роль </label>
                  <select
                    v-model="selectedRole"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    :disabled="loading"
                  >
                    <option value="">Выберите роль</option>
                    <option
                      v-for="role in availableRoles"
                      :key="role.value"
                      :value="role.value"
                      :disabled="role.value === user?.role"
                    >
                      {{ role.label }}
                    </option>
                  </select>
                </div>

                <!-- Выбор ДПС для роли supervisor -->
                <div v-if="selectedRole === 'supervisor'">
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    ДПС для управления <span class="text-red-500">*</span>
                  </label>
                  <select
                    v-model="selectedDormitory"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    :disabled="loading"
                  >
                    <option value="">Выберите ДПС</option>
                    <option
                      v-for="dormitory in dormitories"
                      :key="dormitory.id"
                      :value="dormitory.id"
                    >
                      {{ dormitory.name }} ({{ dormitory.address }})
                    </option>
                  </select>

                  <!-- Сообщение об ошибке загрузки ДПС -->
                  <p v-if="dormitoriesError" class="mt-1 text-xs text-red-600">
                    {{ dormitoriesError }}
                  </p>

                  <!-- Индикатор загрузки -->
                  <p
                    v-if="dormitories.length === 0 && !dormitoriesError"
                    class="mt-1 text-xs text-gray-500"
                  >
                    Загрузка списка ДПС...
                  </p>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Причина изменения <span class="text-red-500">*</span>
                  </label>
                  <textarea
                    v-model="reason"
                    placeholder="Укажите подробную причину изменения роли (минимум 10 символов)..."
                    :class="[
                      'w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
                      reason.length >= 10
                        ? 'border-green-300 focus:border-green-500'
                        : 'border-gray-300 focus:border-blue-500',
                    ]"
                    rows="3"
                    :disabled="loading"
                  ></textarea>
                  <p
                    :class="[
                      'mt-1 text-xs',
                      reason.length >= 10 ? 'text-green-600' : 'text-gray-500',
                    ]"
                  >
                    Минимальная длина: 10 символов. Текущая длина: {{ reason.length }}
                    <span v-if="reason.length >= 10" class="ml-1">✓</span>
                  </p>
                </div>
              </div>

              <!-- Действия -->
              <div class="border-t pt-6 mt-6 sticky bottom-0 bg-white">
                <div class="flex justify-end space-x-4">
                  <button
                    @click="close"
                    class="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                    :disabled="loading"
                  >
                    Отмена
                  </button>
                  <button
                    @click="handleConfirm"
                    :disabled="!isValid || loading"
                    class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span v-if="loading" class="inline-flex items-center">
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
                      Изменение...
                    </span>
                    <span v-else>Изменить роль</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { dormitoriesAPI } from '@/services/api'

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  user: {
    type: Object,
    default: null,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close', 'confirm'])

const selectedRole = ref('')
const reason = ref('')
const selectedDormitory = ref('')
const dormitories = ref([])
const dormitoriesError = ref('')

const close = () => {
  emit('close')
}

// Доступные роли для изменения
const availableRoles = computed(() => [
  { value: 'student', label: 'Студент' },
  { value: 'supervisor', label: 'Комендант' },
  { value: 'admin', label: 'Администратор' },
  { value: 'super_admin', label: 'Супер администратор' },
])

// Валидация формы
const isValid = computed(() => {
  const basicValidation =
    selectedRole.value &&
    selectedRole.value !== props.user?.role &&
    reason.value.trim().length >= 10

  // Для роли supervisor дополнительно проверяем выбор ДПС
  if (selectedRole.value === 'supervisor') {
    return basicValidation && selectedDormitory.value
  }

  return basicValidation
})

// Загрузка списка ДПС
const loadDormitories = async () => {
  try {
    dormitoriesError.value = ''
    const data = await dormitoriesAPI.getDormitories()
    dormitories.value = data.dormitories || []
  } catch (error) {
    console.error('Ошибка загрузки ДПС:', error)

    if (error.code === 'NETWORK_ERROR' || error.message === 'Network Error') {
      dormitoriesError.value = 'Не удалось подключиться к серверу. Проверьте, что backend запущен.'
    } else if (error.response?.status === 401) {
      dormitoriesError.value = 'Необходима авторизация для загрузки списка ДПС'
    } else {
      dormitoriesError.value = 'Не удалось загрузить список ДПС'
    }
  }
}

// Сброс формы при открытии модалки
watch(
  () => props.show,
  (newValue) => {
    if (newValue) {
      selectedRole.value = ''
      reason.value = ''
      selectedDormitory.value = ''
      dormitoriesError.value = ''
      // Загружаем ДПС при открытии модалки
      loadDormitories()
    }
  },
)

const getRoleText = (role) => {
  const roles = {
    student: 'Студент',
    supervisor: 'Комендант',
    admin: 'Администратор',
    super_admin: 'Супер администратор',
  }
  return roles[role] || role
}

const handleConfirm = () => {
  if (!isValid.value) return

  const confirmData = {
    userId: props.user?.id,
    newRole: selectedRole.value,
    reason: reason.value.trim(),
  }

  // Если выбрана роль supervisor, добавляем информацию о ДПС
  if (selectedRole.value === 'supervisor') {
    confirmData.dormitoryId = selectedDormitory.value
  }

  emit('confirm', confirmData)
}
</script>
