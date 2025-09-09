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
        class="relative bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-4xl transition-all duration-300 transform border border-white/20"
      >
        <div class="p-4 sm:p-6">
          <div class="relative mx-auto w-full max-h-[90vh] overflow-y-auto">
            <div class="mt-3">
              <!-- Заголовок -->
              <div
                class="flex justify-between items-center mb-6 sticky top-0 bg-white z-10 pb-4 border-b"
              >
                <div>
                  <h3 class="text-xl leading-6 font-medium text-gray-900">
                    Предварительный просмотр файла
                  </h3>
                  <p class="text-sm text-gray-500 mt-1">{{ file?.originalName }}</p>
                </div>
                <div class="flex items-center space-x-2">
                  <button
                    @click="downloadFile"
                    class="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Скачать файл"
                  >
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                        clip-rule="evenodd"
                      />
                    </svg>
                  </button>
                  <button
                    @click="close"
                    class="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M6 18L18 6M6 6l12 12"
                      ></path>
                    </svg>
                  </button>
                </div>
              </div>

              <!-- Состояние загрузки -->
              <div v-if="isLoading" class="text-center py-20">
                <div class="inline-flex items-center">
                  <svg
                    class="animate-spin -ml-1 mr-3 h-8 w-8 text-blue-600"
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
                    ></circle>
                    <path
                      class="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <span class="text-lg text-gray-600">Загрузка файла...</span>
                </div>
              </div>

              <!-- Ошибка загрузки -->
              <div v-else-if="error" class="text-center py-20">
                <div class="text-red-500 mb-4">
                  <svg
                    class="mx-auto h-12 w-12 text-red-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </div>
                <h3 class="text-lg font-medium text-gray-900 mb-2">Ошибка загрузки файла</h3>
                <p class="text-gray-600 mb-4">{{ error }}</p>
                <button
                  @click="retryLoad"
                  class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Попробовать снова
                </button>
              </div>

              <!-- Предварительный просмотр -->
              <div v-else-if="file" class="px-2">
                <FilePreview :file="file" />
              </div>

              <!-- Навигация между файлами -->
              <div v-if="files && files.length > 1" class="mt-6 pt-6 border-t">
                <div class="flex items-center justify-between">
                  <button
                    @click="previousFile"
                    :disabled="currentIndex === 0"
                    class="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Предыдущий
                  </button>

                  <span class="text-sm text-gray-500">
                    {{ currentIndex + 1 }} из {{ files.length }}
                  </span>

                  <button
                    @click="nextFile"
                    :disabled="currentIndex === files.length - 1"
                    class="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Следующий
                    <svg class="w-4 h-4 ml-2" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fill-rule="evenodd"
                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                        clip-rule="evenodd"
                      />
                    </svg>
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
import FilePreview from './FilePreview.vue'

const props = defineProps({
  show: {
    type: Boolean,
    required: true,
  },
  file: {
    type: Object,
    default: null,
  },
  files: {
    type: Array,
    default: () => [],
  },
  initialIndex: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['close'])

const isLoading = ref(false)
const error = ref(null)
const currentIndex = ref(props.initialIndex)

const currentFile = computed(() => {
  if (props.files && props.files.length > 0) {
    return props.files[currentIndex.value]
  }
  return props.file
})

const close = () => {
  emit('close')
  isLoading.value = false
  error.value = null
}

const downloadFile = () => {
  if (currentFile.value?.publicUrl || currentFile.value?.url) {
    const link = document.createElement('a')
    link.href = currentFile.value.publicUrl || currentFile.value.url
    link.download = currentFile.value.originalName
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}

const previousFile = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  }
}

const nextFile = () => {
  if (currentIndex.value < props.files.length - 1) {
    currentIndex.value++
  }
}

const retryLoad = () => {
  error.value = null
  // Можно добавить логику повторной загрузки
}

// Сброс состояния при изменении файла
watch(
  () => props.file,
  () => {
    isLoading.value = false
    error.value = null
  },
)

// Обработка клавиатуры
const handleKeydown = (event) => {
  if (!props.show) return

  switch (event.key) {
    case 'Escape':
      close()
      break
    case 'ArrowLeft':
      if (props.files && props.files.length > 1) {
        previousFile()
      }
      break
    case 'ArrowRight':
      if (props.files && props.files.length > 1) {
        nextFile()
      }
      break
  }
}

// Добавляем обработчик клавиатуры
if (typeof window !== 'undefined') {
  window.addEventListener('keydown', handleKeydown)
}
</script>
