<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 overflow-y-auto"
    aria-labelledby="modal-title"
    role="dialog"
    aria-modal="true"
  >
    <!-- Фон модального окна -->
    <div
      class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity duration-300"
      :class="{ 'opacity-100': isVisible, 'opacity-0': !isVisible }"
      @click="$emit('close')"
    />

    <!-- Контент модального окна -->
    <div class="flex items-center justify-center min-h-screen p-3 sm:p-4">
      <div
        class="relative bg-white rounded-lg shadow-xl w-full max-w-md sm:max-w-2xl md:max-w-3xl lg:max-w-4xl max-h-[100svh] sm:max-h-[85vh] overflow-hidden transition-all duration-300 transform flex flex-col"
        style="max-height: 100dvh"
        :class="{ 'scale-100 opacity-100': isVisible, 'scale-95 opacity-0': !isVisible }"
      >
        <!-- Полупрозрачный оверлей со спиннером во время сохранения -->
        <div
          v-if="isSaving"
          class="absolute inset-0 bg-white/70 backdrop-blur-[1px] z-20 flex items-center justify-center"
        >
          <div class="flex items-center text-gray-700">
            <i class="fas fa-spinner fa-spin mr-3 text-xl"></i>
            <span class="font-medium">Сохранение профиля...</span>
          </div>
        </div>

        <!-- Заголовок -->
        <div
          class="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700"
        >
          <div class="flex items-center justify-between">
            <h3 class="text-xl font-semibold text-white flex items-center">
              <i class="fas fa-eye mr-3"></i>
              Финальное подтверждение заполнения профиля
            </h3>
            <button
              @click="$emit('close')"
              class="text-white hover:text-gray-200 transition-colors"
              :disabled="isSaving"
            >
              <i class="fas fa-times text-xl"></i>
            </button>
          </div>
          <p class="text-blue-100 text-sm mt-1">
            Внимательно проверьте все данные. После подтверждения профиль будет окончательно
            сохранен.
          </p>
        </div>

        <!-- Контент с прокруткой -->
        <div class="px-4 sm:px-6 py-3 sm:py-4 flex-1 overflow-y-auto">
          <!-- Шаг 1: Персональные данные -->
          <div class="mb-8">
            <h4 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <div
                class="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-3 text-sm font-bold"
              >
                1
              </div>
              Персональные данные
            </h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
              <div>
                <label class="text-sm font-medium text-gray-600">Фамилия</label>
                <p class="text-gray-900 font-medium">{{ data.last_name || 'Не указано' }}</p>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Имя</label>
                <p class="text-gray-900 font-medium">{{ data.first_name || 'Не указано' }}</p>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Отчество</label>
                <p class="text-gray-900 font-medium">{{ data.middle_name || 'Не указано' }}</p>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Дата рождения</label>
                <p class="text-gray-900 font-medium">
                  {{ formatDate(data.birth_date) || 'Не указано' }}
                </p>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Пол</label>
                <p class="text-gray-900 font-medium">
                  {{ formatGender(data.gender) || 'Не указано' }}
                </p>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Регион</label>
                <p class="text-gray-900 font-medium">
                  {{ getRegionName(data.region) || 'Не указано' }}
                </p>
              </div>
              <div class="md:col-span-2">
                <label class="text-sm font-medium text-gray-600">Адрес</label>
                <p class="text-gray-900 font-medium">{{ data.address || 'Не указано' }}</p>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Телефон</label>
                <p class="text-gray-900 font-medium">{{ data.phone || 'Не указано' }}</p>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Телефон родителей</label>
                <p class="text-gray-900 font-medium">{{ data.parent_phone || 'Не указано' }}</p>
              </div>
              <div class="md:col-span-2">
                <label class="text-sm font-medium text-gray-600">Email</label>
                <p class="text-gray-900 font-medium">{{ data.email || 'Не указано' }}</p>
              </div>
            </div>
          </div>

          <!-- Шаг 2: Паспортные данные и файлы -->
          <div class="mb-8">
            <h4 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <div
                class="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-3 text-sm font-bold"
              >
                2
              </div>
              Паспортные данные и документы
            </h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
              <div>
                <label class="text-sm font-medium text-gray-600">Серия паспорта</label>
                <p class="text-gray-900 font-medium">{{ data.passport_series || 'Не указано' }}</p>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">ПИНФЛ</label>
                <p class="text-gray-900 font-medium">{{ data.passport_pinfl || 'Не указано' }}</p>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Паспорт (файл)</label>
                <p class="text-gray-900 font-medium flex items-center">
                  <i
                    class="fas fa-file-pdf text-red-500 mr-2"
                    v-if="
                      data.passport_file_url ||
                      data.passport_file_selected ||
                      data.passport_file_uploaded
                    "
                  ></i>

                  <!-- Файл уже загружен на сервер -->
                  <span v-if="data.passport_file_url || data.passport_file_uploaded">
                    <i class="fas fa-check-circle text-green-500 mr-1"></i>
                    Загружен: {{ data.passport_file_name || 'passport.pdf' }}
                  </span>

                  <!-- Файл выбран локально, но не загружен -->
                  <span v-else-if="data.passport_file_selected" class="text-blue-600">
                    <i class="fas fa-upload text-blue-500 mr-1"></i>
                    Выбран: {{ data.passport_file_name }}
                    <span class="text-xs text-gray-500 ml-1">(будет загружен при сохранении)</span>
                  </span>

                  <!-- Файл не выбран -->
                  <span v-else class="text-red-600">
                    <i class="fas fa-exclamation-circle mr-1"></i>
                    Не выбран
                  </span>
                </p>
              </div>

              <div>
                <label class="text-sm font-medium text-gray-600">Фото 3x4</label>
                <p class="text-gray-900 font-medium flex items-center">
                  <i
                    class="fas fa-image text-blue-500 mr-2"
                    v-if="data.photo_3x4_url || data.photo_3x4_selected || data.photo_3x4_uploaded"
                  ></i>

                  <!-- Файл уже загружен на сервер -->
                  <span v-if="data.photo_3x4_url || data.photo_3x4_uploaded">
                    <i class="fas fa-check-circle text-green-500 mr-1"></i>
                    Загружено: {{ data.photo_3x4_name || 'photo.jpg' }}
                  </span>

                  <!-- Файл выбран локально, но не загружен -->
                  <span v-else-if="data.photo_3x4_selected" class="text-blue-600">
                    <i class="fas fa-upload text-blue-500 mr-1"></i>
                    Выбрано: {{ data.photo_3x4_name }}
                    <span class="text-xs text-gray-500 ml-1">(будет загружено при сохранении)</span>
                  </span>

                  <!-- Файл не выбран -->
                  <span v-else class="text-red-600">
                    <i class="fas fa-exclamation-circle mr-1"></i>
                    Не выбрано
                  </span>
                </p>
              </div>

              <div class="md:col-span-2">
                <label class="text-sm font-medium text-gray-600">Документ социальной защиты</label>
                <p class="text-gray-900 font-medium flex items-center">
                  <i
                    class="fas fa-file-pdf text-purple-500 mr-2"
                    v-if="
                      data.social_protection_file_url ||
                      data.social_protection_file_selected ||
                      data.social_protection_file_uploaded
                    "
                  ></i>

                  <!-- Файл уже загружен на сервер -->
                  <span
                    v-if="data.social_protection_file_url || data.social_protection_file_uploaded"
                  >
                    <i class="fas fa-check-circle text-green-500 mr-1"></i>
                    Загружен: {{ data.social_protection_file_name || 'document.pdf' }}
                  </span>

                  <!-- Файл выбран локально, но не загружен -->
                  <span v-else-if="data.social_protection_file_selected" class="text-blue-600">
                    <i class="fas fa-upload text-blue-500 mr-1"></i>
                    Выбран: {{ data.social_protection_file_name }}
                    <span class="text-xs text-gray-500 ml-1">(будет загружен при сохранении)</span>
                  </span>

                  <!-- Файл не выбран -->
                  <span v-else class="text-gray-600">Не требуется</span>
                </p>
              </div>
            </div>
          </div>

          <!-- Шаг 3: Академическая информация -->
          <div class="mb-8">
            <h4 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <div
                class="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mr-3 text-sm font-bold"
              >
                3
              </div>
              Академическая информация
            </h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
              <div>
                <label class="text-sm font-medium text-gray-600">Курс</label>
                <p class="text-gray-900 font-medium">
                  {{ data.course ? `${data.course} курс` : 'Не указано' }}
                </p>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Группа</label>
                <p class="text-gray-900 font-medium">
                  {{ getGroupName(data.group_id) || 'Не указано' }}
                </p>
              </div>
            </div>
          </div>

          <!-- Строгое предупреждение -->
          <div class="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div class="flex">
              <i class="fas fa-exclamation-triangle text-red-500 mt-0.5 mr-3"></i>
              <div>
                <h3 class="text-sm font-medium text-red-800">
                  Важно! Внимательно проверьте все данные
                </h3>
                <p class="text-sm text-red-700 mt-1">
                  После нажатия "Сохранить профиль" данные будут окончательно отправлены в систему.
                  Убедитесь, что все поля заполнены корректно, файлы выбраны правильно, и вся
                  информация достоверна.
                </p>
              </div>
            </div>
          </div>

          <!-- Согласие -->
          <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <label class="flex items-start cursor-pointer">
              <input
                type="checkbox"
                v-model="isAgreed"
                class="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span class="ml-3 text-sm text-gray-700">
                <span class="font-medium text-red-700"
                  >Я подтверждаю правильность всех указанных данных</span
                >
                и понимаю, что предоставление недостоверной информации может повлечь отказ в
                предоставлении места в общежитии. Я даю согласие на обработку моих персональных
                данных и готов к окончательному сохранению профиля.
              </span>
            </label>
          </div>
        </div>

        <!-- Футер с кнопками -->
        <div class="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200 bg-gray-50">
          <div class="flex justify-between items-center">
            <button
              @click="$emit('close')"
              class="px-4 py-2 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              :disabled="isSaving"
            >
              <i class="fas fa-arrow-left mr-2"></i>
              Вернуться к редактированию
            </button>

            <button
              @click="handleSubmit"
              :disabled="!isAgreed || isSaving"
              class="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              <i v-if="isSaving" class="fas fa-spinner fa-spin mr-2"></i>
              <i v-else class="fas fa-paper-plane mr-2"></i>
              {{ isSaving ? 'Сохранение профиля...' : 'Сохранить профиль' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch, nextTick } from 'vue'
import { useNotificationStore } from '@/stores/modules/notifications'

export default {
  name: 'ProfilePreviewModal',
  props: {
    isOpen: {
      type: Boolean,
      default: false,
    },
    data: {
      type: Object,
      required: true,
    },
    regions: {
      type: Array,
      default: () => [],
    },
    groups: {
      type: Array,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
    isEditMode: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['close', 'submit'],
  setup(props, { emit }) {
    const isVisible = ref(false)
    const isAgreed = ref(false)
    const isSubmitting = ref(false)
    const notificationStore = useNotificationStore()

    // Отладочная информация
    console.log('ProfilePreviewModal: получены группы:', props.groups)
    console.log('ProfilePreviewModal: group_id из данных:', props.data.group_id)

    // Анимация появления модального окна
    watch(
      () => props.isOpen,
      async (newValue) => {
        if (newValue) {
          await nextTick()
          setTimeout(() => {
            isVisible.value = true
          }, 10)
        } else {
          isVisible.value = false
        }
      },
    )

    // Синхронизируем локальный статус с пропом loading
    watch(
      () => props.loading,
      (val) => {
        if (val === false) {
          isSubmitting.value = false
        }
      },
    )

    const isSaving = computed(() => props.loading || isSubmitting.value)

    // Методы форматирования
    const formatDate = (dateString) => {
      if (!dateString) return ''
      return new Date(dateString).toLocaleDateString('ru-RU')
    }

    const formatGender = (gender) => {
      const genderMap = {
        male: 'Мужской',
        female: 'Женский',
      }
      return genderMap[gender] || gender
    }

    const getRegionName = (regionCode) => {
      const region = props.regions.find((r) => r.code === regionCode)
      return region ? region.name : regionCode
    }

    const getGroupName = (groupId) => {
      if (!groupId) return 'Не указано'
      if (!props.groups || !Array.isArray(props.groups)) {
        console.warn('ProfilePreviewModal: groups не переданы или не являются массивом')
        return `Группа ${groupId}`
      }

      // Ищем группу по ID (может быть UUID или число)
      let group = props.groups.find((g) => g.id === groupId)

      // Если не найдено, пробуем как число
      if (!group) {
        group = props.groups.find((g) => g.id === parseInt(groupId))
      }

      // Если не найдено, пробуем как строку
      if (!group) {
        group = props.groups.find((g) => String(g.id) === String(groupId))
      }

      if (group) {
        return group.name
      }

      // Если группа не найдена, возвращаем ID как есть (для отладки)
      console.warn(
        'Группа не найдена для ID:',
        groupId,
        'Доступные группы:',
        props.groups.map((g) => ({ id: g.id, name: g.name })),
      )
      return `Группа ${groupId}`
    }

    const handleSubmit = async () => {
      if (isAgreed.value && !props.loading && !isSubmitting.value) {
        try {
          console.log('🔄 Начинаем отправку профиля...')
          isSubmitting.value = true

          // Добавляем retry логику для критических операций
          let lastError
          const maxRetries = 3

          for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
              console.log(`📤 Попытка ${attempt}/${maxRetries} отправки профиля`)

              emit('submit')
              return // Успешно инициировано, дальнейший лоадер контролируется isSaving
            } catch (error) {
              lastError = error
              console.error(`❌ Ошибка попытки ${attempt}:`, error)

              // Проверяем, стоит ли повторять
              const shouldRetry =
                (error.code === 'NETWORK_ERROR' ||
                  error.message === 'Network Error' ||
                  error.code === 'ECONNABORTED' ||
                  error.message.includes('timeout')) &&
                attempt < maxRetries

              if (shouldRetry) {
                console.log(
                  `🔄 Повторная попытка ${attempt + 1}/${maxRetries} через ${Math.pow(2, attempt)} секунд`,
                )
                await new Promise((resolve) => setTimeout(resolve, Math.pow(2, attempt) * 1000))
                continue
              }

              break
            }
          }

          // Если все попытки неудачны, показываем ошибку
          throw lastError
        } catch (error) {
          console.error('❌ Все попытки отправки профиля неудачны:', error)

          // Показываем пользователю понятное сообщение об ошибке
          let errorMessage = 'Ошибка отправки профиля'

          if (error.code === 'NETWORK_ERROR' || error.message === 'Network Error') {
            errorMessage = 'Ошибка сети. Проверьте подключение к интернету и попробуйте еще раз.'
          } else if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
            errorMessage = 'Превышено время ожидания. Попробуйте еще раз.'
          } else if (error.response?.status === 408) {
            errorMessage = 'Сервер не успел обработать запрос. Попробуйте еще раз.'
          } else if (error.response?.status === 503) {
            errorMessage = 'Сервис временно недоступен. Попробуйте позже.'
          } else if (error.response?.data?.error) {
            errorMessage = error.response.data.error
          } else if (error.message) {
            errorMessage = error.message
          }

          // Показ через систему уведомлений (видно и на телефоне)
          notificationStore.showError(errorMessage, 'Ошибка')
          isSubmitting.value = false
        }
      }
    }

    return {
      isVisible,
      isAgreed,
      isSaving,
      formatDate,
      formatGender,
      getRegionName,
      getGroupName,
      handleSubmit,
    }
  },
}
</script>

<style scoped>
/* Дополнительные стили для анимаций */
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Стили для скролла */
.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>
