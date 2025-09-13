<template>
  <!-- Модальное окно подтверждения одобрения заявки -->
  <div
    v-if="show"
    class="fixed inset-0 z-[9999] overflow-y-auto"
    aria-labelledby="modal-title"
    role="dialog"
    aria-modal="true"
  >
    <!-- Стеклянный фон с эффектом размытия -->
    <div
      class="fixed inset-0 bg-black/30 backdrop-blur-sm transition-all duration-300"
      :class="{ 'opacity-100': isVisible, 'opacity-0': !isVisible }"
      @click="$emit('close')"
    />

    <!-- Контент модального окна -->
    <div class="flex items-center justify-center min-h-screen p-2 sm:p-4">
      <div
        class="relative bg-white/90 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md transition-all duration-300 transform border border-white/20"
        :class="{ 'scale-100 opacity-100': isVisible, 'scale-95 opacity-0': !isVisible }"
      >
        <!-- Декоративная полоса сверху -->
        <div
          class="h-1 sm:h-2 bg-gradient-to-r from-green-400 via-green-500 to-emerald-500 rounded-t-xl sm:rounded-t-2xl"
        ></div>

        <!-- Заголовок и иконка -->
        <div class="p-4 sm:p-6 lg:p-8 text-center">
          <!-- Анимированная иконка -->
          <div
            class="mx-auto mb-4 sm:mb-6 w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center shadow-lg"
          >
            <svg
              class="w-8 h-8 sm:w-10 sm:h-10 text-green-600 animate-bounce"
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

          <h3 class="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">Одобрить заявку?</h3>

          <p class="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">
            Вы действительно хотите одобрить заявку студента
            <span class="font-semibold text-gray-900 block mt-1 text-sm sm:text-base">
              {{ studentName }}
            </span>
          </p>

          <!-- Дополнительная информация -->
          <div class="bg-green-50/50 border border-green-200/50 rounded-lg sm:rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 text-left">
            <div class="flex items-start">
              <svg
                class="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mt-0.5 mr-2 sm:mr-3 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fill-rule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clip-rule="evenodd"
                />
              </svg>
              <div class="text-xs sm:text-sm text-green-800">
                <p class="font-medium mb-1">Это действие приведет к:</p>
                <ul class="list-disc list-inside space-y-1 text-green-700">
                  <li>Изменению статуса заявки на "Одобрена"</li>
                  <li>Уведомлению студента об одобрении</li>
                  <li>Возможности назначения места в общежитии</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Кнопки действий -->
        <div class="flex flex-col sm:flex-row gap-2 sm:gap-3 p-4 sm:p-6 pt-0">
          <button
            @click="$emit('close')"
            :disabled="loading"
            class="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg sm:rounded-xl transition-all duration-200 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
          >
            Отмена
          </button>
          <button
            @click="handleConfirm"
            :disabled="loading"
            class="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-medium rounded-lg sm:rounded-xl transition-all duration-200 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-sm sm:text-base"
          >
            <svg
              v-if="loading"
              class="animate-spin -ml-1 mr-2 h-3 w-3 sm:h-4 sm:w-4 text-white"
              xmlns="http://www.w3.org/2000/svg"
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
              />
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            {{ loading ? 'Одобряем...' : 'Одобрить' }}
          </button>
        </div>

        <!-- Декоративные элементы -->
        <div
          class="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full opacity-20 animate-pulse"
        ></div>
        <div
          class="absolute -bottom-1 -left-1 w-4 h-4 sm:w-6 sm:h-6 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full opacity-15 animate-pulse animation-delay-1000"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  application: {
    type: Object,
    default: null,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close', 'confirm'])

const isVisible = ref(false)

// Анимация появления модального окна
watch(
  () => props.show,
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

// Вычисляемое имя студента
const studentName = computed(() => {
  if (!props.application?.student) return 'студента'
  const { lastName, firstName, middleName } = props.application.student
  return `${lastName || ''} ${firstName || ''} ${middleName || ''}`.trim() || 'студента'
})

const handleConfirm = () => {
  if (!props.loading) {
    emit('confirm')
  }
}

// Закрытие по ESC
const handleKeydown = (event) => {
  if (event.key === 'Escape' && props.show && !props.loading) {
    emit('close')
  }
}

// Добавляем и удаляем обработчик событий клавиатуры
watch(
  () => props.show,
  (show) => {
    if (show) {
      document.addEventListener('keydown', handleKeydown)
    } else {
      document.removeEventListener('keydown', handleKeydown)
    }
  },
)
</script>

<style scoped>
/* Дополнительные стили для анимаций */
.animation-delay-1000 {
  animation-delay: 1s;
}

/* Улучшенный backdrop blur эффект */
@supports (backdrop-filter: blur(12px)) {
  .backdrop-blur-md {
    backdrop-filter: blur(12px);
  }

  .backdrop-blur-sm {
    backdrop-filter: blur(8px);
  }
}

/* Fallback для браузеров без поддержки backdrop-filter */
@supports not (backdrop-filter: blur(12px)) {
  .bg-white\/90 {
    background-color: rgba(255, 255, 255, 0.95);
  }

  .bg-black\/30 {
    background-color: rgba(0, 0, 0, 0.4);
  }
}
</style>
