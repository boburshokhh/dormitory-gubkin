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
      @click="closeModal"
    />

    <!-- Контент модального окна -->
    <div class="flex items-center justify-center min-h-screen p-1 sm:p-4">
      <div
        class="relative bg-white/95 backdrop-blur-md rounded-lg sm:rounded-2xl shadow-2xl w-full max-w-4xl transition-all duration-300 transform border border-white/20"
      >
        <div class="p-2 sm:p-6">
          <div class="relative mx-auto w-full max-w-2xl" @click.stop>
            <!-- Заголовок -->
            <div class="flex items-center justify-between mb-3 sm:mb-6">
              <h3 class="text-base sm:text-lg font-semibold text-gray-900">
                {{ bed?.student ? 'Управление койкой' : 'Назначить студента на койку' }}
              </h3>
              <button
                @click="closeModal"
                class="text-gray-400 hover:text-gray-600 focus:outline-none p-1"
              >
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

            <!-- Информация о койке -->
            <div class="mb-3 sm:mb-6 p-2 sm:p-4 bg-gray-50 rounded-lg">
              <h4 class="font-medium text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">
                Информация о койке
              </h4>
              <div class="text-xs sm:text-sm text-gray-600 space-y-0.5 sm:space-y-1">
                <p><span class="font-medium">Койка:</span> {{ bed?.number }}</p>
                <p class="flex items-center gap-1 sm:gap-2">
                  <span class="font-medium">Комната:</span>
                  {{ roomInfo }}
                  <span
                    v-if="room?.isReserved"
                    class="inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800"
                    title="Комната в резерве"
                  >
                    Резерв
                  </span>
                  <span
                    v-if="room?.isFemale"
                    class="inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800"
                    title="Женская комната"
                  >
                    Для девушек
                  </span>
                </p>
                <p>
                  <span class="font-medium">Статус:</span>
                  <span
                    :class="bed?.isOccupied ? 'text-red-600' : 'text-green-600'"
                    class="font-medium"
                  >
                    {{ bed?.isOccupied ? 'Занята' : 'Свободна' }}
                  </span>
                </p>
              </div>
            </div>

            <!-- Если койка занята - показываем информацию о студенте -->
            <div v-if="bed?.student" class="mb-3 sm:mb-6 p-2 sm:p-4 bg-blue-50 rounded-lg">
              <h4 class="font-medium text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">
                Текущий студент
              </h4>
              <div class="text-xs sm:text-sm text-gray-700 space-y-0.5 sm:space-y-1">
                <p>
                  <span class="font-medium">ФИО:</span> {{ bed.student.lastName }}
                  {{ bed.student.firstName }} {{ bed.student.middleName || '' }}
                </p>
                <p>
                  <span class="font-medium">Студенческий билет:</span>
                  {{ bed.student.studentNumber }}
                </p>
                <p><span class="font-medium">Группа:</span> {{ bed.student.groupName }}</p>
                <p v-if="bed.student.faculty" class="text-xs text-gray-500">
                  Факультет: {{ bed.student.faculty }}
                </p>
                <p v-if="bed.student.speciality" class="text-xs text-gray-500">
                  Специальность: {{ bed.student.speciality }}
                </p>
                <p><span class="font-medium">Курс:</span> {{ bed.student.course }}</p>
                <p v-if="bed.assignedAt">
                  <span class="font-medium">Назначен:</span> {{ formatDate(bed.assignedAt) }}
                </p>
              </div>

              <div class="mt-2 sm:mt-4 flex flex-col sm:flex-row gap-2 sm:space-x-3">
                <button
                  @click="showStudentSelect = true"
                  class="px-2 py-1.5 sm:px-4 sm:py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm"
                  :disabled="loading"
                >
                  <svg
                    v-if="loading"
                    class="animate-spin -ml-1 mr-2 h-3 w-3 sm:h-4 sm:w-4 text-white inline"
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
                  Сменить студента
                </button>
                <button
                  @click="handleUnassignBed"
                  class="px-2 py-1.5 sm:px-4 sm:py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 text-xs sm:text-sm"
                  :disabled="loading"
                >
                  <svg
                    v-if="loading"
                    class="animate-spin -ml-1 mr-2 h-3 w-3 sm:h-4 sm:w-4 text-white inline"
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
                  Освободить койку
                </button>
              </div>
            </div>

            <!-- Если койка свободна или нужно выбрать нового студента -->
            <div v-if="!bed?.student || showStudentSelect">
              <h4 class="font-medium text-gray-900 mb-2 sm:mb-4 text-sm sm:text-base">
                {{ showStudentSelect ? 'Выбрать нового студента' : 'Выбрать студента' }}
              </h4>

              <!-- Уведомления (только на десктопе) -->
              <div class="hidden sm:block">
                <!-- Уведомление о фильтрации одобренных студентов -->
                <div
                  v-if="approvedOnly"
                  class="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg"
                >
                  <div class="flex items-center">
                    <svg class="w-5 h-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    <span class="text-blue-800 text-sm">
                      Показаны только студенты с одобренными заявлениями на заселение
                    </span>
                  </div>
                </div>

                <!-- Уведомление о женской комнате -->
                <div
                  v-if="room?.isFemale"
                  class="mb-4 p-3 bg-pink-50 border border-pink-200 rounded-lg"
                >
                  <div class="flex items-center">
                    <svg class="w-5 h-5 text-pink-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        d="M10 2a6 6 0 100 12 6 6 0 000-12zM10 16a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1z"
                      />
                      <path d="M7 17h6a1 1 0 110 2H7a1 1 0 110-2z" />
                    </svg>
                    <span class="text-pink-800 text-sm">
                      Это женская комната — показаны только студентки
                    </span>
                  </div>
                </div>
              </div>

              <!-- Поиск студентов -->
              <div class="mb-3 sm:mb-4">
                <div class="flex flex-col sm:flex-row gap-2 sm:space-x-2">
                  <input
                    v-model="searchQuery"
                    type="text"
                    placeholder="Поиск по имени или номеру..."
                    class="flex-1 px-2 py-1.5 sm:px-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                    @input="debouncedSearch"
                  />
                  <select
                    v-model="selectedCourse"
                    class="px-2 py-1.5 sm:px-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm"
                    @change="searchStudents"
                  >
                    <option value="">Все курсы</option>
                    <option value="1">1 курс</option>
                    <option value="2">2 курс</option>
                    <option value="3">3 курс</option>
                    <option value="4">4 курс</option>
                    <option value="5">5 курс</option>
                  </select>
                </div>

                <div class="mt-2 flex items-center">
                  <input
                    id="available-only"
                    v-model="availableOnly"
                    type="checkbox"
                    class="h-3 w-3 sm:h-4 sm:w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    @change="searchStudents"
                  />
                  <label for="available-only" class="ml-2 text-xs sm:text-sm text-gray-700">
                    Только без назначенной койки
                  </label>
                </div>
              </div>

              <!-- Список студентов -->
              <div class="max-h-48 sm:max-h-64 overflow-y-auto border border-gray-200 rounded-md">
                <div v-if="loadingStudents" class="p-3 sm:p-4 text-center text-gray-500">
                  <svg
                    class="animate-spin mx-auto h-5 w-5 sm:h-6 sm:w-6 text-gray-400 mb-2"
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
                  <span class="text-xs sm:text-sm">Загрузка студентов...</span>
                </div>

                <div v-else-if="students.length === 0" class="p-3 sm:p-4 text-center text-gray-500">
                  <span class="text-xs sm:text-sm">
                    {{ approvedOnly ? 'Не найдено одобренных студентов' : 'Студенты не найдены' }}
                  </span>
                </div>

                <div v-else>
                  <div
                    v-for="student in students"
                    :key="student.id"
                    class="p-2 sm:p-3 border-b border-gray-200 hover:bg-gray-50 cursor-pointer flex items-center justify-between"
                    :class="{ 'bg-blue-50': selectedStudent?.id === student.id }"
                    @click="selectStudent(student)"
                  >
                    <div class="flex-1 min-w-0">
                      <p class="font-medium text-gray-900 text-xs sm:text-sm truncate">
                        {{ student.fullName }}
                      </p>
                      <div class="text-xs text-gray-600 space-y-0.5">
                        <p class="truncate">Студенческий билет: {{ student.studentId }}</p>
                        <p class="truncate">
                          Группа: {{ student.groupName }} | Курс: {{ student.course }}
                        </p>
                        <p v-if="student.currentBed" class="text-orange-600 truncate">
                          Занимает: {{ student.currentBed.roomNumber }} ({{
                            student.currentBed.dormitoryName
                          }})
                        </p>
                        <p v-else class="text-green-600">Без назначенной койки</p>
                        <p v-if="student.application && approvedOnly" class="text-blue-600 text-xs">
                          Заявление одобрено: {{ formatDate(student.application.submissionDate) }}
                        </p>
                      </div>
                    </div>
                    <div
                      v-if="selectedStudent?.id === student.id"
                      class="text-blue-600 ml-2 flex-shrink-0"
                    >
                      <svg class="w-4 h-4 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fill-rule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clip-rule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Действия для назначения -->
              <div class="mt-4 sm:mt-6 flex flex-col sm:flex-row justify-between gap-2 sm:gap-0">
                <button
                  v-if="showStudentSelect"
                  @click="showStudentSelect = false"
                  class="px-3 py-1.5 sm:px-4 sm:py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 text-xs sm:text-sm"
                >
                  Отмена
                </button>
                <div class="flex flex-col sm:flex-row gap-2 sm:space-x-3 sm:ml-auto">
                  <button
                    @click="closeModal"
                    class="px-3 py-1.5 sm:px-4 sm:py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 text-xs sm:text-sm"
                  >
                    Закрыть
                  </button>
                  <button
                    @click="handleAssignBed"
                    :disabled="!selectedStudent || loading"
                    class="px-3 py-1.5 sm:px-4 sm:py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-300 disabled:cursor-not-allowed text-xs sm:text-sm"
                  >
                    <svg
                      v-if="loading"
                      class="animate-spin -ml-1 mr-2 h-3 w-3 sm:h-4 sm:w-4 text-white inline"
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
                    {{ showStudentSelect ? 'Назначить нового студента' : 'Назначить студента' }}
                  </button>
                </div>
              </div>
            </div>

            <!-- Кнопка закрыть если койка занята и не выбираем нового студента -->
            <div v-if="bed?.student && !showStudentSelect" class="mt-4 sm:mt-6 flex justify-end">
              <button
                @click="closeModal"
                class="px-3 py-1.5 sm:px-4 sm:py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 text-xs sm:text-sm"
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

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useStructureStore } from '@/stores/modules/structure.js'
import { documentsAPI } from '@/services/documentsService'

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  bed: {
    type: Object,
    default: null,
  },
  roomInfo: {
    type: String,
    default: '',
  },
  room: {
    type: Object,
    default: null,
  },
  approvedOnly: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close', 'success'])

const structureStore = useStructureStore()

// Состояние компонента
const showStudentSelect = ref(false)
const selectedStudent = ref(null)
const searchQuery = ref('')
const selectedCourse = ref('')
const availableOnly = ref(true)
const students = ref([])

// Вычисляемые свойства
const loading = computed(() => structureStore.loadingBedAction)
const loadingStudents = computed(() => structureStore.loadingStudents)

// Методы
const closeModal = () => {
  showStudentSelect.value = false
  selectedStudent.value = null
  searchQuery.value = ''
  selectedCourse.value = ''
  availableOnly.value = true
  students.value = []
  emit('close')
}

const selectStudent = (student) => {
  selectedStudent.value = student
}

const searchStudents = async () => {
  const filters = {}

  if (searchQuery.value.trim()) {
    filters.search = searchQuery.value.trim()
  }

  if (selectedCourse.value) {
    filters.course = selectedCourse.value
  }

  if (availableOnly.value) {
    filters.available_only = 'true'
  }

  // Добавляем фильтр для одобренных студентов
  if (props.approvedOnly) {
    filters.approved_only = 'true'
  }

  // Добавляем фильтр по полу для женских комнат
  if (props.room?.isFemale) {
    filters.gender = 'female'
  }

  // Убираем фильтр по типу общежития - показываем всех студентов
  // независимо от того, какой тип ДПС они выбрали в заявке

  try {
    const loaded = await structureStore.loadStudents(filters)
    // Показываем всех студентов независимо от курса
    students.value = loaded
  } catch (error) {
    console.error('Ошибка поиска студентов:', error)
  }
}

// Debounced search для поиска по тексту
let searchTimeout = null
const debouncedSearch = () => {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    searchStudents()
  }, 300)
}

const handleAssignBed = async () => {
  if (!selectedStudent.value || !props.bed) return

  // Дополнительная проверка для женских комнат
  if (props.room?.isFemale && selectedStudent.value.gender !== 'female') {
    alert('В женскую комнату можно назначать только студенток!')
    return
  }

  try {
    // Назначаем студента на койку
    await structureStore.assignStudentToBed(props.bed.id, selectedStudent.value.id, {
      overrideDormitoryType: true, // Всегда разрешаем назначение
    })

    // Автоматически генерируем документ "Направление"
    try {
      console.log('Генерируем документ для студента:', selectedStudent.value.id)
      const documentResult = await documentsAPI.generateDormitoryDirection(selectedStudent.value.id)

      if (documentResult.success) {
        console.log('Документ успешно сгенерирован:', documentResult.document)

        const gender = selectedStudent.value.gender === 'female' ? 'Студентка' : 'Студент'
        emit('success', {
          type: 'assign',
          message: `${gender} ${selectedStudent.value.fullName} назначен${selectedStudent.value.gender === 'female' ? 'а' : ''} на койку ${props.bed.number}. Документ "Направление" автоматически сгенерирован.`,
        })
      } else {
        console.warn('Не удалось автоматически сгенерировать документ')
        const gender = selectedStudent.value.gender === 'female' ? 'Студентка' : 'Студент'
        emit('success', {
          type: 'assign',
          message: `${gender} ${selectedStudent.value.fullName} назначен${selectedStudent.value.gender === 'female' ? 'а' : ''} на койку ${props.bed.number}. Документ можно сгенерировать отдельно в разделе "Документы".`,
        })
      }
    } catch (documentError) {
      console.error('Ошибка при автоматической генерации документа:', documentError)

      const gender = selectedStudent.value.gender === 'female' ? 'Студентка' : 'Студент'
      emit('success', {
        type: 'assign',
        message: `${gender} ${selectedStudent.value.fullName} назначен${selectedStudent.value.gender === 'female' ? 'а' : ''} на койку ${props.bed.number}. Документ можно сгенерировать отдельно в разделе "Документы".`,
      })
    }

    closeModal()
  } catch (error) {
    // Ошибка уже обработана в store
  }
}

const handleUnassignBed = async () => {
  if (!props.bed?.student) return

  const studentName = `${props.bed.student.lastName} ${props.bed.student.firstName}`
  const studentId = props.bed.studentId

  if (
    !confirm(
      `Вы уверены, что хотите освободить койку ${props.bed.number}? Студент ${studentName} больше не будет назначен на эту койку.`,
    )
  ) {
    return
  }

  try {
    // Освобождаем койку
    await structureStore.unassignBed(props.bed.id)

    // Деактивируем документы студента при освобождении койки
    try {
      console.log('Деактивируем документы для студента:', studentId)
      await documentsAPI.deactivateStudentDocuments(studentId)
      console.log('Документы студента деактивированы')

      emit('success', {
        type: 'unassign',
        message: `Койка ${props.bed.number} освобождена. Студент ${studentName} больше не назначен на эту койку. Ранее выданные документы деактивированы.`,
      })
    } catch (documentError) {
      console.error('Ошибка при деактивации документов:', documentError)

      emit('success', {
        type: 'unassign',
        message: `Койка ${props.bed.number} освобождена. Студент ${studentName} больше не назначен на эту койку.`,
      })
    }

    closeModal()
  } catch (error) {
    // Ошибка уже обработана в store
  }
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// Загружаем студентов при открытии модального окна
watch(
  () => props.show,
  (newShow) => {
    if (newShow) {
      showStudentSelect.value = !props.bed?.student
      if (!props.bed?.student || showStudentSelect.value) {
        searchStudents()
      }
    }
  },
)
</script>
